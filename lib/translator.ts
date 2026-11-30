import {
  EXACT_DICTIONARY,
  PATTERN_RULES,
  normalizeLookupKey,
  parseCustomDictionary,
  translateText,
} from "./dictionary.ts";

export interface TranslatorConfig {
  enabled: boolean;
  collectUntranslated: boolean;
  customDictionaryRaw: string;
}

export interface TranslatorSnapshot {
  mounted: boolean;
  enabled: boolean;
  collectUntranslated: boolean;
  builtInExactCount: number;
  builtInPatternCount: number;
  customCount: number;
  translatedTextCount: number;
  translatedAttrCount: number;
  untranslated: string[];
}

interface TrackRecord {
  original: string;
  applied: string;
}

const EXCLUDED_TEXT_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "NOSCRIPT",
  "SVG",
  "CODE",
  "PRE",
  "KBD",
  "SAMP",
  "VAR",
  "TEXTAREA",
  "INPUT",
  "CANVAS",
  "IFRAME",
  "AUDIO",
  "VIDEO",
]);

const EXCLUDED_ANCESTOR_SELECTOR = [
  "[data-japanese-ui-ignore='true']",
  "[contenteditable='true']",
  "[contenteditable='']",
  // 設定サイドバーのプラグイン名リンク（「Plugin details」などの戻るリンクは訳す）
  "[data-sidebar='content'] a[href^='/settings/plugins/']",
  ".prose",
  ".markdown-body",
  ".xterm",
  ".monaco-editor",
  ".cm-editor",
  "[data-bb-diff]",
  "[data-bb-source]",
  "[data-message-content]",
  // スレッド名（サイドバー・チャットヘッダー）はユーザー入力なので翻訳しない
  ".bb-thread-title",
  "[data-sidebar-thread-id]",
].join(",");

/**
 * チャット本文（Markdown）とコード。テキストは祖先までさかのぼって除外するが、
 * 中に置かれたボタン（コードブロックの「折り返し」など）の属性は翻訳する。
 */
const CONTENT_SELECTOR = [
  "[data-markdown-preview]",
  "pre",
  "code",
  "kbd",
  "samp",
].join(",");

const CONTENT_CONTROL_SELECTOR = "button,[role='button']";

const UI_CHROME_SELECTOR = [
  "button",
  "label",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "th",
  "legend",
  "summary",
  "option",
  "nav",
  "header",
  "aside",
  "[role='button']",
  "[role='menuitem']",
  "[role='menuitemcheckbox']",
  "[role='menuitemradio']",
  "[role='tab']",
  "[role='option']",
  "[role='heading']",
  "[role='dialog']",
  "[role='alertdialog']",
  "[role='tooltip']",
  "[role='switch']",
].join(",");

const TRANSLATABLE_ATTRS = ["placeholder", "title", "aria-label"] as const;
const MAX_UNTRANSLATED = 500;
const UNTRANSLATED_STORAGE_KEY = "japanese-ui:untranslated";
const PLUGIN_DETAILS_SUFFIX = " plugin details";
const PLUGIN_CARD_MAX_DEPTH = 8;

/** document.title にユーザー入力（スレッド名）が入るページ */
function isUserTitledPage(): boolean {
  return typeof location !== "undefined" && location.pathname.startsWith("/threads/");
}

export function isCandidateUntranslatedUiText(text: string): boolean {
  const normalized = normalizeLookupKey(text);
  if (normalized.length < 2 || normalized.length > 120) return false;
  if (!/[A-Za-z]/.test(normalized)) return false;
  // 既に日本語が含まれている場合は除外
  if (/[\u3040-\u30ff\u4e00-\u9faf]/.test(normalized)) return false;
  // URL / パス / メール / ハッシュ / コマンドっぽいものは除外
  if (/^(https?:\/\/|\/|~\/|\.\.?\/|[a-z0-9_-]+\.[a-z0-9._-]+$)/i.test(normalized)) {
    return false;
  }
  if (/^[0-9a-f]{7,}$/i.test(normalized)) return false;
  if (/^(@|#|thr_|proj_|env_|bb\s)/i.test(normalized)) return false;
  return true;
}

class JapaneseUiTranslator {
  private config: TranslatorConfig = {
    enabled: true,
    collectUntranslated: false,
    customDictionaryRaw: "{}",
  };
  private customDictionary: Record<string, string> = {};

  private textRecords = new WeakMap<Text, TrackRecord>();
  private attrRecords = new WeakMap<Element, Map<string, TrackRecord>>();

  private mounted = false;
  private observer: MutationObserver | null = null;
  private titleObserver: MutationObserver | null = null;
  private titleRecord: TrackRecord | null = null;
  private pendingNodes = new Set<Node>();
  private flushScheduled = false;
  private persistTimer: ReturnType<typeof setTimeout> | null = null;

  private translatedTextCount = 0;
  private translatedAttrCount = 0;
  private untranslatedSet = new Set<string>();
  private listeners = new Set<() => void>();

  getSnapshot(): TranslatorSnapshot {
    return {
      mounted: this.mounted,
      enabled: this.config.enabled,
      collectUntranslated: this.config.collectUntranslated,
      builtInExactCount: Object.keys(EXACT_DICTIONARY).length,
      builtInPatternCount: PATTERN_RULES.length,
      customCount: Object.keys(this.customDictionary).length,
      translatedTextCount: this.translatedTextCount,
      translatedAttrCount: this.translatedAttrCount,
      untranslated: Array.from(this.untranslatedSet).sort((a, b) =>
        a.localeCompare(b),
      ),
    };
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(): void {
    for (const listener of this.listeners) {
      try {
        listener();
      } catch {
        // Ignore subscriber errors so DOM translation stays healthy.
      }
    }
  }

  clearUntranslated(): void {
    if (this.untranslatedSet.size === 0) return;
    this.untranslatedSet.clear();
    this.persistUntranslated();
    this.emit();
  }

  private loadUntranslated(): void {
    try {
      const raw = globalThis.localStorage?.getItem(UNTRANSLATED_STORAGE_KEY);
      if (!raw) return;
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return;
      for (const item of parsed) {
        if (typeof item !== "string") continue;
        if (this.untranslatedSet.size >= MAX_UNTRANSLATED) break;
        this.untranslatedSet.add(item);
      }
    } catch {
      // 壊れた保存データは無視する
    }
  }

  private persistUntranslated(): void {
    if (this.persistTimer !== null) return;
    this.persistTimer = setTimeout(() => {
      this.persistTimer = null;
      try {
        const storage = globalThis.localStorage;
        if (!storage) return;
        if (this.untranslatedSet.size === 0) {
          storage.removeItem(UNTRANSLATED_STORAGE_KEY);
        } else {
          storage.setItem(
            UNTRANSLATED_STORAGE_KEY,
            JSON.stringify(Array.from(this.untranslatedSet)),
          );
        }
      } catch {
        // ストレージが使えない環境では保存しない
      }
    }, 1000);
  }

  private recordUntranslated(source: string): boolean {
    const normalized = normalizeLookupKey(source);
    if (this.untranslatedSet.has(normalized)) return false;
    this.untranslatedSet.add(normalized);
    this.persistUntranslated();
    return true;
  }

  updateConfig(next: Partial<TranslatorConfig>): void {
    const prevEnabled = this.config.enabled;
    const prevCollect = this.config.collectUntranslated;
    const prevCustom = this.config.customDictionaryRaw;

    this.config = {
      enabled: next.enabled ?? this.config.enabled,
      collectUntranslated:
        next.collectUntranslated ?? this.config.collectUntranslated,
      customDictionaryRaw:
        next.customDictionaryRaw ?? this.config.customDictionaryRaw,
    };

    if (this.config.customDictionaryRaw !== prevCustom) {
      this.customDictionary = parseCustomDictionary(
        this.config.customDictionaryRaw,
      );
    }

    if (this.mounted && typeof document !== "undefined" && document.body) {
      if (!this.config.enabled && prevEnabled) {
        this.restoreTree(document.body);
        this.restoreDocumentTitle();
      } else if (
        this.config.enabled &&
        (!prevEnabled ||
          this.config.customDictionaryRaw !== prevCustom ||
          this.config.collectUntranslated !== prevCollect)
      ) {
        this.translateTree(document.body);
        this.translateDocumentTitle();
      }
    }

    this.emit();
  }

  mount(signal: AbortSignal): () => void {
    if (typeof document === "undefined" || !document.body) {
      return () => {};
    }

    this.mounted = true;
    const root = document.body;
    this.loadUntranslated();

    if (this.config.enabled) {
      this.translateTree(root);
      this.translateDocumentTitle();
    }

    if (document.head) {
      const titleObserver = new MutationObserver(() => {
        if (!this.config.enabled) return;
        this.translateDocumentTitle();
      });
      titleObserver.observe(document.head, {
        childList: true,
        subtree: true,
        characterData: true,
      });
      this.titleObserver = titleObserver;
    }

    const observer = new MutationObserver((mutations) => {
      if (!this.config.enabled) return;
      for (const mutation of mutations) {
        if (mutation.type === "characterData") {
          this.pendingNodes.add(mutation.target);
        } else if (mutation.type === "attributes") {
          this.pendingNodes.add(mutation.target);
        } else if (mutation.type === "childList") {
          for (const added of Array.from(mutation.addedNodes)) {
            this.pendingNodes.add(added);
          }
        }
      }
      this.scheduleFlush();
    });

    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: [...TRANSLATABLE_ATTRS],
    });
    this.observer = observer;
    this.emit();

    let disposed = false;
    const dispose = () => {
      if (disposed) return;
      disposed = true;
      this.mounted = false;
      this.observer?.disconnect();
      this.observer = null;
      this.titleObserver?.disconnect();
      this.titleObserver = null;
      this.pendingNodes.clear();
      this.flushScheduled = false;
      if (typeof document !== "undefined" && document.body) {
        this.restoreTree(document.body);
        this.restoreDocumentTitle();
      }
      this.emit();
    };

    signal.addEventListener("abort", dispose, { once: true });
    return dispose;
  }

  private scheduleFlush(): void {
    if (this.flushScheduled) return;
    this.flushScheduled = true;
    const run = () => {
      this.flushScheduled = false;
      if (!this.mounted || !this.config.enabled) {
        this.pendingNodes.clear();
        return;
      }
      const batch = Array.from(this.pendingNodes);
      this.pendingNodes.clear();
      let changed = false;
      for (const node of batch) {
        if (!node.isConnected) continue;
        if (node.nodeType === Node.TEXT_NODE) {
          if (this.processTextNode(node as Text)) changed = true;
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          if (this.processElementSubtree(node as Element)) changed = true;
        }
      }
      this.discardOwnMutations();
      if (changed) {
        this.emit();
      }
    };

    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(run);
    } else {
      setTimeout(run, 16);
    }
  }

  /**
   * 自分の書き換えで発生した MutationRecord を捨てる。
   * 書き換えは同期的に行うため、この時点で溜まっている記録はすべて自分由来。
   */
  private discardOwnMutations(): void {
    this.observer?.takeRecords();
  }

  /** タイトル書き換えは <head> だけを変えるので、body 側の記録は残す */
  private discardOwnTitleMutations(): void {
    this.titleObserver?.takeRecords();
  }

  private originalAttr(el: Element, attr: string): string | null {
    const current = el.getAttribute(attr);
    const record = this.attrRecords.get(el)?.get(attr);
    return record && current === record.applied ? record.original : current;
  }

  /** プラグイン一覧カードのタイトル行（プラグイン名）か */
  private isPluginCardTitle(el: Element): boolean {
    let node: Element | null = el;
    for (let depth = 0; node && depth < PLUGIN_CARD_MAX_DEPTH; depth++) {
      const parent: Element | null = node.parentElement;
      if (!parent) return false;
      const details = parent.querySelector(":scope > button[aria-label]");
      if (details && details !== node) {
        const label = this.originalAttr(details, "aria-label") ?? "";
        if (label.endsWith(PLUGIN_DETAILS_SUFFIX)) {
          return details.nextElementSibling === node;
        }
      }
      node = parent;
    }
    return false;
  }

  private isExcludedElement(el: Element | null): boolean {
    if (!el) return true;
    if (el.closest(EXCLUDED_ANCESTOR_SELECTOR) !== null) return true;
    return false;
  }

  private isExcludedForText(el: Element | null): boolean {
    if (!el) return true;
    if (EXCLUDED_TEXT_TAGS.has(el.tagName)) return true;
    if (this.isExcludedElement(el)) return true;
    if (el.closest(CONTENT_SELECTOR) !== null) return true;
    // プラグイン一覧カードのタイトル行（プラグイン名）は英語のまま維持する
    return this.isPluginCardTitle(el);
  }

  private processTextNode(node: Text): boolean {
    const parent = node.parentElement;
    if (this.isExcludedForText(parent)) return false;

    const current = node.nodeValue ?? "";
    if (current.trim() === "") return false;

    const existing = this.textRecords.get(node);
    const source =
      existing && current === existing.applied ? existing.original : current;

    const { translated, matched } = translateText(
      source,
      this.customDictionary,
    );

    if (matched) {
      this.textRecords.set(node, { original: source, applied: translated });
      if (node.nodeValue !== translated) {
        node.nodeValue = translated;
        this.translatedTextCount += 1;
        return true;
      }
      return false;
    }

    // カスタム辞書変更などで一致しなくなった場合は元に戻す
    if (existing && current === existing.applied) {
      node.nodeValue = existing.original;
      this.textRecords.delete(node);
      return true;
    }

    if (
      this.config.collectUntranslated &&
      this.untranslatedSet.size < MAX_UNTRANSLATED &&
      parent !== null &&
      parent.closest(UI_CHROME_SELECTOR) !== null &&
      isCandidateUntranslatedUiText(source) &&
      this.recordUntranslated(source)
    ) {
      return true;
    }

    return false;
  }

  private processElementAttributes(el: Element): boolean {
    if (this.isExcludedElement(el)) return false;
    if (
      el.closest(CONTENT_SELECTOR) !== null &&
      !el.matches(CONTENT_CONTROL_SELECTOR)
    ) {
      return false;
    }

    let changed = false;
    let map = this.attrRecords.get(el);

    for (const attr of TRANSLATABLE_ATTRS) {
      const current = el.getAttribute(attr);
      if (current === null || current.trim() === "") continue;

      const existing = map?.get(attr);
      const source =
        existing && current === existing.applied ? existing.original : current;

      const { translated, matched } = translateText(
        source,
        this.customDictionary,
      );

      if (matched) {
        if (!map) {
          map = new Map();
          this.attrRecords.set(el, map);
        }
        map.set(attr, { original: source, applied: translated });
        if (current !== translated) {
          el.setAttribute(attr, translated);
          this.translatedAttrCount += 1;
          changed = true;
        }
      } else if (existing && current === existing.applied) {
        el.setAttribute(attr, existing.original);
        map?.delete(attr);
        changed = true;
      } else if (
        this.config.collectUntranslated &&
        this.untranslatedSet.size < MAX_UNTRANSLATED &&
        isCandidateUntranslatedUiText(source) &&
        this.recordUntranslated(source)
      ) {
        changed = true;
      }
    }

    return changed;
  }

  private processElementSubtree(root: Element): boolean {
    if (this.isExcludedElement(root)) return false;

    let changed = this.processElementAttributes(root);

    const elementWalker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_ELEMENT,
    );
    let elNode = elementWalker.nextNode();
    while (elNode !== null) {
      if (this.processElementAttributes(elNode as Element)) {
        changed = true;
      }
      elNode = elementWalker.nextNode();
    }

    const textWalker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let txtNode = textWalker.nextNode();
    while (txtNode !== null) {
      if (this.processTextNode(txtNode as Text)) {
        changed = true;
      }
      txtNode = textWalker.nextNode();
    }

    return changed;
  }

  private translateTree(root: Element): void {
    // ツリー全体を処理するので、溜まっていた記録を捨てても取りこぼしはない
    this.processElementSubtree(root);
    this.discardOwnMutations();
  }

  private restoreTree(root: Element): void {
    try {
      const textWalker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let txtNode = textWalker.nextNode();
      while (txtNode !== null) {
        const text = txtNode as Text;
        const record = this.textRecords.get(text);
        if (record && text.nodeValue === record.applied) {
          text.nodeValue = record.original;
        }
        this.textRecords.delete(text);
        txtNode = textWalker.nextNode();
      }

      const restoreAttrs = (el: Element) => {
        const map = this.attrRecords.get(el);
        if (!map) return;
        for (const [attr, record] of map.entries()) {
          if (el.getAttribute(attr) === record.applied) {
            el.setAttribute(attr, record.original);
          }
        }
        this.attrRecords.delete(el);
      };

      restoreAttrs(root);
      const elementWalker = document.createTreeWalker(
        root,
        NodeFilter.SHOW_ELEMENT,
      );
      let elNode = elementWalker.nextNode();
      while (elNode !== null) {
        restoreAttrs(elNode as Element);
        elNode = elementWalker.nextNode();
      }
    } finally {
      this.discardOwnMutations();
    }
  }

  private translateDocumentTitle(): void {
    if (typeof document === "undefined") return;
    const current = document.title;
    if (!current || current.trim() === "") return;
    const source =
      this.titleRecord && current === this.titleRecord.applied
        ? this.titleRecord.original
        : current;
    const { translated, matched } = isUserTitledPage()
      ? { translated: source, matched: false }
      : translateText(source, this.customDictionary);
    if (matched) {
      this.titleRecord = { original: source, applied: translated };
      if (document.title !== translated) {
        document.title = translated;
        this.discardOwnTitleMutations();
      }
    } else if (this.titleRecord && current === this.titleRecord.applied) {
      this.restoreDocumentTitle();
    }
  }

  private restoreDocumentTitle(): void {
    if (typeof document === "undefined" || !this.titleRecord) return;
    if (document.title === this.titleRecord.applied) {
      document.title = this.titleRecord.original;
      this.discardOwnTitleMutations();
    }
    this.titleRecord = null;
  }
}

export const japaneseUiTranslator = new JapaneseUiTranslator();
