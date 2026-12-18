# 城市三区方法论与开发者账号关联词典

[← 返回知识库总览](./README.md) · [查看十企横向对比总表 →](./comparison-matrix.md)

## 一、 为什么要用「城市三区 + 户籍中枢」来理解大厂生态？

面对动辄上百个云服务、开放平台与频繁更名的 AI 产品，开发者最核心的抓手只有两个问题：**它坐落在城市的哪个功能区？它挂载在谁的账号户口与计费配额下？**

| 城市功能区 | 核心定位 | 户口与配额归属 | 开发者标准接入方式 |
| :--- | :--- | :--- | :--- |
| **🪪 户籍管理局**<br>*(主体账号体系)* | 整座城市的身份证与营业执照 | **个人消费号**（如 `@gmail.com`、微信号、淘宝号）<br>**企业组织租户**（Workspace / Entra ID / `CorpId`）<br>**工业云主账号**（GCP Project / Azure 订阅 / AWS 12位账号） | 决定**同一账号能否跨区直登（SSO）**以及**配额/资金扣谁的账单** |
| **🏠 生活区**<br>*(Consumer Life)* | C 端内容社区、零售、出行、硬件终端与个人 AI 助手 | 直接绑定**终端用户个人消费户口**（C 端 VIP 会员额度与开发者 API 额度完全隔离） | **第三方社交登录（OIDC / OAuth）**、宿主小程序/元服务、应用商店签名上架 |
| **🏢 商业区**<br>*(Business & Docs)* | 协同办公文档、**个人/企业云盘**、企业 IM、商家店铺、广告与收银台 | **个人/办公云盘**占**用户个人或企业租户配额**（如 15GB/2TB）；收银台与广告绑定**独立企业商户号** | 读写用户云盘/文档走 **OAuth 2.0 授权**；企业内部机器人走 **Tenant Token**；收单走 **商户公私钥证书** |
| **🏭 工业区**<br>*(Cloud & Infra)* | 公有云虚拟机/容器、**对象存储 Bucket**、大模型 API 底座与芯片算力 | 严格挂载在**开发者自己的云项目/云主账号**下，按量（GB / Token / 算力时长）后付费 | 云控制台通过 **IAM / RAM / CAM** 创建**服务账号或子用户**，签发最小权限 `AK/SK`、`STS` 或 `Bearer API Key` |

## 二、 开发者视角：生态产品与主体账号的 10 种标准关联方式

| 关联方式 | 简称标签 | 底层绑定原理 | 开发者实操动作 | 跨大厂典型代表 |
| :--- | :--- | :--- | :--- | :--- |
| **① 同号直登 (SSO)** | `SSO` | 同一个主体账号（如 @gmail.com、微软 MSA、华为账号）通过统一身份提供方（IdP）直接免密切换进入目标产品。 | 开发者作为「用户」使用产品时无需额外观测凭证；若让第三方网站共享该登录态，需走 OIDC（OpenID Connect）标准。 | 登录 Gmail 后直接进 YouTube / Google Cloud Console；用微信扫码直登腾讯云控制台。 |
| **② 用户授权 (OAuth 2.0)** | `OAuth` | 开发者应用不能直接拿用户密码，而是弹窗请求用户同意特定权限范围（Scopes），换取短期 Access Token 与 Refresh Token 代用户操作。 | 在开放平台/云控制台注册 OAuth Client ID，配置回调 Redirect URI，申请最小 Scope（如 drive.file），并妥善加密存储 Refresh Token。 | 第三方 App 读写用户的 Google Drive / OneDrive / 百度网盘；微信网页授权获取 OpenID/UnionID。 |
| **③ 接口密钥 (API Key)** | `APIKey` | 一串静态长字符串，仅标识「调用方属于哪个开发者项目（Project）并扣谁的钱」，不代表任何终端具体用户身份。 | 严禁硬编码在前端/移动端代码库中！必须在控制台配置 IP 白名单、HTTP Referrer 限制或 API 调用范围限制。 | Google AI Studio 的 Gemini API Key、高德/百度地图 Web 服务 Key、阿里云百炼 DashScope API-Key。 |
| **④ 服务账号与权限 (IAM/RAM/CAM)** | `IAM` | 工业区核心机制：主账号（Root）权力过大绝不直接写进代码，而是创建「机器专用虚拟户口（Service Account / 子用户 / Role）」并赋予最小 RBAC 策略。 | 生成 AK/SK（AccessKey ID / Secret）或使用云原生免密钥 Workload Identity / 实例角色（Instance Profile / Managed Identity）。 | GCP Service Account JSON、AWS IAM Role + STS 临时凭证、阿里云 RAM 子用户 AK/SK、腾讯云 CAM SecretId/SecretKey。 |
| **⑤ 开发者控制台 (Console)** | `Console` | 大厂为开发者提供的 Web 管理中枢，用于创建应用（AppID）、开启 API 开关、查看调用监控、管理密钥与配置 Webhook。 | 区分清楚同一大厂的不同控制台（如「云基础设施控制台」vs「小程序/移动应用开放平台控制台」vs「商家广告后台」）。 | console.cloud.google.com、portal.azure.com、mp.weixin.qq.com、open.dingtalk.com。 |
| **⑥ 命令行与开发包 (CLI / SDK)** | `CLI` | 把复杂的 HTTP 签名（如 AWS SigV4、微信支付 APIv3 签名）与 Token 刷新逻辑封装为本地命令行工具或语言库。 | 本地执行 CLI login（如 gcloud auth application-default login 或 aws configure sso）将凭证写入本地配置文件供 SDK 自动读取。 | gcloud / az / aws / aliyun / tccli 命令行；Firebase SDK、Microsoft Graph SDK、飞书 lark-oapi SDK。 |
| **⑦ 云盘配额挂载 (Cloud Drive)** | `CloudDrive` | 重点区分：商业区「个人/企业云盘」（挂在用户个人主体账号的 15GB/2TB 配额下）与工业区「对象存储 Bucket」（挂在云项目下按 GB/流量后付费）。 | 存用户自己的私人文档用 Drive/OneDrive/网盘 OAuth API；存应用自身的静态资源与业务数据用 GCS/S3/OSS/COS 对象存储。 | Google Drive (15GB 个人户口) vs Cloud Storage Bucket (GCP 项目)；百度网盘 vs 百度云 BOS。 |
| **⑧ 计费与订阅绑定 (Billing)** | `Billing` | 主体账号 ≠ 付款账户。大厂通常将「计费账户（Billing Account / 订阅 Subscription）」独立抽象，一个计费账户可挂载给多个项目或多个部门报销。 | 注意区分「C 端会员订阅（如 Google One / 88VIP / 大会员）」与「工业区 API 按量计费（Pay-as-you-go）」完全不互通！ | 开通了 ChatGPT Plus / Gemini Advanced 会员，调用 API 依然要在云控制台单独绑信用卡按 Token 付费。 |
| **⑨ 开发者计划与实名认证** | `DevProgram` | 进入大厂应用商店或申请高权限接口（如支付、手机号获取）的「准入营业执照」，通常强制要求个人身份证人脸核验或企业对公打款/邓白氏编码。 | 提前规划资质审核周期（企业邓白氏编码 D-U-N-S 与微信/华为企业认证通常需 3~7 个工作日）及年费预算。 | Apple Developer Program ($99/年)、Google Play Console ($25 一次性)、微信开放平台认证 (¥300/年)、国内各云强实名认证。 |
| **⑩ 开放平台与小程序容器** | `OpenPlatform` | 在超级 App（微信、抖音、支付宝、飞书、钉钉、HarmonyOS）内部运行代码沙箱，用户身份与宿主 App 强绑定，通过宿主 JSBridge 调取原生能力。 | 在对应开放平台创建小程序/机器人获取 AppID + AppSecret，前端调 login() 拿临时 code，后端用 code 换取宿主用户唯一标识。 | 微信小程序 (wx.login → OpenID/UnionID)、抖音小程序、飞书/钉钉企业自建应用、HarmonyOS 元服务。 |

## 三、 开发者鉴权选型速查树（6 大高频业务场景）

| 业务场景 | 所属功能区 | 标准鉴权凭证选型 | 账号与配额归属锚点 | 开发者接入标准路径 |
| :--- | :--- | :--- | :--- | :--- |
| **场景 A：读写用户的个人云盘/日历/邮箱** | 🏢 商业区 (个人/办公数据) | `OAuth 2.0 授权码模式 (Authorization Code + PKCE)` | 数据存在「终端用户自己的主体账号配额」里（如用户的 15GB Google Drive 或百度网盘），不占开发者的存储费。 | 在云/开放平台注册 OAuth Client → 配置 Scope（如 drive.file / Files.ReadWrite）→ 用户弹窗点同意 → 后端拿 Refresh Token 长期代读写。 |
| **场景 B：后端调用大模型 API 或智能体平台** | 🏭 工业区 (AI 模型与算力) | `Project API Key 或 云 IAM 服务账号 (AK/SK / Bearer Token)` | 费用扣在「开发者自己的云项目计费账户」上；C 端会员（如 Gemini Advanced / 千问 App 免费额度）与 API 计费完全隔离。 | 进入 AI 平台控制台（AI Studio / Microsoft Foundry / 阿里云百炼 / 火山方舟 / 百度千帆）→ 绑定云计费账户 → 创建推理 Endpoint 与 API Key。 |
| **场景 C：存储 App 自己的头像、视频与业务文件** | 🏭 工业区 (对象存储 Object Storage) | `IAM 服务账号 / RAM 子用户 + STS 临时上传凭证 (Presigned URL)` | 千万别用商业区的个人云盘当图床！应使用工业区 S3 / GCS / OSS / COS Bucket，按实际存储容量(GB)与出网流量扣费。 | 云控制台建 Bucket → 创建仅具备该 Bucket PutObject 权限的 IAM/RAM 角色 → 后端签发 15 分钟有效期的 STS 临时 Token 给前端直传。 |
| **场景 D：开发企业内部办公机器人 (飞书/钉钉/企微/M365)** | 🏢 商业区 (企业组织协同) | `企业自建应用凭证 (AppID + AppSecret → Tenant Access Token)` | 应用归属于「企业组织租户 (Tenant / CorpID)」，而非某个员工个人账号；员工离职不影响机器人运行，但需企业管理员审批权限。 | 登录企业开放平台（飞书开放平台/钉钉开放平台/企业微信后台/Entra ID）→ 创建企业内部应用 → 申请通讯录/群消息权限 → 企业管理员后台审核发布。 |
| **场景 E：上架超级 App 小程序或第三方移动一键登录** | 🏠 生活区 × 🏢 商业区 (流量与身份连接) | `AppID + AppSecret + 前端临时 Code 换取 OpenID / UnionID` | 注意「同主体跨应用识别」：同一用户在你的公众号、小程序、移动 App 里 OpenID 不同，必须绑定到同一个开放平台主体下用 UnionID 归一。 | 完成企业主体实名认证 → 注册小程序/移动应用获 AppID → 绑定至开放平台账号实现账号打通 → 配置合法服务器域名白名单。 |
| **场景 F：接入收银台支付或自动化投放广告** | 🏢 商业区 (交易与商业化变现) | `独立商户号 (MchID) + 非对称私钥证书签名 (RSA/国密 APIv3)` | 与普通个人账号及云算力账号彻底隔离！必须绑定真实企业营业执照、对公银行账户与法人实名信息，资金直接进出企业商户号。 | 申请微信支付商户平台 / 支付宝开放平台商户 / Stripe / Apple In-App Purchase → 下载商户 API 证书 → 配置异步加密 Webhook 回调验签。 |
