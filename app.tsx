// japanese — BB UI 日本語化プラグインのフロントエンドエントリ。
import { useEffect, useState } from "react";
import {
  definePluginApp,
  experimental_copyToClipboard,
  useRealtime,
  useSettings,
} from "@get-bb/plugin-sdk/app";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  japaneseUiTranslator,
  type TranslatorSnapshot,
} from "@/lib/translator";

function readBoolean(value: unknown, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function readString(value: unknown, fallback: string): string {
  return typeof value === "string" ? value : fallback;
}

/**
 * 設定画面や CLI (`bb plugin config`) での変更を
 * contentScript 側の DOM 翻訳エンジンへリアルタイム反映する非表示オーバーレイ。
 */
function SettingsSyncOverlay() {
  const { values, isLoading } = useSettings();

  useEffect(() => {
    if (isLoading || !values) return;
    japaneseUiTranslator.updateConfig({
      enabled: readBoolean(values.enabled, true),
      collectUntranslated: readBoolean(values.collectUntranslated, false),
      customDictionaryRaw: readString(values.customDictionary, "{}"),
    });
  }, [
    isLoading,
    values,
  ]);

  useRealtime("settings-changed", (payload) => {
    if (typeof payload !== "object" || payload === null) return;
    const data = payload as Record<string, unknown>;
    japaneseUiTranslator.updateConfig({
      enabled: readBoolean(data.enabled, true),
      collectUntranslated: readBoolean(data.collectUntranslated, false),
      customDictionaryRaw: readString(data.customDictionary, "{}"),
    });
  });

  return null;
}

function useTranslatorSnapshot(): TranslatorSnapshot {
  const [snapshot, setSnapshot] = useState<TranslatorSnapshot>(() =>
    japaneseUiTranslator.getSnapshot(),
  );

  useEffect(() => {
    setSnapshot(japaneseUiTranslator.getSnapshot());
    return japaneseUiTranslator.subscribe(() => {
      setSnapshot(japaneseUiTranslator.getSnapshot());
    });
  }, []);

  return snapshot;
}

function JapaneseSettingsSection() {
  const snapshot = useTranslatorSnapshot();

  const copyUntranslatedAsJson = async () => {
    if (snapshot.untranslated.length === 0) return;
    const template: Record<string, string> = {};
    for (const key of snapshot.untranslated) {
      template[key] = "";
    }
    const ok = await experimental_copyToClipboard({
      text: JSON.stringify(template, null, 2),
    });
    if (ok) {
      toast.success("未翻訳テキストの JSON テンプレートをコピーしました");
    } else {
      toast.error("クリップボードへのコピーに失敗しました");
    }
  };

  return (
    <div data-japanese-ui-ignore="true" className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-lg border border-border bg-card p-3">
          <div className="text-xs text-muted-foreground">ステータス</div>
          <div className="mt-1 text-sm font-medium">
            {snapshot.mounted && snapshot.enabled ? "有効" : "停止中"}
          </div>
        </div>
        <div className="rounded-lg border border-border bg-card p-3">
          <div className="text-xs text-muted-foreground">標準辞書</div>
          <div className="mt-1 text-sm font-medium">
            {snapshot.builtInExactCount}語 + {snapshot.builtInPatternCount}
            パターン
          </div>
        </div>
        <div className="rounded-lg border border-border bg-card p-3">
          <div className="text-xs text-muted-foreground">カスタム辞書</div>
          <div className="mt-1 text-sm font-medium">
            {snapshot.customCount}語
          </div>
        </div>
        <div className="rounded-lg border border-border bg-card p-3">
          <div className="text-xs text-muted-foreground">累計置換数</div>
          <div className="mt-1 text-sm font-medium">
            {snapshot.translatedTextCount + snapshot.translatedAttrCount}件
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-sm font-medium">
              未翻訳の UI テキスト ({snapshot.untranslated.length}件)
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              上の「未翻訳の UI テキストを収集する」をオンにすると、辞書にない
              UI 文言をここに記録します。コピーして「カスタム辞書
              (JSON)」に貼り付けて使えます。
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={snapshot.untranslated.length === 0}
              onClick={copyUntranslatedAsJson}
            >
              <Icon name="Copy" className="size-3.5" />
              JSON をコピー
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={snapshot.untranslated.length === 0}
              onClick={() => japaneseUiTranslator.clearUntranslated()}
            >
              <Icon name="Trash2" className="size-3.5" />
              クリア
            </Button>
          </div>
        </div>

        {snapshot.untranslated.length === 0 ? (
          <div className="rounded-md border border-dashed border-border px-3 py-4 text-center text-xs text-muted-foreground">
            {snapshot.collectUntranslated
              ? "まだ未翻訳の UI テキストは記録されていません。他の画面やメニューを開くとここに集まります。"
              : "収集モードはオフです。"}
          </div>
        ) : (
          <ul className="max-h-60 overflow-y-auto divide-y divide-border rounded-md border border-border bg-background px-3 py-1 font-mono text-xs">
            {snapshot.untranslated.map((item) => (
              <li key={item} className="py-1.5 break-all">
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default definePluginApp((app) => {
  app.contentScripts.register({
    id: "japanese-ui-translator",
    mount({ signal }) {
      return japaneseUiTranslator.mount(signal);
    },
  });

  app.slots.experimental_appOverlay({
    id: "settings-sync",
    component: SettingsSyncOverlay,
  });

  app.slots.settingsSection({
    id: "status",
    title: "翻訳ステータス・未翻訳テキスト",
    description:
      "辞書の適用状況の確認や、未翻訳の UI 文言を収集してカスタム辞書を作成する補助ツールです。",
    component: JapaneseSettingsSection,
  });
});
