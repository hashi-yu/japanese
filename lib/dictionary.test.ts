import assert from "node:assert/strict";
import test from "node:test";
import {
  normalizeLookupKey,
  parseCustomDictionary,
  translateText,
} from "./dictionary";
import { isCandidateUntranslatedUiText } from "./translator";

test("完全一致辞書で UI 文言を翻訳し、前後の空白を保持する", () => {
  assert.deepEqual(translateText("New thread"), {
    translated: "新しいスレッド",
    matched: true,
  });
  assert.deepEqual(translateText("  Settings \n "), {
    translated: "  設定 \n ",
    matched: true,
  });
});

test("パターン辞書で動的メッセージを翻訳する", () => {
  assert.deepEqual(translateText("3 files changed"), {
    translated: "3件のファイルが変更",
    matched: true,
  });
  assert.deepEqual(translateText("12m ago"), {
    translated: "12分前",
    matched: true,
  });
  assert.deepEqual(translateText('Delete "my-thread"?'), {
    translated: "「my-thread」を削除しますか？",
    matched: true,
  });
});

test("カスタム辞書が標準辞書より優先される", () => {
  const custom = parseCustomDictionary(
    JSON.stringify({
      "New thread": "新規チャット",
      "Custom Button": "カスタムボタン",
    }),
  );
  assert.deepEqual(translateText("New thread", custom), {
    translated: "新規チャット",
    matched: true,
  });
  assert.deepEqual(translateText("Custom Button", custom), {
    translated: "カスタムボタン",
    matched: true,
  });
});

test("辞書にない一般テキストや日本語は変更しない", () => {
  assert.deepEqual(translateText("Hello world from user chat"), {
    translated: "Hello world from user chat",
    matched: false,
  });
  assert.deepEqual(translateText("すでに日本語"), {
    translated: "すでに日本語",
    matched: false,
  });
});

test("設定画面・大文字小文字揺れ・三点リーダー・スマートクォートを正しく翻訳する", () => {
  assert.deepEqual(translateText("Toggle Sidebar"), {
    translated: "サイドバーを切り替え",
    matched: true,
  });
  assert.deepEqual(translateText("Search archived threads…"), {
    translated: "アーカイブ済みスレッドを検索...",
    matched: true,
  });
  assert.deepEqual(translateText("on the bb server’s machine."), {
    translated: "（BB サーバーマシン上のパス）を指定できます。",
    matched: true,
  });
  assert.deepEqual(translateText(".tsx files"), {
    translated: ".tsx ファイル",
    matched: true,
  });
  assert.deepEqual(translateText("Resets in 1 hr 46 min"), {
    translated: "リセットまで 1時間46分",
    matched: true,
  });
  assert.deepEqual(translateText("14% used"), {
    translated: "14% 使用済み",
    matched: true,
  });
});

test("プラグイン名は翻訳対象にしない", () => {
  assert.equal(translateText("Push notifications").matched, false);
  assert.equal(translateText("Keep Awake").matched, false);
  assert.equal(translateText("Provider usage").matched, false);
  assert.equal(translateText("Claude Code provider").matched, false);
});

test("未翻訳候補フィルタは URL やコード・日本語を除外する", () => {
  assert.equal(isCandidateUntranslatedUiText("Workspace settings"), true);
  assert.equal(isCandidateUntranslatedUiText("すでに日本語"), false);
  assert.equal(isCandidateUntranslatedUiText("https://getbb.app"), false);
  assert.equal(isCandidateUntranslatedUiText("thr_abc123"), false);
  assert.equal(isCandidateUntranslatedUiText("a1b2c3d4e5"), false);
  assert.equal(normalizeLookupKey("  foo   bar  "), "foo bar");
});
