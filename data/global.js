/* ==========================================================================
   Part 1: Core Methodology, 10 Connection Mechanisms & 5 Global Tech Giants
   Verified as of Late 2026
   ========================================================================== */

window.ATLAS_LINK_TYPES = [
  {
    id: "SSO",
    label: "① 同号直登 (SSO)",
    short: "SSO 同号",
    principle: "同一个主体账号（如 @gmail.com、微软 MSA、华为账号）通过统一身份提供方（IdP）直接免密切换进入目标产品。",
    devAction: "开发者作为「用户」使用产品时无需额外观测凭证；若让第三方网站共享该登录态，需走 OIDC（OpenID Connect）标准。",
    examples: "登录 Gmail 后直接进 YouTube / Google Cloud Console；用微信扫码直登腾讯云控制台。"
  },
  {
    id: "OAuth",
    label: "② 用户授权 (OAuth 2.0)",
    short: "OAuth 2.0",
    principle: "开发者应用不能直接拿用户密码，而是弹窗请求用户同意特定权限范围（Scopes），换取短期 Access Token 与 Refresh Token 代用户操作。",
    devAction: "在开放平台/云控制台注册 OAuth Client ID，配置回调 Redirect URI，申请最小 Scope（如 drive.file），并妥善加密存储 Refresh Token。",
    examples: "第三方 App 读写用户的 Google Drive / OneDrive / 百度网盘；微信网页授权获取 OpenID/UnionID。"
  },
  {
    id: "APIKey",
    label: "③ 接口密钥 (API Key)",
    short: "API Key",
    principle: "一串静态长字符串，仅标识「调用方属于哪个开发者项目（Project）并扣谁的钱」，不代表任何终端具体用户身份。",
    devAction: "严禁硬编码在前端/移动端代码库中！必须在控制台配置 IP 白名单、HTTP Referrer 限制或 API 调用范围限制。",
    examples: "Google AI Studio 的 Gemini API Key、高德/百度地图 Web 服务 Key、阿里云百炼 DashScope API-Key。"
  },
  {
    id: "IAM",
    label: "④ 服务账号与权限 (IAM/RAM/CAM)",
    short: "服务账号/IAM",
    principle: "工业区核心机制：主账号（Root）权力过大绝不直接写进代码，而是创建「机器专用虚拟户口（Service Account / 子用户 / Role）」并赋予最小 RBAC 策略。",
    devAction: "生成 AK/SK（AccessKey ID / Secret）或使用云原生免密钥 Workload Identity / 实例角色（Instance Profile / Managed Identity）。",
    examples: "GCP Service Account JSON、AWS IAM Role + STS 临时凭证、阿里云 RAM 子用户 AK/SK、腾讯云 CAM SecretId/SecretKey。"
  },
  {
    id: "Console",
    label: "⑤ 开发者控制台 (Console)",
    short: "Console",
    principle: "大厂为开发者提供的 Web 管理中枢，用于创建应用（AppID）、开启 API 开关、查看调用监控、管理密钥与配置 Webhook。",
    devAction: "区分清楚同一大厂的不同控制台（如「云基础设施控制台」vs「小程序/移动应用开放平台控制台」vs「商家广告后台」）。",
    examples: "console.cloud.google.com、portal.azure.com、mp.weixin.qq.com、open.dingtalk.com。"
  },
  {
    id: "CLI",
    label: "⑥ 命令行与开发包 (CLI / SDK)",
    short: "CLI/SDK",
    principle: "把复杂的 HTTP 签名（如 AWS SigV4、微信支付 APIv3 签名）与 Token 刷新逻辑封装为本地命令行工具或语言库。",
    devAction: "本地执行 CLI login（如 gcloud auth application-default login 或 aws configure sso）将凭证写入本地配置文件供 SDK 自动读取。",
    examples: "gcloud / az / aws / aliyun / tccli 命令行；Firebase SDK、Microsoft Graph SDK、飞书 lark-oapi SDK。"
  },
  {
    id: "CloudDrive",
    label: "⑦ 云盘配额挂载 (Cloud Drive)",
    short: "云盘存储",
    principle: "重点区分：商业区「个人/企业云盘」（挂在用户个人主体账号的 15GB/2TB 配额下）与工业区「对象存储 Bucket」（挂在云项目下按 GB/流量后付费）。",
    devAction: "存用户自己的私人文档用 Drive/OneDrive/网盘 OAuth API；存应用自身的静态资源与业务数据用 GCS/S3/OSS/COS 对象存储。",
    examples: "Google Drive (15GB 个人户口) vs Cloud Storage Bucket (GCP 项目)；百度网盘 vs 百度云 BOS。"
  },
  {
    id: "Billing",
    label: "⑧ 计费与订阅绑定 (Billing)",
    short: "计费绑定",
    principle: "主体账号 ≠ 付款账户。大厂通常将「计费账户（Billing Account / 订阅 Subscription）」独立抽象，一个计费账户可挂载给多个项目或多个部门报销。",
    devAction: "注意区分「C 端会员订阅（如 Google One / 88VIP / 大会员）」与「工业区 API 按量计费（Pay-as-you-go）」完全不互通！",
    examples: "开通了 ChatGPT Plus / Gemini Advanced 会员，调用 API 依然要在云控制台单独绑信用卡按 Token 付费。"
  },
  {
    id: "DevProgram",
    label: "⑨ 开发者计划与实名认证",
    short: "开发者认证",
    principle: "进入大厂应用商店或申请高权限接口（如支付、手机号获取）的「准入营业执照」，通常强制要求个人身份证人脸核验或企业对公打款/邓白氏编码。",
    devAction: "提前规划资质审核周期（企业邓白氏编码 D-U-N-S 与微信/华为企业认证通常需 3~7 个工作日）及年费预算。",
    examples: "Apple Developer Program ($99/年)、Google Play Console ($25 一次性)、微信开放平台认证 (¥300/年)、国内各云强实名认证。"
  },
  {
    id: "OpenPlatform",
    label: "⑩ 开放平台与小程序容器",
    short: "开放平台",
    principle: "在超级 App（微信、抖音、支付宝、飞书、钉钉、HarmonyOS）内部运行代码沙箱，用户身份与宿主 App 强绑定，通过宿主 JSBridge 调取原生能力。",
    devAction: "在对应开放平台创建小程序/机器人获取 AppID + AppSecret，前端调 login() 拿临时 code，后端用 code 换取宿主用户唯一标识。",
    examples: "微信小程序 (wx.login → OpenID/UnionID)、抖音小程序、飞书/钉钉企业自建应用、HarmonyOS 元服务。"
  }
];

window.ATLAS_AUTH_SCENARIOS = [
  {
    id: "scen-user-drive",
    title: "场景 A：读写用户的个人云盘/日历/邮箱",
    zone: "🏢 商业区 (个人/办公数据)",
    authType: "OAuth 2.0 授权码模式 (Authorization Code + PKCE)",
    accountAnchor: "数据存在「终端用户自己的主体账号配额」里（如用户的 15GB Google Drive 或百度网盘），不占开发者的存储费。",
    consoleFlow: "在云/开放平台注册 OAuth Client → 配置 Scope（如 drive.file / Files.ReadWrite）→ 用户弹窗点同意 → 后端拿 Refresh Token 长期代读写。"
  },
  {
    id: "scen-llm-api",
    title: "场景 B：后端调用大模型 API 或智能体平台",
    zone: "🏭 工业区 (AI 模型与算力)",
    authType: "Project API Key 或 云 IAM 服务账号 (AK/SK / Bearer Token)",
    accountAnchor: "费用扣在「开发者自己的云项目计费账户」上；C 端会员（如 Gemini Advanced / 千问 App 免费额度）与 API 计费完全隔离。",
    consoleFlow: "进入 AI 平台控制台（AI Studio / Microsoft Foundry / 阿里云百炼 / 火山方舟 / 百度千帆）→ 绑定云计费账户 → 创建推理 Endpoint 与 API Key。"
  },
  {
    id: "scen-app-storage",
    title: "场景 C：存储 App 自己的头像、视频与业务文件",
    zone: "🏭 工业区 (对象存储 Object Storage)",
    authType: "IAM 服务账号 / RAM 子用户 + STS 临时上传凭证 (Presigned URL)",
    accountAnchor: "千万别用商业区的个人云盘当图床！应使用工业区 S3 / GCS / OSS / COS Bucket，按实际存储容量(GB)与出网流量扣费。",
    consoleFlow: "云控制台建 Bucket → 创建仅具备该 Bucket PutObject 权限的 IAM/RAM 角色 → 后端签发 15 分钟有效期的 STS 临时 Token 给前端直传。"
  },
  {
    id: "scen-enterprise-bot",
    title: "场景 D：开发企业内部办公机器人 (飞书/钉钉/企微/M365)",
    zone: "🏢 商业区 (企业组织协同)",
    authType: "企业自建应用凭证 (AppID + AppSecret → Tenant Access Token)",
    accountAnchor: "应用归属于「企业组织租户 (Tenant / CorpID)」，而非某个员工个人账号；员工离职不影响机器人运行，但需企业管理员审批权限。",
    consoleFlow: "登录企业开放平台（飞书开放平台/钉钉开放平台/企业微信后台/Entra ID）→ 创建企业内部应用 → 申请通讯录/群消息权限 → 企业管理员后台审核发布。"
  },
  {
    id: "scen-mini-program",
    title: "场景 E：上架超级 App 小程序或第三方移动一键登录",
    zone: "🏠 生活区 × 🏢 商业区 (流量与身份连接)",
    authType: "AppID + AppSecret + 前端临时 Code 换取 OpenID / UnionID",
    accountAnchor: "注意「同主体跨应用识别」：同一用户在你的公众号、小程序、移动 App 里 OpenID 不同，必须绑定到同一个开放平台主体下用 UnionID 归一。",
    consoleFlow: "完成企业主体实名认证 → 注册小程序/移动应用获 AppID → 绑定至开放平台账号实现账号打通 → 配置合法服务器域名白名单。"
  },
  {
    id: "scen-payment-ads",
    title: "场景 F：接入收银台支付或自动化投放广告",
    zone: "🏢 商业区 (交易与商业化变现)",
    authType: "独立商户号 (MchID) + 非对称私钥证书签名 (RSA/国密 APIv3)",
    accountAnchor: "与普通个人账号及云算力账号彻底隔离！必须绑定真实企业营业执照、对公银行账户与法人实名信息，资金直接进出企业商户号。",
    consoleFlow: "申请微信支付商户平台 / 支付宝开放平台商户 / Stripe / Apple In-App Purchase → 下载商户 API 证书 → 配置异步加密 Webhook 回调验签。"
  }
];

window.GLOBAL_COMPANIES = [
  /* ========================================================================
     1. GOOGLE (ALPHABET)
     ======================================================================== */
  {
    id: "google",
    name: "Google (Alphabet)",
    region: "global",
    regionLabel: "国际巨头 · 美国",
    monogram: "G",
    brandColor: "#2563EB",
    slogan: "「一号通天下，万物皆归 GCP Project」的教科书级单点通行城市",
    cityMetaphor:
      "Google 是全球互联网中「账号大一统」做得最彻底的模范城市：你手里的那张个人 Google Account (@gmail.com) 既是逛 YouTube、刷 Android 的居民身份证，也是领 15GB Google Drive 云盘的商户卡，还能一秒免注册直接推开 Google Cloud Console 工业区大门。但开发者最容易迷路的地方在于：无论你是调商业区的 Google Docs API、生活区的 YouTube Data API，还是在 AI Studio 里拿一把看似独立的 Gemini API Key，底层统统被强制锚定在一个工业区的「Google Cloud Project（云项目）」上。",
    idSummary: {
      consumerId: "Google Account (@gmail.com)",
      orgId: "Google Workspace / Cloud Identity (域名租户)",
      cloudId: "GCP Organization → Folder → Project + Service Account",
      aiStack: "Gemini App / Workspace Gemini / AI Studio & Gemini Enterprise Agent Platform"
    },
    topology: {
      rootTitle: "Google Account / Cloud Identity",
      rootSub: "全生态唯一自然人/企业员工通行证 (SSO)",
      branches: [
        {
          zone: "🏠 生活区身份",
          title: "个人 Google 户口",
          desc: "直接绑定 YouTube 频道、Play 商店、Android 设备备份与 Gemini App",
          auth: "Google Sign-In (OIDC)"
        },
        {
          zone: "🏢 商业区身份",
          title: "Google One / Workspace 租户",
          desc: "挂载 15GB~2TB+ 共享云盘配额 (Gmail+Drive+Photos) 及广告/商家账户",
          auth: "OAuth 2.0 User Scopes"
        },
        {
          zone: "🏭 工业区锚点",
          title: "Google Cloud Project (项目)",
          desc: "一切 API 开关、配额、OAuth 客户端、Service Account 与 Billing 计费的真正容器",
          auth: "IAM Role / Service Account / ADC"
        }
      ],
      truths: [
        "【一号通吃】同一个 @gmail.com 无需二次注册即可直接登录 console.cloud.google.com 成为 GCP 项目 Owner。",
        "【云盘双轨制】Google Drive (15GB 免费) 挂在「个人账号」下，开发者通过 OAuth 2.0 读写的是用户自己的网盘；而工业区的 Cloud Storage (GCS Bucket) 挂在「GCP Project」下，按 GB/流量向项目 Billing Account 扣费。",
        "【万法归宗于 Project】哪怕你只写一个读取自己 Google Sheets 表格的小脚本，也必须先在 GCP Console 创建一个 Project，在里面勾选启用 Google Sheets API，并生成 OAuth Client 或 Service Account。",
        "【AI Studio 的隐藏项目】在 aistudio.google.com 一键生成的 Gemini Developer API Key，后台其实自动为你创建或绑定了一个 GCP Project；一旦升级付费（Pay-as-you-go），靠的就是给这个底层 GCP Project 绑上 Cloud Billing Account。"
      ]
    },
    zones: {
      life: [
        {
          name: "YouTube & YouTube Music",
          role: "全球最大视频内容社区与创作者分发平台",
          accountLink: "频道归属于 Google Account（或挂在账号下的 Brand Account 品牌账号）。",
          consoleName: "Google Cloud Console (API & Services)",
          consoleUrl: "https://console.cloud.google.com/apis/library/youtube.googleapis.com",
          authDetail: "读取公开视频用 GCP Project API Key；代用户发视频/管评论必须走 OAuth 2.0 (Scope: youtube.upload / youtube.force-ssl)。",
          cliSdk: "googleapis (Node/Python) / YouTube Data API v3",
          tags: ["SSO", "OAuth", "APIKey", "Console"]
        },
        {
          name: "Google Search / Maps / Earth",
          role: "全球核心搜索入口与地理空间地图基础设施",
          accountLink: "C 端搜索历史与地图收藏夹绑定个人 Google Account；开发者调用地图 SDK 则强制绑定 GCP 计费项目。",
          consoleName: "Google Maps Platform (GCP Console)",
          consoleUrl: "https://console.cloud.google.com/google/maps-apis/",
          authDetail: "必须在 GCP Project 绑定有效信用卡 Billing Account 后生成 Maps API Key（强烈建议限制 HTTP Referrer 或 Android/iOS 包名签名）。",
          cliSdk: "Maps JavaScript API / Places API / Routes API",
          tags: ["SSO", "APIKey", "Console", "Billing"]
        },
        {
          name: "Android & Google Play Store",
          role: "移动操作系统生态与全球应用分发商店",
          accountLink: "用户侧用 Google Account 同步设备与内购；开发者侧需用 Google Account 额外注册并支付 $25 开通 Play Console 开发者户口。",
          consoleName: "Google Play Console",
          consoleUrl: "https://play.google.com/console",
          authDetail: "支付 $25 一次性注册费 + 开发者身份实名核验（个人需满 20 人封闭测试 14 天，组织需 D-U-N-S 邓白氏编码）；自动化发版用 GCP Service Account 绑定 Play Developer API。",
          cliSdk: "Android Studio / Play Billing Library / Google Play Developer API",
          tags: ["SSO", "IAM", "Console", "DevProgram"]
        },
        {
          name: "Google Photos (相册)",
          role: "AI 云端相册管理与跨设备影像自动备份",
          accountLink: "相册容量与 Gmail、Google Drive 共同消耗个人 Google Account 的 15GB 免费（或 Google One 付费）云存储池。",
          consoleName: "Google Cloud Console (Photos APIs)",
          consoleUrl: "https://developers.google.com/photos",
          authDetail: "通过 GCP Project 配置 OAuth 2.0 Client，使用 Google Photos Picker API（2025+ 安全架构，用户主动选图授权）或 Library API（仅管本应用上传的媒体）。",
          cliSdk: "Google Photos Picker API / REST",
          tags: ["SSO", "OAuth", "CloudDrive", "Console"]
        },
        {
          name: "Gemini App (gemini.google.com)",
          role: "面向消费者的全模态个人 AI 助手与 Deep Research 入口",
          accountLink: "直接关联个人 Google Account 或 Google One AI Premium 会员订阅。",
          consoleName: "仅 C 端交互 (开发者请转工业区 AI Studio)",
          consoleUrl: "https://gemini.google.com",
          authDetail: "重要避坑：购买 C 端 Gemini Advanced 会员【不包含】任何开发者 API 调用额度！开发者必须在 Google AI Studio 或 GCP 申请 API Key。",
          cliSdk: "无直接 C 端 API（转用 google-genai SDK）",
          tags: ["SSO", "Billing"]
        },
        {
          name: "Chrome & Chrome Web Store",
          role: "全球市占率第一浏览器与扩展插件生态",
          accountLink: "书签、密码钥匙串通过 Google Account 云同步；发布插件需在 Chrome Web Store Developer Dashboard 交 $5 注册费。",
          consoleName: "Chrome Web Store Developer Dashboard",
          consoleUrl: "https://chrome.google.com/webstore/devconsole",
          authDetail: "使用 Google Account 缴纳 $5 开通开发者权限，CI/CD 自动发布扩展可通过 GCP OAuth 2.0 调用 Chrome Web Store Publish API。",
          cliSdk: "Manifest V3 Extensions API / WebStore API",
          tags: ["SSO", "OAuth", "DevProgram", "OpenPlatform"]
        }
      ],
      biz: [
        {
          name: "Google Drive (云端硬盘)",
          role: "个人与企业团队核心云盘存储与文件协同底座",
          accountLink: "个人版挂载于 Google Account (15GB 共享配额)；企业版挂载于 Google Workspace 组织租户 (Shared Drives 团队盘)。",
          consoleName: "Google Cloud Console (Drive API)",
          consoleUrl: "https://console.cloud.google.com/apis/library/drive.googleapis.com",
          authDetail: "两种截然不同的接入：① OAuth 2.0 (Scope: drive.file) 读写登录用户自己的网盘；② Service Account (服务账号) 读写机械硬盘，需把目标文件夹主动「共享」给服务账号邮箱（如 bot@proj.iam.gserviceaccount.com）或开启 Workspace 域范围委派。",
          cliSdk: "Google Drive API v3 / Google Picker API",
          tags: ["SSO", "OAuth", "IAM", "CloudDrive", "Console"]
        },
        {
          name: "Google Docs / Sheets / Slides",
          role: "实时协同在线文档、电子表格与演示文稿",
          accountLink: "文件实体存储在 Google Drive 中，占用文件所有者（Owner）账号的 Drive 存储配额。",
          consoleName: "GCP Console & Google Apps Script",
          consoleUrl: "https://script.google.com",
          authDetail: "① 外部后端调用：在 GCP Project 启用 Sheets/Docs API，用 OAuth 2.0 或 Service Account 读写单元格；② 内部自动化：直接在文档内打开 Apps Script 编写 JS，天然继承当前登录账号权限。",
          cliSdk: "Google Sheets API v4 / Apps Script (clasp CLI)",
          tags: ["SSO", "OAuth", "IAM", "CloudDrive", "CLI"]
        },
        {
          name: "Gmail & Google Calendar",
          role: "全球电子邮箱标准与日程事件调度中心",
          accountLink: "个人 @gmail.com 或企业 Workspace 自定义域名邮箱，邮件附件同样计入账号 15GB 共享云存储。",
          consoleName: "Google Cloud Console (Gmail/Calendar API)",
          consoleUrl: "https://console.cloud.google.com/apis/library/gmail.googleapis.com",
          authDetail: "由于属于高敏感数据（Restricted Scopes），若用 OAuth 2.0 申请读取外部用户邮件（gmail.readonly），应用上线前必须通过 Google 官方 CASA 安全审计；若仅发信或读自己邮箱则无需外部审计。",
          cliSdk: "Gmail API / Google Calendar API",
          tags: ["SSO", "OAuth", "IAM", "CloudDrive"]
        },
        {
          name: "Google Workspace Admin & Marketplace",
          role: "企业组织身份治理、员工目录与办公插件市场",
          accountLink: "独立于个人 Gmail，以企业域名（如 @company.com）建立顶层 Workspace / Cloud Identity 组织户口。",
          consoleName: "Google Admin Console",
          consoleUrl: "https://admin.google.com",
          authDetail: "企业管理员可在 Security → API Controls 中为 GCP Service Account 配置「域范围委派 (Domain-Wide Delegation)」，允许后端服务免弹窗静默代管全公司员工的日历与网盘。",
          cliSdk: "Admin SDK Directory API / Workspace Add-ons",
          tags: ["SSO", "OAuth", "IAM", "OpenPlatform"]
        },
        {
          name: "Google Ads / AdSense / AdMob",
          role: "搜索与展示广告投放引擎、网站/App 流量变现平台",
          accountLink: "使用 Google Account 登录，但内部拥有独立的 Ads Customer ID (XXX-XXX-XXXX) 与广告结算账单。",
          consoleName: "Google Ads / AdMob Console",
          consoleUrl: "https://ads.google.com",
          authDetail: " programmatic 自动化投放需两部分凭证叠加：① 在 Ads Manager 经理账号后台申请专属 Developer Token；② 在 GCP Project 配置 OAuth 2.0 获取广告主账号授权。",
          cliSdk: "Google Ads API (gRPC/REST) / Google Mobile Ads SDK",
          tags: ["SSO", "OAuth", "APIKey", "Billing"]
        },
        {
          name: "Google Analytics 4 & Merchant Center",
          role: "Web/App 全链路增长分析与电商商品 Feed 中台",
          accountLink: "通过 Google Account 授权管理 Account → Property (媒体资源) 层级。",
          consoleName: "Google Analytics / Merchant Center",
          consoleUrl: "https://analytics.google.com",
          authDetail: "前端埋点通过 Measurement ID (G-XXXXXXX) 上报；后端拉取报表则把 GCP Service Account 邮箱添加为 GA4 Property 的 Viewer 用户，直接调 Google Analytics Data API。",
          cliSdk: "gtag.js / GA4 Data API / Merchant API",
          tags: ["SSO", "OAuth", "IAM", "Console"]
        }
      ],
      ind: [
        {
          name: "Google AI Studio (Gemini Developer API)",
          role: "面向个人开发者与敏捷团队的 Gemini 模型极速实验室与 API 入口",
          accountLink: "用 Google Account 直登，但每个 API Key 在底层都强制关联一个 Google Cloud Project。",
          consoleName: "Google AI Studio",
          consoleUrl: "https://aistudio.google.com",
          authDetail: "一键生成 Gemini API Key（支持免费层 Free Tier 与绑定 Cloud Billing 后的 Pay-as-you-go 付费层）。只需一套 google-genai SDK 即可无缝切换到企业级平台。",
          cliSdk: "google-genai SDK (Python/JS/Go) / REST API",
          tags: ["SSO", "APIKey", "Console", "CLI", "Billing"]
        },
        {
          name: "Gemini Enterprise Agent Platform (原 Vertex AI)",
          role: "2026 全面升级的企业级大模型、Agent Studio、Model Garden 与 MLOps 工业底座",
          accountLink: "严格运行在 GCP Organization → Project 体系内，受企业 IAM 角色、VPC Service Controls 与 Cloud Billing 管控。",
          consoleName: "Google Cloud Console (Gemini Platform / Vertex AI)",
          consoleUrl: "https://console.cloud.google.com/vertex-ai",
          authDetail: "2026 年 4 月 Cloud Next 大会起，Vertex AI 正式整合更名为 Gemini Enterprise Agent Platform。生产环境推荐使用 GCP IAM Service Account 或 Application Default Credentials (ADC) 鉴权，亦支持受限 Cloud API Key。",
          cliSdk: "google-genai SDK (vertexai=True) / gcloud ai",
          tags: ["SSO", "IAM", "APIKey", "Console", "CLI", "Billing"]
        },
        {
          name: "Google Cloud Compute (GCE / GKE / Cloud Run)",
          role: "虚拟机、Kubernetes 容器编排与 Serverless 容器托管",
          accountLink: "资源实例全部归属于具体的 GCP Project，通过项目绑定的 Cloud Billing Account 结算。",
          consoleName: "Google Cloud Console",
          consoleUrl: "https://console.cloud.google.com",
          authDetail: "容器或 VM 内部直接通过元数据服务器自动获取绑定的运行时 Service Account Token（免密钥文件）；外部部署通过 gcloud CLI 或 Workload Identity Federation (联合身份，如 GitHub Actions 免 Key 部署)。",
          cliSdk: "gcloud CLI / Terraform google provider",
          tags: ["SSO", "IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "Cloud Storage (GCS) & BigQuery",
          role: "工业级无限容量对象存储 Bucket 与 Serverless EB 级数据仓库",
          accountLink: "归属于 GCP Project，与个人 Google Drive 的 15GB 配额完全没有任何关系！",
          consoleName: "GCP Console (Storage / BigQuery)",
          consoleUrl: "https://console.cloud.google.com/storage",
          authDetail: "通过 IAM Role（如 roles/storage.objectAdmin 或 roles/bigquery.jobUser）授权给 Service Account 或员工账号；客户端直传使用 V4 Signed URL。",
          cliSdk: "gcloud storage / bq CLI / @google-cloud/storage",
          tags: ["IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "Cloud IAM & Google Identity Platform",
          role: "工业区权限中枢、服务账号管理与 CIAM 客户身份认证服务",
          accountLink: "统管「谁 (Principal)」对「哪个资源 (Project/Bucket)」拥有「什么角色 (Role)」。",
          consoleName: "GCP IAM & Admin Console",
          consoleUrl: "https://console.cloud.google.com/iam-admin",
          authDetail: "管理 User、Group、Service Account（形如 name@project-id.iam.gserviceaccount.com）及 OAuth 2.0 同意屏幕（OAuth Consent Screen）。",
          cliSdk: "gcloud iam / Google Auth Library",
          tags: ["SSO", "OAuth", "IAM", "Console", "CLI"]
        },
        {
          name: "Firebase & Project IDX / Firebase Studio",
          role: "移动/Web 全栈 BaaS 后端（Auth、Firestore、FCM 推送）与云端开发环境",
          accountLink: "每一个 Firebase Project 本质上就是一个开启了 Firebase 扩展视图的 GCP Project（两者 Project ID 完全相同）。",
          consoleName: "Firebase Console",
          consoleUrl: "https://console.firebase.google.com",
          authDetail: "客户端使用 Firebase 配置对象（含公开 Web API Key，靠 Firestore Security Rules 和 App Check 防刷）；服务端使用 Firebase Admin SDK (底层就是 GCP Service Account)。",
          cliSdk: "firebase-tools CLI / Firebase JS/Android/iOS SDK",
          tags: ["SSO", "IAM", "APIKey", "Console", "CLI"]
        }
      ]
    },
    aiSpan: [
      {
        zone: "🏠 生活区 AI",
        label: "Gemini App / Android AI",
        desc: "C 端用户通过 Google Account 免费或订阅 Google One AI Premium ($19.99/月) 使用网页/手机端 Gemini 与 NotebookLM，配额仅供人机聊天交互。"
      },
      {
        zone: "🏢 商业区 AI",
        label: "Gemini for Google Workspace",
        desc: "内嵌在 Gmail、Docs、Sheets、Drive 侧边栏的办公 AI，按企业 Workspace 账号席位授权，可安全检索当前账号有权限的企业云盘文档。"
      },
      {
        zone: "🏭 工业区 AI",
        label: "AI Studio & Gemini Enterprise Agent Platform",
        desc: "开发者通过 Google AI Studio (API Key) 快速原型开发，或通过 GCP Gemini Enterprise Agent Platform (原 Vertex AI，IAM + Agent Studio) 进行企业级多智能体编排与按 Token 计费调用。"
      }
    ],
    pitfalls: [
      "把 Google Drive 当成应用图床：Drive API 有严格的每用户速率限制且文件归属个人 15GB 配额；App 的业务图片/文件必须用工业区的 Cloud Storage (GCS Bucket)。",
      "以为开了 Google One AI 会员就能调 Gemini API：C 端 Google One 会员与工业区 Cloud Billing 计费账户完全独立，API 付费必须在 GCP / AI Studio 绑信用卡。",
      "Service Account 建了文件夹自己却看不见：Service Account 是一个没有界面的虚拟机器人邮箱，它在 Drive API 里创建的文件默认在它自己的虚拟空间里，必须显式调 permissions.create 把文件共享给你自己的 @gmail.com 才能在网页端看到。",
      "Vertex AI 改名迷向：2026 年 4 月 Google Cloud Next 已将 Vertex AI 整体演进更名为 Gemini Enterprise Agent Platform，但现有代码中的 vertexai SDK 端点与 IAM 角色依然完全向后兼容。"
    ]
  },

  /* ========================================================================
     2. MICROSOFT
     ======================================================================== */
  {
    id: "microsoft",
    name: "Microsoft (微软)",
    region: "global",
    regionLabel: "国际巨头 · 美国",
    monogram: "M",
    brandColor: "#0284C7",
    slogan: "「个人 MSA 与企业 Entra ID 双轨并行，Microsoft Graph 一网统管」的联邦大都会",
    cityMetaphor:
      "如果说 Google 是单点户口通天下，微软则是一座严格实行「个人居民（Microsoft Account, MSA）」与「企业公民（Microsoft Entra ID，原 Azure AD）」双轨户籍制的联邦大都会。哪怕你用同一个邮箱地址同时注册了个人版和公司版，登录框也会弹窗问你「选个人账号还是工作/学校账号」。而在开发者眼里，微软最优雅的设计是修了一条贯穿全城的超级地铁——Microsoft Graph API（graph.microsoft.com）：只要在 Entra ID 注册一个应用，就能用同一套 Token 读写用户的 OneDrive 云盘、Outlook 邮件、Teams 消息和 Excel 表格。",
    idSummary: {
      consumerId: "Microsoft Account (MSA: Outlook/Xbox/个人 Windows)",
      orgId: "Microsoft Entra ID (原 Azure AD 组织租户 Tenant)",
      cloudId: "Entra Tenant → Management Group → Azure Subscription → Resource Group",
      aiStack: "Copilot App / M365 Copilot / GitHub Copilot / Microsoft Foundry"
    },
    topology: {
      rootTitle: "MSA (个人户口) ∥ Entra ID (企业租户)",
      rootSub: "微软著名的双轨身份引擎（通过 Microsoft Identity Platform 统一发证）",
      branches: [
        {
          zone: "🏠 生活区身份",
          title: "个人 MSA + GitHub 独立户口",
          desc: "管辖 Windows 个人版、Xbox Live、OneDrive 个人版 (5GB) 及关联的 GitHub 账号",
          auth: "MSA OAuth 2.0 / GitHub OAuth"
        },
        {
          zone: "🏢 商业区中枢",
          title: "M365 组织租户 + Microsoft Graph",
          desc: "企业员工的 OneDrive for Business (1TB+)、SharePoint、Teams、Outlook 统一挂载于 Entra 租户",
          auth: "Microsoft Graph API (Delegated / App-only)"
        },
        {
          zone: "🏭 工业区锚点",
          title: "Azure Subscription (订阅) & RBAC",
          desc: "在 Entra 租户下挂载计费「订阅 (Subscription)」→ 资源组 (Resource Group) → 托管标识",
          auth: "Service Principal / Managed Identity"
        }
      ],
      truths: [
        "【个人号 vs 工作号双轨制】MSA（个人 @outlook.com）和 Entra ID（企业/学校 @company.com）是两套独立的身份目录。开发应用时必须在 Entra App Registration 里选择 Supported account types（仅本企业租户、任意企业租户，或包含个人 MSA）。",
        "【OneDrive 云盘也是双胞胎】个人 OneDrive (5GB 免费) 绑在 MSA 上；企业 OneDrive for Business (1TB 起) 底层其实是 SharePoint Online 的个人站点。值得庆幸的是，开发者用同一个 Microsoft Graph API (`/me/drive`) 就能透明读写这两种云盘！",
        "【租户管人，订阅管钱】在 Azure 工业区里，Entra ID Tenant（租户）只负责管「人、应用注册（App Registration）和服务主体（Service Principal）」；而真正花钱买虚拟机、调大模型的是 Azure Subscription（订阅）。一个租户下可以挂多个订阅分部门记账。",
        "【GitHub 与 LinkedIn 的独立户籍】虽然同属微软帝国，但 GitHub 账号与 LinkedIn 账号至今保持独立的登录体系与独立的开发者控制台（GitHub Developer Settings / LinkedIn Developer Portal），仅在账单或 Copilot Enterprise 层可与 Azure/Entra 关联。"
      ]
    },
    zones: {
      life: [
        {
          name: "Windows 11 & Microsoft Store",
          role: "全球桌面操作系统霸主与应用分发商店",
          accountLink: "用户使用个人 MSA 或企业 Entra ID 激活登录 Windows 并同步 BitLocker 恢复密钥与设置。",
          consoleName: "Microsoft Partner Center (合作伙伴中心)",
          consoleUrl: "https://partner.microsoft.com/dashboard",
          authDetail: "使用个人 MSA 关联注册 Windows 开发者账号（自 2025 年起微软已对个人开发者免除 Microsoft Store 入驻注册费！企业账号约 $99），通过 MSIX 打包或 Win32 直接提交上架。",
          cliSdk: "Windows App SDK / WinUI 3 / winget CLI",
          tags: ["SSO", "Console", "CLI", "DevProgram"]
        },
        {
          name: "Xbox Network & Xbox Game Pass",
          role: "主机/PC 跨平台游戏娱乐网络与云游戏订阅生态",
          accountLink: "玩家档案（Gamertag）、成就与云存档直接绑定个人 Microsoft Account (MSA)。",
          consoleName: "Partner Center & PlayFab Console",
          consoleUrl: "https://developer.microsoft.com/xbox",
          authDetail: "独立游戏走 ID@Xbox 或 Windows Creators Program，游戏内通过 Xbox Live SDK 获取玩家的 MSA XSTS Token；后端多人联机与经济系统常接入 Azure PlayFab API。",
          cliSdk: "Microsoft Game Development Kit (GDK) / PlayFab SDK",
          tags: ["SSO", "OAuth", "Console", "DevProgram"]
        },
        {
          name: "Microsoft Copilot (个人版) & Bing",
          role: "面向普通消费者的日常 AI 搜索、语音伴侣与跨端助手",
          accountLink: "使用个人 MSA 登录保存对话历史；订阅 Copilot Pro 可在个人版 Word/Excel 中解锁 AI。",
          consoleName: "Bing Webmaster Tools",
          consoleUrl: "https://www.bing.com/webmasters",
          authDetail: "消费级 Copilot 无直接开发者 API；若要让自家网站进入 Bing/Copilot 检索源，需在 Bing Webmaster Tools 使用 IndexNow API key 实时推送网页更新。",
          cliSdk: "IndexNow API",
          tags: ["SSO", "APIKey", "Console"]
        },
        {
          name: "OneDrive 个人版 & Outlook.com",
          role: "面向个人家庭的照片备份云盘（免费 5GB，M365 家庭版 1TB/人）与个人邮箱",
          accountLink: "直接挂载在个人 MSA 主体账号配额下。",
          consoleName: "Microsoft Entra Admin Center (App registrations)",
          consoleUrl: "https://entra.microsoft.com",
          authDetail: "即使只针对个人 OneDrive/Outlook 用户，开发者也需要在 Entra (或 Azure Portal 的 App Registrations) 注册应用，勾选支持「Personal Microsoft accounts」，用 OAuth 2.0 申请 `Files.ReadWrite` 或 `Mail.Read` 权限调 Microsoft Graph。",
          cliSdk: "Microsoft Graph SDK / OneDrive File Picker SDK",
          tags: ["SSO", "OAuth", "CloudDrive", "Console"]
        },
        {
          name: "LinkedIn (领英)",
          role: "全球最大职场社交网络与商业人脉图谱",
          accountLink: "拥有完全独立的 LinkedIn 账号体系（不强制绑定 MSA），可自愿与微软工作账号绑定显示日程。",
          consoleName: "LinkedIn Developer Portal",
          consoleUrl: "https://www.linkedin.com/developers/",
          authDetail: "在 LinkedIn 独立开发者后台创建 App 并关联一个 LinkedIn 公司主页验证，通过标准 OAuth 2.0 (Sign In with LinkedIn using OpenID Connect / `w_member_social`) 分享动态或验证职场身份。",
          cliSdk: "LinkedIn REST / Marketing API",
          tags: ["OAuth", "Console", "OpenPlatform"]
        },
        {
          name: "Minecraft (我的世界) / Activision Blizzard",
          role: "第一方超级游戏 IP 社区与创作者模组生态",
          accountLink: "Minecraft Java/基岩版已全面强制迁移绑定至个人 Microsoft Account (MSA)。",
          consoleName: "Minecraft Creator Portal",
          consoleUrl: "https://developer.microsoft.com/minecraft",
          authDetail: "第三方启动器登录 Minecraft 必须先引导用户完成 MSA OAuth 2.0 授权 → 换取 Xbox Live Token → 换取 XSTS Token → 最终换取 Minecraft Access Token。",
          cliSdk: "Minecraft Bedrock Scripting API",
          tags: ["SSO", "OAuth", "OpenPlatform"]
        }
      ],
      biz: [
        {
          name: "Microsoft 365 (Word / Excel / PowerPoint / Outlook)",
          role: "全球企业生产力办公套件与组织通讯标准",
          accountLink: "企业版挂载于公司 Microsoft Entra ID 租户并按员工分配 M365 许可证 (License)。",
          consoleName: "Microsoft 365 Admin Center & Entra Portal",
          consoleUrl: "https://admin.microsoft.com",
          authDetail: "所有办公数据统一通过 `https://graph.microsoft.com/v1.0` 暴露！支持两种模式：① 委托权限 (Delegated)：用户登录，代用户读写其邮件/Excel；② 应用程序权限 (Application)：由租户管理员同意后，后台服务用 Client Secret/证书静默读写全公司数据。",
          cliSdk: "Microsoft Graph SDK / Office Add-ins JS API",
          tags: ["SSO", "OAuth", "IAM", "Console", "CLI"]
        },
        {
          name: "OneDrive for Business & SharePoint Online",
          role: "企业级云盘（每员工 1TB+）与部门文档知识库站点",
          accountLink: "挂载于企业 Entra ID 租户配额下，文件受企业 DLP 数据防泄漏与条件访问策略保护。",
          consoleName: "SharePoint Admin Center & Entra App Registration",
          consoleUrl: "https://entra.microsoft.com",
          authDetail: "通过 Microsoft Graph API 的 `/drives` 与 `/sites` 端点统一访问。若构建企业 RAG 知识库，推荐使用 `Sites.Selected` 权限，仅向你的服务主体授予特定 SharePoint 知识库站点的只读权，避免过度授权。",
          cliSdk: "Microsoft Graph SDK / SharePoint Framework (SPFx)",
          tags: ["SSO", "OAuth", "IAM", "CloudDrive", "Console"]
        },
        {
          name: "Microsoft Teams",
          role: "企业即时通讯、音视频会议与协同工作台宿主容器",
          accountLink: "完全基于 Entra ID 组织架构、Microsoft 365 Groups 与 SharePoint 文件底层构建。",
          consoleName: "Developer Portal for Teams",
          consoleUrl: "https://dev.teams.microsoft.com",
          authDetail: "在 Teams 开发者门户（底层自动在 Entra ID 创建 App Registration 与 Azure Bot 资源）创建群聊机器人、消息扩展或 Tab 页小程序，支持 Teams SSO 免弹窗获取当前员工身份。",
          cliSdk: "Teams Toolkit (VS Code) / Bot Framework SDK / Teams AI Library",
          tags: ["SSO", "OAuth", "Console", "CLI", "OpenPlatform"]
        },
        {
          name: "Microsoft 365 Copilot & Copilot Studio",
          role: "深入企业办公图谱的 AI 副驾驶与低代码企业智能体定制平台",
          accountLink: "绑定在企业 Entra ID 租户下，严格继承当前员工在 Microsoft Graph 中的文件阅读权限（不会越权搜出老板的薪资表）。",
          consoleName: "Microsoft Copilot Studio",
          consoleUrl: "https://copilotstudio.microsoft.com",
          authDetail: "开发者可通过 TypeSpec / OpenAPI 编写 Declarative Agents（声明式智能体）或 Graph Connectors，将公司内部 ERP 数据库接入 M365 Copilot 对话框。",
          cliSdk: "Microsoft 365 Agents Toolkit / Copilot Studio",
          tags: ["SSO", "OAuth", "Console", "OpenPlatform"]
        },
        {
          name: "Power Platform (Power Apps / Automate / BI)",
          role: "企业商业智能大屏、RPA 流程自动化与低代码应用平台",
          accountLink: "基于 Entra ID 员工身份与 Dataverse 企业数据底座运行。",
          consoleName: "Power Platform Admin Center",
          consoleUrl: "https://admin.powerplatform.microsoft.com",
          authDetail: "专业开发者可将自建的后端 REST API 封装为 Custom Connector（自定义连接器，支持 OAuth 2.0 或 API Key），供业务人员在 Power Automate 工作流中拖拽调用。",
          cliSdk: "Power Platform CLI (pac) / Power BI REST API",
          tags: ["SSO", "OAuth", "APIKey", "Console", "CLI"]
        },
        {
          name: "Dynamics 365 & Microsoft Advertising",
          role: "企业级 ERP/CRM 核心业务系统与必应/跨网广告投放平台",
          accountLink: "Dynamics 365 深度绑定企业 Entra ID 租户；Microsoft Advertising 支持 MSA 或工作账号登录。",
          consoleName: "Dynamics 365 / Microsoft Advertising Portal",
          consoleUrl: "https://ads.microsoft.com",
          authDetail: "Dynamics 365 底层即 Dataverse Web API，使用 Entra ID OAuth 2.0 Service Principal 鉴权；广告 API 则需申请 Developer Token + OAuth 2.0。",
          cliSdk: "Dataverse SDK / Bing Ads SDK",
          tags: ["SSO", "OAuth", "IAM", "Billing"]
        }
      ],
      ind: [
        {
          name: "Microsoft Foundry (原 Azure AI Foundry / AI Studio)",
          role: "2026 统一企业级 AI 平台：汇聚 Azure OpenAI (GPT-4.5/5)、Claude、Llama、DeepSeek 与 Foundry Agent Service",
          accountLink: "构建在 Azure Subscription 之上，通过 Foundry Hub → Foundry Project 两级架构组织团队资源与配额。",
          consoleName: "Microsoft Foundry Portal",
          consoleUrl: "https://ai.azure.com",
          authDetail: "重要演进：经历了 Azure AI Studio → Azure AI Foundry → Microsoft Foundry (2025.11~2026) 的品牌统一，检索组件同步升级为 Foundry IQ (原 Azure AI Search)。支持 Project API Key 极速调用，生产环境强烈推荐启用 Microsoft Entra ID (DefaultAzureCredential / Managed Identity) 免密钥鉴权。",
          cliSdk: "Azure AI Foundry SDK (azure-ai-projects) / az ai",
          tags: ["SSO", "IAM", "APIKey", "Console", "CLI", "Billing"]
        },
        {
          name: "GitHub & GitHub Copilot / Models",
          role: "全球代码托管心脏、CI/CD Actions 与 AI 结对编程智能体",
          accountLink: "拥有独立的 GitHub Account 户口（企业版 GitHub Enterprise Managed Users 可由公司 Entra ID 统一接管 SSO）。",
          consoleName: "GitHub Developer Settings",
          consoleUrl: "https://github.com/settings/developers",
          authDetail: "提供三类核心凭证：① Fine-grained Personal Access Token (PAT，精确到单仓库权限)；② GitHub App (最推荐的组织级细粒度自动化身份)；③ OAuth App。GitHub Actions 部署到 Azure/AWS/GCP 支持 OIDC 免密钥直连。",
          cliSdk: "gh CLI / Octokit SDK / GitHub Copilot Extensions",
          tags: ["SSO", "OAuth", "APIKey", "IAM", "Console", "CLI"]
        },
        {
          name: "Microsoft Entra ID (原 Azure Active Directory)",
          role: "微软全生态的身份户籍总局：统管员工 SSO、App 注册、服务主体与外部客户 CIAM",
          accountLink: "每个 Azure 订阅与 M365 组织都必须唯一信任一个 Entra ID Tenant (租户 ID / Directory ID)。",
          consoleName: "Microsoft Entra Admin Center",
          consoleUrl: "https://entra.microsoft.com",
          authDetail: "开发者在「App registrations」登记应用获 `Application (client) ID` 与 `Directory (tenant) ID`；该应用在当前租户内自动实例化为一个「Service Principal (服务主体，类似 GCP 的服务账号)」，可为其分配客户端密码 (Client Secret)、X.509 证书或联合身份凭据。",
          cliSdk: "MSAL (Microsoft Authentication Library) / az ad",
          tags: ["SSO", "OAuth", "IAM", "Console", "CLI"]
        },
        {
          name: "Azure Compute (VMs / AKS / Container Apps / Functions)",
          role: "全球级弹性云计算、托管 Kubernetes 与 Serverless 函数计算",
          accountLink: "层级严格遵循：Entra Tenant → Management Group → Subscription (计费边界) → Resource Group (资源组) → Resource。",
          consoleName: "Azure Portal",
          consoleUrl: "https://portal.azure.com",
          authDetail: "在工业区内部强烈推荐使用「托管标识 (Managed Identity)」：给 Azure Container App 或 VM 勾选开启 System-assigned Managed Identity，代码里只需一行 `new DefaultAzureCredential()` 就能免密码安全访问 Key Vault、数据库或大模型。",
          cliSdk: "Azure CLI (az) / Bicep / Terraform azurerm",
          tags: ["SSO", "IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "Azure Storage (Blob) / Cosmos DB / Microsoft Fabric",
          role: "工业级海量对象存储、全球分布式多模数据库与 OneLake 大数据一体机",
          accountLink: "归属于 Azure Subscription 下的 Resource Group，与个人/企业 OneDrive 云盘彻底隔离。",
          consoleName: "Azure Portal & Microsoft Fabric Portal",
          consoleUrl: "https://app.fabric.microsoft.com",
          authDetail: "Azure Blob Storage 支持三种鉴权：① Entra ID RBAC 角色（如 Storage Blob Data Contributor，最安全）；② Storage Account Access Key（主密钥，权限过大慎用）；③ SAS (Shared Access Signature，带过期时间的临时签名 URL)。",
          cliSdk: "@azure/storage-blob / @azure/cosmos / az storage",
          tags: ["IAM", "APIKey", "Console", "CLI", "Billing"]
        },
        {
          name: "VS Code & Visual Studio / Dev Box",
          role: "全球最流行代码编辑器、插件市场与云端开发工作站",
          accountLink: "VS Code 可选择用 GitHub Account 或 Microsoft Account 登录以同步配置与启用 Copilot。",
          consoleName: "Visual Studio Marketplace Publisher Portal",
          consoleUrl: "https://marketplace.visualstudio.com/manage",
          authDetail: "发布 VS Code 插件需在 Azure DevOps 后台生成一条具有 Marketplace (Publish) 权限的 Personal Access Token (PAT)，通过 `vsce publish` 命令行一键推送到插件市场。",
          cliSdk: "vsce CLI / VS Code Extension API",
          tags: ["SSO", "APIKey", "Console", "CLI", "OpenPlatform"]
        }
      ]
    },
    aiSpan: [
      {
        zone: "🏠 生活区 AI",
        label: "Microsoft Copilot (个人版)",
        desc: "绑定个人 MSA 账号，在 Windows 11、Edge 浏览器与手机 App 提供日常对话与图像生成；付费版 Copilot Pro 解锁个人版 Office AI。"
      },
      {
        zone: "🏢 商业区 AI",
        label: "Microsoft 365 Copilot & Copilot Studio",
        desc: "绑定企业 Entra ID 租户席位（通常需 M365 基础许可证 + Copilot 附加许可），通过 Microsoft Graph 检索企业内部 SharePoint/OneDrive/Teams 数据。"
      },
      {
        zone: "🏭 工业区 AI",
        label: "Microsoft Foundry & GitHub Copilot",
        desc: "开发者在 ai.azure.com (Microsoft Foundry，原 Azure AI Foundry) 使用 Azure Subscription 按 Token 调用 OpenAI/Claude/Llama/DeepSeek 模型并构建 Agent；写代码则用绑定 GitHub 账号的 GitHub Copilot。"
      }
    ],
    pitfalls: [
      "同名邮箱的「个人号 vs 工作号」精神分裂：如果开发者用公司邮箱同时注册过个人 MSA，登录 Azure Portal 时选错身份会导致找不到订阅。务必检查右上角当前所在的 Entra Directory (Tenant)。",
      "Azure AD 与 Azure AI Studio 连续改名：Azure AD 现已全面改称 Microsoft Entra ID；而 Azure AI Studio 在 2024 年底改名 Azure AI Foundry 后，于 2025 年底至 2026 年再次更名为 Microsoft Foundry（其中 Azure AI Search 在 AI 场景下亦称为 Foundry IQ）。",
      "App Registration 与 Enterprise Application 傻傻分不清：在 Entra ID 中，「App Registration（应用注册）」是你在自家租户里定义的软件图纸（全局唯一 AppID）；而「Enterprise Application（企业应用/Service Principal）」是这张图纸在某个具体租户里落地生成的权限实例。",
      "把 OneDrive API 当成 Azure Blob 用：OneDrive 属于商业区协同云盘（受 Microsoft Graph 用户速率限制），应用生产环境的静态资源与海量文件必须存工业区的 Azure Blob Storage。"
    ]
  },

  /* ========================================================================
     3. AMAZON
     ======================================================================== */
  {
    id: "amazon",
    name: "Amazon (亚马逊)",
    region: "global",
    regionLabel: "国际巨头 · 美国",
    monogram: "A",
    brandColor: "#D97706",
    slogan: "「消费电商、跨境卖家与 AWS 工业云严格分权，AWS Builder ID 轻装上阵」的硬核工业帝国",
    cityMetaphor:
      "Amazon 是全球云计算工业区的开山鼻祖，它的城市规划理念与 Google 截然相反——讲究「政企隔离、最小权限」。你在 amazon.com 买东西看 Prime Video 的消费账号、你在 Seller Central 开跨境网店的卖家账号，以及你在 AWS 开服务器的云主账号（Root User），在现代架构中是高度隔离的独立户口！更有意思的是，为了不让个人开发者为了用一下 AI 编程助手（Amazon Q Developer / Kiro IDE）还得绑信用卡开一个重型 AWS 云账号，亚马逊专门发明了一张「轻量级开发者身份证」——AWS Builder ID。",
    idSummary: {
      consumerId: "Amazon Customer Account (amazon.com 购物/Prime/Kindle)",
      orgId: "Amazon Seller Central (卖家) / Amazon Ads / AWS Organization",
      cloudId: "AWS Account Root User → IAM User/Role + AWS Builder ID (个人开发者)",
      aiStack: "Alexa+ / Amazon Q Business / Amazon Bedrock (Nova & Claude) + Kiro IDE"
    },
    topology: {
      rootTitle: "三权分立户口：Customer ∥ Seller ∥ AWS Account ∥ Builder ID",
      rootSub: "亚马逊生态四大独立身份域（即使填同一个邮箱，权限与账单也彼此隔离）",
      branches: [
        {
          zone: "🏠 生活区身份",
          title: "Amazon.com 消费号 + Developer Portal",
          desc: "管购物、Prime Video、Kindle、Alexa 设备；通过 developer.amazon.com 开发 Alexa 技能与 Fire TV 应用",
          auth: "Login with Amazon (LWA OAuth 2.0)"
        },
        {
          zone: "🏢 商业区身份",
          title: "Seller Central (卖家) & Ads 广告户",
          desc: "跨境电商卖家店铺、FBA 物流库存与广告投放，实行极其严苛的防关联风控",
          auth: "SP-API (LWA Token + AWS IAM/SigV4)"
        },
        {
          zone: "🏭 工业区锚点",
          title: "AWS Account (12位ID) + Builder ID",
          desc: "企业用 AWS Organizations + IAM Role 管云资源；个人直接用免费 AWS Builder ID 登录 Kiro IDE 与 Q Developer",
          auth: "IAM Role (STS SigV4) / Builder ID"
        }
      ],
      truths: [
        "【AWS 账号 ≠ 亚马逊购物账号】早期 AWS 曾与 amazon.com 共享底层密码，导致不少开发者因为买书触发电商风控而连带锁死公司生产服务器！如今 AWS 强烈建议为每个 AWS Account (12位数字 ID) 使用独立企业邮箱，并通过 AWS Organizations + IAM Identity Center 集中管理。",
        "【AWS Builder ID 是什么新户口？】这是亚马逊为「自然人开发者」推出的免费个人通行证（无需绑信用卡、不属于任何公司 AWS 账号）。你用它就能直接登录 Kiro IDE (kiro.dev)、Amazon Q Developer 免费版、AWS Skill Builder 培训和 Builder Center 社区。",
        "【Root 主账号必须锁进保险柜】在 AWS 工业区，注册账号时的邮箱叫 Root User（根用户）。最佳实践是：给 Root 开启硬件 MFA 后立刻封存，绝不给 Root 生成 AccessKey；日常无论人机操作全部走 IAM Identity Center (SSO) 或 IAM Role (STS 临时凭证)。",
        "【云盘变迁史】亚马逊早在 2023 年底就关闭了 C 端个人网盘 Amazon Drive（仅保留 Amazon Photos 供 Prime 会员存照片）；在亚马逊生态里，一切文件存储几乎全部直奔工业区的鼻祖——Amazon S3 Bucket。"
      ]
    },
    zones: {
      life: [
        {
          name: "Amazon.com Marketplace & Prime",
          role: "全球电商零售旗舰与 Prime 会员生活服务体系",
          accountLink: "绑定个人 Amazon Customer Account（含收货地址、Prime 会员与礼品卡余额）。",
          consoleName: "Amazon Developer Portal (Login with Amazon)",
          consoleUrl: "https://developer.amazon.com",
          authDetail: "第三方网站想接入「使用亚马逊账号登录」或成为亚马逊联盟客，分别使用 Login with Amazon (LWA OAuth 2.0) 与 Product Advertising API (PA-API 5.0，需 Amazon Associates 联盟号生成 AccessKey)。",
          cliSdk: "Login with Amazon SDK / PA-API 5.0 SDK",
          tags: ["SSO", "OAuth", "APIKey", "Console"]
        },
        {
          name: "Alexa & Alexa+ (Echo 智能家居)",
          role: "2025-2026 全面生成式 AI 化的家庭语音助手与智能家居中枢",
          accountLink: "用户侧绑定个人 Amazon 账号；开发者侧登录 Amazon Developer Portal 构建 Alexa Skills。",
          consoleName: "Alexa Developer Console",
          consoleUrl: "https://developer.amazon.com/alexa/console/ask",
          authDetail: "2025-2026 亚马逊推出由大模型驱动的 Alexa+，开发者可使用 Alexa Skills Kit (ASK) 或接入 LLM Agent 协议，后台逻辑通常直接托管在 AWS Lambda 上，通过 Skill ID 与 LWA OAuth 进行 Account Linking（关联用户外部智能家居账号）。",
          cliSdk: "ASK CLI / Alexa Skills Kit SDK",
          tags: ["SSO", "OAuth", "Console", "CLI", "OpenPlatform"]
        },
        {
          name: "Prime Video / Amazon Music / Audible",
          role: "流媒体影视、音乐与有声书数字内容矩阵",
          accountLink: "订阅权益直接挂载在个人 Amazon Customer Account / Prime 会员下。",
          consoleName: "Prime Video Direct / ACX Portal",
          consoleUrl: "https://videodirect.amazon.com",
          authDetail: "面向内容发行方提供封闭式内容管理后台，无面向普通第三方开发者的公开读写 API。",
          cliSdk: "仅官方合作硬件集成 SDK",
          tags: ["SSO", "Billing"]
        },
        {
          name: "Kindle & Fire TV / Vega OS (Appstore)",
          role: "电子书阅读生态与客厅电视流媒体硬件平台",
          accountLink: "用户购书与数字版权归属 Amazon 购物号；App 开发者通过 Amazon Developer Portal 免费入驻上架。",
          consoleName: "Amazon Appstore Developer Console",
          consoleUrl: "https://developer.amazon.com/apps-and-games",
          authDetail: "注册 Amazon Developer Account（免费，无需年费），提交 Fire TV / Fire Tablet 应用并使用 Appstore Billing SDK 实现应用内购买 (IAP)。",
          cliSdk: "Amazon Appstore SDK / App Testing Service",
          tags: ["SSO", "Console", "DevProgram", "OpenPlatform"]
        },
        {
          name: "Twitch",
          role: "全球最大游戏与泛娱乐互动直播社区",
          accountLink: "拥有独立的 Twitch 账号体系（可绑定 Amazon Prime 账号领取 Prime Gaming 免费订阅权益）。",
          consoleName: "Twitch Developer Console",
          consoleUrl: "https://dev.twitch.tv/console",
          authDetail: "需在独立的 dev.twitch.tv 启用双重验证并注册应用，获取 Client ID 与 Client Secret，通过 Twitch OAuth 2.0 调取 Helix REST API 或订阅 EventSub WebSocket 弹幕/打赏实时事件。",
          cliSdk: "Twitch CLI / Helix API / EventSub",
          tags: ["OAuth", "Console", "CLI", "OpenPlatform"]
        },
        {
          name: "Amazon Photos (原 Amazon Drive 照片库)",
          role: "面向 Prime 会员的无限量原画质照片云端备份相册",
          accountLink: "挂载在个人 Amazon 消费账号配额下（非 Prime 会员享 5GB 免费空间）。",
          consoleName: "无公开第三方写入 API（Amazon Drive 已停服）",
          consoleUrl: "https://www.amazon.com/photos",
          authDetail: "重要提醒：Amazon Drive 通用个人网盘已于 2023 年底正式关停，Amazon Photos 亦已关闭向普通第三方开发者发放新的 Cloud Drive API 权限；任何云存储需求请直接使用工业区 Amazon S3。",
          cliSdk: "已迁往 Amazon S3 SDK",
          tags: ["SSO", "CloudDrive"]
        }
      ],
      biz: [
        {
          name: "Amazon Seller Central & Vendor Central",
          role: "全球跨境电商第三方卖家（3P）与自营供应商（1P）经营大本营",
          accountLink: "完全独立的卖家商业户口，严格校验公司营业执照、法人身份证、双币信用卡与收款银行账户（严禁同一主体无报备多开关联店铺）。",
          consoleName: "Seller Central Developer Central",
          consoleUrl: "https://sellercentral.amazon.com",
          authDetail: "自动化 ERP 对接亚马逊店铺必须调用「Selling Partner API (SP-API)」：需要先完成开发者资质审核，结合 Login with Amazon (LWA) OAuth 2.0 Refresh Token 获取卖家店铺授权（最新 SP-API 已简化掉早期繁琐的 AWS IAM SigV4 双重签名，直接基于 LWA OAuth 2.0 Bearer Token 调用）。",
          cliSdk: "Selling Partner API (SP-API) SDK",
          tags: ["OAuth", "Console", "DevProgram", "OpenPlatform"]
        },
        {
          name: "Amazon Ads (Sponsored Products / DSP)",
          role: "全球第三大数字广告平台，覆盖站内商品搜索广告与 Prime Video 视频流广告",
          accountLink: "与 Seller Central 或 Vendor Central 店铺账号关联，拥有独立的广告 Profile ID 与广告预算账单。",
          consoleName: "Amazon Ads API Developer Portal",
          consoleUrl: "https://advertising.amazon.com/API/docs",
          authDetail: "通过 Login with Amazon (LWA) 创建 Client ID，申请 Amazon Ads API 权限；调用时请求头必须同时携带 `Authorization: Bearer <access_token>`、`Amazon-Advertising-API-ClientId` 与目标店铺的 `Amazon-Advertising-API-Scope (Profile ID)`。",
          cliSdk: "Amazon Ads REST API v3",
          tags: ["OAuth", "Console", "Billing"]
        },
        {
          name: "Buy with Prime & Amazon Pay / MCF",
          role: "将亚马逊 Prime 结账按钮与 FBA 多渠道物流配送能力输出给独立站",
          accountLink: "商户侧绑定 Seller Central / Amazon Pay 商户号；消费者侧用自己的 Amazon 购物号一键付款。",
          consoleName: "Amazon Pay Merchant Central",
          consoleUrl: "https://pay.amazon.com",
          authDetail: "商户生成 Public/Private RSA 密钥对与 Store ID，使用非对称签名调用 Amazon Pay API v2 处理独立站收单。",
          cliSdk: "Amazon Pay SDK / Buy with Prime GraphQL API",
          tags: ["SSO", "OAuth", "IAM", "Billing"]
        },
        {
          name: "Amazon Q Business (原 Amazon Kendra 企业助手)",
          role: "面向企业员工的内部知识库问答、BI 报表生成与业务流程智能体",
          accountLink: "不绑定个人消费号！必须对接企业内部身份源（通过 AWS IAM Identity Center 对接 Okta、Entra ID 或 Google Workspace）。",
          consoleName: "AWS Management Console (Amazon Q Business)",
          consoleUrl: "https://console.aws.amazon.com/amazonq",
          authDetail: "按企业订阅席位（Lite/Pro）计费，最核心能力是「ACL 权限感知检索」——员工在 Q Business 里提问时，系统根据其 IAM Identity Center 身份只检索该员工在 S3/SharePoint/Jira 中有权限看到的文档。",
          cliSdk: "AWS SDK (QBusiness client)",
          tags: ["SSO", "IAM", "Console", "Billing"]
        },
        {
          name: "Amazon Connect & AWS Wickr / WorkSpaces",
          role: "AI 云呼叫中心客服系统、端到端加密企业通讯与云桌面",
          accountLink: "作为托管企业 SaaS 运行在公司的 AWS Account 下，客服坐席可对接企业 SAML 2.0 SSO。",
          consoleName: "AWS Console (Amazon Connect)",
          consoleUrl: "https://console.aws.amazon.com/connect",
          authDetail: "通过 AWS IAM Role 与 Amazon Lex / Amazon Bedrock 实时语音流无缝集成，实现 AI 电话客服自动接听与工单录入。",
          cliSdk: "Amazon Connect Streams JS API / AWS SDK",
          tags: ["SSO", "IAM", "Console", "Billing"]
        },
        {
          name: "AWS Marketplace (企业软件采购商城)",
          role: "全球最大云端 B2B 软件与第三方大模型订阅采购市场",
          accountLink: "买方与卖方均使用各自的 12 位 AWS Account ID，软件订阅费直接合并进公司的月度 AWS 账单。",
          consoleName: "AWS Marketplace Management Portal",
          consoleUrl: "https://aws.amazon.com/marketplace/management",
          authDetail: "SaaS 厂商上架产品需接入 AWS Marketplace Metering & Entitlement API，通过 IAM Role 校验客户是否已付费订阅。",
          cliSdk: "AWS Marketplace Catalog & Metering API",
          tags: ["IAM", "Console", "Billing", "OpenPlatform"]
        }
      ],
      ind: [
        {
          name: "Amazon Bedrock (含 Amazon Nova / Claude / AgentCore)",
          role: "AWS 旗舰 Serverless 大模型托管底座（汇聚自研 Nova 全系、Anthropic Claude 4.x、Llama 4 等）与 AgentCore 智能体运行时",
          accountLink: "完全归属于 12 位 AWS Account ID，按 Region（如 us-east-1）与 IAM 策略管控模型访问权限与按 Token 计费。",
          consoleName: "AWS Management Console (Amazon Bedrock)",
          consoleUrl: "https://console.aws.amazon.com/bedrock",
          authDetail: "既支持传统的 AWS IAM Role + SigV4 签名调用（`InvokeModel` / `Converse` API），也支持 2025-2026 新增的 Bedrock API Key 简化接入，并推出 Bedrock AgentCore 托管生产级 MCP 智能体。",
          cliSdk: "boto3 (bedrock-runtime) / AWS CLI / Strands Agents SDK",
          tags: ["IAM", "APIKey", "Console", "CLI", "Billing"]
        },
        {
          name: "Kiro IDE (kiro.dev) & Amazon Q Developer",
          role: "2025-2026 AWS 重磅推出的 Spec 驱动型 AI 编程 IDE (Kiro) 与全生命周期代码/运维助手 (Q Developer)",
          accountLink: "支持「双轨登录」：① 个人开发者用免费的 AWS Builder ID 一键登录（无需 AWS 账号）；② 企业员工用公司 AWS IAM Identity Center 登录享 Pro 订阅。",
          consoleName: "Kiro IDE / AWS IAM Identity Center",
          consoleUrl: "https://kiro.dev",
          authDetail: "Kiro 基于 Amazon Bedrock 构建（自动路由 Claude Sonnet/Opus 与 Amazon Nova），支持 Spec-driven 开发与原生 MCP 协议；同一套凭证同时打通 Kiro IDE 桌面端、Kiro CLI 与 VS Code 中的 Amazon Q 插件。",
          cliSdk: "Kiro IDE / Kiro CLI / Amazon Q CLI",
          tags: ["SSO", "IAM", "CLI"]
        },
        {
          name: "AWS IAM / AWS Organizations / IAM Identity Center",
          role: "工业云权限鼻祖：多账号组织治理（Organizations）、员工单点登录（Identity Center）与细粒度角色策略（IAM）",
          accountLink: "顶层由 Management Account 统管多个 Member AWS Accounts（如 dev/staging/prod 分账号隔离），所有账单由 Consolidated Billing 汇总。",
          consoleName: "AWS IAM Console",
          consoleUrl: "https://console.aws.amazon.com/iam",
          authDetail: "核心铁律：弃用长期静态 IAM User AccessKey (`AKIA...`)，全面改用 IAM Role + AWS STS `AssumeRole` 生成临时凭证 (`ASIA...`)。本地开发用 `aws sso login` 走 IAM Identity Center；GitHub Actions 用 OIDC 角色扮演。",
          cliSdk: "AWS CLI v2 / boto3 / AWS CDK",
          tags: ["SSO", "IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "Amazon EC2 / ECS / EKS / AWS Lambda",
          role: "弹性云服务器、容器集群与全球 Serverless 函数计算标杆",
          accountLink: "运行在指定 AWS Account 与 VPC 网络边界内。",
          consoleName: "AWS Management Console",
          consoleUrl: "https://console.aws.amazon.com",
          authDetail: "EC2 通过 Instance Profile (IMDSv2)、EKS 通过 Pod Identity、Lambda 通过 Execution Role 自动在运行环境中注入临时 IAM 凭证，代码内零密钥直连 S3 或 DynamoDB。",
          cliSdk: "AWS CLI / AWS SAM / AWS CDK / Terraform",
          tags: ["IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "Amazon S3 / DynamoDB / Aurora",
          role: "全球对象存储事实标准（S3）、毫秒级 Serverless NoSQL（DynamoDB）与云原生关系数据库",
          accountLink: "完全归属于 AWS Account 的工业级存储，是全球无数 App 真正的底层「云盘与数据库底座」。",
          consoleName: "AWS S3 / DynamoDB Console",
          consoleUrl: "https://console.aws.amazon.com/s3",
          authDetail: "S3 默认开启 Block Public Access（严防配置失误导致数据裸奔），前端网页/App 上传文件通过后端 IAM Role 签发 S3 Presigned URL；静态网站分发则通过 CloudFront OAC (Origin Access Control) 私有回源。",
          cliSdk: "aws s3 CLI / @aws-sdk/client-s3 / boto3",
          tags: ["IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "Amazon SageMaker Unified Studio",
          role: "融合数据湖仓、Spark 分析、模型训练微调与 Bedrock 生成式 AI 的一体化数据科学工作台",
          accountLink: "绑定在企业 AWS Account 与 IAM Identity Center 域下，实现数据工程与 AI 团队共享项目空间。",
          consoleName: "Amazon SageMaker Console",
          consoleUrl: "https://console.aws.amazon.com/sagemaker",
          authDetail: "通过 IAM Identity Center 为数据科学家分配 SSO 登录权限，底层细粒度表级权限由 AWS Lake Formation 与 IAM Role 共同裁决。",
          cliSdk: "SageMaker Python SDK / boto3",
          tags: ["SSO", "IAM", "Console", "CLI", "Billing"]
        }
      ]
    },
    aiSpan: [
      {
        zone: "🏠 生活区 AI",
        label: "Alexa+ & Rufus 购物助手",
        desc: "绑定个人 Amazon 购物账号，在 Echo 音箱与手机 App 上提供生成式语音管家 Alexa+（Prime 会员免费包含），以及电商搜品 AI 导购 Rufus。"
      },
      {
        zone: "🏢 商业区 AI",
        label: "Amazon Q Business & 卖家 AI 工具",
        desc: "面向企业员工的内部知识问答智能体（按 IAM Identity Center 席位订阅），以及 Seller Central 后台帮跨境卖家自动写商品 Listing 和生成广告图的 AI 套件。"
      },
      {
        zone: "🏭 工业区 AI",
        label: "Amazon Bedrock (Nova/Claude) + Kiro IDE",
        desc: "开发者在 AWS 账号下通过 Bedrock API 调用自研 Amazon Nova 与 Anthropic Claude 4.x 并用 Bedrock AgentCore 部署智能体；写代码则用 AWS Builder ID 登录 Kiro IDE (kiro.dev) 与 Amazon Q Developer。"
      }
    ],
    pitfalls: [
      "把 Root 账号的 AccessKey 写进代码：AWS Root User 拥有删库销号的最高权限。一旦泄漏在 GitHub 上，几分钟内就会被黑客扫走挖矿产生天价账单！务必用 IAM Role + 预算告警 (AWS Budgets)。",
      "跨境卖家 SP-API 与 AWS 云账号混淆：申请亚马逊电商卖家接口 (SP-API) 必须在 Seller Central 后台注册开发者资料并走 Login with Amazon (LWA) OAuth，单开一个 AWS 云计算账号是拿不到卖家店铺数据的。",
      "寻找个人网盘 API 无果：Amazon Drive 早已关停，亚马逊没有类似 Google Drive / OneDrive 的通用办公网盘开放接口，文件存储请一律用工业区 Amazon S3。",
      "Kiro IDE 与 Amazon Q Developer 的关系：2025-2026 亚马逊推出独立 Agentic IDE —— Kiro (kiro.dev)，主打 Spec-driven（先写需求规范再由 Agent 自动规划实现），与现有 VS Code/JetBrains 插件形态的 Amazon Q Developer 互补，两者均支持 AWS Builder ID 登录。"
    ]
  },

  /* ========================================================================
     4. APPLE
     ======================================================================== */
  {
    id: "apple",
    name: "Apple (苹果)",
    region: "global",
    regionLabel: "国际巨头 · 美国",
    monogram: "",
    brandColor: "#334155",
    slogan: "「Apple Account 软硬一体锁死，端侧 Foundation Models 零 Token 计费，年费 $99 签名围城」的精工城堡",
    cityMetaphor:
      "Apple 与其他所有互联网大厂都不同——它不是一座靠卖公有云算力或卖广告赚钱的开放集市，而是一座「以硬件为城墙、以隐私和代码签名为护城河」的精工城堡。2024 年底起，陪伴我们二十年的 Apple ID 正式更名为「Apple Account（苹果账号）」。在这座城堡里，没有传统意义上对外出租虚拟机的公有云工业区；它的「工业区」就是 Xcode 工具链、Apple Silicon 端侧算力芯片（含 Apple Intelligence 端侧大模型框架 Foundation Models framework）、与你的 App Bundle ID 强绑定的 CloudKit 容器，以及那张每年必须缴纳 $99 才能签发正式证书的 Apple Developer Program 通行证。",
    idSummary: {
      consumerId: "Apple Account (原 Apple ID，全系硬件与 iCloud 唯一钥匙)",
      orgId: "Apple Business Manager (ABM) / Managed Apple Account",
      cloudId: "Apple Developer Team ID + App Store Connect API Key (.p8)",
      aiStack: "Apple Intelligence (Siri) / Foundation Models Framework (端侧 Swift API) / Xcode AI"
    },
    topology: {
      rootTitle: "Apple Account (原 Apple ID)",
      rootSub: "强制开启双重认证 (2FA) 的全生态硬件、云盘与开发者根身份",
      branches: [
        {
          zone: "🏠 生活区身份",
          title: "个人 Apple Account + iCloud+",
          desc: "绑定 iPhone/Mac 硬件激活锁、App Store 购买记录、Apple Pay 与 5GB~12TB iCloud 云空间",
          auth: "Sign in with Apple (OIDC + 隐藏真实邮箱)"
        },
        {
          zone: "🏢 商业区身份",
          title: "App Store Connect 商户 & ABM 企业号",
          desc: "管理全球应用定价、IAP 内购抽成结算、Apple Search Ads 广告与企业 MDM 设备托管",
          auth: "App Store Connect API Key (JWT ES256)"
        },
        {
          zone: "🏭 工业区锚点",
          title: "Apple Developer Program ($99/年)",
          desc: "签发 Team ID、Bundle ID、Provisioning Profile 描述文件、APNs 推送密钥与 CloudKit 容器",
          auth: "Code Signing Certificate + Entitlements"
        }
      ],
      truths: [
        "【Apple ID 已正式更名为 Apple Account】自 iOS 18 / macOS Sequoia 起至 2026 年，官方所有文档与系统界面均已统一改称「Apple Account（苹果账号）」，底层账号数据与历史购买完全无缝延续。",
        "【iCloud 云盘的绝对隐私法则】在 Google Drive 或百度网盘里，开发者可以用 OAuth 弹窗申请读写用户网盘里的任意文件夹；但在 Apple 的 iCloud Drive / CloudKit 里，你的 App 只能访问「专门为你这个 Bundle ID 开辟的专属沙盒容器 (iCloud Container)」，或者由用户通过系统级 `UIDocumentPicker` 手动挑一个文件喂给你——任何 App 都休想后台静默扫描用户的整个 iCloud 云盘！",
        "【云盘配额谁买单？】CloudKit 极其独特：Private Database（私有库，存用户自己的笔记/存档）消耗的是「用户自己 Apple Account 的 iCloud 5GB/2TB 空间」，对开发者完全免费；而 Public Database（公共库，所有用户共享的数据）则由苹果按 App 活跃用户数赠送海量免费额度给开发者！",
        "【端侧大模型 API 零 Token 费】2025-2026 苹果推出的 `Foundation Models framework` 允许开发者用几行 Swift 代码直接调用 iPhone/Mac 本地 NPU 上的 Apple Intelligence 基础大模型（3B 端侧模型），因为算力跑在用户花钱买的苹果芯片上，所以开发者无需绑云计费卡，API 调用费为 $0！"
      ]
    },
    zones: {
      life: [
        {
          name: "iPhone / Mac / iPad / Vision Pro & App Store",
          role: "全球最高净值硬件生态与官方唯一核心应用分发中心（欧盟等特定区支持受控公证分发）",
          accountLink: "设备激活锁（Find My）、应用下载与家庭共享直接绑定用户的个人 Apple Account。",
          consoleName: "App Store Connect",
          consoleUrl: "https://appstoreconnect.apple.com",
          authDetail: "开发者必须用开启了双重认证 (2FA) 的 Apple Account 加入 Apple Developer Program ($99/年)，通过 Xcode 自动管理或手动配置 Distribution Certificate 与 Provisioning Profile 签名后上传审核。",
          cliSdk: "Xcode / Swift / TestFlight / xcrun altool & notarytool",
          tags: ["SSO", "Console", "CLI", "DevProgram", "OpenPlatform"]
        },
        {
          name: "iCloud Drive & iCloud Photos (云盘与相册)",
          role: "系统级无缝同步的个人云盘（免费 5GB，iCloud+ 最高 12TB）与全设备照片库",
          accountLink: "直接消耗终端用户自己 Apple Account 的 iCloud 存储空间配额。",
          consoleName: "CloudKit Console (Apple Developer)",
          consoleUrl: "https://icloud.developer.apple.com",
          authDetail: "开发者在 Xcode 中为 App 勾选 `iCloud Documents` 或 `CloudKit` Entitlement（权限声明），系统自动为该 App 创建隔离的 `iCloud.<bundle_id>` 容器；无须写任何登录框，只要用户手机登了 Apple Account 即可用 `NSFileManager` 或 `CKContainer` 自动同步。",
          cliSdk: "CloudKit Framework / SwiftData iCloud Sync / CloudKit JS",
          tags: ["SSO", "CloudDrive", "Console", "CLI"]
        },
        {
          name: "Apple Intelligence & Siri / App Intents",
          role: "深度融入操作系统底层的个人情境感知 AI 助手与跨应用意图执行引擎",
          accountLink: "运行在用户登录了 Apple Account 的 Apple Silicon 设备端，复杂请求通过匿名加密的 Private Cloud Compute 处理。",
          consoleName: "Xcode & Apple Developer Documentation",
          consoleUrl: "https://developer.apple.com/apple-intelligence/",
          authDetail: "开发者无需申请任何云端 Key，只需在代码中使用 `App Intents` 框架暴露应用的核心功能（如「用某 App 点一杯美式」），Siri 与 Apple Intelligence 即可在系统全局理解屏幕内容并自动跨 App 调度你的功能。",
          cliSdk: "App Intents Framework / SiriKit / WritingTools API",
          tags: ["SSO", "CLI", "OpenPlatform"]
        },
        {
          name: "Apple Pay & Apple Wallet (钱包)",
          role: "基于硬件安全隔区 (Secure Element) 的移动支付、交通卡、数字车钥匙与登机牌容器",
          accountLink: "银行卡 Token 与数字凭证与具体硬件的 Secure Enclave 及用户的 Apple Account 绑定。",
          consoleName: "Apple Developer Portal (Merchant IDs & Pass Type IDs)",
          consoleUrl: "https://developer.apple.com/account/resources",
          authDetail: "接入 Apple Pay 需在开发者后台注册 `Merchant ID` 并配置支付处理加密证书（Payment Processing Certificate）；生成放入钱包的登机牌/会员卡 (`.pkpass`) 则需申请 `Pass Type ID` 证书在后端进行 PKCS#7 签名。",
          cliSdk: "PassKit (Apple Pay & Wallet) / Apple Pay JS API",
          tags: ["IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "Apple Music / Apple TV+ / Apple Arcade",
          role: "全球音乐流媒体、原创影视与无内购精品游戏订阅服务",
          accountLink: "订阅挂载于个人 Apple Account 或 Apple One 全家桶。",
          consoleName: "Apple Developer Portal (Media Identifiers)",
          consoleUrl: "https://developer.apple.com/musickit/",
          authDetail: "第三方应用可接入 `MusicKit`：通过 Apple Developer 后台生成 MusicKit Private Key (`.p8`) 签发 Developer Token，再请求用户授权获取 Music User Token，即可在你的 App 内播放 Apple Music 曲库或读写用户歌单。",
          cliSdk: "MusicKit (Swift / JS / Android)",
          tags: ["SSO", "OAuth", "APIKey", "Console"]
        },
        {
          name: "Apple Health (健康) & HomeKit / Matter",
          role: "个人生命体征医疗健康数据库与全屋智能家居控制中枢",
          accountLink: "健康数据采用端到端加密存储在用户本地设备与个人 iCloud 中（苹果服务器亦无法解密）。",
          consoleName: "Xcode Capabilities (HealthKit / HomeKit)",
          consoleUrl: "https://developer.apple.com/health-fitness/",
          authDetail: "重要架构特征：苹果【绝不提供】任何云端 HTTP REST API 让你在服务器上拉取用户的健康步数或心率！你必须开发原生 iOS/watchOS App，在设备本地调用 `HealthKit` 向用户弹窗申请精细到每一项指标的读写授权。",
          cliSdk: "HealthKit / WorkoutKit / HomeKit",
          tags: ["SSO", "CLI", "DevProgram"]
        }
      ],
      biz: [
        {
          name: "App Store Connect & In-App Purchase (IAP)",
          role: "全球数字商品交易结算、订阅管理、财务分账与审核发布后台",
          accountLink: "企业或个人开发者主体在 App Store Connect 签订《付费应用程序协议》，绑定银行收款账户与税务信息（如 W-8BEN）。",
          consoleName: "App Store Connect (Users and Access → Integrations)",
          consoleUrl: "https://appstoreconnect.apple.com/access/integrations/api",
          authDetail: "客户端使用 `StoreKit 2`（原生返回经苹果 JWS 签名的交易凭证）；服务端调用 App Store Server API 查验订阅状态或处理退款通知时，需在后台生成 `App Store Connect API Key`（下载仅一次的 `.p8` 私钥文件 + Issuer ID + Key ID，用 ES256 算法本地签发 JWT Bearer Token）。",
          cliSdk: "StoreKit 2 / App Store Server Library (Node/Python/Java/Swift)",
          tags: ["IAM", "APIKey", "Console", "CLI", "Billing"]
        },
        {
          name: "Apple Business Manager (ABM) & Managed Apple Accounts",
          role: "企业采购办公 Mac/iPhone 的零接触自动部署 (DEP)、批量软件分发与员工托管账号中心",
          accountLink: "企业通过 D-U-N-S 编码验证域名后创建企业专属 ABM 组织，可与 Microsoft Entra ID / Google Workspace 联邦单点登录，自动为员工生成公司所属的 `Managed Apple Account`。",
          consoleName: "Apple Business Manager Portal",
          consoleUrl: "https://business.apple.com",
          authDetail: "企业 IT 或 MDM 厂商（如 Jamf、Intune）通过在 ABM 后台下载 Server Token (`.p7m`) 与 APNs MDM 证书，调用 Apple Device Management API 远程锁机、擦除或静默推送企业内部 App。",
          cliSdk: "Apple Declarative Device Management (DDM) Protocol",
          tags: ["SSO", "IAM", "Console", "DevProgram"]
        },
        {
          name: "Apple Business Connect & Apple Maps 企业认领",
          role: "线下实体门店在 Apple 地图、Siri、钱包与电话来电显示中的官方品牌名片后台",
          accountLink: "任何企业可用 Apple Account 注册并验证门店营业执照完成入驻。",
          consoleName: "Apple Business Connect Portal",
          consoleUrl: "https://businessconnect.apple.com",
          authDetail: "连锁品牌或 SaaS 服务商可申请使用 `Apple Business Connect API`（基于 OAuth 2.0 Client Credentials），批量自动化同步成千上万家门店的营业时间、菜单与促销卡片。",
          cliSdk: "Business Connect API",
          tags: ["SSO", "OAuth", "Console"]
        },
        {
          name: "Apple Search Ads (App Store 搜索广告)",
          role: "App Store 搜索结果顶部高转化率官方广告竞价投放平台",
          accountLink: "必须关联拥有目标 App 发布权限的 App Store Connect 账号，方可投放该 App 的广告。",
          consoleName: "Apple Search Ads Console",
          consoleUrl: "https://searchads.apple.com",
          authDetail: "自动化投放与归因通过两套接口：① `Apple Search Ads Campaign Management API`（在后台上传公钥，用私钥签发 OAuth 2.0 Client Assertion JWT）；② 客户端调 `AdServices.framework` 获取归因 Token 传给后端查 `Attribution API`。",
          cliSdk: "AdServices Framework / Search Ads API v5",
          tags: ["OAuth", "IAM", "Console", "Billing"]
        },
        {
          name: "iWork (Pages / Numbers / Keynote) & Freeform",
          role: "苹果全平台免费预装的文档、表格、幻灯片与无边记白板协同办公套件",
          accountLink: "协同文件直接存储在创建者 Apple Account 的 iCloud Drive 中，通过 iCloud Link 授权他人协作。",
          consoleName: "无独立云端 REST API (基于本地 AppleScript / Shortcuts)",
          consoleUrl: "https://www.icloud.com",
          authDetail: "苹果未开放类似 Google Sheets API 的云端 HTTP 接口；在 macOS 上自动化处理 Numbers/Pages 文档需通过本地 `AppleScript / JXA` 或系统 `Shortcuts (快捷指令)` 实现。",
          cliSdk: "Shortcuts / AppleScript",
          tags: ["SSO", "CloudDrive"]
        }
      ],
      ind: [
        {
          name: "Foundation Models Framework (Apple Intelligence 端侧大模型 SDK)",
          role: "2025-2026 苹果在 iOS 26 / macOS Tahoe 推出的原生 Swift 大模型框架：直接调用设备本地 Apple Intelligence 核心大模型",
          accountLink: "无需任何云端 API Key 或云计费账户！随 App 签名运行在终端用户的 Apple Silicon 设备 NPU 上。",
          consoleName: "Xcode 26/27 & Apple Developer Documentation",
          consoleUrl: "https://developer.apple.com/documentation/foundationmodels",
          authDetail: "开发者只需 `import FoundationModels`，使用 `@Generable` 宏定义强类型 Swift 结构体输出（Guided Generation）与 `Tool` 协议进行端侧智能体工具调用。离线可用、零隐私外泄、零服务器 Token 成本！",
          cliSdk: "Foundation Models Framework (Swift) / Core ML / MLX",
          tags: ["CLI", "DevProgram"]
        },
        {
          name: "Apple Developer Program & Code Signing (证书与签名体系)",
          role: "苹果工业区的「最高户籍管理局」：统管 Team ID、App ID、Entitlements（特权开关）与硬件设备白名单",
          accountLink: "个人账号或企业组织账号（需 D-U-N-S 邓白氏编码与法人授权）缴纳 $99/年（企业内部专用的 Enterprise Program 为 $299/年）。",
          consoleName: "Apple Developer Account Portal",
          consoleUrl: "https://developer.apple.com/account",
          authDetail: "苹果工业区最重要的概念是 `Entitlements（权利文件）`：即使你写对了代码，如果没在 Developer Portal 的 App ID 下勾选对应的 Capability（如 Push Notifications、iCloud、Sign in with Apple、NFC）并重新签发 Provisioning Profile，操作系统内核会直接拒绝你的 API 调用。",
          cliSdk: "Xcode Automatic Signing / Fastlane / App Store Connect API",
          tags: ["SSO", "IAM", "Console", "CLI", "Billing", "DevProgram"]
        },
        {
          name: "Sign in with Apple (苹果一键登录服务)",
          role: "注重隐私的跨平台单点登录基础设施（支持隐藏用户真实邮箱并生成 `@privaterelay.appleid.com` 转发邮箱）",
          accountLink: "依赖开发者的付费 Apple Developer Program 会员资格（一旦 $99 年费断缴，第三方登录会失效）。",
          consoleName: "Apple Developer Portal (Keys & Services IDs)",
          consoleUrl: "https://developer.apple.com/sign-in-with-apple/",
          authDetail: "iOS 原生端用 `AuthenticationServices` 弹窗；Web/Android 端需在后台额外创建 `Services ID` 并配置回调域名，后端用下载的 `.p8` 私钥动态生成 `client_secret` (JWT) 去校验苹果返回的 Identity Token。App Store 审核铁律：只要你的 App 接入了任何第三方社交登录（如微信/Google 登录），就必须同时提供 Sign in with Apple！",
          cliSdk: "AuthenticationServices Framework / Sign in with Apple JS",
          tags: ["SSO", "OAuth", "IAM", "Console", "DevProgram"]
        },
        {
          name: "CloudKit & APNs (Apple Push Notification service)",
          role: "苹果官方托管的 Serverless 结构化云数据库与系统级消息推送通道",
          accountLink: "挂载在开发者的 Team ID 与具体的 App Bundle ID 容器下。",
          consoleName: "CloudKit Console & Developer Keys",
          consoleUrl: "https://icloud.developer.apple.com",
          authDetail: "无论是发 APNs 推送还是从你自己的后端服务器调 CloudKit Web Services，现代最佳实践都是使用 `.p8` Token-based Authentication Key（一把 `.p8` 推送密钥可通用于你 Team ID 下的所有 App 且永不过期，彻底告别早期每年换一次 `.p12` 推送证书的噩梦）。",
          cliSdk: "UserNotifications / CloudKit / HTTP/2 APNs API",
          tags: ["IAM", "APIKey", "Console", "CLI", "CloudDrive"]
        },
        {
          name: "MapKit / MapKit JS & WeatherKit",
          role: "苹果官方地图渲染检索服务与全球高精度气象数据 API",
          accountLink: "绑定在付费 Apple Developer Program 账号下（免费包含每月 50 万次 WeatherKit 调用与每日 25 万次 MapKit JS 初始化，超出后在 App Store Connect 购买额外配额包）。",
          consoleName: "Apple Developer Portal (Identifiers & Keys)",
          consoleUrl: "https://developer.apple.com/maps/",
          authDetail: "iOS/macOS 原生调用直接靠 App 签名 Entitlement 鉴权；如果是网页或后端服务器调用 REST 接口（MapKit Server API / WeatherKit REST API），同样使用后台生成的 `.p8` 私钥本地签发 ES256 JWT 作为 Bearer Token。",
          cliSdk: "MapKit / MapKit JS / WeatherKit",
          tags: ["IAM", "APIKey", "Console", "CLI", "Billing"]
        },
        {
          name: "Xcode & Xcode Cloud / TestFlight",
          role: "苹果官方集成开发环境（2026 内置 AI Coding Agents 与 Swift Assist）、云端 CI/CD 编译流水线与万人内测分发平台",
          accountLink: "Xcode 使用开发者的 Apple Account 登录拉取团队签名证书；Xcode Cloud 构建时长按月随团队账号订阅。",
          consoleName: "Xcode & App Store Connect (Xcode Cloud / TestFlight)",
          consoleUrl: "https://appstoreconnect.apple.com",
          authDetail: "Xcode 26/27 原生支持接入内置 Swift AI 模型以及自选外部模型（如 Claude / OpenAI API Key）协助编码；提交到 TestFlight 的构建包需通过苹果自动扫描审核后即可生成公开邀请链接分发给最多 10,000 名外部测试员。",
          cliSdk: "Xcode / xcodebuild CLI / Fastlane",
          tags: ["SSO", "Console", "CLI", "Billing", "DevProgram"]
        }
      ]
    },
    aiSpan: [
      {
        zone: "🏠 生活区 AI",
        label: "Apple Intelligence (Siri / Writing Tools / Genmoji)",
        desc: "内置于 iOS / iPadOS / macOS 系统底层，绑定个人 Apple Account，默认跑在设备本地芯片与苹果自建 Private Cloud Compute 上，用户免费使用。"
      },
      {
        zone: "🏢 商业区 AI",
        label: "App Intents 生态协同 & 邮件/办公智能摘要",
        desc: "在 Mail、Notes、Pages 与第三方商业 App 之间通过 App Intents 共享屏幕上下文，帮用户自动汇总邮件、提取账单或跨 App 执行商业操作。"
      },
      {
        zone: "🏭 工业区 AI",
        label: "Foundation Models Framework & MLX / Core ML",
        desc: "开发者在 Xcode 中通过原生 Swift `FoundationModels` 框架直接调用端侧大模型（支持结构化输出与 Tool Calling，0 云端 Token 费），或用 Apple 开源的 MLX 框架在 Mac 统一内存上本地训练/推理开源模型。"
      }
    ],
    pitfalls: [
      "没交 $99 年费时的免费真机调试限制：虽然普通免费 Apple Account 也能登进 Xcode 把代码装到自己 iPhone 上跑，但免费签名每 7 天就会过期闪退，且无法开启 APNs 推送、Sign in with Apple 和 In-App Purchase。",
      "`.p8` 私钥文件只能下载一次：在 Apple Developer 后台生成 APNs、Sign in with Apple 或 App Store Connect API 的 `.p8` 密钥时，苹果服务器不保存副本，页面关掉后永远无法再次下载，丢失只能吊销重建。",
      "妄图在后端直接拉取用户 iCloud 云盘或健康数据：苹果走的是极致的「端侧沙盒优先」路线，HealthKit 完全没有云端 API，iCloud Drive 也只允许访问你自己 App 容器下的目录。",
      "第三方社交登录审核被拒（Guideline 4.8）：只要你的 iOS App 提供了微信登录、Google 登录或 Facebook 登录，审核规范强制要求必须以同等显著位置提供 Sign in with Apple。"
    ]
  },

  /* ========================================================================
     5. META
     ======================================================================== */
  {
    id: "meta",
    name: "Meta (Facebook / Instagram / WhatsApp)",
    region: "global",
    regionLabel: "国际巨头 · 美国",
    monogram: "∞",
    brandColor: "#0EA5E9",
    slogan: "「社交图谱挂入 Business Portfolio，开源 Llama 与 Meta Model API 双剑合璧」的社交元宇宙帝国",
    cityMetaphor:
      "Meta 的城市版图有着鲜明的「双核驱动」特征：在生活区与商业区，它手握全球超 30 亿日活的社交超级矩阵（Facebook、Instagram、WhatsApp、Threads），所有商业资产（广告账户、公共主页、IG 专业号、WhatsApp 企业电话号、像素 Pixel）都不直接挂在个人号下，而是统一装进一个叫「Business Portfolio（业务资产组合，原 Business Manager）」的商业控股箱子里；而在工业区，Meta 不卖传统的虚拟机和云硬盘，却靠开源 Llama 大模型家族、2025-2026 新上线的官方 `Meta Model API (dev.meta.ai)` 与 `Muse Code`，以及 Quest 头显与 Ray-Ban AI 眼镜的 Horizon OS 成为了全球 AI 与空间计算的兵工厂。",
    idSummary: {
      consumerId: "Meta Accounts Center (打通 Facebook / Instagram / Threads / Meta 账号)",
      orgId: "Meta Business Portfolio (原 Business Manager 商务管理平台资产包)",
      cloudId: "Meta for Developers App ID + System User Access Token + Meta Model API Key",
      aiStack: "Meta AI App / Advantage+ AI 广告 / Llama 4 + Muse Spark (dev.meta.ai)"
    },
    topology: {
      rootTitle: "Meta Accounts Center (账号中心)",
      rootSub: "连接个人社交身份 (FB/IG/Threads) 与 VR/眼镜硬件 (Meta Account) 的枢纽",
      branches: [
        {
          zone: "🏠 生活区身份",
          title: "FB / IG / WhatsApp / Meta 硬件号",
          desc: "个人社交账号可自由绑入 Accounts Center；Quest 与 Ray-Ban 眼镜使用独立的 Meta Account（无需强制有 FB 号）",
          auth: "Facebook Login / Instagram OAuth"
        },
        {
          zone: "🏢 商业区容器",
          title: "Meta Business Portfolio (商务资产包)",
          desc: "装入 Pages 主页、IG 商业号、WhatsApp Business Account (WABA)、Ad Accounts 广告户与商品目录",
          auth: "System User Token (永不过期机器凭证)"
        },
        {
          zone: "🏭 工业区锚点",
          title: "Meta Developer App & dev.meta.ai",
          desc: "在 developers.meta.com 创建 App 调 Graph API；在 dev.meta.ai 获取 Meta Model API Key 调 Llama / Muse 模型",
          auth: "Graph API Token / Meta Model API Key"
        }
      ],
      truths: [
        "【为什么没有『Meta 云盘』？】Meta 是十大巨头中唯一不卖个人网盘也不卖公有云对象存储的公司。在 Meta 的世界里，最有价值的数据不是文件，而是「Social Graph（社交关系与商业对话图谱）」，全部通过一条统一的 `graph.facebook.com` (Graph API) 对外输出。",
        "【个人 Token vs 系统用户 (System User) Token】很多新手用自己的个人 Facebook 账号生成 User Access Token 写进后端去发 WhatsApp 消息或拉广告报表，结果改个密码或者过 60 天 Token 就失效停摆！正确做法是在 Meta Business Suite (商务管理平台) 里创建一个虚拟机器员工——「System User (系统用户)」，把商业资产授权给它并签发长期稳定的 System User Token。",
        "【Instagram 个人号 API 已彻底谢幕】Meta 已于 2024 年底正式关停了面向普通个人 IG 账号的 `Instagram Basic Display API`！在 2026 年，任何第三方应用想要通过 API 读取或代发 Instagram 内容，目标用户的 IG 账号必须先免费切换为「Professional Account（专业号：Creator 创作者或 Business 商家）」，再走 Instagram API with Instagram Login 或 Facebook Login。",
        "【Workplace 企业协同已关停，转向 WhatsApp 商业化】Meta 旗下的企业内部协同软件 Workplace from Meta 已于 2025-2026 年正式关停退役；如今 Meta 在商业区的核心抓手是 **WhatsApp Business Platform (Cloud API)** 与 **Meta Business Suite**。"
      ]
    },
    zones: {
      life: [
        {
          name: "Facebook & Messenger",
          role: "全球最大熟人社交网络、兴趣群组、Marketplace 二手集市与即时通讯",
          accountLink: "用户的个人 Facebook 账号是开通 Meta 开发者后台与创建商业主页的根基身份。",
          consoleName: "Meta for Developers Portal",
          consoleUrl: "https://developers.meta.com/apps",
          authDetail: "第三方应用接入「Facebook 登录」使用 Facebook Login (OAuth 2.0 / OIDC)。注意：自 2024/2025 起，若需申请除 `public_profile` 和 `email` 以外的任何权限，你的 Developer App 必须完成「Business Verification（企业资质认证）」与「App Review（应用权限人工审核）」。",
          cliSdk: "Facebook SDK (iOS/Android/JS) / Graph API v21+",
          tags: ["SSO", "OAuth", "Console", "DevProgram"]
        },
        {
          name: "Instagram & Threads",
          role: "全球视觉潮流生活方式社区与实时公共文本社交广场",
          accountLink: "可通过 Meta Accounts Center 与 Facebook 账号互通登录，亦可完全独立运作。",
          consoleName: "Meta for Developers (Instagram / Threads API)",
          consoleUrl: "https://developers.meta.com/docs/threads",
          authDetail: "① `Threads API`：允许任何普通 Threads 用户通过 OAuth 2.0 (`threads_basic`, `threads_content_publish`) 授权第三方工具发帖与看数据；② `Instagram Graph API`：仅支持 IG 专业号（Creator/Business），2025+ 支持直接用 Instagram 账号 OAuth 登录，不再强制要求用户先绑一个 Facebook 公共主页！",
          cliSdk: "Instagram Graph API / Threads REST API",
          tags: ["SSO", "OAuth", "Console", "OpenPlatform"]
        },
        {
          name: "WhatsApp (个人版)",
          role: "全球超 25 亿月活的手机号端到端加密即时通讯工具",
          accountLink: "以用户真实手机号码为唯一主体账号（可选择关联进 Meta Accounts Center）。",
          consoleName: "Meta for Developers (WhatsApp Business Platform)",
          consoleUrl: "https://developers.meta.com/docs/whatsapp",
          authDetail: "极其重要：WhatsApp 严禁把普通个人手机号做成自动群发机器人（用非官方爬虫协议会被秒封号）！任何自动化收发消息、验证码推送与 AI 客服，必须注册商业区的 `WhatsApp Business Platform (Cloud API)`。",
          cliSdk: "WhatsApp Cloud API (Graph API 托管)",
          tags: ["OAuth", "APIKey", "Console", "Billing"]
        },
        {
          name: "Meta AI App (meta.ai) & AI Studio",
          role: "独立 Meta AI 个人语音/视觉助手 App，以及内置于 WhatsApp/IG/FB 搜索框的 `@Meta AI` 和创作者分身工坊",
          accountLink: "通过 Meta Accounts Center 登录同步跨端记忆，创作者可在 `ai.meta.com/ai-studio` 零代码捏自己的 AI 数字分身自动回复粉丝私信。",
          consoleName: "Meta AI Studio (面向创作者) / dev.meta.ai (面向开发者)",
          consoleUrl: "https://www.meta.ai",
          authDetail: "C 端与创作者端零代码配置；若要在自有 App 中调用底层模型，请转向工业区的 `Meta Model API (dev.meta.ai)`。",
          cliSdk: "Meta AI Studio / Meta Model API",
          tags: ["SSO", "OpenPlatform"]
        },
        {
          name: "Meta Quest (Horizon OS) & Ray-Ban Meta AI 眼镜",
          role: "全球销量第一的 MR 混合现实头显与智能 AI 穿戴眼镜硬件生态",
          accountLink: "自 Meta 废除「玩 VR 必须绑 Facebook 号」的旧规后，所有硬件统一使用独立的 `Meta Account`（邮箱注册即可）。",
          consoleName: "Meta Horizon Developer Center",
          consoleUrl: "https://developers.meta.com/horizon",
          authDetail: "开发者用 Meta Account 开启开发者模式并在后台创建 Organization，使用 Meta Spatial SDK / Unity / Unreal 或 WebXR 构建 MR 应用上架 Meta Horizon Store；2026 年在 Meta Connect 上亦开放了面向 AI 眼镜的开发者工具链。",
          cliSdk: "Meta Spatial SDK / Meta Quest Developer Hub (MQDH)",
          tags: ["SSO", "Console", "CLI", "DevProgram", "OpenPlatform"]
        }
      ],
      biz: [
        {
          name: "Meta Business Suite & Business Portfolio",
          role: "统管企业名下所有 FB 主页、IG 账号、WhatsApp 号码、广告户与员工权限的「商业资产控股中心」",
          accountLink: "需要一位拥有个人 Facebook 账号的管理员创建 Business Portfolio（原 Business Manager），随后通过「工作邮箱邀请」把员工和代理商拉进资产包并分配细粒度资产权限。",
          consoleName: "Meta Business Suite Settings",
          consoleUrl: "https://business.facebook.com/settings",
          authDetail: "开发者在 Business Settings → Users → System Users 下创建「系统用户」，将目标 Ad Account 或 WhatsApp Account 分配给该系统用户，并点击 Generate Token 生成不随员工离职或改密码而失效的长期机器 Token。",
          cliSdk: "Meta Business SDK (Python/Node/Java/PHP)",
          tags: ["SSO", "IAM", "Console", "DevProgram"]
        },
        {
          name: "WhatsApp Business Platform (Cloud API)",
          role: "全球出海企业必接的官方商业消息通道：通知模板推送、AI 导购对话与应用内表单 (WhatsApp Flows)",
          accountLink: "电话号码必须挂载在企业的 Meta Business Portfolio 下的 WhatsApp Business Account (WABA) 中，并绑定企业信用卡按会话/模板消息分类计费。",
          consoleName: "Meta App Dashboard (WhatsApp → API Setup)",
          consoleUrl: "https://developers.meta.com/apps",
          authDetail: "Meta 官方免费托管服务器（Cloud API）：只需向 `https://graph.facebook.com/v21.0/<PHONE_NUMBER_ID>/messages` 发送携带 System User Bearer Token 的 POST JSON 请求即可发消息；接收用户回复则配置 Webhook 回调并校验 `X-Hub-Signature-256`。",
          cliSdk: "WhatsApp Cloud API / WhatsApp Flows JSON",
          tags: ["IAM", "APIKey", "Console", "Billing"]
        },
        {
          name: "Meta Ads Manager & Marketing API (含 Conversions API)",
          role: "基于 Advantage+ AI 算法的全球精准广告投放平台与服务端归因回传系统",
          accountLink: "广告账户 (Ad Account ID: `act_XXXXXX`) 与数据像素 (Dataset / Pixel ID) 均归属于 Business Portfolio。",
          consoleName: "Meta Ads Manager & Events Manager",
          consoleUrl: "https://adsmanager.facebook.com",
          authDetail: "受浏览器隐私限制，现代独立站与 App 除了前端埋 Meta Pixel 外，必须在后端服务器通过 `Conversions API (CAPI)` 使用 System User Access Token 直接将购买转化事件回传给 Meta Graph API。",
          cliSdk: "facebook-nodejs-business-sdk / facebook-python-business-sdk",
          tags: ["OAuth", "IAM", "APIKey", "Console", "Billing"]
        },
        {
          name: "Facebook Pages & Instagram Professional 商家运营",
          role: "品牌海外官方阵地：图文 Reels 内容矩阵、评论互动与 Messenger/IG Direct 私域客服",
          accountLink: "Facebook Page 与 Instagram Business 账号双向绑定并共同归入 Business Portfolio。",
          consoleName: "Meta Graph API Explorer",
          consoleUrl: "https://developers.meta.com/tools/explorer/",
          authDetail: "注意区分 Token 层级：用你的「User Access Token」请求 `/me/accounts` 换取特定主页的「Page Access Token」，再用 Page Access Token 代主页发帖、拉取洞察数据或通过 Send API 自动回复粉丝私信。",
          cliSdk: "Meta Graph API / Messenger Platform Webhook",
          tags: ["OAuth", "IAM", "Console", "OpenPlatform"]
        },
        {
          name: "Meta Commerce Manager (Shops 商品目录)",
          role: "跨 Facebook、Instagram 与 WhatsApp 聊天窗口的商品目录（Catalog）与社交电商中心",
          accountLink: "商品目录 Catalog ID 挂载于 Business Portfolio 下，可与 Shopify、WooCommerce 或自建库同步。",
          consoleName: "Meta Commerce Manager",
          consoleUrl: "https://business.facebook.com/commerce",
          authDetail: "开发者通过 Graph API 的 `/<CATALOG_ID>/items_batch` 接口结合 System User Token 实时批量同步商品库存、价格与多语言变体，供 WhatsApp 聊天窗口内直接发送商品卡片。",
          cliSdk: "Catalog Batch API (Graph API)",
          tags: ["IAM", "Console", "OpenPlatform"]
        }
      ],
      ind: [
        {
          name: "Meta Model API & Muse Code (dev.meta.ai)",
          role: "2025-2026 Meta 官方直接推出的大模型开发者 API 平台（提供 Llama 4 与 Muse Spark `muse-wonder-1.0` 模型）与 Muse Code 编程工具",
          accountLink: "开发者直接访问 `dev.meta.ai` 登录创建 API Key，无需自己买 GPU 服务器部署开源权重。",
          consoleName: "Meta AI Developer Portal (dev.meta.ai)",
          consoleUrl: "https://dev.meta.ai",
          authDetail: "2025 年 LlamaCon 发布 Llama API 后，于 2026 年全面升级为 `Meta Model API`（基础端点 `https://api.meta.ai/v1`，高度兼容 OpenAI SDK 格式），直接用 Bearer API Key 即可调用旗舰 `muse-wonder-1.0` 与 Llama 系列模型，并支持在终端/IDE 运行 `Muse Code` 智能编程助手。",
          cliSdk: "Meta Model API (https://api.meta.ai/v1) / Muse Code CLI / llama-stack",
          tags: ["SSO", "APIKey", "Console", "CLI", "Billing"]
        },
        {
          name: "Llama 开源模型家族 & Llama Stack",
          role: "全球下载量最大的开源基础大模型体系（Llama 3 / Llama 4）与标准化 Agent 接口规范层（Llama Stack）",
          accountLink: "在 `llama.com` 或 Hugging Face 签署 Meta 社区许可协议（月活 7 亿以下企业免费商用）即可下载权重，或通过 AWS Bedrock / Microsoft Foundry / GCP 等云厂商托管调用。",
          consoleName: "Llama Developer Website & Hugging Face",
          consoleUrl: "https://www.llama.com",
          authDetail: "若自行私有化部署，使用 `llama-stack` CLI 统一封装推理、RAG 向量检索、安全护栏（Llama Guard）与工具调用接口，实现「本地开发用 Ollama/vLLM，上线无缝切云端托管端点」。",
          cliSdk: "llama-stack CLI / Python SDK / TorchTune",
          tags: ["CLI", "OpenPlatform"]
        },
        {
          name: "Meta Graph API & Webhooks 开放平台底座",
          role: "贯穿 Facebook、Instagram、WhatsApp、Threads 与广告系统的统一 HTTP 图谱接口网关",
          accountLink: "一切调用均锚定在 `developers.meta.com` 创建的 Meta App ID 上，并按季度版本（如 `v21.0`、`v22.0`）演进，每个版本提供至少 2 年兼容期。",
          consoleName: "Meta App Dashboard & Graph API Explorer",
          consoleUrl: "https://developers.meta.com/tools/explorer/",
          authDetail: "生产环境安全加固建议开启 `appsecret_proof`：后端在每次请求 Graph API 时，用 App Secret 对当前的 Access Token 做 HMAC-SHA256 签名一并传过去，防止 Access Token 在客户端被窃取后遭异地盗刷。",
          cliSdk: "Graph API REST / Meta Webhooks",
          tags: ["OAuth", "IAM", "APIKey", "Console"]
        },
        {
          name: "PyTorch / React / React Native / Docusaurus / GraphQL",
          role: "由 Meta 孵化并影响整个现代软件工程与深度学习工业界的顶级开源基础设施矩阵",
          accountLink: "开源无账号锁定（PyTorch 现由 Linux 基金会旗下的 PyTorch Foundation 运作，React 亦已移交 React Foundation）。",
          consoleName: "GitHub Open Source Repositories",
          consoleUrl: "https://opensource.fb.com",
          authDetail: "完全开源免费（MIT / BSD 协议），无需任何 Meta 账号或 API Key 即可在任意云或本地构建全球顶级的 AI 模型与跨端前端应用。",
          cliSdk: "pytorch / react / react-native CLI",
          tags: ["CLI"]
        },
        {
          name: "Meta Horizon OS & Spatial SDK (XR 空间计算底座)",
          role: "驱动 Meta Quest 头显与第三方合作硬件（如联想、华硕 XR 设备）的开放空间计算操作系统",
          accountLink: "绑定开发者的 Meta Account 与经过认证的 Horizon Developer Organization。",
          consoleName: "Meta Horizon Developer Dashboard",
          consoleUrl: "https://dashboard.oculus.com",
          authDetail: "通过 Meta Platform SDK 接入虚拟形象（Meta Avatars）、空间锚点共享（Shared Spatial Anchors）、混合现实透视（Passthrough API）与应用内支付。",
          cliSdk: "Meta Spatial SDK / OpenXR / Meta Quest Developer Hub",
          tags: ["SSO", "Console", "CLI", "DevProgram", "OpenPlatform"]
        }
      ]
    },
    aiSpan: [
      {
        zone: "🏠 生活区 AI",
        label: "Meta AI App & Ray-Ban Meta AI 眼镜",
        desc: "绑定个人 Meta Accounts Center，在独立 Meta AI App、WhatsApp/IG/FB 聊天框以及 Ray-Ban 智能眼镜中提供实时语音对话、第一视角视觉识别与图片生成。"
      },
      {
        zone: "🏢 商业区 AI",
        label: "Advantage+ 广告 AI & WhatsApp 商业 Agent",
        desc: "在 Meta Ads Manager 中自动生成多版本广告素材与人群投放（Advantage+），并在 WhatsApp Business 商业号中为商家提供 AI 自动导购与售后客服。"
      },
      {
        zone: "🏭 工业区 AI",
        label: "Meta Model API (Muse Spark / Llama 4) & Muse Code",
        desc: "开发者既可在 `dev.meta.ai` 申请 API Key 直接调用官方托管的 `muse-wonder-1.0` 与 Llama 4 模型、使用 `Muse Code` 辅助编程；也可免费下载 Llama 开源权重私有化部署。"
      }
    ],
    pitfalls: [
      "拿着个人短期 Token 上生产环境：在 Graph API Explorer 里随手点生成的 User Token 只有 1~2 小时有效期（换长效也只有 60 天）。企业后端自动化必须用 Business Portfolio 里的 `System User Token`。",
      "还在找旧教程里的 Instagram Basic Display API：该接口已在 2024 年底彻底废弃报错！现在接入 IG API 必须要求用户把 IG 账号切为 Professional（专业号），并使用新版 Instagram API with Instagram Login。",
      "用个人微信号/WhatsApp 模拟器思路做 WhatsApp 群发：用非官方开源爬虫库模拟网页版 WhatsApp 发营销消息会触发严厉的设备指纹封号；正规业务必须走官方 `WhatsApp Business Cloud API` 按模板计费发送。",
      "App Review 权限审核未提交录屏与测试号：Meta 的开放平台审核极其严格，申请 `pages_manage_posts` 或 `instagram_content_publish` 上线(Live Mode)时，必须提交完整展示 OAuth 授权全过程的英文说明与操作录屏。"
    ]
  }
];
