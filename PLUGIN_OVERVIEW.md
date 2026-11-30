## できること

BB のサイドバー・ヘッダー・コンポーザー・メニュー・ツールチップ・キーボードショートカット・各種設定画面を日本語化します。ブランチや Worktree、プルリクエストなどの開発用語は馴染みのある表現を採用し、プラグイン名やプロバイダー名はドキュメントや CLI と一致するよう英語のまま維持します。

## 仕組み

- **内蔵辞書と動的パターン**: 900 語以上の完全一致辞書と 80 以上の正規表現パターンにより、相対時間・件数・ファイル拡張子・使用率・ショートカット表示までリアルタイムに翻訳します。
- **安全な除外設計**: チャット本文・Markdown・コードブロック・差分・ターミナル・エディタの中身は翻訳対象から除外し、会話やソースコードに影響しません。
- **即時切り替えと復元**: 設定画面からオフにすると、サーバーを再起動せずに元の英語テキスト・属性・ウィンドウタイトルへ復元します。

## 設定とカスタマイズ

**設定 → プラグイン → Japanese** からいつでも調整できます。

- **日本語化を有効にする**: 開いているウィンドウ全体で日本語化のオン / オフを即時切り替えられます。
- **カスタム辞書 (JSON)**: 独自の英語→日本語の対訳を追加・上書きできます。
- **未翻訳の UI テキストを収集する**: 辞書に未登録の UI 文言を自動記録し、1 クリックで JSON テンプレートとしてコピーできます。

## 動作要件とプライバシー

内蔵のローカル辞書のみで完結して動作します。外部の翻訳 API・API キー・ネットワーク通信は一切不要です。

---

## English Overview

Translates BB's interface into Japanese across the sidebar, thread headers, composer, menus, tooltips, keyboard shortcuts, and all settings pages. Plugin names, provider names, chat transcripts, code blocks, diffs, terminals, and editor contents remain untouched.

- **Local dictionary & patterns**: Ships with 900+ exact UI phrases and 80+ dynamic pattern rules for timestamps, counts, file-type rows, usage percentages, and shortcut labels.
- **Customizable**: Open **Settings → Plugins → Japanese** to toggle Japanese UI on/off with full DOM restoration, override translations with a custom JSON dictionary, or collect untranslated UI labels as a JSON template.
- **Offline & private**: Runs entirely locally with no external translation API, API key, or network requests.
