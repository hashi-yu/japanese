/**
 * BB 設定画面・キーボードショートカット・組み込みプラグイン設定の対訳辞書
 *
 * 注意: プラグイン名・プロバイダー名などの固有名詞は翻訳せず英語のまま維持する。
 */

export const SETTINGS_DICTIONARY: Readonly<Record<string, string>> = {
  // === 設定サイドバー・見出し ===
  "AI services": "AI サービス",
  "Keyboard": "キーボード",
  "Mobile": "モバイル",
  "Mobile apps": "モバイルアプリ",
  "Environment variables": "環境変数",
  "Updates": "アップデート",
  "Plugin marketplaces": "プラグインマーケットプレイス",
  "Experiments": "実験的機能",
  "Archived threads": "アーカイブ済みスレッド",
  "Plugin details": "プラグイン詳細",
  "Search settings": "設定を検索",
  "Sidebar navigation": "サイドバーナビゲーション",
  "More footer actions": "その他のフッターアクション",
  "Go back": "戻る",
  "Go forward": "進む",

  // === 一般設定 (/settings) ===
  "Threads & editing": "スレッドと編集",
  "Navigate to threads on creation": "スレッド作成時に自動で移動",
  "Default thread followup behavior": "スレッド実行中の Enter 動作",
  "What Enter does in the prompt box while the thread runs.":
    "スレッド実行中にプロンプト入力欄で Enter を押したときの動作を設定します。",
  "Thread archive confirmation": "スレッドアーカイブ時の確認",
  "Ask before archiving a thread with unarchived child threads.":
    "未アーカイブの子スレッドがあるスレッドをアーカイブする前に確認します。",
  "Show messages from before a context clear": "コンテキストクリア前のメッセージを表示",
  "Earlier messages stay in the thread for you to read. The agent doesn't see them.":
    "以前のメッセージを閲覧用としてスレッドに残します。エージェントには見えません。",
  "Resume interrupted threads after a restart": "再起動後に中断されたスレッドを再開",
  "Resume threads interrupted by an update, crash or restart, and tell the agent what was cut off. Queued messages send afterward.":
    "アップデート・クラッシュ・再起動で中断されたスレッドを再開し、中断内容をエージェントに伝えます。キュー内のメッセージはその後に送信されます。",
  "Summarize shell commands": "シェルコマンドを要約表示",
  "Show short summaries for commands that read, list, or search files. Turn off to show command text and let you expand each command to view its output.":
    "ファイルの読み取り・一覧・検索コマンドを簡潔に要約表示します。オフにするとコマンド全文を表示し、展開して出力を確認できます。",
  "Setup guide": "セットアップガイド",
  "Walk through connecting an agent, adding projects, plugins, and devices again.":
    "エージェントの接続、プロジェクト・プラグイン・デバイスの追加手順をもう一度確認します。",
  "Show setup guide": "セットアップガイドを表示",
  "Links": "リンク",
  "Rewrite localhost links": "localhost リンクを自動書き換え",
  "When enabled, localhost URLs are rewritten to use the same host or IP address you use to open BB. For example: http://localhost:3000/ → http://127.0.0.1:3000/":
    "有効にすると、localhost の URL を BB にアクセスしているホスト名または IP アドレスに書き換えます（例: http://localhost:3000/ → http://127.0.0.1:3000/）。",
  "App links": "アプリリンク",
  "BB asks before opening links like linear:// in another app. Approvals stay on this device and aren't synced.":
    "linear:// などの外部アプリリンクを開く前に確認します。許可設定はこのデバイスのみに保存され、同期されません。",
  "No apps are always allowed.": "常に許可されているアプリはありません。",
  "Terminals": "ターミナル",
  "Copy on select": "選択時に自動コピー",
  "Automatically copy selected terminal text and show a notification. Does not affect text elsewhere in the app. Linux middle-click paste uses the primary selection independently.":
    "ターミナルで選択したテキストを自動でコピーし通知を表示します。アプリ内の他の箇所には影響しません。",
  "New branch prefix": "新規ブランチのプレフィックス",
  "bb puts this in front of every branch it creates for a worktree, such as bb/fix-login-flow-thr_ab12cd34ef. Leave it empty for no prefix.":
    "Worktree 用に作成するブランチ名の先頭に付与されます（例: bb/fix-login-flow-thr_ab12cd34ef）。空欄にするとプレフィックスなしになります。",
  "No prefix": "プレフィックスなし",
  "Command line": "コマンドライン",
  "bb CLI": "bb CLI",
  "bb CLI skills": "bb CLI スキル",
  "Not installed": "未インストール",
  "Install bb CLI": "bb CLI をインストール",
  "Install bb CLI skills": "bb CLI スキルをインストール",
  "Install them into ~/.agents/skills and ~/.claude/skills so agents outside bb can use the bb CLI.":
    "~/.agents/skills と ~/.claude/skills にインストールし、BB 外部のエージェントからも bb CLI を使えるようにします。",
  "Voice Input": "音声入力",
  "Microphone": "マイク",
  "Check microphone access": "マイク権限を確認",
  "to see available devices.": "して利用可能なデバイスを表示します。",
  "Load microphones": "マイクを読み込む",
  "System default": "システムデフォルト",
  "Privacy & diagnostics": "プライバシーと診断",
  "Streamer mode": "ストリーマーモード",
  "Hide the custom models from config.json in every model picker, so a screen share does not show them.":
    "画面共有時に映らないよう、config.json のカスタムモデルをすべてのモデル選択メニューから非表示にします。",
  "Share anonymous usage data": "匿名の利用データを共有",
  "Send anonymous usage data, such as app starts, setup progress and feature use, to help improve bb. Turning this off takes effect immediately for this server.":
    "BB の改善のため、アプリ起動・セットアップ状況・機能利用などの匿名データを送信します。オフにするとこのサーバーで即座に反映されます。",
  "Show diagnostic events": "診断イベントを表示",
  "Show provider environment resolution and unhandled provider events for troubleshooting.":
    "トラブルシューティング用にプロバイダー環境解決や未処理イベントを表示します。",

  // === プロバイダー設定 (/settings/providers) ===
  "Choose which agents you use in BB. Drag to reorder them in provider pickers.":
    "BB で使用するエージェントを選択します。ドラッグしてプロバイダー選択時の並び順を変更できます。",
  "Allow faster service tiers": "高速サービスティアを許可",
  "Turn this off to use the default service tier for all new turns, including those from queued messages and automations.":
    "オフにすると、キュー内メッセージやオートメーションを含むすべての新規ターンでデフォルトのサービスティアを使用します。",
  "Release idle agent sessions": "アイドル状態のエージェントセッションを解放",
  "Stop agents that have been idle this long to free memory. Threads keep their history and pick up on your next message. Checked every 5 minutes.":
    "指定時間アイドル状態のエージェントを停止してメモリを解放します。スレッド履歴は保持され、次のメッセージで再開されます（5分ごとにチェック）。",
  "Collapse finished turns": "完了したターンを折りたたむ",
  "When a turn finishes, fold its work into one Worked for row and keep the final answer visible. Turn off collapsing to keep every step of a finished turn visible.":
    "ターン完了時に作業ステップを 1 行に折りたたみ、最終回答を表示します。オフにすると完了ターンの全ステップを表示したままにします。",

  // === AI サービス (/settings/ai-services) ===
  "Choose services for thread titles, commit messages, and voice input. Automatic prefers bb cloud, then other available services. A service you choose stays selected.":
    "スレッドタイトル・コミットメッセージ・音声入力に使用するサービスを選択します。「自動」では bb cloud を優先し、次に利用可能な他サービスを使用します。",
  "Thread titles": "スレッドタイトル",
  "Branch names follow the title. Using bb cloud.":
    "ブランチ名はタイトルに合わせて生成されます（bb cloud を使用中）。",
  "Automatic": "自動",
  "Test": "テスト",
  "Test thread titles": "スレッドタイトルをテスト",
  "Commit messages": "コミットメッセージ",
  "Written when you use the Commit action. Using bb cloud.":
    "コミットアクション実行時に生成されます（bb cloud を使用中）。",
  "Test commit messages": "コミットメッセージをテスト",
  "Transcribes the microphone in the composer. Using bb cloud.":
    "コンポーザーのマイク入力を文字起こしします（bb cloud を使用中）。",

  // === 外観 (/settings/appearance) ===
  "Palette": "カラーパレット",
  "Palettes change bb's colors, including syntax colors in diffs and file previews. Choose a built-in palette or create one from a prompt.":
    "パレットは差分やファイルプレビューの構文ハイライトを含む BB の配色を変更します。内蔵パレットを選ぶか、プロンプトから作成できます。",
  "Favicon color": "ファビコンの色",
  "Tint browser tabs to tell instances apart.":
    "ブラウザタブのアイコン色を変えて、複数のインスタンスを見分けやすくします。",
  "Blue": "ブルー",
  "Green": "グリーン",
  "Red": "レッド",
  "Orange": "オレンジ",
  "Yellow": "イエロー",
  "Purple": "パープル",
  "Pink": "ピンク",
  "Gray": "グレー",
  "Fade inactive splits": "非アクティブな分割ペインを薄く表示",
  "Fade out splits that do not have focus.":
    "フォーカスされていない分割ペインを少し薄く表示します。",
  "Interface": "インターフェース",
  "Navigation": "ナビゲーション",
  "What draws New thread, Plugins, Skills, and plugin pages in the sidebar.":
    "サイドバー内の「新しいスレッド」「プラグイン」「スキル」などのナビゲーション表示方式を設定します。",
  "Sidebar thread list": "サイドバーのスレッド一覧",
  "Which plugin draws your threads in the sidebar.":
    "サイドバーにスレッド一覧を描画するプラグインを選択します。",
  "Composer": "コンポーザー",
  "The prompt box in threads, the New thread screen, and message editors.":
    "スレッド画面・新規スレッド画面・メッセージ編集で使われるプロンプト入力欄の設定です。",
  "Sidebar footer": "サイドバーフッター",
  "Drag to reorder.": "ドラッグして並び替えできます。",

  // === キーボード (/settings/keyboard) ===
  "Click a shortcut, then press its new keys. Changes sync to every bb window.":
    "ショートカットをクリックしてから新しいキーを押してください。変更はすべての BB ウィンドウに同期されます。",
  "Reset all": "すべてリセット",
  "Search shortcuts": "ショートカットを検索",
  "Search keyboard shortcuts": "キーボードショートカットを検索",
  "Show keyboard hints when holding CMD / Control":
    "CMD / Control 長押しでショートカットヒントを表示",
  "Show shortcut badges after holding Command or Control.":
    "Command または Control キーを長押しするとショートカットバッジを表示します。",
  "Defaults:": "デフォルト:",
  "Default:": "デフォルト:",
  "Web": "Web",
  "Desktop": "デスクトップ",
  "Unassigned": "未割り当て",
  "Start a thread in the active project.": "現在のプロジェクトで新しいスレッドを開始します。",
  "Search threads in the quick palette.": "クイックパレットでスレッドを検索します。",
  "Rename the focused thread.": "選択中のスレッド名を変更します。",
  "Archive the focused thread.": "選択中のスレッドをアーカイブします。",
  "Mark thread read or unread": "スレッドの既読 / 未読を切り替え",
  "Mark the focused thread read or unread.": "選択中のスレッドの既読・未読を切り替えます。",
  "Pin or unpin thread": "スレッドのピン留めを切り替え",
  "Pin or unpin the focused thread.": "選択中のスレッドのピン留め / 解除を切り替えます。",
  "Previous thread": "前のスレッド",
  "Open the previous visible sidebar thread.": "サイドバー上の前のスレッドを開きます。",
  "Next thread": "次のスレッド",
  "Open the next visible sidebar thread.": "サイドバー上の次のスレッドを開きます。",
  "Window and layout": "ウィンドウとレイアウト",
  "Open quick palette": "クイックパレットを開く",
  "Search and run bb commands from the keyboard.": "キーボードから BB コマンドを検索・実行します。",
  "New window": "新しいウィンドウ",
  "Open another bb desktop window.": "新しい BB デスクトップウィンドウを開きます。",
  "Find in window": "ウィンドウ内を検索",
  "Search the text shown in the current bb desktop window.":
    "現在の BB デスクトップウィンドウ内のテキストを検索します。",
  "Reload window": "ウィンドウを再読み込み",
  "Reload the current bb desktop window.": "現在の BB デスクトップウィンドウを再読み込みします。",
  "Go back in this window's history.": "このウィンドウの履歴で前に戻ります。",
  "Go forward in this window's history.": "このウィンドウの履歴で次に進みます。",
  "Return from Settings, Plugins, Skills, or a plugin page with its own sidebar to the app.":
    "設定・プラグイン・スキル・プラグインページからアプリ画面に戻ります。",
  "Open settings": "設定を開く",
  "Open bb settings.": "BB の設定画面を開きます。",
  "Open server settings": "サーバー設定を開く",
  "Open settings to add or manage bb servers.": "BB サーバーの追加・管理画面を開きます。",
  "Show or hide the app sidebar.": "アプリのサイドバーを表示 / 非表示にします。",
  "Previous panel tab": "前のパネルタブ",
  "Select the previous visible right-panel tab, wrapping across panel splits.":
    "右パネルの前のタブを選択します（分割ペインをまたいで循環）。",
  "Next panel tab": "次のパネルタブ",
  "Select the next visible right-panel tab, wrapping across panel splits.":
    "右パネルの次のタブを選択します（分割ペインをまたいで循環）。",
  "Previous New tab item": "新規タブの前の項目",
  "Focus the previous search, action, or recent item on the selected New tab page.":
    "新規タブ画面で前の検索結果・アクション・最近の項目にフォーカスします。",
  "Next New tab item": "新規タブの次の項目",
  "Focus the next search, action, or recent item on the selected New tab page.":
    "新規タブ画面で次の検索結果・アクション・最近の項目にフォーカスします。",
  "New panel tab": "新しいパネルタブ",
  "Open a tab in the secondary panel.": "右パネルに新しいタブを開きます。",
  "Reopen closed panel tab": "閉じたパネルタブを再オープン",
  "Reopen the most recently closed secondary panel tab.": "直前に閉じた右パネルのタブを開き直します。",
  "Close panel tab": "パネルタブを閉じる",
  "Close the active panel tab or terminal.": "アクティブなパネルタブまたはターミナルを閉じます。",
  "Show or hide the secondary panel.": "右パネルを表示 / 非表示にします。",
  "Toggle panel full screen": "パネルの全画面表示を切り替え",
  "Expand the right panel over the conversation, or restore the conversation.":
    "右パネルを会話エリアいっぱいに拡大、または元の表示に戻します。",
  "Focus chat pane left": "左のチャットペインにフォーカス",
  "Focus the chat pane to the left of the current pane.": "現在のペインの左にあるチャットペインへ移動します。",
  "Focus chat pane right": "右のチャットペインにフォーカス",
  "Focus the chat pane to the right of the current pane.": "現在のペインの右にあるチャットペインへ移動します。",
  "Focus chat pane up": "上のチャットペインにフォーカス",
  "Focus the chat pane above the current pane.": "現在のペインの上にあるチャットペインへ移動します。",
  "Focus chat pane down": "下のチャットペインにフォーカス",
  "Focus the chat pane below the current pane.": "現在のペインの下にあるチャットペインへ移動します。",
  "Focus previous chat pane": "前のチャットペインにフォーカス",
  "Focus the previous chat pane in reading order.": "読み順で前のチャットペインへ移動します。",
  "Focus next chat pane": "次のチャットペインにフォーカス",
  "Focus the next chat pane in reading order.": "読み順で次のチャットペインへ移動します。",
  "Toggle focused chat pane size": "チャットペインの拡大を切り替え",
  "Maximize the focused chat pane or restore its split layout.":
    "選択中のチャットペインを最大化、または分割レイアウトに戻します。",
  "Close focused chat pane": "選択中のチャットペインを閉じる",
  "Close the focused chat pane when more than one is open.":
    "複数ペインが開いているとき、選択中のチャットペインを閉じます。",
  "Open local logs": "ローカルログを開く",
  "Open local desktop, server, and host daemon logs.":
    "ローカルのデスクトップ・サーバー・ホストデーモンのログを開きます。",
  "Open data directory": "データディレクトリを開く",
  "Reveal the bb data directory in the system file manager.":
    "BB のデータディレクトリをファイルマネージャーで表示します。",
  "Show all notifications": "すべての通知を表示",
  "Open the notification center to read and clear past notifications.":
    "通知センターを開き、過去の通知を確認・消去します。",
  "Turn on plugin safe mode": "プラグインセーフモードをオン",
  "Stop every plugin you installed, keeping each plugin's enabled setting. Plugins included with bb keep running.":
    "インストールしたプラグインを有効設定を保ったまま一時停止します。BB 標準同梱プラグインは動作を続けます。",
  "Turn off plugin safe mode": "プラグインセーフモードをオフ",
  "Restart the plugins that were enabled before safe mode.":
    "セーフモード前に有効だったプラグインを再起動します。",
  "Clean up plugin cache": "プラグインキャッシュを削除",
  "Delete cached plugin versions that no installed plugin uses, such as versions left by earlier bb releases.":
    "過去の BB リリースで残った未使用のプラグインキャッシュを削除します。",
  "Workspace": "ワークスペース",
  "Quick open file": "ファイルをクイックオープン",
  "Search workspace files in a new panel tab.": "新しいパネルタブでワークスペース内のファイルを検索します。",
  "Open terminal": "ターミナルを開く",
  "Open a terminal in the secondary panel.": "右パネルにターミナルを開きます。",
  "Find in terminal": "ターミナル内を検索",
  "Search the focused terminal scrollback.": "選択中のターミナルのスクロール履歴を検索します。",
  "Open in preferred app": "優先アプリで開く",
  "Open the workspace in the preferred editor or terminal.": "優先設定のエディタまたはターミナルでワークスペースを開きます。",
  "Composer and models": "コンポーザーとモデル",
  "Focus composer": "コンポーザーにフォーカス",
  "Focus the active composer's input and move the caret to the end.":
    "アクティブな入力欄にフォーカスし、カーソルを末尾へ移動します。",
  "Toggle model picker": "モデル選択を開く / 閉じる",
  "Open or close the focused composer's model picker.": "入力欄のモデル選択メニューを開閉します。",
  "Cycle model forward": "次のモデルに切り替え",
  "Select the next model of the composer's provider, wrapping at the end.":
    "現在のプロバイダーの次のモデルを選択します。",
  "Cycle model backward": "前のモデルに切り替え",
  "Select the previous model of the composer's provider, wrapping at the beginning.":
    "現在のプロバイダーの前のモデルを選択します。",
  "Cycle provider forward": "次のプロバイダーに切り替え",
  "Select the next provider for the composer, wrapping at the end.": "次のプロバイダーを選択します。",
  "Cycle provider backward": "前のプロバイダーに切り替え",
  "Select the previous provider for the composer, wrapping at the beginning.": "前のプロバイダーを選択します。",
  "Cycle reasoning effort forward": "推論レベルを上げる",
  "Select the next higher supported reasoning effort, wrapping after the highest.":
    "次の高い推論レベルを選択します。",
  "Cycle reasoning effort backward": "推論レベルを下げる",
  "Select the next lower supported reasoning effort, wrapping before the lowest.":
    "次の低い推論レベルを選択します。",
  "Focus location": "アドレスバーにフォーカス",
  "Focus the embedded browser address bar.": "内蔵ブラウザのアドレスバーにフォーカスします。",
  "Reload page": "ページを再読み込み",
  "Reload the active embedded browser page.": "アクティブな内蔵ブラウザページを再読み込みします。",
  "Find in page": "ページ内を検索",
  "Open the find bar for the active embedded browser page.": "内蔵ブラウザのページ内検索バーを開きます。",
  "Questions": "質問カード",
  "Submit answers or go to the next question": "回答を送信 / 次の質問へ",
  "Press the question card's Next or Submit button.": "質問カードの「次へ」または「送信」ボタンを押します。",
  "Previous question": "前の質問",
  "Show the previous question on a card with several questions.": "複数の質問があるカードで前の質問を表示します。",
  "Next question": "次の質問",
  "Show the next question without submitting.": "送信せずに次の質問を表示します。",
  "Cancel question": "質問をキャンセル",
  "Press the question card's Cancel button.": "質問カードの「キャンセル」ボタンを押します。",
  "Plugin commands": "プラグインコマンド",
  "Toggle diff": "差分表示を切り替え",
  "Search prompts": "プロンプトを検索",
  "Monaco: fold recursively": "Monaco: 再帰的に折りたたむ",
  "Monaco: unfold all": "Monaco: すべて展開",
  "Monaco: unfold recursively": "Monaco: 再帰的に展開",
  "Monaco: unfold at cursor": "Monaco: カーソル位置を展開",
  "Monaco: sort selected lines ascending": "Monaco: 選択行を昇順に並び替え",
  "Monaco: sort selected lines descending": "Monaco: 選択行を降順に並び替え",
  "Monaco: copy path of current file": "Monaco: 現在のファイルパスをコピー",
  "Monaco: copy relative path of current file": "Monaco: 現在の相対パスをコピー",

  // === ブラウザ (/settings/browser) ===
  "Browsers": "ブラウザ",
  "Bring signed-in sessions from a browser on this machine into the BB browser, so previews and agent tabs open already logged in.":
    "このマシンのブラウザのログイン済みセッションを BB 内蔵ブラウザに取り込み、プレビューやエージェントタブをログイン済み状態で開けます。",
  "Only available in the BB desktop app.": "BB デスクトップアプリでのみ利用できます。",

  // === ファイル (/settings/files) ===
  "File preferences": "ファイル設定",
  "Directory default": "ディレクトリのデフォルトアプリ",
  "File default": "ファイルのデフォルトアプリ",
  "Automatically use matching plugins, or choose a viewer for each file type. Right-click a file link for a one-off choice.":
    "対応するプラグインを自動使用するか、ファイル形式ごとにビューアを選択します。ファイルリンクを右クリックするとその場限りで選べます。",
  "Automatic (File Editor)": "自動 (File Editor)",
  "Automatic (PDF viewer)": "自動 (PDF ビューア)",

  // === プロジェクト (/settings/projects) ===
  "Repositories bb can work in. Drag to change the order projects appear in the sidebar.":
    "BB が作業できるリポジトリ一覧です。ドラッグしてサイドバーの表示順を変更できます。",
  "Add a project": "プロジェクトを追加",
  "No git remote": "Git リモートなし",

  // === マシン (/settings/machines) ===
  "Add a machine": "マシンを追加",
  "How machines connect": "マシンの接続方法",
  "All your machines connect to one central bb server, where your threads and settings are stored. Choose a machine that can stay awake and online to run the server.":
    "すべてのマシンは 1 台の中央 BB サーバーに接続し、スレッドと設定をそこに保存します。常時オンラインにできるマシンをサーバーに選んでください。",
  "To change which machine runs the server, open the ⋯ menu on another machine below and choose":
    "サーバーを実行するマシンを変更するには、下の別のマシンの ⋯ メニューから次を選択します:",
  "Move server here": "サーバーをここに移動",
  "Online": "オンライン",
  "Offline": "オフライン",
  "Full Access": "フルアクセス",
  "this machine": "このマシン",
  "server": "サーバー",
  "Machine access": "マシンアクセス",
  "Choose how your devices reach this bb server.":
    "デバイスからこの BB サーバーへの接続方法を選択します。",
  "Manage": "管理",
  "About the bb server": "BB サーバーについて",
  "Connection method": "接続方法",

  // === モバイル (/settings/mobile) ===
  "Use bb from your phone": "スマートフォンから BB を使う",
  "Accessing bb from your phone": "スマートフォンからのアクセス",
  "Pair your phone": "スマートフォンをペアリング",
  "Scan or enter a code.": "QR コードをスキャンするかコードを入力します。",
  "Add mobile device": "モバイルデバイスを追加",
  "Available through TestFlight": "TestFlight で利用可能",
  ", then join the bb beta to install the app on your iPhone.":
    " をインストールしてから BB ベータに参加し、iPhone にアプリを入れてください。",
  "Join iOS TestFlight": "iOS TestFlight に参加",
  "Direct download for Android phones": "Android スマートフォン向け直接ダウンロード",
  "Download the APK and open it on your phone to install. Allow installation from your browser if prompted.":
    "APK をダウンロードしてスマートフォンで開いてインストールします。確認が出た場合はブラウザからのインストールを許可してください。",
  "Google Play access is under review. For now, return here for updates.":
    "Google Play での公開は審査中です。当面はここからアップデートを入手してください。",
  "Download size": "ダウンロードサイズ",
  "Download Android APK": "Android APK をダウンロード",
  "Mobile app downloads": "モバイルアプリのダウンロード",

  // === 環境変数 (/settings/environment-variables) ===
  "Global variables are available to BB-managed processes on every connected machine. Project variables override them for work in that project.":
    "グローバル変数は接続された全マシンの BB 管理プロセスで利用できます。プロジェクト変数を設定すると、そのプロジェクト内ではそちらが優先されます。",
  "Showing variables for": "表示対象:",
  "Scope": "スコープ",
  "Scope: All projects": "スコープ: すべてのプロジェクト",
  "Add variable": "変数を追加",
  "Import from .env": ".env からインポート",
  "Save variables": "変数を保存",
  "Forwarded to other machines using": "他マシンへ転送（使用:",
  ". The primary machine uses its local Git authentication.":
    "）。プライマリマシンはローカルの Git 認証を使用します。",
  "Checking...": "確認中...",
  "Automatic variable name": "自動変数名",
  "Connection method: bb connect - Use a private getbb.app address.":
    "接続方法: bb connect - プライベートな getbb.app アドレスを使用",

  // === アップデート (/settings/updates) ===
  "Server": "サーバー",
  "Changelog": "変更履歴",
  "In progress": "進行中",
  "Restart and update bb automatically": "BB を自動で再起動してアップデート",
  "Checks every hour and restarts bb into a new version once no thread has run for 15 minutes.":
    "1 時間ごとに更新を確認し、15 分間実行中スレッドがないときに自動で再起動して新バージョンへ更新します。",
  "Provider CLIs": "プロバイダー CLI",
  "Update all": "すべて更新",
  "Show all": "すべて表示",
  "Bulk update actions": "一括更新アクション",

  // === インストール済みプラグイン (/settings/plugins) ===
  "The plugins installed on this bb host. Turn one on or off, apply updates, or open it for settings and details.":
    "この BB ホストにインストールされているプラグイン一覧です。有効 / 無効の切り替え、更新、詳細設定を行えます。",
  "Category": "カテゴリ",
  "New plugin": "新しいプラグイン",
  "New plugin options": "新規プラグインオプション",
  "Search installed plugins": "インストール済みプラグインを検索",
  "Search plugins...": "プラグインを検索...",
  "Filter plugins by category: All categories": "カテゴリで絞り込み: すべてのカテゴリ",
  "Sort: Default": "並び替え: デフォルト",
  "Built in": "標準同梱",
  // 組み込みプラグインの説明文（プラグイン名自体は英語のまま残す）
  "Routes Claude and Codex API traffic across provider account pools.":
    "Claude や Codex の API 通信を複数アカウントプールに振り分けます。",
  "Run bb threads with ACP agents (supports Cursor, opencode, omp and more).":
    "ACP エージェント（Cursor, opencode, omp 等）で BB スレッドを実行します。",
  "Select elements in a Browser tab, comment on them, and add them to the prompt.":
    "ブラウザタブ上の要素を選択してコメントを付け、プロンプトに追加します。",
  "Let any provider ask the user a multiple-choice question, the way Claude Code's AskUserQuestion does natively.":
    "どのプロバイダーからでも選択式の質問カードをユーザーに提示できるようにします。",
  "Schedule recurring and one-shot agent or script work.":
    "定期実行や単発のエージェント・スクリプト作業をスケジュール管理します。",
  "Signs this bb in to your getbb.app account and holds its server credential for remote access and hosted services.":
    "この BB を getbb.app アカウントにサインインさせ、リモートアクセスやホスト機能用の認証情報を管理します。",
  "Thread titles, commit messages, and voice input from bb cloud, included with your bb account.":
    "BB アカウントに含まれる bb cloud でスレッドタイトル・コミットメッセージ・音声入力を提供します。",
  "Remote access via getbb.app — this bb becomes reachable at https://<handle>.getbb.app. Disable to cut off all remote access.":
    "getbb.app 経由でリモートアクセス（https://<handle>.getbb.app）を有効にします。無効にするとリモート接続を遮断します。",
  "Beta: also reach this bb at https://<label>.next.<your bb account's domain> through bb's Fly gate, next to bb connect.":
    "ベータ版: bb connect に加えて Fly ゲート経由でアクセスできるようにします。",
  "Control the BB introduction and bundled agent skills.":
    "BB のガイドおよび標準バンドルスキルを管理します。",
  "Let BB control the in-app browser and browsers on connected machines, with inline previews for headless sessions.":
    "アプリ内ブラウザや接続マシンのブラウザを自動操作し、ヘッドレスセッションのインラインプレビューを提供します。",
  "Run bb threads with Claude Code.": "Claude Code で BB スレッドを実行します。",
  "Run bb threads with Codex.": "Codex で BB スレッドを実行します。",
  "bb's composer: the prompt box with rich text, @-mentions, slash commands, voice and attachments.":
    "リッチテキスト・@メンション・スラッシュコマンド・音声・添付ファイル対応の BB 標準プロンプト入力欄です。",
  "Control the number of concurrent threads that are running in bb":
    "BB で同時に実行できるスレッド数の上限を制御します。",
  "Add persistent custom instructions to agent tasks on this bb host.":
    "この BB ホストのエージェントタスクに永続的なカスタム指示を追加します。",
  "Save a composer draft as a manually sent queued message.":
    "コンポーザーの下書きを手動送信のキューメッセージとして保存します。",
  "Edit files in BB with the Monaco editor instead of the read-only preview.":
    "読み取り専用プレビューの代わりに Monaco エディタでファイルを直接編集します。",
  "Git status, changed files and the Diff tab for each environment":
    "各環境の Git ステータス・変更ファイル・差分タブを提供します。",
  "GitHub pull request status and actions for each environment's branch":
    "各環境のブランチに紐づく GitHub プルリクエストのステータスと操作を提供します。",
  "Asks once for a GitHub star after you have sent a few prompts.":
    "いくつかプロンプトを送信した後、一度だけ GitHub スターのお願いを表示します。",
  "Show HTML visualizations inline in assistant messages, written in the reply as a fenced block or read from a workspace or thread-storage file, and Markdown documents from a file.":
    "アシスタントの返信内に HTML ビジュアライゼーションや Markdown ドキュメントをインライン表示します。",
  "Keeps selected macOS and Windows hosts awake while bb is running.":
    "BB 実行中、選択した macOS / Windows ホストのスリープを防止します。",
  "Control bb from ChatGPT, Claude and other MCP clients.":
    "ChatGPT や Claude などの MCP クライアントから BB を操作できるようにします。",
  "Notifications for threads that need attention on mobile, web, and desktop":
    "モバイル・Web・デスクトップで操作待ちのスレッドを通知します。",
  "Retry turns after transient provider errors and when subscription limits reset.":
    "プロバイダーの一時エラー時や利用制限リセット後にターンを自動再試行します。",
  "View provider usage in plugin settings and an optional sidebar footer card.":
    "プラグイン設定やサイドバーフッターでプロバイダーの利用状況を確認できます。",
  "Run durable, provider-independent agent workflows.":
    "プロバイダー非依存で永続的なエージェントワークフローを実行します。",

  // === プラグインマーケットプレイス (/settings/marketplaces) ===
  "bb reads plugin catalogs from these marketplaces. Adding one validates and caches its catalog; it never installs, updates, or runs plugin code.":
    "BB はこれらのマーケットプレイスからプラグインカタログを読み込みます。追加してもカタログの検証とキャッシュのみで、コードの自動実行は行いません。",
  "An https manifest URL,": "https のマニフェスト URL、",
  ", or": "、または",
  "on the bb server's machine.": "（BB サーバーマシン上のパス）を指定できます。",
  "plugins ·": "件のプラグイン ·",
  "Official": "公式",
  "Marketplace source": "マーケットプレイスソース",

  // === 実験的機能 (/settings/experiments) ===
  "Early features that are off by default. Opt in to try them.":
    "デフォルトではオフになっている先行機能です。オプトインして試すことができます。",
  "Become an early adopter": "アーリーアダプターになる",
  "Get new experiments turned on by default sooner and help us try out features before they reach everyone. Turn this off anytime; experiments you switch yourself keep your choice.":
    "新しい実験的機能をいち早くデフォルトで有効にして試せます。いつでもオフにでき、手動で切り替えた項目はその設定が維持されます。",
  "Early adopter": "アーリーアダプター",
  "Lower agent CPU priority": "エージェントの CPU 優先度を下げる",
  "Compact before resuming expired sessions": "期限切れセッション再開前にコンテキストを圧縮",
  "When an idle thread holds at least 100k tokens and its prompt cache has expired, the composer offers to compact before your next send. Works with supported providers (e.g. Claude Code, Pi).":
    "アイドル中のスレッドが 100k トークン以上ありプロンプトキャッシュが切れている場合、次の送信前に圧縮を提案します（Claude Code, Pi 等に対応）。",
  "Faster styles inside plugins": "プラグイン内スタイルの高速化",
  "Load each plugin's stylesheet so the browser can skip it inside other plugins' UI, such as the sidebar and composer, which makes style updates there cheaper. bb marks plugin UI that a plugin labeled the old way so its styles still apply. Applies after a reload.":
    "各プラグインのスタイルシートをスコープ化し、他のプラグイン UI でのスタイル再計算を軽量化します。再読み込み後に反映されます。",
  "Server move": "サーバー移行",
  "Move the bb server to another machine from Settings → Machines, and export or import server data with bb server.":
    "設定 → マシン から BB サーバーを別マシンへ移動したり、bb server コマンドでデータをエクスポート / インポートできます。",
  "Plugin updates": "プラグインアップデート",
  "List plugins with updates on the Updates page, update them one by one or all at once, and count them in the sidebar updates badge.":
    "更新があるプラグインをアップデート画面に表示し、個別または一括更新やサイドバーのバッジ表示を有効にします。",
  "Keep machines connected through network drops": "一時的なネットワーク切断時にマシン接続を維持",
  "When a machine's connection to the server drops for under 30 seconds, it picks up where it left off instead of reconnecting from scratch, so its terminals and running requests carry on. Applies from the next drop.":
    "30 秒未満の接続断であれば最初から再接続せず状態を引き継ぎ、ターミナルや実行中リクエストを継続します。",
  "Skip notifications for the thread you're viewing": "閲覧中のスレッドの通知をスキップ",
  "Don't show a system notification for a thread that is open in a visible, focused bb window or tab. Other threads, and the same thread in a window you're not using, still notify.":
    "現在フォーカスして開いているスレッドについてはシステム通知を表示しません。他のスレッドや非フォーカスウィンドウでは通知されます。",
  "Thread context card": "スレッドコンテキストカード",
  "Show a thread's changes, pull request, and parent and child threads in a card at the upper-right of each thread pane instead of above the composer. A header button opens or pins it; wide panes keep it beside the transcript.":
    "変更ファイル・PR・親子スレッドをコンポーザーの上ではなくスレッドペイン右上のカードに表示します。",
  "Background database checkpoints": "バックグラウンド DB チェックポイント",
  "Copy recent writes into bb's database files on a background thread instead of during a save, so heavy writing doesn't pause the server. Applies immediately.":
    "DB への書き込みチェックポイントをバックグラウンドスレッドで行い、高負荷時のサーバー停止を防ぎます。即時反映されます。",

  // === コミュニティ (/settings/community) ===
  "Chat with other bb users and follow development on GitHub.":
    "他の BB ユーザーと交流したり、GitHub で開発状況をフォローできます。",
  "Join the server for support, feedback, and announcements.":
    "サポート・フィードバック・お知らせを受け取るためにサーバーへ参加できます。",
  "Join Discord": "Discord に参加",
  "Source code, issues, and releases for the bb project.":
    "BB プロジェクトのソースコード・Issue・リリース情報です。",
  "View on GitHub": "GitHub で見る",

  // === アーカイブ済みスレッド (/settings/archived) ===
  "Find and restore archived threads from across your projects.":
    "すべてのプロジェクトからアーカイブ済みスレッドを検索・復元できます。",
  "Search archived threads...": "アーカイブ済みスレッドを検索...",
  "Search archived threads": "アーカイブ済みスレッドを検索",
  "Project: All projects": "プロジェクト: すべて",
  "Load more": "さらに読み込む",
  "Continue from": "続きから再開:",
  "child thread": "子スレッド",
  "threads": "件のスレッド",
  "thread": "件のスレッド",

  // === 個別プラグイン設定項目 ===
  // bb-account
  "The getbb.app account this bb is signed in to.": "この BB がサインインしている getbb.app アカウントです。",
  "Handle": "ハンドル",
  "This server": "このサーバー",
  "Remote access and hosted services use this account.":
    "リモートアクセスおよびホストサービスはこのアカウントを使用します。",
  // connect
  "Keep this bb reachable at its getbb.app address while it is signed in to your bb account. Turning it off keeps the account signed in.":
    "BB アカウントにサインイン中、getbb.app アドレスからこの BB へ接続できるようにします。オフにしてもサインインは維持されます。",
  "Tell agents about remote access": "リモートアクセス中であることをエージェントに通知",
  "When you use BB remotely, tell agents to share servers through Connect. Applies to new agent sessions.":
    "リモート利用時、エージェントに Connect 経由でサーバーを公開するよう伝えます（新規セッションから適用）。",
  "Use this bb from any device, anywhere — powered by getbb.app.":
    "どのデバイスからでも、どこからでもこの BB にアクセスできます（powered by getbb.app）。",
  "Shared ports": "共有ポート",
  "Expose a port": "ポートを公開",
  "Revoke": "取り消す",
  "Agents can expose their dev servers too — same owner sign-in required to view.":
    "エージェントからも開発サーバーを公開できます（閲覧には同じオーナーのサインインが必要です）。",
  "Turning off keeps this bb signed in to your bb account.":
    "オフにしても BB アカウントのサインイン状態は維持されます。",
  "Turn off": "オフにする",
  "Copy URL": "URL をコピー",
  // bb--git
  "Show Git changes above the composer": "コンポーザーの上に Git の変更を表示",
  "Show changed files and the merge base above the composer.":
    "変更ファイルとマージベースをコンポーザーの上に表示します。",
  "Show Commit button": "コミットボタンを表示",
  "Show Commit in the thread header and actions menu.":
    "スレッドヘッダーとアクションメニューに「コミット」を表示します。",
  // bb--github-pr-status
  "Show pull request above the composer": "コンポーザーの上にプルリクエストを表示",
  "Show the pull request's status, Mark ready and merge above the composer.":
    "プルリクエストのステータス・レビュー準備完了・マージ操作をコンポーザーの上に表示します。",
  // custom-instructions
  "Give agents extra instructions and context for tasks on this bb host.":
    "この BB ホスト上のタスクに対してエージェントへ追加の指示や前提知識を与えます。",
  // push-notifications
  "Mobile notifications": "モバイル通知",
  "Send push messages to your registered phones and tablets.":
    "登録済みのスマートフォン・タブレットにプッシュ通知を送信します。",
  "Web notifications": "Web 通知",
  "Show system notifications while bb is open in a browser. Each browser needs notification permission.":
    "ブラウザで BB を開いている間にシステム通知を表示します（各ブラウザで通知許可が必要です）。",
  "Desktop notifications": "デスクトップ通知",
  "Show system notifications while the bb desktop app is running.":
    "BB デスクトップアプリの実行中にシステム通知を表示します。",
  "Default notifications": "デフォルトの通知レベル",
  "For threads you haven't set. Needs input only skips finished turns.":
    "個別設定していないスレッドに適用されます。「入力待ちのみ」では完了ターンの通知を省きます。",
  "Child thread notifications": "子スレッドの通知レベル",
  "For child threads you haven't set. A thread's level also limits its child threads.":
    "個別設定していない子スレッドに適用されます。親スレッドの設定が上限になります。",
  "Needs input only": "入力待ちのみ",
  "Expo push relay URL": "Expo プッシュリレー URL",
  "The Expo push relay endpoint used for mobile delivery.":
    "モバイル通知配信に使用する Expo プッシュリレーのエンドポイントです。",
  "This browser": "このブラウザ",
  "Allow notifications on this device to receive thread updates.":
    "このデバイスで通知を許可するとスレッド更新を受け取れます。",
  "Allow notifications": "通知を許可",
  "Channel settings apply to this bb server. Each browser needs permission. Click a notification to open its thread.":
    "通知チャンネル設定はこの BB サーバー全体に適用されます。通知をクリックすると該当スレッドが開きます。",
  // keep-awake
  "Prevent idle sleep": "アイドルスリープを防止",
  "Keep selected Macs awake while bb is running. Closing the lid or choosing Sleep still sleeps the Mac.":
    "BB 実行中、選択した Mac のスリープを防止します。画面を閉じるか手動でスリープした場合は通常通りスリープします。",
  // provider-retry
  "Maximum automatic wait": "自動待機の最大時間",
  "Do not schedule a subscription-limit retry when its reset is farther away than this.":
    "利用制限リセットまでの時間がこれを超える場合、自動リトライを予約しません。",
  // concurrency-limit
  "Overall limit": "全体の上限",
  "Leave blank for no overall limit. Use 0 to pause new work.":
    "空欄にすると全体上限なしになります。0 にすると新規作業を一時停止します。",
  "Host limits": "ホストごとの上限",
  "Auto allows one thread per available processor.":
    "自動設定では利用可能なプロセッサ 1 基につき 1 スレッドを許可します。",
  "Unlimited": "無制限",
  "Overall thread limit": "全体スレッド上限",
  // workflows
  "Maximum active runs": "最大同時実行数",
  "Concurrent workflow runs across the plugin (1-32).": "プラグイン全体で同時に実行できるワークフロー数（1〜32）。",
  "Per-run agent concurrency": "実行あたりのエージェント同時実行数",
  "Agent calls that one workflow may run concurrently (1-64).":
    "1 つのワークフロー内で同時に実行できるエージェント呼び出し数（1〜64）。",
  "Maximum agent calls": "最大エージェント呼び出し数",
  "Agent calls allowed during one workflow run (1-1000).":
    "1 回のワークフロー実行で許可されるエージェント呼び出し総数（1〜1000）。",
  "Total run timeout (milliseconds)": "合計実行タイムアウト（ミリ秒）",
  "Fail a workflow after this total duration in milliseconds (60000-604800000).":
    "合計実行時間がこのミリ秒を超えるとワークフローを失敗にします（60000〜604800000）。",
  "Retention (days)": "データ保持期間（日）",
  "Days to retain completed workflow data (1-3650).":
    "完了したワークフローデータを保持する日数（1〜3650）。",
  "Maximum notification bytes": "最大通知バイト数",
  "Maximum UTF-8 size of a completion notification (1024-262144).":
    "完了通知の最大 UTF-8 サイズ（1024〜262144）。",
  // provider-acp
  "Custom agents": "カスタムエージェント",
  "A JSON array of ACP agents to add. Each entry needs id, displayName and command; see the guide for the optional fields.":
    "追加する ACP エージェントの JSON 配列。各項目に id, displayName, command が必要です。",
  "Agent registry": "エージェントレジストリ",
  "Agents from the official ACP registry. Adding one makes it a provider in the thread composer; it runs through npx or uvx on the machine that hosts the thread.":
    "公式 ACP レジストリのエージェント一覧です。追加するとコンポーザーで選択でき、スレッドホスト上で npx / uvx 経由で実行されます。",
  "Loading the registry...": "レジストリを読み込み中...",
  // ask-user-question
  "Question timeout": "質問のタイムアウト",
  "How long a question card stays open waiting for your answer.":
    "質問カードが回答待ちのまま開いている時間です。",
  // provider-claude-code
  "Claude Code memory": "Claude Code メモリ",
  "Allow Claude Code to read and write its native auto-memory for bb threads.":
    "BB スレッドで Claude Code 標準の自動メモリの読み書きを許可します。",
  "Disable provider subagents": "プロバイダー標準サブエージェントを無効化",
  "Hide Claude Code's native subagent tools so agents use bb for delegation. Changes restart Claude before the next turn, preserving the conversation.":
    "Claude Code 標準のサブエージェントツールを隠し、BB 経由で委譲するようにします。変更は次のターン前に会話を保ったまま Claude を再起動します。",
  "Disable Workflow tool": "Workflow ツールを無効化",
  "Hide Claude Code's native Workflow tool for bb threads.":
    "BB スレッドで Claude Code 標準の Workflow ツールを非表示にします。",
  "Disable 1M context": "1M コンテキストを無効化",
  "Disable the 1M-token context window for Claude Code threads. Applies on the next turn.":
    "Claude Code スレッドで 1M トークンのコンテキストウィンドウを無効にします（次のターンから適用）。",
  "Claude in Chrome": "Claude in Chrome",
  "Start Claude Code with the Claude in Chrome browser tools. Needs the Chrome extension and a claude.ai login on the host.":
    "Claude in Chrome ブラウザツール付きで Claude Code を起動します（ホスト側で Chrome 拡張と claude.ai ログインが必要）。",
  "Claude Artifacts": "Claude Artifacts",
  "Give Claude Code its Artifact tools to read, publish, and edit claude.ai artifacts. Claude may publish private pages to claude.ai without asking. Needs a claude.ai login on the host. Applies on the next turn.":
    "Claude Code に claude.ai Artifacts の読み取り・公開・編集ツールを付与します（次のターンから適用）。",
  "Claude Code sandbox": "Claude Code サンドボックス",
  "Run Bash commands in Claude Code's sandbox in Accept Edits and Approve for me modes. Turn off to use Claude Code's own command approvals and sandbox settings instead.":
    "Accept Edits および Approve for me モード時に Bash コマンドを Claude Code のサンドボックス内で実行します。",
  "Approvals in Full Access": "フルアクセス時の承認プロンプト",
  "Show Claude Code's own approval prompts in Full Access: permissions.ask rules, PreToolUse hooks that answer ask, and Claude Code's built-in safety checks. Off approves every request, so unattended threads never wait. Applies on the next turn.":
    "フルアクセスモードでも Claude Code 独自の承認プロンプト（permissions.ask や安全チェック）を表示します。オフにすると全リクエストを自動承認します。",
  "Command descriptions": "コマンド説明表示",
  "Title Bash command rows with Claude's short description of the command instead of the command itself. Approval prompts still show the command. Takes effect from each thread's next message; existing rows keep their titles.":
    "Bash コマンド行のタイトルにコマンド文字列ではなく Claude の短い説明を表示します（承認プロンプトにはコマンドが表示されます）。",
  // provider-codex
  "Codex memory": "Codex メモリ",
  "Allow Codex to recall existing memories and generate new memories from bb threads.":
    "BB スレッドで Codex が既存メモリを参照・新規生成できるようにします。",
  "Prevent Codex from starting native subagents so agents use bb for delegation.":
    "Codex 標準のサブエージェント起動を抑止し、BB 経由で委譲するようにします。",
  // bb--provider-usage
  "Usage limits": "利用制限",
  "Your provider subscription usage.": "契約中プロバイダーの利用状況です。",
  "Five-hour limit": "5時間枠の上限",
  "Weekly limit": "週間上限",
  "Monthly": "月間",
};
