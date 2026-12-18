# 4. Apple (苹果)

> **国际巨头 · 美国** · 「Apple Account 软硬一体锁死，端侧 Foundation Models 零 Token 计费，年费 $99 签名围城」的精工城堡

[← 返回知识库总览](../README.md) · [查看十企横向对比 →](../comparison-matrix.md)

## 🏙️ 城市规划总览

Apple 与其他所有互联网大厂都不同——它不是一座靠卖公有云算力或卖广告赚钱的开放集市，而是一座「以硬件为城墙、以隐私和代码签名为护城河」的精工城堡。2024 年底起，陪伴我们二十年的 Apple ID 正式更名为「Apple Account（苹果账号）」。在这座城堡里，没有传统意义上对外出租虚拟机的公有云工业区；它的「工业区」就是 Xcode 工具链、Apple Silicon 端侧算力芯片（含 Apple Intelligence 端侧大模型框架 Foundation Models framework）、与你的 App Bundle ID 强绑定的 CloudKit 容器，以及那张每年必须缴纳 $99 才能签发正式证书的 Apple Developer Program 通行证。

| 维度 | 核心身份 / 载体 |
| :--- | :--- |
| 🏠 **居民个人户口 (C端主账号)** | Apple Account (原 Apple ID，全系硬件与 iCloud 唯一钥匙) |
| 🏢 **商户/企业组织执照 (B端租户)** | Apple Business Manager (ABM) / Managed Apple Account |
| 🏭 **工业区云与权限中枢 (Cloud IAM)** | `Apple Developer Team ID + App Store Connect API Key (.p8)` |
| 🤖 **2026 旗舰 AI 跨三区矩阵** | Apple Intelligence (Siri) / Foundation Models Framework (端侧 Swift API) / Xcode AI |

## 🪪 主体账号与三区鉴权拓扑图

```mermaid
flowchart LR
  root["🪪 根户籍/主体层: Apple Account (原 Apple ID)\n强制开启双重认证 (2FA) 的全生态硬件、云盘与开发者根身份"]
  life["🏠 生活区身份 · 个人 Apple Account + iCloud+\n绑定 iPhone/Mac 硬件激活锁、App Store 购买记录、Apple Pay 与 5GB~12TB iCloud 云空间"]
  biz["🏢 商业区身份 · App Store Connect 商户 & ABM 企业号\n管理全球应用定价、IAP 内购抽成结算、Apple Search Ads 广告与企业 MDM 设备托管"]
  ind["🏭 工业区锚点 · Apple Developer Program ($99/年)\n签发 Team ID、Bundle ID、Provisioning Profile 描述文件、APNs 推送密钥与 CloudKit 容器"]
  root -. "Sign in with Apple (OIDC + 隐藏真实邮箱)" .-> life
  root -- "App Store Connect API Key (JWT ES256)" --> biz
  root == "Code Signing Certificate + Entitlements" ==> ind
```

### 🔍 账号户籍与云盘配额四大铁律

- 【Apple ID 已正式更名为 Apple Account】自 iOS 18 / macOS Sequoia 起至 2026 年，官方所有文档与系统界面均已统一改称「Apple Account（苹果账号）」，底层账号数据与历史购买完全无缝延续。
- 【iCloud 云盘的绝对隐私法则】在 Google Drive 或百度网盘里，开发者可以用 OAuth 弹窗申请读写用户网盘里的任意文件夹；但在 Apple 的 iCloud Drive / CloudKit 里，你的 App 只能访问「专门为你这个 Bundle ID 开辟的专属沙盒容器 (iCloud Container)」，或者由用户通过系统级 `UIDocumentPicker` 手动挑一个文件喂给你——任何 App 都休想后台静默扫描用户的整个 iCloud 云盘！
- 【云盘配额谁买单？】CloudKit 极其独特：Private Database（私有库，存用户自己的笔记/存档）消耗的是「用户自己 Apple Account 的 iCloud 5GB/2TB 空间」，对开发者完全免费；而 Public Database（公共库，所有用户共享的数据）则由苹果按 App 活跃用户数赠送海量免费额度给开发者！
- 【端侧大模型 API 零 Token 费】2025-2026 苹果推出的 `Foundation Models framework` 允许开发者用几行 Swift 代码直接调用 iPhone/Mac 本地 NPU 上的 Apple Intelligence 基础大模型（3B 端侧模型），因为算力跑在用户花钱买的苹果芯片上，所以开发者无需绑云计费卡，API 调用费为 $0！

## 🗺️ 城市三区产品沙盘与开发者关联方式

### 🏠 生活区 (Consumer Life) — C端流量 · 娱乐 · 硬件 · 个人助手

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **iPhone / Mac / iPad / Vision Pro & App Store** | 全球最高净值硬件生态与官方唯一核心应用分发中心（欧盟等特定区支持受控公证分发） | 设备激活锁（Find My）、应用下载与家庭共享直接绑定用户的个人 Apple Account。 | [`App Store Connect`](https://appstoreconnect.apple.com) | 开发者必须用开启了双重认证 (2FA) 的 Apple Account 加入 Apple Developer Program ($99/年)，通过 Xcode 自动管理或手动配置 Distribution Certificate 与 Provisioning Profile 签名后上传审核。 | `Xcode / Swift / TestFlight / xcrun altool & notarytool` | SSO 同号 · Console · CLI/SDK · 开发者认证 · 开放平台 |
| **iCloud Drive & iCloud Photos (云盘与相册)** | 系统级无缝同步的个人云盘（免费 5GB，iCloud+ 最高 12TB）与全设备照片库 | 直接消耗终端用户自己 Apple Account 的 iCloud 存储空间配额。 | [`CloudKit Console (Apple Developer)`](https://icloud.developer.apple.com) | 开发者在 Xcode 中为 App 勾选 `iCloud Documents` 或 `CloudKit` Entitlement（权限声明），系统自动为该 App 创建隔离的 `iCloud.<bundle_id>` 容器；无须写任何登录框，只要用户手机登了 Apple Account 即可用 `NSFileManager` 或 `CKContainer` 自动同步。 | `CloudKit Framework / SwiftData iCloud Sync / CloudKit JS` | SSO 同号 · 云盘存储 · Console · CLI/SDK |
| **Apple Intelligence & Siri / App Intents** | 深度融入操作系统底层的个人情境感知 AI 助手与跨应用意图执行引擎 | 运行在用户登录了 Apple Account 的 Apple Silicon 设备端，复杂请求通过匿名加密的 Private Cloud Compute 处理。 | [`Xcode & Apple Developer Documentation`](https://developer.apple.com/apple-intelligence/) | 开发者无需申请任何云端 Key，只需在代码中使用 `App Intents` 框架暴露应用的核心功能（如「用某 App 点一杯美式」），Siri 与 Apple Intelligence 即可在系统全局理解屏幕内容并自动跨 App 调度你的功能。 | `App Intents Framework / SiriKit / WritingTools API` | SSO 同号 · CLI/SDK · 开放平台 |
| **Apple Pay & Apple Wallet (钱包)** | 基于硬件安全隔区 (Secure Element) 的移动支付、交通卡、数字车钥匙与登机牌容器 | 银行卡 Token 与数字凭证与具体硬件的 Secure Enclave 及用户的 Apple Account 绑定。 | [`Apple Developer Portal (Merchant IDs & Pass Type IDs)`](https://developer.apple.com/account/resources) | 接入 Apple Pay 需在开发者后台注册 `Merchant ID` 并配置支付处理加密证书（Payment Processing Certificate）；生成放入钱包的登机牌/会员卡 (`.pkpass`) 则需申请 `Pass Type ID` 证书在后端进行 PKCS#7 签名。 | `PassKit (Apple Pay & Wallet) / Apple Pay JS API` | 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **Apple Music / Apple TV+ / Apple Arcade** | 全球音乐流媒体、原创影视与无内购精品游戏订阅服务 | 订阅挂载于个人 Apple Account 或 Apple One 全家桶。 | [`Apple Developer Portal (Media Identifiers)`](https://developer.apple.com/musickit/) | 第三方应用可接入 `MusicKit`：通过 Apple Developer 后台生成 MusicKit Private Key (`.p8`) 签发 Developer Token，再请求用户授权获取 Music User Token，即可在你的 App 内播放 Apple Music 曲库或读写用户歌单。 | `MusicKit (Swift / JS / Android)` | SSO 同号 · OAuth 2.0 · API Key · Console |
| **Apple Health (健康) & HomeKit / Matter** | 个人生命体征医疗健康数据库与全屋智能家居控制中枢 | 健康数据采用端到端加密存储在用户本地设备与个人 iCloud 中（苹果服务器亦无法解密）。 | [`Xcode Capabilities (HealthKit / HomeKit)`](https://developer.apple.com/health-fitness/) | 重要架构特征：苹果【绝不提供】任何云端 HTTP REST API 让你在服务器上拉取用户的健康步数或心率！你必须开发原生 iOS/watchOS App，在设备本地调用 `HealthKit` 向用户弹窗申请精细到每一项指标的读写授权。 | `HealthKit / WorkoutKit / HomeKit` | SSO 同号 · CLI/SDK · 开发者认证 |

### 🏢 商业区 (Business & Docs) — 办公云盘 · 协同组织 · 广告 · 电商支付

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **App Store Connect & In-App Purchase (IAP)** | 全球数字商品交易结算、订阅管理、财务分账与审核发布后台 | 企业或个人开发者主体在 App Store Connect 签订《付费应用程序协议》，绑定银行收款账户与税务信息（如 W-8BEN）。 | [`App Store Connect (Users and Access → Integrations)`](https://appstoreconnect.apple.com/access/integrations/api) | 客户端使用 `StoreKit 2`（原生返回经苹果 JWS 签名的交易凭证）；服务端调用 App Store Server API 查验订阅状态或处理退款通知时，需在后台生成 `App Store Connect API Key`（下载仅一次的 `.p8` 私钥文件 + Issuer ID + Key ID，用 ES256 算法本地签发 JWT Bearer Token）。 | `StoreKit 2 / App Store Server Library (Node/Python/Java/Swift)` | 服务账号/IAM · API Key · Console · CLI/SDK · 计费绑定 |
| **Apple Business Manager (ABM) & Managed Apple Accounts** | 企业采购办公 Mac/iPhone 的零接触自动部署 (DEP)、批量软件分发与员工托管账号中心 | 企业通过 D-U-N-S 编码验证域名后创建企业专属 ABM 组织，可与 Microsoft Entra ID / Google Workspace 联邦单点登录，自动为员工生成公司所属的 `Managed Apple Account`。 | [`Apple Business Manager Portal`](https://business.apple.com) | 企业 IT 或 MDM 厂商（如 Jamf、Intune）通过在 ABM 后台下载 Server Token (`.p7m`) 与 APNs MDM 证书，调用 Apple Device Management API 远程锁机、擦除或静默推送企业内部 App。 | `Apple Declarative Device Management (DDM) Protocol` | SSO 同号 · 服务账号/IAM · Console · 开发者认证 |
| **Apple Business Connect & Apple Maps 企业认领** | 线下实体门店在 Apple 地图、Siri、钱包与电话来电显示中的官方品牌名片后台 | 任何企业可用 Apple Account 注册并验证门店营业执照完成入驻。 | [`Apple Business Connect Portal`](https://businessconnect.apple.com) | 连锁品牌或 SaaS 服务商可申请使用 `Apple Business Connect API`（基于 OAuth 2.0 Client Credentials），批量自动化同步成千上万家门店的营业时间、菜单与促销卡片。 | `Business Connect API` | SSO 同号 · OAuth 2.0 · Console |
| **Apple Search Ads (App Store 搜索广告)** | App Store 搜索结果顶部高转化率官方广告竞价投放平台 | 必须关联拥有目标 App 发布权限的 App Store Connect 账号，方可投放该 App 的广告。 | [`Apple Search Ads Console`](https://searchads.apple.com) | 自动化投放与归因通过两套接口：① `Apple Search Ads Campaign Management API`（在后台上传公钥，用私钥签发 OAuth 2.0 Client Assertion JWT）；② 客户端调 `AdServices.framework` 获取归因 Token 传给后端查 `Attribution API`。 | `AdServices Framework / Search Ads API v5` | OAuth 2.0 · 服务账号/IAM · Console · 计费绑定 |
| **iWork (Pages / Numbers / Keynote) & Freeform** | 苹果全平台免费预装的文档、表格、幻灯片与无边记白板协同办公套件 | 协同文件直接存储在创建者 Apple Account 的 iCloud Drive 中，通过 iCloud Link 授权他人协作。 | [`无独立云端 REST API (基于本地 AppleScript / Shortcuts)`](https://www.icloud.com) | 苹果未开放类似 Google Sheets API 的云端 HTTP 接口；在 macOS 上自动化处理 Numbers/Pages 文档需通过本地 `AppleScript / JXA` 或系统 `Shortcuts (快捷指令)` 实现。 | `Shortcuts / AppleScript` | SSO 同号 · 云盘存储 |

### 🏭 工业区 (Cloud & Developer) — 公有云算力 · 大模型 API · IAM · 对象存储

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Foundation Models Framework (Apple Intelligence 端侧大模型 SDK)** | 2025-2026 苹果在 iOS 26 / macOS Tahoe 推出的原生 Swift 大模型框架：直接调用设备本地 Apple Intelligence 核心大模型 | 无需任何云端 API Key 或云计费账户！随 App 签名运行在终端用户的 Apple Silicon 设备 NPU 上。 | [`Xcode 26/27 & Apple Developer Documentation`](https://developer.apple.com/documentation/foundationmodels) | 开发者只需 `import FoundationModels`，使用 `@Generable` 宏定义强类型 Swift 结构体输出（Guided Generation）与 `Tool` 协议进行端侧智能体工具调用。离线可用、零隐私外泄、零服务器 Token 成本！ | `Foundation Models Framework (Swift) / Core ML / MLX` | CLI/SDK · 开发者认证 |
| **Apple Developer Program & Code Signing (证书与签名体系)** | 苹果工业区的「最高户籍管理局」：统管 Team ID、App ID、Entitlements（特权开关）与硬件设备白名单 | 个人账号或企业组织账号（需 D-U-N-S 邓白氏编码与法人授权）缴纳 $99/年（企业内部专用的 Enterprise Program 为 $299/年）。 | [`Apple Developer Account Portal`](https://developer.apple.com/account) | 苹果工业区最重要的概念是 `Entitlements（权利文件）`：即使你写对了代码，如果没在 Developer Portal 的 App ID 下勾选对应的 Capability（如 Push Notifications、iCloud、Sign in with Apple、NFC）并重新签发 Provisioning Profile，操作系统内核会直接拒绝你的 API 调用。 | `Xcode Automatic Signing / Fastlane / App Store Connect API` | SSO 同号 · 服务账号/IAM · Console · CLI/SDK · 计费绑定 · 开发者认证 |
| **Sign in with Apple (苹果一键登录服务)** | 注重隐私的跨平台单点登录基础设施（支持隐藏用户真实邮箱并生成 `@privaterelay.appleid.com` 转发邮箱） | 依赖开发者的付费 Apple Developer Program 会员资格（一旦 $99 年费断缴，第三方登录会失效）。 | [`Apple Developer Portal (Keys & Services IDs)`](https://developer.apple.com/sign-in-with-apple/) | iOS 原生端用 `AuthenticationServices` 弹窗；Web/Android 端需在后台额外创建 `Services ID` 并配置回调域名，后端用下载的 `.p8` 私钥动态生成 `client_secret` (JWT) 去校验苹果返回的 Identity Token。App Store 审核铁律：只要你的 App 接入了任何第三方社交登录（如微信/Google 登录），就必须同时提供 Sign in with Apple！ | `AuthenticationServices Framework / Sign in with Apple JS` | SSO 同号 · OAuth 2.0 · 服务账号/IAM · Console · 开发者认证 |
| **CloudKit & APNs (Apple Push Notification service)** | 苹果官方托管的 Serverless 结构化云数据库与系统级消息推送通道 | 挂载在开发者的 Team ID 与具体的 App Bundle ID 容器下。 | [`CloudKit Console & Developer Keys`](https://icloud.developer.apple.com) | 无论是发 APNs 推送还是从你自己的后端服务器调 CloudKit Web Services，现代最佳实践都是使用 `.p8` Token-based Authentication Key（一把 `.p8` 推送密钥可通用于你 Team ID 下的所有 App 且永不过期，彻底告别早期每年换一次 `.p12` 推送证书的噩梦）。 | `UserNotifications / CloudKit / HTTP/2 APNs API` | 服务账号/IAM · API Key · Console · CLI/SDK · 云盘存储 |
| **MapKit / MapKit JS & WeatherKit** | 苹果官方地图渲染检索服务与全球高精度气象数据 API | 绑定在付费 Apple Developer Program 账号下（免费包含每月 50 万次 WeatherKit 调用与每日 25 万次 MapKit JS 初始化，超出后在 App Store Connect 购买额外配额包）。 | [`Apple Developer Portal (Identifiers & Keys)`](https://developer.apple.com/maps/) | iOS/macOS 原生调用直接靠 App 签名 Entitlement 鉴权；如果是网页或后端服务器调用 REST 接口（MapKit Server API / WeatherKit REST API），同样使用后台生成的 `.p8` 私钥本地签发 ES256 JWT 作为 Bearer Token。 | `MapKit / MapKit JS / WeatherKit` | 服务账号/IAM · API Key · Console · CLI/SDK · 计费绑定 |
| **Xcode & Xcode Cloud / TestFlight** | 苹果官方集成开发环境（2026 内置 AI Coding Agents 与 Swift Assist）、云端 CI/CD 编译流水线与万人内测分发平台 | Xcode 使用开发者的 Apple Account 登录拉取团队签名证书；Xcode Cloud 构建时长按月随团队账号订阅。 | [`Xcode & App Store Connect (Xcode Cloud / TestFlight)`](https://appstoreconnect.apple.com) | Xcode 26/27 原生支持接入内置 Swift AI 模型以及自选外部模型（如 Claude / OpenAI API Key）协助编码；提交到 TestFlight 的构建包需通过苹果自动扫描审核后即可生成公开邀请链接分发给最多 10,000 名外部测试员。 | `Xcode / xcodebuild CLI / Fastlane` | SSO 同号 · Console · CLI/SDK · 计费绑定 · 开发者认证 |

## 🤖 同一套 AI 大模型如何横跨三区？

| 所在区域 | 代表产品 | 账号与计费隔离机制 |
| :--- | :--- | :--- |
| 🏠 生活区 AI | **Apple Intelligence (Siri / Writing Tools / Genmoji)** | 内置于 iOS / iPadOS / macOS 系统底层，绑定个人 Apple Account，默认跑在设备本地芯片与苹果自建 Private Cloud Compute 上，用户免费使用。 |
| 🏢 商业区 AI | **App Intents 生态协同 & 邮件/办公智能摘要** | 在 Mail、Notes、Pages 与第三方商业 App 之间通过 App Intents 共享屏幕上下文，帮用户自动汇总邮件、提取账单或跨 App 执行商业操作。 |
| 🏭 工业区 AI | **Foundation Models Framework & MLX / Core ML** | 开发者在 Xcode 中通过原生 Swift `FoundationModels` 框架直接调用端侧大模型（支持结构化输出与 Tool Calling，0 云端 Token 费），或用 Apple 开源的 MLX 框架在 Mac 统一内存上本地训练/推理开源模型。 |

## ⚠️ 开发者高频踩坑预警

- 没交 $99 年费时的免费真机调试限制：虽然普通免费 Apple Account 也能登进 Xcode 把代码装到自己 iPhone 上跑，但免费签名每 7 天就会过期闪退，且无法开启 APNs 推送、Sign in with Apple 和 In-App Purchase。
- `.p8` 私钥文件只能下载一次：在 Apple Developer 后台生成 APNs、Sign in with Apple 或 App Store Connect API 的 `.p8` 密钥时，苹果服务器不保存副本，页面关掉后永远无法再次下载，丢失只能吊销重建。
- 妄图在后端直接拉取用户 iCloud 云盘或健康数据：苹果走的是极致的「端侧沙盒优先」路线，HealthKit 完全没有云端 API，iCloud Drive 也只允许访问你自己 App 容器下的目录。
- 第三方社交登录审核被拒（Guideline 4.8）：只要你的 iOS App 提供了微信登录、Google 登录或 Facebook 登录，审核规范强制要求必须以同等显著位置提供 Sign in with Apple。

---

[← 上一篇：Amazon (亚马逊)](./amazon.md) · [返回知识库目录](../README.md) · [下一篇：Meta (Facebook / Instagram / WhatsApp) →](./meta.md)
