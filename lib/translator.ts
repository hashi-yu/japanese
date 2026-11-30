import {
  EXACT_DICTIONARY,
  PATTERN_RULES,
  normalizeLookupKey,
  parseCustomDictionary,
  translateText,
} from "./dictionary";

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
  "a[href^='/settings/plugins/']",
  ".prose",
  ".markdown-body",
  ".xterm",
  ".monaco-editor",
  ".cm-editor",
  "[data-bb-diff]",
  "[data-bb-source]",
  "[data-message-content]",
].join(",");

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
  private isApplying = false;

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
    this.emit();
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

    if (this.config.enabled) {
      this.translateTree(root);
      this.translateDocumentTitle();
    }

    if (document.head) {
      const titleObserver = new MutationObserver(() => {
        if (this.isApplying || !this.config.enabled) return;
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
      if (this.isApplying || !this.config.enabled) return;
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
      this.isApplying = true;
      try {
        for (const node of batch) {
          if (!node.isConnected) continue;
          if (node.nodeType === Node.TEXT_NODE) {
            if (this.processTextNode(node as Text)) changed = true;
          } else if (node.nodeType === Node.ELEMENT_NODE) {
            if (this.processElementSubtree(node as Element)) changed = true;
          }
        }
      } finally {
        this.isApplying = false;
      }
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

  private isExcludedElement(el: Element | null): boolean {
    if (!el) return true;
    if (el.closest(EXCLUDED_ANCESTOR_SELECTOR) !== null) return true;
    return false;
  }

  private isExcludedForText(el: Element | null): boolean {
    if (!el) return true;
    if (EXCLUDED_TEXT_TAGS.has(el.tagName)) return true;
    if (this.isExcludedElement(el)) return true;
    // プラグイン一覧カードのタイトル行（プラグイン名）は英語のまま維持する
    const cardHeader = el.closest(".row-start-1");
    if (
      cardHeader?.parentElement?.querySelector(
        ":scope > button[aria-label*='plugin details'], :scope > button[aria-label*='プラグイン詳細']",
      )
    ) {
      return true;
    }
    return false;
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
      isCandidateUntranslatedUiText(source)
    ) {
      const normalized = normalizeLookupKey(source);
      if (!this.untranslatedSet.has(normalized)) {
        this.untranslatedSet.add(normalized);
        return true;
      }
    }

    return false;
  }

  private processElementAttributes(el: Element): boolean {
    if (this.isExcludedElement(el)) return false;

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
        isCandidateUntranslatedUiText(source)
      ) {
        const normalized = normalizeLookupKey(source);
        if (!this.untranslatedSet.has(normalized)) {
          this.untranslatedSet.add(normalized);
          changed = true;
        }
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
    this.isApplying = true;
    try {
      this.processElementSubtree(root);
    } finally {
      this.isApplying = false;
    }
  }

  private restoreTree(root: Element): void {
    this.isApplying = true;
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
      this.isApplying = false;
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
    const { translated, matched } = translateText(
      source,
      this.customDictionary,
    );
    if (matched) {
      this.titleRecord = { original: source, applied: translated };
      if (document.title !== translated) {
        this.isApplying = true;
        try {
          document.title = translated;
        } finally {
          this.isApplying = false;
        }
      }
    } else if (this.titleRecord && current === this.titleRecord.applied) {
      this.restoreDocumentTitle();
    }
  }

  private restoreDocumentTitle(): void {
    if (typeof document === "undefined" || !this.titleRecord) return;
    if (document.title === this.titleRecord.applied) {
      this.isApplying = true;
      try {
        document.title = this.titleRecord.original;
      } finally {
        this.isApplying = false;
      }
    }
    this.titleRecord = null;
  }
}

export const japaneseUiTranslator = new JapaneseUiTranslator();
