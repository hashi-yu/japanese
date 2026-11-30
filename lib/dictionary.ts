import { SETTINGS_DICTIONARY } from "./settings-dictionary.ts";

/**
 * BB UI 日本語化辞書（バランス型）
 *
 * - UI 操作語は自然な日本語へ翻訳
 * - Git / 開発用語（Worktree, PR 等）は馴染みのある表記を維持
 * - プラグイン名・プロバイダー名などの固有名詞は英語のまま維持
 */

export interface PatternRule {
  readonly regex: RegExp;
  readonly replace: (...args: string[]) => string;
}

/**
 * 共通 UI・メイン画面・スレッド・コンポーザー・右パネルの完全一致辞書
 */
const CORE_DICTIONARY: Readonly<Record<string, string>> = {
  // === サイドバー・ナビゲーション ===
  "New thread": "新しいスレッド",
  "New Thread": "新しいスレッド",
  "Threads": "スレッド",
  "All threads": "すべてのスレッド",
  "Active": "アクティブ",
  "Archived": "アーカイブ済み",
  "Pinned": "ピン留め",
  "Unread": "未読",
  "Drafts": "下書き",
  "Inbox": "受信トレイ",
  "Projects": "プロジェクト",
  "Personal": "パーソナル",
  "No project": "プロジェクトなし",
  "All projects": "すべてのプロジェクト",
  "New project": "新しいプロジェクト",
  "Add project": "プロジェクトを追加",
  "No projects": "プロジェクトがありません",
  "No threads": "スレッドがありません",
  "No threads yet": "まだスレッドがありません",
  "No archived threads": "アーカイブ済みスレッドはありません",
  "Sections": "セクション",
  "New section": "新しいセクション",
  "Create section": "セクションを作成",
  "More": "その他",
  "Back to app": "アプリに戻る",
  "Home": "ホーム",
  "Browse": "ブラウズ",
  "Browse skills": "スキルを探す",
  "My skills": "マイスキル",
  "New bb skill": "新しい bb スキル",
  "New bb skill options": "新規スキルオプション",
  "Search skills": "スキルを検索",
  "Trending agent skills from": "注目のエージェントスキル（提供元:",
  ". Install one and every agent you use in bb can run it.":
    "）。インストールすると BB 内のすべてのエージェントから利用できます。",
  "Plugin Guide": "プラグインガイド",
  "Discover plugins for bb. Install one, or describe your own and build it from a prompt.":
    "BB 用のプラグインを探してインストールしたり、プロンプトから独自プラグインを作成できます。",
  "Search automations": "オートメーションを検索",
  "New automation options": "新規オートメーションオプション",
  "No automations installed.": "インストール済みのオートメーションはありません。",
  "Manage scheduled bb work across projects and folders. Automations run recurring or one-time tasks without manual prompting.":
    "プロジェクトやフォルダをまたいだ定期・単発の自動タスクを管理します。",
  "Search": "検索",
  "Search threads": "スレッドを検索",
  "Search...": "検索...",
  "Filter": "フィルター",
  "Filters": "フィルター",
  "Sort": "並び替え",
  "Sort by": "並び替え",
  "Group by": "グループ化",
  "Organize": "整理",
  "Expand": "展開",
  "Collapse": "折りたたむ",
  "Expand all": "すべて展開",
  "Collapse all": "すべて折りたたむ",
  "Show more": "もっと見る",
  "Show less": "折りたたむ",
  "View all": "すべて表示",
  "Hide": "非表示",
  "Show": "表示",
  "Toggle sidebar": "サイドバーを切り替え",
  "Open sidebar": "サイドバーを開く",
  "Close sidebar": "サイドバーを閉じる",
  "Customize": "カスタマイズ",
  "Customize actions": "アクションをカスタマイズ",
  "Customize sidebar": "サイドバーをカスタマイズ",
  "Layout": "レイアウト",
  "Rail": "レール",
  "Top list": "トップリスト",
  "Collapse Threads section": "スレッドセクションを折りたたむ",
  "New thread in Threads": "スレッド一覧に新しいスレッドを作成",
  "Threads actions": "スレッド一覧アクション",
  "Thread actions": "スレッドアクション",
  "Thread working": "スレッド実行中",

  // === スレッドアクション・メニュー ===
  "Open": "開く",
  "Open in split": "分割で開く",
  "Open in new tab": "新しいタブで開く",
  "Open in editor": "エディタで開く",
  "Open in Finder": "Finder で開く",
  "Open in Terminal": "ターミナルで開く",
  "Open externally": "外部アプリで開く",
  "Open with": "アプリで開く",
  "Open workspace in Finder": "Finder でワークスペースを開く",
  "Choose another app to open workspace": "別のアプリでワークスペースを開く",
  "Rename": "名前を変更",
  "Rename thread": "スレッド名を変更",
  "Pin": "ピン留め",
  "Pin thread": "スレッドをピン留め",
  "Unpin": "ピン留めを解除",
  "Unpin thread": "ピン留めを解除",
  "Mark as read": "既読にする",
  "Mark as unread": "未読にする",
  "Mark read": "既読にする",
  "Mark unread": "未読にする",
  "Archive": "アーカイブ",
  "Archive thread": "スレッドをアーカイブ",
  "Unarchive": "アーカイブを解除",
  "Unarchive thread": "アーカイブを解除",
  "Restore": "復元",
  "Delete": "削除",
  "Delete thread": "スレッドを削除",
  "Remove": "削除",
  "Duplicate": "複製",
  "Fork": "フォーク",
  "Fork thread": "スレッドをフォーク",
  "Move to section": "セクションへ移動",
  "Move to project": "プロジェクトへ移動",
  "Copy link": "リンクをコピー",
  "Copy thread link": "スレッドリンクをコピー",
  "Copy thread ID": "スレッド ID をコピー",
  "Copy path": "パスをコピー",
  "Copy message": "メッセージをコピー",
  "Reply in side chat": "サイドチャットで返信",
  "Message actions": "メッセージアクション",
  "Message metadata": "メッセージメタデータ",
  "Copy": "コピー",
  "Copied": "コピーしました",
  "Copied to clipboard": "クリップボードにコピーしました",
  "Share": "共有",
  "Export": "エクスポート",
  "Notifications": "通知",
  "All activity": "すべてのアクティビティ",
  "Muted": "ミュート",
  "Mute": "ミュート",
  "Unmute": "ミュート解除",
  "Stop": "停止",
  "Stop run": "実行を停止",
  "Cancel run": "実行をキャンセル",
  "Retry": "再試行",
  "Reload": "再読み込み",
  "Refresh": "更新",

  // === コンポーザー・チャット ===
  "Send": "送信",
  "Send message": "メッセージを送信",
  "Send options": "送信オプション",
  "Prompt actions": "プロンプトアクション",
  "Agent options": "エージェントオプション",
  "New thread in this environment": "この環境で新しいスレッドを作成",
  "Collapse prompt box": "プロンプト入力欄を折りたたむ",
  "Scroll to latest event": "最新のイベントへスクロール",
  "Thread table of contents": "スレッド目次",
  "Queue": "キューに追加",
  "Queue message": "キューに追加",
  "Steer": "割り込み送信",
  "Attach": "添付",
  "Attach file": "ファイルを添付",
  "Attach image": "画像を添付",
  "Upload": "アップロード",
  "Voice input": "音声入力",
  "Start voice input": "音声入力を開始",
  "Start recording": "録音を開始",
  "Stop recording": "録音を停止",
  "Ask anything.": "何でも聞いてください。",
  "Ask anything...": "何でも聞いてください...",
  "Enter a prompt or attach a file.": "プロンプトを入力するかファイルを添付してください。",
  "Ask for a follow-up. @ to mention files, folders, sections, or threads":
    "続けて質問を入力（@ でファイル・フォルダ・セクション・スレッドをメンション）",
  "Message...": "メッセージを入力...",
  "Type a message...": "メッセージを入力...",
  "Write a prompt...": "プロンプトを入力...",
  "What would you like to work on?": "何に取り組みますか？",
  "Follow up...": "続けて入力...",
  "Reply...": "返信を入力...",
  "Provider": "プロバイダー",
  "Model": "モデル",
  "Reasoning": "推論レベル",
  "Reasoning effort": "推論レベル",
  "Permissions": "権限",
  "Permission mode": "権限モード",
  "Mode: Default": "モード: デフォルト",
  "Project: No project": "プロジェクト: なし",
  "Environment": "環境",
  "Environments": "環境",
  "Host": "ホスト",
  "Hosts": "ホスト",
  "Machine": "マシン",
  "Machines": "マシン",
  "Local": "ローカル",
  "Remote": "リモート",
  "New environment": "新しい環境",
  "Existing environment": "既存の環境",
  "No environment": "環境なし",
  "Thinking": "思考中",
  "Thinking...": "思考中...",
  "Thought": "思考",
  "Worked for": "作業時間",
  "Live": "ライブ",
  "Browser preview": "ブラウザプレビュー",
  "Expand browser preview": "ブラウザプレビューを拡大",
  "Working": "実行中",
  "Working...": "実行中...",
  "Running": "実行中",
  "Running...": "実行中...",
  "Idle": "待機中",
  "Ready": "準備完了",
  "Waiting": "待機中",
  "Waiting for input": "入力待ち",
  "Pending": "保留中",
  "Completed": "完了",
  "Done": "完了",
  "Failed": "失敗",
  "Error": "エラー",
  "Warning": "警告",
  "Stopped": "停止",
  "Disconnected": "切断",
  "Connected": "接続済み",
  "Connecting": "接続中",
  "Connecting...": "接続中...",
  "Reconnecting": "再接続中",
  "Reconnecting...": "再接続中...",
  "Edit": "編集",
  "Edit message": "メッセージを編集",
  "Regenerate": "再生成",
  "Approve": "承認",
  "Allow": "許可",
  "Allow once": "今回のみ許可",
  "Allow always": "常に許可",
  "Deny": "拒否",
  "Reject": "拒否",
  "Submit": "送信",
  "Skip": "スキップ",
  "Continue": "続行",
  "Proceed": "進む",

  // === 右パネル・タブ・ツール ===
  "Info": "情報",
  "Details": "詳細",
  "Files": "ファイル",
  "File": "ファイル",
  "Changes": "変更",
  "Diff": "差分",
  "Diffs": "差分",
  "Terminal": "ターミナル",
  "New terminal": "新しいターミナル",
  "Browser": "ブラウザ",
  "Preview": "プレビュー",
  "Source": "ソース",
  "Code": "コード",
  "Logs": "ログ",
  "Output": "出力",
  "Console": "コンソール",
  "Tasks": "タスク",
  "History": "履歴",
  "Timeline": "タイムライン",
  "Related": "関連",
  "Parent thread": "親スレッド",
  "Child threads": "子スレッド",
  "Subagents": "サブエージェント",
  "Actions": "アクション",
  "New tab": "新しいタブ",
  "Close tab": "タブを閉じる",
  "Close pane": "ペインを閉じる",
  "Reopen closed tab": "閉じたタブを開く",
  "Toggle panel": "パネルを切り替え",
  "Close panel": "パネルを閉じる",
  "Open panel": "パネルを開く",
  "Show right panel": "右パネルを表示",
  "Hide right panel": "右パネルを非表示",
  "Split right": "右に分割",
  "Split down": "下に分割",
  "Maximize": "最大化",
  "Minimize": "最小化",
  "No files changed": "変更されたファイルはありません",
  "No changes": "変更はありません",
  "Working tree clean": "変更はありません",
  "Staged": "ステージ済み",
  "Unstaged": "未ステージ",
  "Untracked": "未追跡",
  "Modified": "変更",
  "Added": "追加",
  "Deleted": "削除済み",
  "Renamed": "名前変更",
  "Viewed": "確認済み",
  "Mark as viewed": "確認済みにする",
  "Unified": "統合表示",
  "Split": "分割表示",
  "Wrap lines": "折り返し",

  // === Git / GitHub PR ===
  "Branch": "ブランチ",
  "Branches": "ブランチ",
  "Switch branch": "ブランチを切り替え",
  "New branch": "新しいブランチ",
  "Create branch": "ブランチを作成",
  "Commit": "コミット",
  "Commit changes": "変更をコミット",
  "Commit message": "コミットメッセージ",
  "Push": "プッシュ",
  "Pull": "プル",
  "Fetch": "フェッチ",
  "Merge": "マージ",
  "Rebase": "リベース",
  "Stash": "スタッシュ",
  "Discard": "破棄",
  "Discard changes": "変更を破棄",
  "Stage": "ステージ",
  "Stage all": "すべてステージ",
  "Unstage": "ステージ解除",
  "Unstage all": "すべてステージ解除",
  "Pull request": "プルリクエスト",
  "Pull requests": "プルリクエスト",
  "Create pull request": "プルリクエストを作成",
  "Open pull request": "プルリクエストを開く",
  "Open on GitHub": "GitHub で開く",
  "Draft": "ドラフト",
  "Mark as ready": "レビュー準備完了にする",
  "Convert to draft": "ドラフトに変換",
  "Checks": "チェック",
  "Reviewers": "レビュアー",

  // === 設定・プラグイン・スキル・オートメーション（ナビゲーション見出し等） ===
  "Settings": "設定",
  "General": "一般",
  "Appearance": "外観",
  "Theme": "テーマ",
  "Themes": "テーマ",
  "Light": "ライト",
  "Dark": "ダーク",
  "System": "システム",
  "Font": "フォント",
  "Font size": "フォントサイズ",
  "Sidebar": "サイドバー",
  "Editor": "エディタ",
  "Keyboard shortcuts": "キーボードショートカット",
  "Shortcuts": "ショートカット",
  "Keybindings": "キーバインド",
  "Account": "アカウント",
  "Profile": "プロフィール",
  "Sign in": "サインイン",
  "Sign out": "サインアウト",
  "Log in": "ログイン",
  "Log out": "ログアウト",
  "Plugins": "プラグイン",
  "Installed": "インストール済み",
  "Installed plugins": "インストール済みプラグイン",
  "Marketplace": "マーケットプレイス",
  "Community": "コミュニティ",
  "Browse plugins": "プラグインを探す",
  "Install": "インストール",
  "Install plugin": "プラグインをインストール",
  "Uninstall": "アンインストール",
  "Uninstall plugin": "プラグインをアンインストール",
  "Enable": "有効化",
  "Enabled": "有効",
  "Disable": "無効化",
  "Disabled": "無効",
  "Update": "更新",
  "Update available": "アップデートあり",
  "Check for updates": "アップデートを確認",
  "Up to date": "最新です",
  "Configure": "設定",
  "Configuration": "設定",
  "Needs configuration": "設定が必要",
  "Degraded": "一部機能低下",
  "Skills": "スキル",
  "Global skills": "グローバルスキル",
  "Project skills": "プロジェクトスキル",
  "Plugin skills": "プラグインスキル",
  "Automations": "オートメーション",
  "New automation": "新しいオートメーション",
  "Schedule": "スケジュール",
  "Schedules": "スケジュール",
  "Prompt library": "プロンプトライブラリ",
  "Prompts": "プロンプト",
  "Starred": "スター付き",
  "Recent": "最近",
  "Remote access": "リモートアクセス",
  "Connections": "接続",
  "Connect": "接続",
  "Disconnect": "切断",
  "File openers": "ファイルオープナー",
  "Providers": "プロバイダー",
  "Models": "モデル",
  "Voice": "音声",
  "Privacy": "プライバシー",
  "Security": "セキュリティ",
  "Advanced": "詳細設定",
  "Experimental": "実験的機能",
  "Diagnostics": "診断",
  "About": "このアプリについて",
  "Version": "バージョン",
  "Documentation": "ドキュメント",
  "Help": "ヘルプ",
  "Feedback": "フィードバック",
  "Report a bug": "バグを報告",

  // === ダイアログ・共通ボタン・フォーム ===
  "Save": "保存",
  "Save changes": "変更を保存",
  "Saved": "保存しました",
  "Saving...": "保存中...",
  "Cancel": "キャンセル",
  "Close": "閉じる",
  "Confirm": "確認",
  "Apply": "適用",
  "Reset": "リセット",
  "Reset to defaults": "デフォルトに戻す",
  "Clear": "クリア",
  "Clear all": "すべてクリア",
  "Add": "追加",
  "Create": "作成",
  "New": "新規",
  "Back": "戻る",
  "Next": "次へ",
  "Previous": "前へ",
  "Finish": "完了",
  "OK": "OK",
  "Yes": "はい",
  "No": "いいえ",
  "On": "オン",
  "Off": "オフ",
  "Auto": "自動",
  "Default": "デフォルト",
  "Custom": "カスタム",
  "None": "なし",
  "All": "すべて",
  "Select": "選択",
  "Select all": "すべて選択",
  "Deselect all": "選択を解除",
  "Selected": "選択済み",
  "Loading": "読み込み中",
  "Loading...": "読み込み中...",
  "No results": "結果がありません",
  "No results found": "一致する結果がありません",
  "No items": "項目がありません",
  "Empty": "空",
  "Optional": "任意",
  "Required": "必須",
  "Name": "名前",
  "Title": "タイトル",
  "Description": "説明",
  "Path": "パス",
  "Directory": "ディレクトリ",
  "Status": "ステータス",
  "Type": "種類",
  "Created": "作成日時",
  "Updated": "更新日時",
  "Last updated": "最終更新",
  "Actions menu": "アクションメニュー",
  "Command palette": "コマンドパレット",
  "Type a command or search...": "コマンドを入力または検索...",
  "Are you sure?": "本当によろしいですか？",
  "This action cannot be undone.": "この操作は取り消せません。",
  "Undo": "元に戻す",
  "Redo": "やり直す",
  "Just now": "たった今",
  "Today": "今日",
  "Yesterday": "昨日",
  "This week": "今週",
  "Older": "それ以前",
  "To pick up a draggable item, press the space bar. While dragging, use the arrow keys to move the item. Press space again to drop the item in its new position, or press escape to cancel.":
    "ドラッグ可能な項目を持ち上げるにはスペースキーを押します。矢印キーで移動し、もう一度スペースキーで配置、Escape キーでキャンセルします。",
};

export function normalizeLookupKey(text: string): string {
  return text
    .replace(/\u2026/g, "...")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function buildNormalizedDictionary(): {
  exact: Record<string, string>;
  lower: Record<string, string>;
} {
  const exact: Record<string, string> = {};
  const lower: Record<string, string> = {};
  const merged = { ...CORE_DICTIONARY, ...SETTINGS_DICTIONARY };
  for (const [k, v] of Object.entries(merged)) {
    const nk = normalizeLookupKey(k);
    exact[nk] = v;
    if (nk.length >= 4) {
      lower[nk.toLowerCase()] = v;
    }
  }
  return { exact, lower };
}

const BUILT_IN = buildNormalizedDictionary();

export const EXACT_DICTIONARY: Readonly<Record<string, string>> = BUILT_IN.exact;
const LOWER_DICTIONARY: Readonly<Record<string, string>> = BUILT_IN.lower;

/**
 * 動的メッセージ用の正規表現パターン辞書
 */
export const PATTERN_RULES: readonly PatternRule[] = [
  // ページタイトル ("Browse · Skills" など)
  { regex: /^Browse\s*·\s*Skills$/, replace: () => "ブラウズ · スキル" },
  { regex: /^Browse\s*·\s*Plugins$/, replace: () => "ブラウズ · プラグイン" },
  { regex: /^Installed\s*·\s*Automations$/, replace: () => "インストール済み · オートメーション" },

  // ショートカット付き aria-label
  { regex: /^New thread \((.+)\)$/, replace: (_, keys) => `新しいスレッド (${keys})` },
  { regex: /^Settings \((.+)\)$/, replace: (_, keys) => `設定 (${keys})` },
  { regex: /^Toggle sidebar \((.+)\)$/i, replace: (_, keys) => `サイドバーを切り替え (${keys})` },
  { regex: /^Show right panel \((.+)\)$/, replace: (_, keys) => `右パネルを表示 (${keys})` },
  { regex: /^Hide right panel \((.+)\)$/, replace: (_, keys) => `右パネルを非表示 (${keys})` },
  { regex: /^Provider, model and reasoning \((.+)\)$/, replace: (_, keys) => `プロバイダー・モデル・推論レベル (${keys})` },
  { regex: /^Open workspace in (.+) \((.+)\)$/, replace: (_, app, keys) => `${app} でワークスペースを開く (${keys})` },
  { regex: /^Notifications\s+(.+)$/, replace: (_, keys) => `通知 (${keys})` },

  // 相対時間・期間
  { regex: /^(\d+)\s*s(?:ec(?:ond)?s?)?\s+ago$/i, replace: (_, n) => `${n}秒前` },
  { regex: /^(\d+)\s*m(?:in(?:ute)?s?)?\s+ago$/i, replace: (_, n) => `${n}分前` },
  { regex: /^(\d+)\s*h(?:our)?s?\s+ago$/i, replace: (_, n) => `${n}時間前` },
  { regex: /^(\d+)\s*d(?:ay)?s?\s+ago$/i, replace: (_, n) => `${n}日前` },
  { regex: /^(\d+)\s*w(?:eek)?s?\s+ago$/i, replace: (_, n) => `${n}週間前` },
  { regex: /^(\d+)\s*mo(?:nth)?s?\s+ago$/i, replace: (_, n) => `${n}ヶ月前` },
  { regex: /^(\d+)\s*y(?:ear)?s?\s+ago$/i, replace: (_, n) => `${n}年前` },
  { regex: /^(\d+)\s+minutes?$/i, replace: (_, n) => `${n}分` },
  { regex: /^(\d+)\s+hours?$/i, replace: (_, n) => `${n}時間` },
  { regex: /^(\d+)\s+days?$/i, replace: (_, n) => `${n}日` },
  { regex: /^Updated\s+(.+)$/, replace: (_, rest) => `更新: ${translateFragment(rest)}` },
  { regex: /^Refreshed\s+(.+)$/, replace: (_, ts) => `最終更新: ${translateFragment(ts)}` },
  { regex: /^Resets in (\d+) hr (\d+) min$/, replace: (_, h, m) => `リセットまで ${h}時間${m}分` },
  { regex: /^Resets in (\d+) hr$/, replace: (_, h) => `リセットまで ${h}時間` },
  { regex: /^Resets in (\d+) min$/, replace: (_, m) => `リセットまで ${m}分` },

  // 使用率・数値カウント
  { regex: /^([\d.]+)%\s+used$/, replace: (_, pct) => `${pct}% 使用済み` },
  { regex: /^Context window (\d+)% used$/, replace: (_, pct) => `コンテキストウィンドウ ${pct}% 使用` },
  { regex: /^(\d+)\s+updates?\s+available$/i, replace: (_, n) => `${n}件のアップデートあり` },
  { regex: /^(\d+)\s+files?\s+changed$/i, replace: (_, n) => `${n}件のファイルを変更` },
  { regex: /^(\d+)\s+changed\s+files?$/i, replace: (_, n) => `変更ファイル ${n}件` },
  { regex: /^(\d+)\s+threads?$/i, replace: (_, n) => `${n}件のスレッド` },
  { regex: /^(\d+)\s+projects?$/i, replace: (_, n) => `${n}件のプロジェクト` },
  { regex: /^(\d+)\s+of\s+(\d+)\s+machines?$/i, replace: (_, a, b) => `${b}台中 ${a}台のマシン` },
  { regex: /^(\d+)\s+processors?$/i, replace: (_, n) => `${n} プロセッサ` },
  { regex: /^Auto \((\d+)\)$/, replace: (_, n) => `自動 (${n})` },
  { regex: /^(\d+)\s+selected$/i, replace: (_, n) => `${n}件を選択中` },
  { regex: /^(\d+)\s+results?$/i, replace: (_, n) => `${n}件の結果` },
  { regex: /^(\d+)\s+plugins?$/i, replace: (_, n) => `${n}件のプラグイン` },
  { regex: /^(\d+)\s+skills?$/i, replace: (_, n) => `${n}件のスキル` },
  { regex: /^(\d+)\s+open\s+tasks?$/i, replace: (_, n) => `${n}件の未完了タスク` },
  { regex: /^(\d+)\s+of\s+(\d+)\s+done$/i, replace: (_, a, b) => `${b}件中 ${a}件完了` },
  { regex: /^(\d+)\s+other\s+machines?\s+(?:has|have)\s+nothing\s+to\s+update$/i, replace: (_, n) => `他の ${n} 台のマシンには更新がありません` },
  { regex: /^Update all (\d+) CLI tools?$/i, replace: (_, n) => `${n} 個の CLI ツールをすべて更新` },
  { regex: /^Changelog for bb (.+)$/, replace: (_, ver) => `bb ${ver} の変更履歴` },
  { regex: /^· (\d+) viewing remotely$/, replace: (_, n) => `· ${n}人がリモート閲覧中` },

  // ファイル設定 (/settings/files)
  { regex: /^(\.[a-z0-9_+-]+)\s+files$/i, replace: (_, ext) => `${ext} ファイル` },
  { regex: /^Default opener for (\.[a-z0-9_+-]+) files$/i, replace: (_, ext) => `${ext} ファイルのデフォルトオープナー` },

  // キーボード設定 (/settings/keyboard) の連番・動的 aria-label
  { regex: /^Open thread (\d+)$/, replace: (_, n) => `スレッド ${n} を開く` },
  { regex: /^Open visible sidebar thread (\d+)\.$/, replace: (_, n) => `サイドバー上の ${n} 番目のスレッドを開きます。` },
  { regex: /^Focus chat pane (\d+)$/, replace: (_, n) => `チャットペイン ${n} にフォーカス` },
  { regex: /^Focus chat pane (\d+) in reading order\.$/, replace: (_, n) => `読み順で ${n} 番目のチャットペインにフォーカスします。` },
  { regex: /^Choose answer (\d+)$/, replace: (_, n) => `回答 ${n} を選択` },
  { regex: /^Choose visible answer (\d+) when bb asks a question\.$/, replace: (_, n) => `BB の質問カードで回答 ${n} を選択します。` },
  { regex: /^Monaco: fold level (\d+)$/, replace: (_, n) => `Monaco: レベル ${n} を折りたたむ` },
  { regex: /^Plugin: (.+)$/, replace: (_, id) => `プラグイン: ${id}` },
  { regex: /^Default shortcuts? for (.+)$/, replace: (_, name) => `${name} のデフォルトショートカット` },
  { regex: /^Record shortcut for (.+), current shortcut (.+)$/, replace: (_, name, cur) => `${name} のショートカットを登録（現在: ${cur === "unassigned" ? "未割り当て" : cur}）` },
  { regex: /^Clear shortcut for (.+)$/, replace: (_, name) => `${name} のショートカットを解除` },
  { regex: /^Reset shortcut for (.+)$/, replace: (_, name) => `${name} のショートカットをリセット` },

  // 一般設定・プロバイダー・プラグイン一覧・マシン等の動的メッセージ
  {
    regex: /^Already installed for use outside bb at (.+), with the bb machine on this computer\.$/,
    replace: (_, p) => `このコンピュータの bb マシンで外部利用向けにインストール済みです（${p}）。`,
  },
  { regex: /^Collapse finished (.+) turns$/, replace: (_, provider) => `${provider} の完了ターンを折りたたむ` },
  { regex: /^(.+) plugin details$/, replace: (_, name) => `${name} のプラグイン詳細` },
  { regex: /^Enable ([a-z0-9_-]+)$/i, replace: (_, id) => `${id} を有効化` },
  { regex: /^Disable ([a-z0-9_-]+)$/i, replace: (_, id) => `${id} を無効化` },
  { regex: /^Refresh (.+)$/, replace: (_, name) => `${name} を更新` },
  { regex: /^Reorder (.+)$/, replace: (_, name) => `${name} の順序を変更` },
  { regex: /^Actions for (.+)$/, replace: (_, name) => `${name} のアクション` },
  { regex: /^(.+) actions$/, replace: (_, name) => `${name} のアクション` },
  { regex: /^Automatic (.+) value$/, replace: (_, name) => `自動 ${name} の値` },
  { regex: /^Open (.+) settings$/, replace: (_, name) => `${name} の設定を開く` },
  { regex: /^Show (.+) in footer$/, replace: (_, name) => `フッターに ${name} を表示` },
  { regex: /^Copy share URL for port (\d+)$/, replace: (_, port) => `ポート ${port} の共有 URL をコピー` },
  { regex: /^(.+) thread limit$/, replace: (_, host) => `${host} のスレッド上限` },
  { regex: /^Worked for \((.+)\)$/, replace: (_, dur) => `作業時間 (${dur})` },
  { regex: /^Thought \((.+)\)$/, replace: (_, dur) => `思考 (${dur})` },

  // 検索・フィルター系
  { regex: /^Search\s+(.+)\.\.\.$/, replace: (_, target) => `${target} を検索...` },
  { regex: /^Filter\s+(.+)\.\.\.$/, replace: (_, target) => `${target} を絞り込み...` },

  // 確認ダイアログ系
  { regex: /^Delete\s+"(.+)"\?$/, replace: (_, name) => `「${name}」を削除しますか？` },
  { regex: /^Archive\s+"(.+)"\?$/, replace: (_, name) => `「${name}」をアーカイブしますか？` },
  { regex: /^Remove\s+"(.+)"\?$/, replace: (_, name) => `「${name}」を削除しますか？` },
  { regex: /^Open\s+with\s+(.+)$/, replace: (_, app) => `${app} で開く` },
];

/** パターンのキャプチャ部分（"3m ago" など）を標準辞書で訳す */
function translateFragment(fragment: string): string {
  return translateText(fragment).translated;
}

export function parseCustomDictionary(raw: string): Record<string, string> {
  if (!raw || raw.trim() === "") return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return {};
    }
    const result: Record<string, string> = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (typeof value === "string") {
        const normalizedKey = normalizeLookupKey(key);
        if (normalizedKey.length > 0 && value.length > 0) {
          result[normalizedKey] = value;
        }
      }
    }
    return result;
  } catch {
    return {};
  }
}

export interface TranslationResult {
  translated: string;
  matched: boolean;
}

/**
 * 元のテキスト（前後空白を含む）を翻訳する。
 * 辞書に一致しない場合は元のテキストをそのまま返す。
 */
export function translateText(
  original: string,
  customDictionary: Readonly<Record<string, string>> = {},
): TranslationResult {
  const leadingMatch = original.match(/^\s*/);
  const trailingMatch = original.match(/\s*$/);
  const leading = leadingMatch ? leadingMatch[0] : "";
  const trailing = trailingMatch ? trailingMatch[0] : "";
  const normalized = normalizeLookupKey(original);

  if (normalized.length === 0) {
    return { translated: original, matched: false };
  }

  // 1. カスタム辞書（最優先）
  const customHit = customDictionary[normalized];
  if (customHit !== undefined) {
    return { translated: `${leading}${customHit}${trailing}`, matched: true };
  }

  // 2. 標準完全一致辞書
  const exactHit = EXACT_DICTIONARY[normalized];
  if (exactHit !== undefined) {
    return { translated: `${leading}${exactHit}${trailing}`, matched: true };
  }

  // 3. 大文字小文字を無視したフォールバック（4文字以上・大文字を含む UI 表記のみ）
  //    すべて小文字の語はユーザー入力やコード由来であることが多いため対象外
  if (normalized.length >= 4 && /[A-Z]/.test(normalized)) {
    const lowerHit = LOWER_DICTIONARY[normalized.toLowerCase()];
    if (lowerHit !== undefined) {
      return { translated: `${leading}${lowerHit}${trailing}`, matched: true };
    }
  }

  // 4. パターン辞書
  for (const rule of PATTERN_RULES) {
    if (rule.regex.test(normalized)) {
      const replaced = normalized.replace(rule.regex, rule.replace);
      if (replaced !== normalized) {
        return { translated: `${leading}${replaced}${trailing}`, matched: true };
      }
    }
  }

  return { translated: original, matched: false };
}
