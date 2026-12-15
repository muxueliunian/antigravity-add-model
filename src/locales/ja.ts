/** Japanese messages. Keys are the exact English source text; see src/i18n.ts. */
export const ja: Readonly<Record<string, string>> = {
  "The operation could not be completed.":
    "操作を完了できませんでした。",
  "{0} must be a JSON object.":
    "{0}は JSON オブジェクトである必要があります。",
  "{0} must be a whole number of at least {1}.":
    "{0}は {1} 以上の整数である必要があります。",
  "Enter a complete http:// or https:// API URL.":
    "http:// または https:// から始まる完全な API URL を入力してください。",
  "Use an HTTP or HTTPS URL. Enter credentials in the API key field.":
    "HTTP または HTTPS の URL を使用してください。認証情報は API キー欄に入力してください。",
  "Close":
    "閉じる",
  "Google accounts":
    "Google アカウント",
  "Add up to 50 accounts you own using Antigravity sign-in, your Desktop OAuth client, or a credential file. Save the model to retain changes. Existing secrets stay masked. Prepare account checks the Cloud Code project and may activate the available free tier.":
    "Antigravity のサインイン、ご自身のデスクトップ OAuth クライアント、または認証情報ファイルを使って、所有するアカウントを最大 50 件追加できます。変更を残すにはモデルを保存してください。既存のシークレットはマスクされたままです。「アカウントを準備」は Cloud Code プロジェクトを確認し、利用可能な無料枠を有効にする場合があります。",
  "An account needs an ID and a refresh token or access token.":
    "アカウントには ID と、リフレッシュトークンまたはアクセストークンが必要です。",
  "An OAuth client ID is required with a refresh token.":
    "リフレッシュトークンを使う場合は OAuth クライアント ID が必要です。",
  "A model can contain at most 50 Google accounts.":
    "1 つのモデルに追加できる Google アカウントは最大 50 件です。",
  "Edit account":
    "アカウントを編集",
  "Add account credentials":
    "アカウントの認証情報を追加",
  "Account ID":
    "アカウント ID",
  "Label":
    "ラベル",
  "Desktop OAuth client ID":
    "デスクトップ OAuth クライアント ID",
  "OAuth client secret (if required)":
    "OAuth クライアントシークレット（必要な場合）",
  "Refresh token":
    "リフレッシュトークン",
  "Access token (optional with refresh token)":
    "アクセストークン（リフレッシュトークンがあれば省略可）",
  "Access token expiry (Unix milliseconds)":
    "アクセストークンの有効期限（Unix ミリ秒）",
  "Cloud project (optional)":
    "Cloud プロジェクト（任意）",
  "Apply account":
    "アカウントを適用",
  "That account ID already exists.":
    "このアカウント ID はすでに存在します。",
  "Token expiry":
    "トークンの有効期限",
  "Keep the account ID unchanged when using masked credentials.":
    "マスクされた認証情報を使う場合は、アカウント ID を変更しないでください。",
  "Account updated. Save the model to keep these changes.":
    "アカウントを更新しました。変更を残すにはモデルを保存してください。",
  "Cancel account edit":
    "アカウントの編集をキャンセル",
  "No Google accounts configured.":
    "Google アカウントが設定されていません。",
  "Disabled":
    "無効",
  "Enabled":
    "有効",
  "Enable account":
    "アカウントを有効にする",
  "Disable account":
    "アカウントを無効にする",
  "Test account":
    "アカウントをテスト",
  "Checking account access and quota…":
    "アカウントのアクセス権とクォータを確認しています…",
  "Account verified. Quota: {0}":
    "アカウントを確認しました。クォータ：{0}",
  "Account verified. Generation was not tested.":
    "アカウントを確認しました。生成はテストしていません。",
  "Prepare account":
    "アカウントを準備",
  "Wait for the current Google account operation or cancel it.":
    "現在の Google アカウント操作が終わるまで待つか、キャンセルしてください。",
  "Preparing account access and Cloud Code project…":
    "アカウントのアクセス権と Cloud Code プロジェクトを準備しています…",
  "Account preparation did not return the selected account.":
    "アカウントの準備結果に選択したアカウントが含まれていません。",
  "Account prepared. Save the model to retain the project. Generation was not tested.":
    "アカウントの準備ができました。プロジェクトを残すにはモデルを保存してください。生成はテストしていません。",
  "Remove account":
    "アカウントを削除",
  "Add account":
    "アカウントを追加",
  "Pool status":
    "プールの状態",
  "Sign in with Google":
    "Google でサインイン",
  "Sign-in method":
    "サインイン方法",
  "Antigravity account":
    "Antigravity アカウント",
  "My Desktop OAuth client":
    "自分のデスクトップ OAuth クライアント",
  "Account label":
    "アカウントのラベル",
  "Sign in through your browser using the installed Antigravity app’s OAuth client. This prepares your Cloud Code project and may activate the available free tier. A recognized Antigravity installation is required. Repeat for each account, then save the model. Generation must be tested separately.":
    "インストール済みの Antigravity アプリの OAuth クライアントを使って、ブラウザでサインインします。Cloud Code プロジェクトが準備され、利用可能な無料枠が有効になる場合があります。認識可能な Antigravity のインストールが必要です。アカウントごとに繰り返してから、モデルを保存してください。生成は別途テストする必要があります。",
  "Enter a Desktop OAuth client from your Google Cloud project. Your project and account must have access to the configured Cloud Code service. Repeat Sign in with Google for each account, then save the model.":
    "Google Cloud プロジェクトのデスクトップ OAuth クライアントを入力してください。プロジェクトとアカウントが、設定した Cloud Code サービスにアクセスできる必要があります。アカウントごとに「Google でサインイン」を繰り返してから、モデルを保存してください。",
  "Enter your Desktop OAuth client ID.":
    "デスクトップ OAuth クライアント ID を入力してください。",
  "Complete consent in your browser, then wait for account preparation. Browser login expires after two minutes.":
    "ブラウザで同意を完了し、アカウントの準備が終わるまでお待ちください。ブラウザでのログインは 2 分で期限切れになります。",
  "Complete consent in your browser. This login expires after two minutes.":
    "ブラウザで同意を完了してください。このログインは 2 分で期限切れになります。",
  "Google login did not return an account.":
    "Google ログインからアカウントが返されませんでした。",
  "Account authorized. Save the model within 10 minutes to retain it; otherwise sign in again. Use Test account to check service access and quota, then Test generation to verify a model response.":
    "アカウントを承認しました。保持するには 10 分以内にモデルを保存してください。過ぎた場合はもう一度サインインしてください。「アカウントをテスト」でサービスへのアクセスとクォータを確認してから、「生成をテスト」でモデルの応答を確認してください。",
  "Cancel Google login":
    "Google ログインをキャンセル",
  "Google login cancelled.":
    "Google ログインをキャンセルしました。",
  "Import account credentials":
    "アカウントの認証情報をインポート",
  "Import your own authorized_user JSON, an account object, or an accounts array. Importing does not open a browser or make network requests.":
    "ご自身の authorized_user JSON、アカウントオブジェクト、またはアカウント配列をインポートします。インポート時にブラウザを開いたり、ネットワーク通信を行ったりすることはありません。",
  "Account JSON":
    "アカウント JSON",
  "Credential JSON file":
    "認証情報 JSON ファイル",
  "Account files must be smaller than 512 KB.":
    "アカウントファイルは 512 KB 未満にしてください。",
  "Import accounts":
    "アカウントをインポート",
  "Account credentials must be valid JSON.":
    "アカウントの認証情報は有効な JSON である必要があります。",
  "Import between 1 and 50 accounts.":
    "インポートできるアカウントは 1〜50 件です。",
  "Each account must be a JSON object.":
    "各アカウントは JSON オブジェクトである必要があります。",
  "Imported account":
    "インポートしたアカウント",
  "An imported account must contain a refresh token or access token.":
    "インポートするアカウントには、リフレッシュトークンまたはアクセストークンが必要です。",
  "An imported refresh token requires its OAuth client ID.":
    "インポートするリフレッシュトークンには、対応する OAuth クライアント ID が必要です。",
  "Imported {0} account. Save the model to encrypt and retain it.":
    "{0} 件のアカウントをインポートしました。暗号化して保持するにはモデルを保存してください。",
  "Imported {0} accounts. Save the model to encrypt and retain them.":
    "{0} 件のアカウントをインポートしました。暗号化して保持するにはモデルを保存してください。",
  "Delete model":
    "モデルを削除",
  "Delete “{0}”?":
    "「{0}」を削除しますか？",
  "This removes the saved model configuration from this app.":
    "保存済みのモデル設定をこのアプリから削除します。",
  "Cancel":
    "キャンセル",
  "Deleting model…":
    "モデルを削除しています…",
  "Delete":
    "削除",
  "Reconnect Google account":
    "Google アカウントを再接続",
  "Add Google account":
    "Google アカウントを追加",
  "Complete Google sign-in in your browser. The account is saved to {0}.":
    "ブラウザで Google サインインを完了してください。アカウントは {0} に保存されます。",
  "Waiting for Google sign-in…":
    "Google サインインを待っています…",
  "Google did not return an account.":
    "Google からアカウントが返されませんでした。",
  "Remove Google account":
    "Google アカウントを削除",
  "Remove {0} from {1}? This model will be disabled if no enabled account remains. Other model pools and your IDE login are preserved.":
    "{1} から {0} を削除しますか？有効なアカウントが残らない場合、このモデルは無効になります。ほかのモデルプールと IDE のログインはそのまま残ります。",
  "Wait for the current account change to finish.":
    "現在のアカウント変更が終わるまでお待ちください。",
  "Edit account label":
    "アカウントのラベルを編集",
  "Update the label for {0}. Use a model pool’s account editor to change its credentials or project.":
    "{0} のラベルを更新します。認証情報やプロジェクトを変更するには、各モデルプールのアカウント編集画面を使ってください。",
  "Save account label":
    "アカウントのラベルを保存",
  "Remove account from fleet":
    "フリートからアカウントを削除",
  "Remove {0} from {1} assigned model pool?":
    "{0} を、割り当てられている {1} 個のモデルプールから削除しますか？",
  "Remove {0} from {1} assigned model pools?":
    "{0} を、割り当てられている {1} 個のモデルプールから削除しますか？",
  "Model definitions and other accounts are preserved. Pools without enabled accounts will be disabled.":
    "モデルの定義とほかのアカウントは残ります。有効なアカウントがないプールは無効になります。",
  "Remove from all pools":
    "すべてのプールから削除",
  "Reset due · refresh quota":
    "リセット時刻です · クォータを更新してください",
  "Resets in {0}d {1}h":
    "{0}日{1}時間後にリセット",
  "Resets in {0}h {1}m":
    "{0}時間{1}分後にリセット",
  "Resets in {0}m":
    "{0}分後にリセット",
  "Loading quota…":
    "クォータを読み込んでいます…",
  "Quota unavailable — Google returned no buckets.":
    "クォータを取得できません。Google から枠の情報が返されませんでした。",
  "Reported quota":
    "報告されたクォータ",
  "Weekly limit":
    "週間上限",
  "Five-hour limit":
    "5 時間上限",
  "Daily limit":
    "1 日の上限",
  "{0}% remaining":
    "残り {0}%",
  "Remaining quota unknown":
    "残りクォータ不明",
  "{0} {1} remaining quota":
    "{0} {1} の残りクォータ",
  "Google account fleet · {0} account":
    "Google アカウントフリート · {0} 件",
  "Google account fleet · {0} accounts":
    "Google アカウントフリート · {0} 件",
  "Pool for new Google account":
    "新しい Google アカウントを追加するプール",
  "+ Add Account":
    "+ アカウントを追加",
  "Refreshing quotas…":
    "クォータを更新しています…",
  "Refresh quotas":
    "クォータを更新",
  "Native Google request fallback":
    "ネイティブ Google リクエストのフォールバック",
  "Some pools enabled":
    "一部のプールで有効",
  "Each model pool keeps its own credentials, project and reported quotas. Preferred accounts are used when eligible; unknown limits are not available credit.":
    "各モデルプールは、それぞれ独自の認証情報、プロジェクト、報告されたクォータを持ちます。条件を満たす場合は優先アカウントが使われます。上限が不明でも、利用できる残高があるとは限りません。",
  "Google account fleet":
    "Google アカウントフリート",
  "{0} model pool":
    "{0} 個のモデルプール",
  "{0} model pools":
    "{0} 個のモデルプール",
  "Partially enabled":
    "一部有効",
  "Edit label":
    "ラベルを編集",
  "Remove from fleet":
    "フリートから削除",
  "{0} account {1}":
    "{0} のアカウント {1}",
  "Account: {0}":
    "アカウント：{0}",
  "Project: {0}":
    "プロジェクト：{0}",
  "Preferred":
    "優先",
  "Automatic":
    "自動",
  "Use preferred":
    "優先にする",
  "Reconnect":
    "再接続",
  "Remove":
    "削除",
  "Checking each model pool’s quota…":
    "各モデルプールのクォータを確認しています…",
  "No models match this search.":
    "検索に一致するモデルはありません。",
  "Add a provider model, discover a local server, or import a configuration to get started.":
    "プロバイダーのモデルを追加するか、ローカルサーバーを検出するか、設定をインポートして始めましょう。",
  "{0} · {1}/{2} enabled":
    "{0} · {1}/{2} 有効",
  "Discover models":
    "モデルを検出",
  "Disable group":
    "グループを無効にする",
  "Enable group":
    "グループを有効にする",
  "Not currently available in the native model picker. Direct API access remains available.":
    "現在、ネイティブのモデル選択には表示できません。API からの直接アクセスは引き続き利用できます。",
  "Enable":
    "有効にする",
  "Disable":
    "無効にする",
  "Test":
    "テスト",
  "Testing…":
    "テストしています…",
  "Connection successful.":
    "接続に成功しました。",
  "Test generation":
    "生成をテスト",
  "Edit":
    "編集",
  "Duplicate":
    "複製",
  "Effort variants":
    "推論レベルのバリエーション",
  "Create reasoning variants":
    "推論レベルのバリエーションを作成",
  "Creates three copies with low, medium and high reasoning effort. The provider must support reasoning. For Google and Anthropic formats the thinking budgets are 1,024 / 4,096 / 8,192 tokens; output limits increase if needed to fit the budget. Existing models and credentials are preserved.":
    "推論レベルを低・中・高にした 3 つのコピーを作成します。プロバイダーが推論に対応している必要があります。Google と Anthropic 形式では、思考予算はそれぞれ 1,024 / 4,096 / 8,192 トークンです。予算に収まるよう、必要に応じて出力上限も引き上げられます。既存のモデルと認証情報はそのまま残ります。",
  "Create three variants":
    "3 つのバリエーションを作成",
  "Could not load custom models.":
    "カスタムモデルを読み込めませんでした。",
  "Duplicate model":
    "モデルを複製",
  "Discover provider models":
    "プロバイダーのモデルを検出",
  "Edit model":
    "モデルを編集",
  "Add custom model":
    "カスタムモデルを追加",
  "Provider presets are unavailable. Close this dialog and try again.":
    "プロバイダーのプリセットを利用できません。このダイアログを閉じて、もう一度お試しください。",
  "Provider":
    "プロバイダー",
  "API URL":
    "API URL",
  "Cloudflare: replace ACCOUNT_ID in the API URL with your 32-character Account ID. Use the Workers AI API token template, or keep your existing authentication headers. Model discovery verifies catalog access; generation is not tested.":
    "Cloudflare：API URL の ACCOUNT_ID を、32 文字のアカウント ID に置き換えてください。Workers AI の API トークンテンプレートを使うか、既存の認証ヘッダーをそのまま使ってください。モデルの検出ではカタログへのアクセスのみを確認し、生成はテストしません。",
  "API key":
    "API キー",
  "Enter provider API key":
    "プロバイダーの API キーを入力",
  "Optional for local servers":
    "ローカルサーバーでは省略可",
  "OpenCode authentication":
    "OpenCode の認証",
  "Keyless request":
    "キーなしリクエスト",
  "OpenCode may restrict keyless free models to its own app. If the service rejects this client, add an API key or choose another model/provider.":
    "OpenCode は、キーなしの無料モデルを自社アプリでのみ利用できるよう制限している場合があります。サービスにこのクライアントが拒否された場合は、API キーを追加するか、別のモデルやプロバイダーを選んでください。",
  "API format":
    "API 形式",
  "OpenAI compatible":
    "OpenAI 互換",
  "Provider model ID":
    "プロバイダーのモデル ID",
  "Display name":
    "表示名",
  "{0} copy":
    "{0} のコピー",
  "Configuration name (unique)":
    "設定名（一意）",
  "Generated from provider and model ID when left blank":
    "空欄の場合はプロバイダーとモデル ID から自動生成されます",
  "Description":
    "説明",
  "Default Cloud Code project (optional)":
    "既定の Cloud Code プロジェクト（任意）",
  "Account selection":
    "アカウントの選び方",
  "Round robin":
    "ラウンドロビン",
  "Least loaded":
    "負荷が最も低いもの",
  "Remaining quota":
    "残りクォータ",
  "Adaptive health and load":
    "状態と負荷に応じて自動調整",
  "Maximum requests per account":
    "アカウントごとの最大リクエスト数",
  "Account cooldown (milliseconds)":
    "アカウントのクールダウン（ミリ秒）",
  "Off":
    "オフ",
  "Use this pool for matching native models":
    "一致するネイティブモデルにこのプールを使う",
  "Optional fallback uses this saved Google account pool only when a native request for the exact provider model fails. It does not change your signed-in IDE account.":
    "任意のフォールバックです。同じプロバイダーモデルへのネイティブリクエストが失敗した場合にのみ、保存済みのこの Google アカウントプールを使います。IDE にサインインしているアカウントは変わりません。",
  "Advanced settings":
    "詳細設定",
  "Reasoning effort":
    "推論レベル",
  "Provider default":
    "プロバイダーの既定値",
  "Thinking budget (tokens)":
    "思考予算（トークン）",
  "Compaction reasoning effort":
    "圧縮時の推論レベル",
  "Use normal model settings":
    "通常のモデル設定を使う",
  "Only recognized IDE continuation summaries use this effort. Choose low for faster summaries, or none if your model supports disabling reasoning. Normal chat keeps its settings.":
    "この推論レベルは、認識された IDE の継続用要約にのみ使われます。要約を速くしたい場合は low を、モデルが推論の無効化に対応している場合は none を選んでください。通常のチャットは元の設定のままです。",
  "Maximum output tokens":
    "最大出力トークン数",
  "Context window (tokens)":
    "コンテキストウィンドウ（トークン）",
  "IDE compaction threshold (%)":
    "IDE 圧縮しきい値（%）",
  "IDE default":
    "IDE の既定値",
  "Optional, 10–90% of the actual context window in new tokens since the previous checkpoint. Native counts may differ from provider totals. With many tools, start at 50%; higher values can trim older history before a full checkpoint. Leave blank for IDE defaults. The threshold is capped to reserve the model output limit plus 1,024 tokens. Set accurate context and output limits, then fully quit and reopen the IDE; the model cache may take an additional turn to refresh.":
    "任意。直前のチェックポイント以降に増えたトークン数を、実際のコンテキストウィンドウに対する 10〜90% で指定します。ネイティブの集計はプロバイダーの合計と異なる場合があります。ツールが多い場合は 50% から始めてください。値を高くすると、完全なチェックポイントの前に古い履歴が削られることがあります。空欄にすると IDE の既定値を使います。しきい値は、モデルの出力上限に 1,024 トークンを加えた分を確保できる範囲に制限されます。正確なコンテキスト上限と出力上限を設定したうえで、IDE を完全に終了して再起動してください。モデルのキャッシュが更新されるまで、さらに 1 ターンかかる場合があります。",
  "IDE 2.5.5 needs at least 50,000 input tokens after those reserves. Its native picker may show a compatibility context, for example 90,000 for a real 85,000-token model. Your saved context and provider limit remain 85,000 in that example, and the custom checkpoint policy uses that real limit.":
    "IDE 2.5.5 では、上記の予約分を差し引いたあとに最低 50,000 の入力トークンが必要です。そのため、ネイティブのモデル選択には互換用のコンテキスト値が表示される場合があります。たとえば実際は 85,000 トークンのモデルが 90,000 と表示されます。この例でも、保存したコンテキストとプロバイダーの上限は 85,000 のままで、カスタムのチェックポイント方針もこの実際の上限を使います。",
  "Request timeout (milliseconds)":
    "リクエストのタイムアウト（ミリ秒）",
  "Maximum retries (0–5)":
    "最大再試行回数（0〜5）",
  "Image input":
    "画像入力",
  "Auto detect":
    "自動検出",
  "Supported":
    "対応",
  "Unsupported":
    "非対応",
  "Endpoint path":
    "エンドポイントのパス",
  "Normalize for provider":
    "プロバイダーに合わせて正規化",
  "Use exactly as entered":
    "入力したとおりに使う",
  "TLS certificates":
    "TLS 証明書",
  "Verify certificates":
    "証明書を検証する",
  "Allow self-signed certificates":
    "自己署名証明書を許可する",
  "Model state":
    "モデルの状態",
  "Orchestrator / Executor dropdowns":
    "Orchestrator / Executor のドロップダウン",
  "Off (default)":
    "オフ（既定）",
  "Orchestrator only":
    "Orchestrator のみ",
  "Executor only":
    "Executor のみ",
  "Orchestrator and Executor":
    "Orchestrator と Executor",
  "Optional opt-in to advertise this model in the native Orchestrator Model and/or Executor Model dropdowns on CCPA-routed accounts. Accounts routed to AICode do not list custom models in those dropdowns.":
    "任意。CCPA 経由でルーティングされるアカウントで、このモデルをネイティブの Orchestrator Model や Executor Model のドロップダウンに表示します。AICode 経由のアカウントでは、これらのドロップダウンにカスタムモデルは表示されません。",
  "Fallback model configuration names (comma separated)":
    "フォールバック先モデルの設定名（カンマ区切り）",
  "Custom headers (JSON)":
    "カスタムヘッダー（JSON）",
  "Additional request fields (JSON)":
    "追加のリクエストフィールド（JSON）",
  "System prompt (added after Antigravity’s own instructions)":
    "システムプロンプト（Antigravity 自身の指示の後に追加）",
  "For example: Always answer in Turkish.":
    "例：常に日本語で回答してください。",
  "Circuit breaker":
    "サーキットブレーカー",
  "Default":
    "既定",
  "Failures before cooldown":
    "クールダウンまでの失敗回数",
  "Cooldown (milliseconds)":
    "クールダウン（ミリ秒）",
  "Search provider models":
    "プロバイダーのモデルを検索",
  "Filter by model name or ID":
    "モデル名または ID で絞り込み",
  "Custom headers":
    "カスタムヘッダー",
  "Replace ACCOUNT_ID in the Cloudflare API URL with your 32-character Account ID.":
    "Cloudflare の API URL の ACCOUNT_ID を、32 文字のアカウント ID に置き換えてください。",
  "Cloudflare Workers AI requires the OpenAI compatible API format.":
    "Cloudflare Workers AI では OpenAI 互換の API 形式が必要です。",
  "Enter a Cloudflare Workers AI API token or authentication headers.":
    "Cloudflare Workers AI の API トークンまたは認証ヘッダーを入力してください。",
  "Account concurrency":
    "アカウントの同時実行数",
  "Account cooldown":
    "アカウントのクールダウン",
  "Enter the provider model ID.":
    "プロバイダーのモデル ID を入力してください。",
  "Enter an API key for this provider.":
    "このプロバイダーの API キーを入力してください。",
  "Add and enable at least one Google account.":
    "Google アカウントを 1 件以上追加して有効にしてください。",
  "Maximum retries":
    "最大再試行回数",
  "Maximum retries cannot exceed 5.":
    "最大再試行回数は 5 を超えられません。",
  "IDE compaction threshold":
    "IDE 圧縮しきい値",
  "IDE compaction threshold cannot exceed 90%.":
    "IDE 圧縮しきい値は 90% を超えられません。",
  "Set the actual context window before configuring the IDE compaction threshold.":
    "IDE 圧縮しきい値を設定する前に、実際のコンテキストウィンドウを設定してください。",
  "Custom header values must be strings.":
    "カスタムヘッダーの値は文字列である必要があります。",
  "Thinking budget":
    "思考予算",
  "Context window":
    "コンテキストウィンドウ",
  "Timeout":
    "タイムアウト",
  "Additional request fields":
    "追加のリクエストフィールド",
  "Failure threshold":
    "失敗しきい値",
  "Cooldown":
    "クールダウン",
  "{0} of {1} models · {2} selected":
    "{1} 件中 {0} 件のモデル · {2} 件選択中",
  "Select filtered":
    "絞り込み結果を選択",
  "Select all":
    "すべて選択",
  "Clear selection":
    "選択を解除",
  "No provider models match this search.":
    "検索に一致するプロバイダーのモデルはありません。",
  "Test connection":
    "接続をテスト",
  "Test generation (may incur charges)":
    "生成をテスト（料金が発生する場合があります）",
  "Sending a short generation test…":
    "短い生成テストを送信しています…",
  "Generation succeeded.":
    "生成に成功しました。",
  "Fetch provider models":
    "プロバイダーのモデルを取得",
  "Fetching models…":
    "モデルを取得しています…",
  "Select models below, then choose Add selected.":
    "下でモデルを選び、「選択したモデルを追加」を押してください。",
  "This provider returned no models. You can enter a model ID manually.":
    "このプロバイダーからモデルが返されませんでした。モデル ID は手動で入力できます。",
  "Save model":
    "モデルを保存",
  "Add selected":
    "選択したモデルを追加",
  "Select at least one model from the fetched list.":
    "取得した一覧からモデルを 1 つ以上選んでください。",
  "Saved {0} model.":
    "{0} 件のモデルを保存しました。",
  "Saved {0} models.":
    "{0} 件のモデルを保存しました。",
  "Could not open model settings.":
    "モデル設定を開けませんでした。",
  "Export models":
    "モデルをエクスポート",
  "Import models":
    "モデルをインポート",
  "Credentials are removed from this export. Add API keys on the destination device.":
    "このエクスポートには認証情報が含まれていません。移行先のデバイスで API キーを追加してください。",
  "Paste a model configuration as JSON or an exported base64 string. Existing configurations are merged by name.":
    "JSON 形式のモデル設定、またはエクスポートした base64 文字列を貼り付けてください。既存の設定は名前ごとに統合されます。",
  "Configuration":
    "設定",
  "Copy JSON":
    "JSON をコピー",
  "Configuration copied.":
    "設定をコピーしました。",
  "Or choose a JSON file":
    "または JSON ファイルを選択",
  "Configuration files must be smaller than 2 MB.":
    "設定ファイルは 2 MB 未満にしてください。",
  "Import configuration":
    "設定をインポート",
  "Paste a configuration or choose a file first.":
    "先に設定を貼り付けるか、ファイルを選んでください。",
  "Imported {0} model. Add any missing API keys before use.":
    "{0} 件のモデルをインポートしました。使う前に、不足している API キーを追加してください。",
  "Imported {0} models. Add any missing API keys before use.":
    "{0} 件のモデルをインポートしました。使う前に、不足している API キーを追加してください。",
  "Local model servers":
    "ローカルモデルサーバー",
  "Checking Ollama, LM Studio and llama.cpp on this computer…":
    "このコンピューター上の Ollama、LM Studio、llama.cpp を確認しています…",
  "Choose a server to configure its models.":
    "モデルを設定するサーバーを選んでください。",
  "No local model servers were found. Start a server or add its URL manually.":
    "ローカルモデルサーバーが見つかりませんでした。サーバーを起動するか、URL を手動で追加してください。",
  "{0} model":
    "{0} 件のモデル",
  "{0} models":
    "{0} 件のモデル",
  "Configure":
    "設定する",
  "Test model generation":
    "モデルの生成をテスト",
  "Model: {0}":
    "モデル：{0}",
  "Sends one “Reply with OK.” request with a 1024-token output limit using this model’s saved settings. Your provider may charge for the request. No conversation content is sent.":
    "このモデルの保存済み設定で、出力上限 1024 トークンの「Reply with OK.」リクエストを 1 回送信します。プロバイダーによっては料金が発生します。会話の内容は送信されません。",
  "Run generation test":
    "生成テストを実行",
  "Proxy diagnostics":
    "プロキシの診断",
  "Measured requests from this proxy process only; restarting clears the history. Up to 200 completed requests are retained. Prompts, responses, URLs and credentials are not recorded. Gateway requests have separate history in its dashboard.":
    "このプロキシプロセスで計測したリクエストのみを表示します。再起動すると履歴は消えます。完了したリクエストは最大 200 件まで保持します。プロンプト、応答、URL、認証情報は記録しません。ゲートウェイのリクエスト履歴は、そのダッシュボードで別に確認できます。",
  "Filter by model or provider":
    "モデルまたはプロバイダーで絞り込み",
  "Exported diagnostic metadata":
    "エクスポートした診断メタデータ",
  "unknown":
    "不明",
  "{0} completed · {1} active · {2} succeeded · {3} failed · {4} cancelled":
    "完了 {0} · 実行中 {1} · 成功 {2} · 失敗 {3} · キャンセル {4}",
  "Provider-reported tokens: {0} input · {1} output · {2} cached. Usage received for {3} of {4} requests; totals exclude unknown usage.":
    "プロバイダーが報告したトークン：入力 {0} · 出力 {1} · キャッシュ {2}。{4} 件中 {3} 件のリクエストで使用量を受信しました。合計には不明な使用量は含まれません。",
  "Token usage: unknown. No provider-reported usage received yet.":
    "トークン使用量：不明。プロバイダーから使用量はまだ報告されていません。",
  "Recently used: {0}":
    "最近使用：{0}",
  "No matching requests recorded.":
    "一致するリクエストの記録はありません。",
  "Native request sent to Google through the account pool":
    "ネイティブリクエストをアカウントプール経由で Google に送信",
  "Native request sent to Google (uses Google quota)":
    "ネイティブリクエストを Google に送信（Google のクォータを使用）",
  "Asked for {0}":
    "要求されたモデル：{0}",
  "Overflow from {0} after a Google quota error":
    "Google のクォータエラーにより {0} から切り替え",
  "generation test":
    "生成テスト",
  "streaming":
    "ストリーミング",
  "request":
    "リクエスト",
  "Tokens: {0} input · {1} output · {2} cached":
    "トークン：入力 {0} · 出力 {1} · キャッシュ {2}",
  "Refresh diagnostics":
    "診断を更新",
  "Export diagnostics":
    "診断をエクスポート",
  "Clear diagnostic history":
    "診断履歴を消去",
  "Remote gateway":
    "リモートゲートウェイ",
  "Connect to your proxy gateway to import its model aliases and open its management dashboard.":
    "プロキシゲートウェイに接続して、モデルのエイリアスをインポートしたり、管理ダッシュボードを開いたりします。",
  "Gateway URL":
    "ゲートウェイ URL",
  "Gateway token":
    "ゲートウェイトークン",
  "Dashboard URL (optional)":
    "ダッシュボード URL（任意）",
  "Save connection":
    "接続を保存",
  "Gateway connection saved.":
    "ゲートウェイの接続を保存しました。",
  "Test gateway":
    "ゲートウェイをテスト",
  "Connecting…":
    "接続しています…",
  "Gateway reachable and authentication accepted.":
    "ゲートウェイに接続でき、認証も受け付けられました。",
  "Import model aliases":
    "モデルのエイリアスをインポート",
  "Imported {0} gateway model.":
    "{0} 件のゲートウェイモデルをインポートしました。",
  "Imported {0} gateway models.":
    "{0} 件のゲートウェイモデルをインポートしました。",
  "Open dashboard":
    "ダッシュボードを開く",
  "Custom Models":
    "カスタムモデル",
  "Add model":
    "モデルを追加",
  "Language":
    "言語",
  "Auto (system)":
    "自動（システム）",
  "Discover local":
    "ローカルを検出",
  "Import":
    "インポート",
  "Export":
    "エクスポート",
  "Diagnostics":
    "診断",
  "Search models":
    "モデルを検索",
  "Search by name, model ID or provider":
    "名前、モデル ID、プロバイダーで検索",
  "Google account fleet and quotas":
    "Google アカウントフリートとクォータ",
  "Provider connections, local models and remote gateways.":
    "プロバイダーへの接続、ローカルモデル、リモートゲートウェイ。",
  "Search models…":
    "モデルを検索…",
  "No matching models":
    "一致するモデルはありません",
  "Visible transcript estimate: ~{0} tokens":
    "表示中の会話の推定：約 {0} トークン",
  "Context usage unavailable":
    "コンテキスト使用量を取得できません",
  "{0} / {1} context limit ({2})":
    "{0} / コンテキスト上限 {1}（{2}）",
  "configured":
    "設定値",
  "public catalog":
    "公開カタログ",
  "{0}. Hidden prompts, tool definitions and images are not included; actual usage can be higher.":
    "{0}。非表示のプロンプト、ツール定義、画像は含まれないため、実際の使用量はこれより多い場合があります。",
  "The open conversation could not be identified.":
    "開いている会話を特定できませんでした。",
  "Click to look up the model limit in the public catalog.":
    "クリックすると、公開カタログでこのモデルの上限を調べます。",
  "Antigravity could not load":
    "Antigravity を読み込めませんでした",
  "{0} ({1})\n\nCheck the Electron and language-server logs. If this began after an update, reinstall a clean vendor build and run the patch preflight again.":
    "{0}（{1}）\n\nElectron と言語サーバーのログを確認してください。アップデート後に発生した場合は、改変されていない公式ビルドを再インストールし、パッチの事前チェックをもう一度実行してください。",
};
