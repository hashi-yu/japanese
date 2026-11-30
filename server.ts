// japanese — BB UI 日本語化プラグインのバックエンドエントリ。
// 設定の定義と変更通知のみを担当し、実際の DOM 翻訳は app.tsx の contentScript が行う。
import type { BbPluginApi } from "@get-bb/plugin-sdk";
import { z } from "zod";

const customDictionarySchema = z.string().refine((raw) => {
  if (raw.trim() === "") return true;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return false;
    }
    return Object.values(parsed).every((value) => typeof value === "string");
  } catch {
    return false;
  }
}, 'JSON オブジェクト形式で指定してください（例: { "New thread": "新規スレッド" }）');

export default async function plugin(bb: BbPluginApi) {
  bb.log.info("loaded");

  const settings = bb.settings.define({
    enabled: {
      type: "boolean",
      label: "日本語化を有効にする",
      default: true,
    },
    collectUntranslated: {
      type: "boolean",
      label: "未翻訳の UI テキストを収集する",
      default: false,
    },
    customDictionary: {
      type: "string",
      label: "カスタム辞書 (JSON)",
      experimental_multiline: true,
      experimental_schema: customDictionarySchema,
      default: "{}",
    },
  });

  settings.onChange((next) => {
    bb.realtime.publish("settings-changed", {
      enabled: next.enabled,
      collectUntranslated: next.collectUntranslated,
      customDictionary: next.customDictionary,
    });
  });

  bb.onDispose(() => {
    bb.log.info("disposed");
  });
}
