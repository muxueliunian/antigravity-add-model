/** Simplified Chinese messages. Keys are the exact English source text; see src/i18n.ts. */
export const zhCN: Readonly<Record<string, string>> = {
  "The operation could not be completed.":
    "无法完成此操作。",
  "{0} must be a JSON object.":
    "{0}必须是 JSON 对象。",
  "{0} must be a whole number of at least {1}.":
    "{0}必须是不小于 {1} 的整数。",
  "Enter a complete http:// or https:// API URL.":
    "请输入完整的 http:// 或 https:// API 地址。",
  "Use an HTTP or HTTPS URL. Enter credentials in the API key field.":
    "请使用 HTTP 或 HTTPS 地址。凭据请填写在 API 密钥字段中。",
  "Close":
    "关闭",
  "Google accounts":
    "Google 账号",
  "Add up to 50 accounts you own using Antigravity sign-in, your Desktop OAuth client, or a credential file. Save the model to retain changes. Existing secrets stay masked. Prepare account checks the Cloud Code project and may activate the available free tier.":
    "最多可添加 50 个你自己的账号，可通过 Antigravity 登录、你的桌面 OAuth 客户端或凭据文件添加。保存模型后更改才会保留。已有的密钥会保持遮盖。“准备账号”会检查 Cloud Code 项目，并可能启用可用的免费层级。",
  "An account needs an ID and a refresh token or access token.":
    "账号需要 ID，以及刷新令牌或访问令牌。",
  "An OAuth client ID is required with a refresh token.":
    "使用刷新令牌时必须提供 OAuth 客户端 ID。",
  "A model can contain at most 50 Google accounts.":
    "一个模型最多只能包含 50 个 Google 账号。",
  "Edit account":
    "编辑账号",
  "Add account credentials":
    "添加账号凭据",
  "Account ID":
    "账号 ID",
  "Label":
    "标签",
  "Desktop OAuth client ID":
    "桌面 OAuth 客户端 ID",
  "OAuth client secret (if required)":
    "OAuth 客户端密钥（如需要）",
  "Refresh token":
    "刷新令牌",
  "Access token (optional with refresh token)":
    "访问令牌（有刷新令牌时可不填）",
  "Access token expiry (Unix milliseconds)":
    "访问令牌过期时间（Unix 毫秒）",
  "Cloud project (optional)":
    "Cloud 项目（可选）",
  "Apply account":
    "应用账号",
  "That account ID already exists.":
    "该账号 ID 已存在。",
  "Token expiry":
    "令牌过期时间",
  "Keep the account ID unchanged when using masked credentials.":
    "使用已遮盖的凭据时，请不要修改账号 ID。",
  "Account updated. Save the model to keep these changes.":
    "账号已更新。保存模型后这些更改才会保留。",
  "Cancel account edit":
    "取消编辑账号",
  "No Google accounts configured.":
    "尚未配置 Google 账号。",
  "Disabled":
    "已停用",
  "Enabled":
    "已启用",
  "Enable account":
    "启用账号",
  "Disable account":
    "停用账号",
  "Test account":
    "测试账号",
  "Checking account access and quota…":
    "正在检查账号访问权限和配额…",
  "Account verified. Quota: {0}":
    "账号验证成功。配额：{0}",
  "Account verified. Generation was not tested.":
    "账号验证成功。未测试生成。",
  "Prepare account":
    "准备账号",
  "Wait for the current Google account operation or cancel it.":
    "请等待当前的 Google 账号操作完成，或将其取消。",
  "Preparing account access and Cloud Code project…":
    "正在准备账号访问权限和 Cloud Code 项目…",
  "Account preparation did not return the selected account.":
    "账号准备结果未返回所选账号。",
  "Account prepared. Save the model to retain the project. Generation was not tested.":
    "账号已准备好。保存模型以保留该项目。未测试生成。",
  "Remove account":
    "移除账号",
  "Add account":
    "添加账号",
  "Pool status":
    "账号池状态",
  "Sign in with Google":
    "使用 Google 登录",
  "Sign-in method":
    "登录方式",
  "Antigravity account":
    "Antigravity 账号",
  "My Desktop OAuth client":
    "我的桌面 OAuth 客户端",
  "Account label":
    "账号标签",
  "Sign in through your browser using the installed Antigravity app’s OAuth client. This prepares your Cloud Code project and may activate the available free tier. A recognized Antigravity installation is required. Repeat for each account, then save the model. Generation must be tested separately.":
    "使用已安装的 Antigravity 应用的 OAuth 客户端，在浏览器中登录。这会准备你的 Cloud Code 项目，并可能启用可用的免费层级。需要能识别到的 Antigravity 安装。每个账号重复一次，然后保存模型。生成功能需要单独测试。",
  "Enter a Desktop OAuth client from your Google Cloud project. Your project and account must have access to the configured Cloud Code service. Repeat Sign in with Google for each account, then save the model.":
    "请填写你 Google Cloud 项目中的桌面 OAuth 客户端。你的项目和账号必须能访问所配置的 Cloud Code 服务。每个账号重复一次“使用 Google 登录”，然后保存模型。",
  "Enter your Desktop OAuth client ID.":
    "请输入你的桌面 OAuth 客户端 ID。",
  "Complete consent in your browser, then wait for account preparation. Browser login expires after two minutes.":
    "请在浏览器中完成授权，然后等待账号准备完成。浏览器登录将在两分钟后过期。",
  "Complete consent in your browser. This login expires after two minutes.":
    "请在浏览器中完成授权。此次登录将在两分钟后过期。",
  "Google login did not return an account.":
    "Google 登录没有返回账号。",
  "Account authorized. Save the model within 10 minutes to retain it; otherwise sign in again. Use Test account to check service access and quota, then Test generation to verify a model response.":
    "账号已授权。请在 10 分钟内保存模型以保留它，否则需要重新登录。先用“测试账号”检查服务访问权限和配额，再用“测试生成”确认模型能正常回复。",
  "Cancel Google login":
    "取消 Google 登录",
  "Google login cancelled.":
    "已取消 Google 登录。",
  "Import account credentials":
    "导入账号凭据",
  "Import your own authorized_user JSON, an account object, or an accounts array. Importing does not open a browser or make network requests.":
    "导入你自己的 authorized_user JSON、账号对象或账号数组。导入不会打开浏览器，也不会发起网络请求。",
  "Account JSON":
    "账号 JSON",
  "Credential JSON file":
    "凭据 JSON 文件",
  "Account files must be smaller than 512 KB.":
    "账号文件必须小于 512 KB。",
  "Import accounts":
    "导入账号",
  "Account credentials must be valid JSON.":
    "账号凭据必须是有效的 JSON。",
  "Import between 1 and 50 accounts.":
    "请导入 1 到 50 个账号。",
  "Each account must be a JSON object.":
    "每个账号都必须是 JSON 对象。",
  "Imported account":
    "导入的账号",
  "An imported account must contain a refresh token or access token.":
    "导入的账号必须包含刷新令牌或访问令牌。",
  "An imported refresh token requires its OAuth client ID.":
    "导入的刷新令牌需要对应的 OAuth 客户端 ID。",
  "Imported {0} account. Save the model to encrypt and retain it.":
    "已导入 {0} 个账号。保存模型后才会加密并保留。",
  "Imported {0} accounts. Save the model to encrypt and retain them.":
    "已导入 {0} 个账号。保存模型后才会加密并保留。",
  "Delete model":
    "删除模型",
  "Delete “{0}”?":
    "删除“{0}”？",
  "This removes the saved model configuration from this app.":
    "这会从本应用中移除已保存的模型配置。",
  "Cancel":
    "取消",
  "Deleting model…":
    "正在删除模型…",
  "Delete":
    "删除",
  "Reconnect Google account":
    "重新连接 Google 账号",
  "Add Google account":
    "添加 Google 账号",
  "Complete Google sign-in in your browser. The account is saved to {0}.":
    "请在浏览器中完成 Google 登录。账号将保存到 {0}。",
  "Waiting for Google sign-in…":
    "正在等待 Google 登录…",
  "Google did not return an account.":
    "Google 没有返回账号。",
  "Remove Google account":
    "移除 Google 账号",
  "Remove {0} from {1}? This model will be disabled if no enabled account remains. Other model pools and your IDE login are preserved.":
    "要从 {1} 中移除 {0} 吗？如果没有剩余的已启用账号，此模型将被停用。其他模型池和你的 IDE 登录不受影响。",
  "Wait for the current account change to finish.":
    "请等待当前账号更改完成。",
  "Edit account label":
    "编辑账号标签",
  "Update the label for {0}. Use a model pool’s account editor to change its credentials or project.":
    "更新 {0} 的标签。要修改凭据或项目，请使用对应模型池的账号编辑器。",
  "Save account label":
    "保存账号标签",
  "Remove account from fleet":
    "从账号集群中移除账号",
  "Remove {0} from {1} assigned model pool?":
    "要将 {0} 从已分配的 {1} 个模型池中移除吗？",
  "Remove {0} from {1} assigned model pools?":
    "要将 {0} 从已分配的 {1} 个模型池中移除吗？",
  "Model definitions and other accounts are preserved. Pools without enabled accounts will be disabled.":
    "模型定义和其他账号会保留。没有已启用账号的模型池将被停用。",
  "Remove from all pools":
    "从所有模型池中移除",
  "Reset due · refresh quota":
    "已到重置时间 · 请刷新配额",
  "Resets in {0}d {1}h":
    "{0} 天 {1} 小时后重置",
  "Resets in {0}h {1}m":
    "{0} 小时 {1} 分钟后重置",
  "Resets in {0}m":
    "{0} 分钟后重置",
  "Loading quota…":
    "正在加载配额…",
  "Quota unavailable — Google returned no buckets.":
    "配额不可用：Google 没有返回任何配额项。",
  "Reported quota":
    "已报告的配额",
  "Weekly limit":
    "每周限额",
  "Five-hour limit":
    "五小时限额",
  "Daily limit":
    "每日限额",
  "{0}% remaining":
    "剩余 {0}%",
  "Remaining quota unknown":
    "剩余配额未知",
  "{0} {1} remaining quota":
    "{0} {1} 剩余配额",
  "Google account fleet · {0} account":
    "Google 账号集群 · {0} 个账号",
  "Google account fleet · {0} accounts":
    "Google 账号集群 · {0} 个账号",
  "Pool for new Google account":
    "新 Google 账号所属的模型池",
  "+ Add Account":
    "+ 添加账号",
  "Refreshing quotas…":
    "正在刷新配额…",
  "Refresh quotas":
    "刷新配额",
  "Native Google request fallback":
    "原生 Google 请求回退",
  "Some pools enabled":
    "部分模型池已启用",
  "Each model pool keeps its own credentials, project and reported quotas. Preferred accounts are used when eligible; unknown limits are not available credit.":
    "每个模型池都有各自的凭据、项目和已报告的配额。符合条件时会优先使用首选账号；未知的限额不代表可用额度。",
  "Google account fleet":
    "Google 账号集群",
  "{0} model pool":
    "{0} 个模型池",
  "{0} model pools":
    "{0} 个模型池",
  "Partially enabled":
    "部分启用",
  "Edit label":
    "编辑标签",
  "Remove from fleet":
    "从集群中移除",
  "{0} account {1}":
    "{0} 的账号 {1}",
  "Account: {0}":
    "账号：{0}",
  "Project: {0}":
    "项目：{0}",
  "Preferred":
    "首选",
  "Automatic":
    "自动",
  "Use preferred":
    "设为首选",
  "Reconnect":
    "重新连接",
  "Remove":
    "移除",
  "Checking each model pool’s quota…":
    "正在检查每个模型池的配额…",
  "No models match this search.":
    "没有与搜索匹配的模型。",
  "Add a provider model, discover a local server, or import a configuration to get started.":
    "添加服务商模型、发现本地服务器或导入配置，即可开始使用。",
  "{0} · {1}/{2} enabled":
    "{0} · 已启用 {1}/{2}",
  "Discover models":
    "发现模型",
  "Disable group":
    "停用整组",
  "Enable group":
    "启用整组",
  "Not currently available in the native model picker. Direct API access remains available.":
    "当前无法在原生模型选择器中使用。仍可通过 API 直接访问。",
  "Enable":
    "启用",
  "Disable":
    "停用",
  "Test":
    "测试",
  "Testing…":
    "正在测试…",
  "Connection successful.":
    "连接成功。",
  "Test generation":
    "测试生成",
  "Edit":
    "编辑",
  "Duplicate":
    "复制",
  "Effort variants":
    "推理强度变体",
  "Create reasoning variants":
    "创建推理强度变体",
  "Creates three copies with low, medium and high reasoning effort. The provider must support reasoning. For Google and Anthropic formats the thinking budgets are 1,024 / 4,096 / 8,192 tokens; output limits increase if needed to fit the budget. Existing models and credentials are preserved.":
    "将创建三个副本，推理强度分别为低、中、高。服务商必须支持推理。对于 Google 和 Anthropic 格式，思考预算分别为 1,024 / 4,096 / 8,192 个 token；如有需要，输出上限会相应提高以容纳该预算。现有模型和凭据会保留。",
  "Create three variants":
    "创建三个变体",
  "Could not load custom models.":
    "无法加载自定义模型。",
  "Duplicate model":
    "复制模型",
  "Discover provider models":
    "发现服务商模型",
  "Edit model":
    "编辑模型",
  "Add custom model":
    "添加自定义模型",
  "Provider presets are unavailable. Close this dialog and try again.":
    "服务商预设不可用。请关闭此对话框后重试。",
  "Provider":
    "服务商",
  "API URL":
    "API 地址",
  "Cloudflare: replace ACCOUNT_ID in the API URL with your 32-character Account ID. Use the Workers AI API token template, or keep your existing authentication headers. Model discovery verifies catalog access; generation is not tested.":
    "Cloudflare：请将 API 地址中的 ACCOUNT_ID 替换为你的 32 位账户 ID。请使用 Workers AI API 令牌模板，或保留现有的身份验证请求头。模型发现只验证模型目录的访问权限，不会测试生成。",
  "API key":
    "API 密钥",
  "Enter provider API key":
    "请输入服务商的 API 密钥",
  "Optional for local servers":
    "本地服务器可不填",
  "OpenCode authentication":
    "OpenCode 身份验证",
  "Keyless request":
    "无密钥请求",
  "OpenCode may restrict keyless free models to its own app. If the service rejects this client, add an API key or choose another model/provider.":
    "OpenCode 可能会限制免费模型只能在其自家应用中无密钥使用。如果服务拒绝了此客户端，请添加 API 密钥，或换用其他模型/服务商。",
  "API format":
    "API 格式",
  "OpenAI compatible":
    "OpenAI 兼容",
  "Provider model ID":
    "服务商模型 ID",
  "Display name":
    "显示名称",
  "{0} copy":
    "{0} 副本",
  "Configuration name (unique)":
    "配置名称（唯一）",
  "Generated from provider and model ID when left blank":
    "留空时将根据服务商和模型 ID 自动生成",
  "Description":
    "描述",
  "Default Cloud Code project (optional)":
    "默认 Cloud Code 项目（可选）",
  "Account selection":
    "账号选择策略",
  "Round robin":
    "轮询",
  "Least loaded":
    "负载最低优先",
  "Remaining quota":
    "剩余配额",
  "Adaptive health and load":
    "综合健康状况与负载",
  "Maximum requests per account":
    "每个账号的最大请求数",
  "Account cooldown (milliseconds)":
    "账号冷却时间（毫秒）",
  "Off":
    "关闭",
  "Use this pool for matching native models":
    "对匹配的原生模型使用此模型池",
  "Optional fallback uses this saved Google account pool only when a native request for the exact provider model fails. It does not change your signed-in IDE account.":
    "可选的回退功能：仅当针对该服务商模型的原生请求失败时，才使用这个已保存的 Google 账号池。它不会改变你在 IDE 中登录的账号。",
  "Advanced settings":
    "高级设置",
  "Reasoning effort":
    "推理强度",
  "Provider default":
    "服务商默认值",
  "Thinking budget (tokens)":
    "思考预算（token）",
  "Compaction reasoning effort":
    "压缩时的推理强度",
  "Use normal model settings":
    "沿用模型的常规设置",
  "Only recognized IDE continuation summaries use this effort. Choose low for faster summaries, or none if your model supports disabling reasoning. Normal chat keeps its settings.":
    "只有被识别出的 IDE 续接摘要会使用这个推理强度。想更快生成摘要可选“low”；如果模型支持关闭推理，可选“none”。普通对话保持原有设置。",
  "Maximum output tokens":
    "最大输出 token 数",
  "Context window (tokens)":
    "上下文窗口（token）",
  "IDE compaction threshold (%)":
    "IDE 压缩阈值（%）",
  "IDE default":
    "IDE 默认值",
  "Optional, 10–90% of the actual context window in new tokens since the previous checkpoint. Native counts may differ from provider totals. With many tools, start at 50%; higher values can trim older history before a full checkpoint. Leave blank for IDE defaults. The threshold is capped to reserve the model output limit plus 1,024 tokens. Set accurate context and output limits, then fully quit and reopen the IDE; the model cache may take an additional turn to refresh.":
    "可选，取值为实际上下文窗口的 10–90%，按自上一个检查点以来新增的 token 计算。原生统计可能与服务商的总数不同。工具较多时建议从 50% 开始；数值越高，越可能在完整检查点之前截掉较早的历史。留空则使用 IDE 默认值。阈值上限会预留出模型输出上限再加 1,024 个 token。请设置准确的上下文和输出上限，然后完全退出并重新打开 IDE；模型缓存可能还需要再过一轮对话才会刷新。",
  "IDE 2.5.5 needs at least 50,000 input tokens after those reserves. Its native picker may show a compatibility context, for example 90,000 for a real 85,000-token model. Your saved context and provider limit remain 85,000 in that example, and the custom checkpoint policy uses that real limit.":
    "IDE 2.5.5 在扣除上述预留后至少需要 50,000 个输入 token。它的原生选择器可能会显示一个兼容用的上下文值，例如真实上下文为 85,000 token 的模型会显示为 90,000。在这个例子中，你保存的上下文和服务商上限仍然是 85,000，自定义检查点策略也使用这个真实上限。",
  "Request timeout (milliseconds)":
    "请求超时（毫秒）",
  "Maximum retries (0–5)":
    "最大重试次数（0–5）",
  "Image input":
    "图片输入",
  "Auto detect":
    "自动检测",
  "Supported":
    "支持",
  "Unsupported":
    "不支持",
  "Endpoint path":
    "端点路径",
  "Normalize for provider":
    "按服务商规范化",
  "Use exactly as entered":
    "按输入原样使用",
  "TLS certificates":
    "TLS 证书",
  "Verify certificates":
    "验证证书",
  "Allow self-signed certificates":
    "允许自签名证书",
  "Model state":
    "模型状态",
  "Orchestrator / Executor dropdowns":
    "Orchestrator / Executor 下拉菜单",
  "Off (default)":
    "关闭（默认）",
  "Orchestrator only":
    "仅 Orchestrator",
  "Executor only":
    "仅 Executor",
  "Orchestrator and Executor":
    "Orchestrator 和 Executor",
  "Optional opt-in to advertise this model in the native Orchestrator Model and/or Executor Model dropdowns on CCPA-routed accounts. Accounts routed to AICode do not list custom models in those dropdowns.":
    "可选：在通过 CCPA 路由的账号上，将此模型显示在原生的 Orchestrator Model 和/或 Executor Model 下拉菜单中。通过 AICode 路由的账号不会在这些下拉菜单中列出自定义模型。",
  "Fallback model configuration names (comma separated)":
    "备用模型的配置名称（用逗号分隔）",
  "Custom headers (JSON)":
    "自定义请求头（JSON）",
  "Additional request fields (JSON)":
    "附加请求字段（JSON）",
  "System prompt (added after Antigravity’s own instructions)":
    "系统提示词（追加在 Antigravity 自身指令之后）",
  "For example: Always answer in Turkish.":
    "例如：始终用中文回答。",
  "Circuit breaker":
    "熔断器",
  "Default":
    "默认",
  "Failures before cooldown":
    "冷却前允许的失败次数",
  "Cooldown (milliseconds)":
    "冷却时间（毫秒）",
  "Search provider models":
    "搜索服务商模型",
  "Filter by model name or ID":
    "按模型名称或 ID 筛选",
  "Custom headers":
    "自定义请求头",
  "Replace ACCOUNT_ID in the Cloudflare API URL with your 32-character Account ID.":
    "请将 Cloudflare API 地址中的 ACCOUNT_ID 替换为你的 32 位账户 ID。",
  "Cloudflare Workers AI requires the OpenAI compatible API format.":
    "Cloudflare Workers AI 需要使用 OpenAI 兼容的 API 格式。",
  "Enter a Cloudflare Workers AI API token or authentication headers.":
    "请输入 Cloudflare Workers AI 的 API 令牌或身份验证请求头。",
  "Account concurrency":
    "账号并发数",
  "Account cooldown":
    "账号冷却时间",
  "Enter the provider model ID.":
    "请输入服务商模型 ID。",
  "Enter an API key for this provider.":
    "请输入此服务商的 API 密钥。",
  "Add and enable at least one Google account.":
    "请至少添加并启用一个 Google 账号。",
  "Maximum retries":
    "最大重试次数",
  "Maximum retries cannot exceed 5.":
    "最大重试次数不能超过 5。",
  "IDE compaction threshold":
    "IDE 压缩阈值",
  "IDE compaction threshold cannot exceed 90%.":
    "IDE 压缩阈值不能超过 90%。",
  "Set the actual context window before configuring the IDE compaction threshold.":
    "配置 IDE 压缩阈值之前，请先设置实际的上下文窗口。",
  "Custom header values must be strings.":
    "自定义请求头的值必须是字符串。",
  "Thinking budget":
    "思考预算",
  "Context window":
    "上下文窗口",
  "Timeout":
    "超时",
  "Additional request fields":
    "附加请求字段",
  "Failure threshold":
    "失败阈值",
  "Cooldown":
    "冷却时间",
  "{0} of {1} models · {2} selected":
    "{1} 个模型中显示 {0} 个 · 已选择 {2} 个",
  "Select filtered":
    "选择筛选结果",
  "Select all":
    "全选",
  "Clear selection":
    "清除选择",
  "No provider models match this search.":
    "没有与搜索匹配的服务商模型。",
  "Test connection":
    "测试连接",
  "Test generation (may incur charges)":
    "测试生成（可能产生费用）",
  "Sending a short generation test…":
    "正在发送一个简短的生成测试…",
  "Generation succeeded.":
    "生成成功。",
  "Fetch provider models":
    "获取服务商模型",
  "Fetching models…":
    "正在获取模型…",
  "Select models below, then choose Add selected.":
    "在下方选择模型，然后点击“添加所选”。",
  "This provider returned no models. You can enter a model ID manually.":
    "此服务商没有返回任何模型。你可以手动输入模型 ID。",
  "Save model":
    "保存模型",
  "Add selected":
    "添加所选",
  "Select at least one model from the fetched list.":
    "请从获取到的列表中至少选择一个模型。",
  "Saved {0} model.":
    "已保存 {0} 个模型。",
  "Saved {0} models.":
    "已保存 {0} 个模型。",
  "Could not open model settings.":
    "无法打开模型设置。",
  "Export models":
    "导出模型",
  "Import models":
    "导入模型",
  "Credentials are removed from this export. Add API keys on the destination device.":
    "导出内容中已移除凭据。请在目标设备上重新添加 API 密钥。",
  "Paste a model configuration as JSON or an exported base64 string. Existing configurations are merged by name.":
    "粘贴 JSON 格式的模型配置，或导出的 base64 字符串。已有配置会按名称合并。",
  "Configuration":
    "配置",
  "Copy JSON":
    "复制 JSON",
  "Configuration copied.":
    "配置已复制。",
  "Or choose a JSON file":
    "或选择一个 JSON 文件",
  "Configuration files must be smaller than 2 MB.":
    "配置文件必须小于 2 MB。",
  "Import configuration":
    "导入配置",
  "Paste a configuration or choose a file first.":
    "请先粘贴配置或选择文件。",
  "Imported {0} model. Add any missing API keys before use.":
    "已导入 {0} 个模型。使用前请补全缺少的 API 密钥。",
  "Imported {0} models. Add any missing API keys before use.":
    "已导入 {0} 个模型。使用前请补全缺少的 API 密钥。",
  "Local model servers":
    "本地模型服务器",
  "Checking Ollama, LM Studio and llama.cpp on this computer…":
    "正在检查本机上的 Ollama、LM Studio 和 llama.cpp…",
  "Choose a server to configure its models.":
    "选择一个服务器来配置它的模型。",
  "No local model servers were found. Start a server or add its URL manually.":
    "没有找到本地模型服务器。请启动服务器，或手动添加它的地址。",
  "{0} model":
    "{0} 个模型",
  "{0} models":
    "{0} 个模型",
  "Configure":
    "配置",
  "Test model generation":
    "测试模型生成",
  "Model: {0}":
    "模型：{0}",
  "Sends one “Reply with OK.” request with a 1024-token output limit using this model’s saved settings. Your provider may charge for the request. No conversation content is sent.":
    "将使用此模型已保存的设置，发送一次“Reply with OK.”请求，输出上限为 1024 个 token。服务商可能会对该请求收费。不会发送任何对话内容。",
  "Run generation test":
    "运行生成测试",
  "Proxy diagnostics":
    "代理诊断",
  "Measured requests from this proxy process only; restarting clears the history. Up to 200 completed requests are retained. Prompts, responses, URLs and credentials are not recorded. Gateway requests have separate history in its dashboard.":
    "仅统计当前代理进程实际处理的请求，重启后历史会清空。最多保留 200 条已完成的请求。不会记录提示词、回复、URL 或凭据。网关请求的历史记录在其控制台中单独查看。",
  "Filter by model or provider":
    "按模型或服务商筛选",
  "Exported diagnostic metadata":
    "导出的诊断元数据",
  "unknown":
    "未知",
  "{0} completed · {1} active · {2} succeeded · {3} failed · {4} cancelled":
    "已完成 {0} · 进行中 {1} · 成功 {2} · 失败 {3} · 已取消 {4}",
  "Provider-reported tokens: {0} input · {1} output · {2} cached. Usage received for {3} of {4} requests; totals exclude unknown usage.":
    "服务商报告的 token：输入 {0} · 输出 {1} · 缓存 {2}。已收到 {4} 个请求中 {3} 个的用量；总数不含未知用量。",
  "Token usage: unknown. No provider-reported usage received yet.":
    "token 用量：未知。尚未收到服务商报告的用量。",
  "Recently used: {0}":
    "最近使用：{0}",
  "No matching requests recorded.":
    "没有匹配的请求记录。",
  "Native request sent to Google through the account pool":
    "原生请求已通过账号池发送到 Google",
  "Native request sent to Google (uses Google quota)":
    "原生请求已发送到 Google（消耗 Google 配额）",
  "Asked for {0}":
    "请求的模型：{0}",
  "Overflow from {0} after a Google quota error":
    "Google 配额错误后从 {0} 转来",
  "generation test":
    "生成测试",
  "streaming":
    "流式",
  "request":
    "请求",
  "Tokens: {0} input · {1} output · {2} cached":
    "token：输入 {0} · 输出 {1} · 缓存 {2}",
  "Refresh diagnostics":
    "刷新诊断",
  "Export diagnostics":
    "导出诊断",
  "Clear diagnostic history":
    "清除诊断历史",
  "Remote gateway":
    "远程网关",
  "Connect to your proxy gateway to import its model aliases and open its management dashboard.":
    "连接到你的代理网关，导入它的模型别名并打开它的管理控制台。",
  "Gateway URL":
    "网关地址",
  "Gateway token":
    "网关令牌",
  "Dashboard URL (optional)":
    "控制台地址（可选）",
  "Save connection":
    "保存连接",
  "Gateway connection saved.":
    "网关连接已保存。",
  "Test gateway":
    "测试网关",
  "Connecting…":
    "正在连接…",
  "Gateway reachable and authentication accepted.":
    "网关可以访问，身份验证已通过。",
  "Import model aliases":
    "导入模型别名",
  "Imported {0} gateway model.":
    "已导入 {0} 个网关模型。",
  "Imported {0} gateway models.":
    "已导入 {0} 个网关模型。",
  "Open dashboard":
    "打开控制台",
  "Custom Models":
    "自定义模型",
  "Add model":
    "添加模型",
  "Language":
    "语言",
  "Auto (system)":
    "自动（跟随系统）",
  "Discover local":
    "发现本地模型",
  "Import":
    "导入",
  "Export":
    "导出",
  "Diagnostics":
    "诊断",
  "Search models":
    "搜索模型",
  "Search by name, model ID or provider":
    "按名称、模型 ID 或服务商搜索",
  "Google account fleet and quotas":
    "Google 账号集群与配额",
  "Provider connections, local models and remote gateways.":
    "服务商连接、本地模型和远程网关。",
  "Search models…":
    "搜索模型…",
  "No matching models":
    "没有匹配的模型",
  "Visible transcript estimate: ~{0} tokens":
    "可见对话估算：约 {0} 个 token",
  "Context usage unavailable":
    "上下文用量不可用",
  "{0} / {1} context limit ({2})":
    "{0} / 上下文上限 {1}（{2}）",
  "configured":
    "已配置",
  "public catalog":
    "公开目录",
  "{0}. Hidden prompts, tool definitions and images are not included; actual usage can be higher.":
    "{0}。不包括隐藏的提示词、工具定义和图片，实际用量可能更高。",
  "The open conversation could not be identified.":
    "无法识别当前打开的对话。",
  "Click to look up the model limit in the public catalog.":
    "点击可在公开目录中查询该模型的上下文上限。",
  "Antigravity could not load":
    "Antigravity 无法加载",
  "{0} ({1})\n\nCheck the Electron and language-server logs. If this began after an update, reinstall a clean vendor build and run the patch preflight again.":
    "{0}（{1}）\n\n请检查 Electron 和语言服务器的日志。如果是在更新后开始出现的，请重新安装未经修改的官方版本，然后再次运行补丁预检。",
};
