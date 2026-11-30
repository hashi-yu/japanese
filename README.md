# Japanese

[BB](https://getbb.app) の UI を日本語化するプラグインです。サイドバー・設定画面・メニュー・ツールチップ・キーボードショートカットなどを日本語で表示しつつ、プラグイン名・プロバイダー名・チャット本文・コードはそのまま維持します。

*A Japanese UI localization plugin for [BB](https://getbb.app). Translates menus, sidebars, tooltips, shortcuts, and settings into Japanese while keeping plugin names, provider names, chat transcripts, and code untouched.*

![Settings](screenshots/settings-general.png)

## インストール / Installation

BB のマーケットプレイス（**プラグイン → ブラウズ**）から **Japanese** をインストールするか、CLI で直接インストールできます。

```bash
bb plugin install https://github.com/hashi-yu/japanese
```

## 特徴 / Features

- **オフライン・即時動作**: 内蔵のローカル辞書とパターンルールのみで動作し、外部の翻訳 API や API キーは不要です。
- **プラグイン名・会話内容を保護**: プラグイン名・プロバイダー名・チャット本文・Markdown・コード・差分・ターミナル・エディタの中身は翻訳対象から除外します。
- **いつでも元に戻せる**: 設定からオフにすると、書き換えた UI テキストを元の英語に復元します。
- **カスタム辞書対応**: 好みの訳語を追加・上書きできます。
- **未翻訳テキスト収集モード**: 辞書にない UI 文言を一覧で収集し、JSON テンプレートとしてコピーできます。

## 設定 / Settings

BB の **設定 → プラグイン → Japanese** から変更できます。

- **日本語化を有効にする**: 日本語化のオン / オフを切り替えます（デフォルト: オン）
- **未翻訳の UI テキストを収集する**: 未登録の UI 文言を記録し、設定画面から JSON でコピーできるようにします（デフォルト: オフ）
- **カスタム辞書 (JSON)**: 独自の英語→日本語の対訳を指定します

```json
{
  "New thread": "新規スレッド",
  "Settings": "環境設定"
}
```

特定の標準訳を使わずに英語のまま表示したいときは、同じ英語を値に指定します。

```json
{
  "Diff": "Diff"
}
```

収集した未翻訳テキストはブラウザの `localStorage` に保存され、リロードしても残ります。「クリア」で消去できます。

## 開発 / Development

```bash
npm install
npm test           # 辞書のユニットテスト
npm run typecheck  # 型チェック
bb plugin build
bb plugin install .
```

訳語を追加するときは [GLOSSARY.md](GLOSSARY.md) の表記ルールに従ってください。変更履歴は [CHANGELOG.md](CHANGELOG.md) にあります。

## ライセンス / License

[MIT](LICENSE)

アイコンとロゴには [M PLUS Rounded 1c](https://fonts.google.com/specimen/M+PLUS+Rounded+1c)（SIL Open Font License 1.1）の字形を使っています。
