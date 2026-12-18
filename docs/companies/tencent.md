# 7. 腾讯 (Tencent)

> **中国巨头 · 深圳** · 「微信/QQ 双社交户口统治，OpenID 与 UnionID 精密隔离，腾讯云 CAM 工业底座」的连接器帝国

[← 返回知识库总览](../README.md) · [查看十企横向对比 →](../comparison-matrix.md)

## 🏙️ 城市规划总览

腾讯的城市规划有一条核心法则——「一切皆连接，但公众号、小程序、移动 App 与企业微信各自有独立城门」。在中国互联网开发者的必修课里，最让人抓狂的莫过于微信的户籍制度：虽然 C 端用户只有一个微信号，但你的用户在你的公众号里有一个 `OpenID_A`，在你的小程序里又是另一个 `OpenID_B`！如果你不额外注册一个『微信开放平台 (`open.weixin.qq.com`)』账号并交 ¥300 认证费把公众号和小程序绑到同一个主体下，你甚至拿不到把它们识别为同一个人的全局身份证——`UnionID`！理解了 OpenID、UnionID、公众号平台、开放平台、微信支付商户平台与腾讯云 CAM 的关系，你就拿到了腾讯帝国的通关密钥。

| 维度 | 核心身份 / 载体 |
| :--- | :--- |
| 🏠 **居民个人户口 (C端主账号)** | 微信号 (WeChat ID) & QQ 号 (双社交根户口) |
| 🏢 **商户/企业组织执照 (B端租户)** | 企业微信组织 (CorpID) + 微信公众平台主体 + 微信支付商户号 (MchID) |
| 🏭 **工业区云与权限中枢 (Cloud IAM)** | `腾讯云主账号 (UIN/AppID) → CAM 访问管理子用户 / 角色 (SecretId / SecretKey)` |
| 🤖 **2026 旗舰 AI 跨三区矩阵** | 腾讯元宝 App / 腾讯元器 (公众号·小程序智能体) / 腾讯云混元大模型 & ADP 智能体平台 & CodeBuddy |

## 🪪 主体账号与三区鉴权拓扑图

```mermaid
flowchart LR
  root["🪪 根户籍/主体层: 微信号 (WeChat) ∥ QQ 号\n全生态扫码认证源头，但在开发者侧衍化出五大独立后台与 OpenID/UnionID 双层标识"]
  life["🏠 生活区身份 · 微信 / QQ / 腾讯元宝 / 娱乐矩阵\n同一用户在每个独立 AppID（小程序/公众号/小游戏）下生成隔离的 OpenID；跨应用归一必须靠 UnionID"]
  biz["🏢 商业区四大后台 · 公众平台 ∥ 开放平台 ∥ 微信支付 ∥ 企业微信\nmp.weixin.qq.com (公众号/小程序)、open.weixin.qq.com (绑 UnionID/移动App)、pay.weixin.qq.com (商户号)、work.weixin.qq.com (企微)"]
  ind["🏭 工业区锚点 · 腾讯云主账号 (UIN) → CAM 访问管理\n微信扫码即可开通腾讯云主账号；生产调用 COS、云开发 CloudBase 或混元 API 统一走 CAM 子用户 SecretId + SecretKey"]
  root -. "wx.login() / 微信网页 OAuth / QQ 互联" .-> life
  root -- "AppID+AppSecret / 商户 APIv3 证书 / CorpID" --> biz
  root == "CAM SecretId/SecretKey (TC3-HMAC-SHA256)" ==> ind
```

### 🔍 账号户籍与云盘配额四大铁律

- 【史上最大迷思：微信公众平台 (`mp`) vs 微信开放平台 (`open`)】90% 的新手会把这两个网站搞混：① `mp.weixin.qq.com` 叫**微信公众平台**，用来注册管理「服务号、订阅号、微信小程序、微信小游戏」（每个发一个独立的 AppID）；② `open.weixin.qq.com` 叫**微信开放平台**，用来给你的「原生 iOS/Android 移动 App 或 PC 网站」申请微信登录/分享，以及最关键的——**把你名下的多个公众号和小程序绑定在一起，从而激活返回跨应用唯一的 `UnionID`**！
- 【微信支付不是在公众号后台配密钥！】虽然公众号/小程序后台有「微信支付」菜单，但真正管资金、配 `APIv3 密钥`、下载 `商户 API 证书 (apiclient_key.pem)` 和处理退款的，是一个完全独立的商业区后台——**微信支付商户平台 (`pay.weixin.qq.com`)**，凭证是 10 位数字的 `商户号 (mchid)`。
- 【企业微信与个人微信的互通桥梁】企业微信拥有独立的 `CorpID（企业 ID）` 与员工 `UserID`。当企业微信员工添加外部个人微信客户时，开发者可通过企业微信 API 获取外部联系人的 `external_userid` 以及（在绑定微信开放平台后）换取该客户的微信 `UnionID`，从而实现私域 SCRM 客户身份打通。
- 【个人云盘 vs 腾讯云 COS】生活区/商业区的「腾讯微云」与「企业微信微盘」是面向人机协同的网盘；而工业区的「腾讯云对象存储 COS (Cloud Object Storage)」才是供代码读写的云存储 Bucket（注意 COS Bucket 命名格式自带腾讯云账户的数字 `APPID` 后缀，如 `mybucket-1250000000`）。

## 🗺️ 城市三区产品沙盘与开发者关联方式

### 🏠 生活区 (Consumer Life) — C端流量 · 娱乐 · 硬件 · 个人助手

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **微信 (WeChat)：朋友圈 / 视频号 / 公众号 / 小程序** | 13 亿+ 月活的中国移动互联网基础设施与小程序应用操作系统 | C 端用户使用个人微信号；开发者每个小程序或公众号都是一个必须单独注册认证的独立账号主体（一个邮箱对应一个 AppID）。 | [`微信公众平台 (mp.weixin.qq.com) & 微信开放平台 (open.weixin.qq.com)`](https://mp.weixin.qq.com) | 小程序端调 `wx.login()` 拿 5 分钟有效的 `code` 传给后端 → 后端带小程序 `appid + secret + js_code` 调 `jscode2session` 换取 `openid` 和 `session_key`（以及绑定开放平台后的 `unionid`）；获取用户手机号则必须用 `<button open-type="getPhoneNumber">` 拿到动态 `code` 调后端接口付费校验（企业认证小程序专享）。 | `微信开发者工具 / Weixin JS-SDK / miniprogram-ci CLI` | SSO 同号 · OAuth 2.0 · API Key · Console · CLI/SDK · 开发者认证 · 开放平台 |
| **QQ & QQ 频道 / QQ 小程序** | 年轻世代核心社交网络、兴趣社群频道与跨端娱乐中枢 | 以 QQ 号为根户口（早期微信号亦支持与 QQ 号绑定）。 | [`QQ 互联 (connect.qq.com) & QQ 开放平台 (q.qq.com)`](https://q.qq.com) | 网站或移动 App 接入「QQ 登录」去 `connect.qq.com` 申请 APP ID 与 APP Key 走 OAuth 2.0；开发 QQ 小程序、QQ 机器人或官方频道 Bot 则统一前往 `q.qq.com` (QQ 开放平台) 获取 BotAppID 与 Token。 | `QQ 互联 OAuth SDK / qq-bot-sdk (WebSocket/Webhook)` | SSO 同号 · OAuth 2.0 · Console · 开放平台 |
| **腾讯元宝 (yuanbao.tencent.com) & 腾讯元器** | 腾讯旗舰 C 端 AI 助手（双核驱动：腾讯混元 Hy3 + DeepSeek）与零代码智能体创作者平台（元器） | 使用微信或 QQ 一键登录，深度打通微信公众号权威内容源、微信读书与腾讯文档。 | [`腾讯元器智能体平台 (面向创作者分发至微信生态)`](https://yuanqi.tencent.com) | 若想把 AI 智能体一键发布到「微信公众号自动回复、微信小程序、QQ 群机器人」里，个人/创作者用微信扫码登录 `yuanqi.tencent.com`（腾讯元器）即可免费配置工作流并获取元器 Agent API Token；若做企业高并发 API 调用则走工业区「腾讯云混元 & 智能体开发平台 ADP」。 | `腾讯元器 OpenAPI / 微信公众号一键授权插件` | SSO 同号 · API Key · Console · 开放平台 |
| **腾讯位置服务 (腾讯地图 LBS)** | 微信发位置、小程序点餐打车与出行导航的官方默认地理信息底座 | 使用微信、QQ 或腾讯云账号直接登录腾讯位置服务控制台完成实名认证。 | [`腾讯位置服务控制台`](https://lbs.qq.com/dev/console/home) | 创建应用生成 `开发密钥 (Key)`，可分别授权给「微信小程序 AppID 白名单」、「WebServiceAPI (域名/IP 白名单 + SecretKey 签名校验)」或「Javascript API GL」。 | `腾讯地图微信小程序 JavaScript SDK / 腾讯地图 GL JS` | SSO 同号 · API Key · Console · 计费绑定 |
| **腾讯视频 / QQ 音乐 (TME) / 微信读书 / 腾讯游戏** | 覆盖长视频、数字音乐、出版阅读与全球最大游戏矩阵的数字文娱生活区 | 注意一个经典的腾讯历史坑：同一款腾讯游戏或腾讯视频 VIP，用「微信登录」和用「QQ 登录」在底层默认是【两个完全独立的账号角色与会员档案】，互不相通！ | [`腾讯游戏开发者平台 / 腾讯音乐开放平台`](https://game.qq.com) | 内部及合作游戏通过腾讯 MSDK (Mobile SDK) 统一封装微信授权登录、QQ 授权登录与米大师 (Midas) 虚拟货币支付。 | `Tencent MSDK` | SSO 同号 · OAuth 2.0 · 计费绑定 |
| **腾讯微云 (Weiyun)** | 面向个人微信与 QQ 用户的照片、文件与微信聊天文件自动备份云盘 | 直接挂载在用户的个人 QQ 号或微信号存储配额下。 | [`无面向外部第三方的公开写入 OpenAPI`](https://www.weiyun.com) | 微云属于封闭式 C 端个人网盘，不对外提供第三方开发者 API；若需读写办公云盘请用商业区的「企业微信微盘 API / 腾讯文档 API」，若需应用云存储请用工业区的「腾讯云 COS」。 | `无公开 SDK (请转用企业微信微盘或腾讯云 COS)` | SSO 同号 · 云盘存储 |

### 🏢 商业区 (Business & Docs) — 办公云盘 · 协同组织 · 广告 · 电商支付

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **企业微信 (WeCom / 原企业号)** | 唯一能合法合规「直接添加个人微信好友、拉外部客户微信群」的企业办公协同与私域 SCRM 底座 | 企业注册后分配全局唯一 `CorpID（企业 ID）`；员工账号通过手机号关联个人微信，文件存储在企业的「微盘 (WeDrive)」配额中。 | [`企业微信管理后台 & 开发者中心`](https://work.weixin.qq.com) | 在企业微信管理后台 → 应用管理 创建自建应用，获取该应用的 `AgentId` 与专属 `Secret`；后端用 `corpid + corpsecret` 换取 `access_token`，即可调用通讯录同步、客户联系（私域外部群）、微盘文件读写 (`wedrive` API)、智能表格与群机器人 Webhook！ | `企业微信服务端 API / JS-SDK / 群机器人 Webhook Key` | SSO 同号 · OAuth 2.0 · API Key · 云盘存储 · Console · 开放平台 |
| **微信支付 (WeChat Pay) & 微信支付商户平台** | 覆盖小程序、公众号 JSAPI、Native 扫码、App 与线下刷掌/刷脸的商业交易清算引擎 | 必须使用营业执照（个体户/企业/政府）在 `pay.weixin.qq.com` 独立申请「微信支付商户号 (`mchid`)」，并与你的小程序或公众号 `AppID` 进行绑定授权。 | [`微信支付商户平台`](https://pay.weixin.qq.com) | 现代开发强制采用 **微信支付 APIv3**：开发者需要在商户后台设置 32 位 `APIv3 密钥`（用于解密异步回调通知的 AES-256-GCM 密文），并申请下载 `商户 API 证书 (apiclient_cert.pem / apiclient_key.pem)` 或使用微信支付公钥。每次请求均需用商户私钥生成 `WECHATPAY2-SHA256-RSA2048` Authorization 签名头。 | `wechatpay-apache-httpclient (Java) / wechatpay-go / wechatpay-node-v3` | 服务账号/IAM · Console · CLI/SDK · 计费绑定 · 开发者认证 |
| **腾讯文档 (Tencent Docs) & 企业微信微盘** | 深度嵌入微信/QQ/企业微信的在线协同文档、Smart Sheet 智能表格与团队云盘 | 个人版文档归属微信/QQ 号；企业版归属企业微信组织架构与微盘空间配额。 | [`腾讯文档开放平台 & 企业微信开发者中心`](https://docs.qq.com/open/) | 可通过「企业微信微盘/文档 API」（使用企微 `corpid + secret`）自动化创建在线表格、写入业务数据并分配成员阅读权限，亦可接入腾讯文档开放平台 OAuth 2.0 读写用户文档。 | `企业微信文档/微盘 API / 腾讯文档 Smart Sheet Webhook` | SSO 同号 · OAuth 2.0 · 云盘存储 · Console · 开放平台 |
| **腾讯会议 (Tencent Meeting / VooV Meeting)** | 中国市场覆盖率第一的云视频会议、网络研讨会 (Webinar) 与 AI 会议纪要平台 | 个人版用微信/手机号登录；企业版/商业版分配独立 `企业 CorpId` 并支持对接企业 SAML 2.0 / OAuth SSO。 | [`腾讯会议开放平台`](https://meeting.tencent.com/open-api.html) | 企业版管理员在后台创建企业自建应用获取 `AppId`、`SdkId` 与 `SecretId / SecretKey`，通过 HTTP 请求头签名（或 OAuth 2.0）即可在公司 OA 系统中一行代码自动预约会议、拉取参会人签到明细与导出 AI 录制转写文本。 | `腾讯会议 REST API / Web & 移动端嵌入式会议 SDK` | SSO 同号 · OAuth 2.0 · API Key · Console · 开放平台 |
| **微信小店 (原视频号小店) & 微信服务商平台** | 打通微信视频号直播带货、公众号文章挂车、小程序与朋友圈全域流量的微信原生电商店铺 | 升级后的「微信小店」拥有独立店铺 AppID 与后台，自动接入微信支付商户号结算。 | [`微信小店后台 & 微信服务市场`](https://store.weixin.qq.com) | 商家自研或 ERP 服务商在微信小店后台（或微信服务平台 `fuwu.weixin.qq.com`）获取微信小店专属 `AppID + AppSecret`，调用微信小店 API 同步商品上下架、订单打单发货与售后维权。 | `微信小店 OpenAPI` | OAuth 2.0 · API Key · Console · 计费绑定 · 开放平台 |
| **腾讯广告 (Tencent Ads) & 优量汇 (YLH)** | 覆盖微信朋友圈、视频号、公众号、小程序激励视频与 QQ 全域流量的商业广告投放与变现平台 | 广告主通过微信或 QQ 开通腾讯广告账户 (`Account ID`)；小程序流量主直接在 `mp.weixin.qq.com` 开通流量主收广告分成。 | [`腾讯广告开发者平台 (Marketing API)`](https://developers.e.qq.com) | 在 `developers.e.qq.com` 创建应用获取 `Client ID` 与 `Client Secret`，通过 OAuth 2.0 引导广告主或代理商授权换取 `access_token`，调用腾讯广告 Marketing API (v3.0) 批量创建朋友圈广告并回传转化归因数据。 | `Tencent Ads SDK (Java/PHP/Python/Go)` | SSO 同号 · OAuth 2.0 · Console · 计费绑定 |

### 🏭 工业区 (Cloud & Developer) — 公有云算力 · 大模型 API · IAM · 对象存储

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **腾讯云混元大模型 (Hunyuan Hy3) & 智能体开发平台 ADP / TokenHub** | 腾讯工业区大模型底座：提供自研混元 Hy3 系列（文本/生图/3D 生成）及 TokenHub 第三方主流模型统一接入与企业级 Agent 编排 (ADP) | 完全运行在腾讯云主账号 (UIN) 下，通过腾讯云费用中心按 Token 后付费或抵扣资源包。 | [`腾讯云混元大模型 & 智能体开发平台 ADP 控制台`](https://cloud.tencent.com/product/tclm) | 支持两种调用方式：① **OpenAI 兼容接口模式**：在控制台生成专属 `API Key`，直接用标准 OpenAI SDK 请求 `https://api.hunyuan.cloud.tencent.com/v1`；② **腾讯云原生 SDK 模式**：使用腾讯云 CAM 子用户的 `SecretId + SecretKey` 进行 TC3-HMAC-SHA256 签名调用。同时推出企业效率智能体 `WorkBuddy` 与管控平台 `ClawPro`。 | `OpenAI 兼容 SDK / tencentcloud-sdk-python-hunyuan` | SSO 同号 · API Key · 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **腾讯云访问管理 CAM (Cloud Access Management)** | 腾讯云工业区的身份与权限中枢：管理主账号、子用户、角色（CAM Role）与联合身份 | 每一个腾讯云主账号拥有唯一数字标识 `UIN (Account ID)` 与用于对象存储等资源的短数字标识 `APPID`（如 `125xxxxxxx`）。 | [`腾讯云 CAM 访问管理控制台`](https://console.cloud.tencent.com/cam) | 支持个人微信扫码一键注册登录主账号；但生产代码调用任何腾讯云 API 时，必须进入 CAM 创建「子用户」，为其分配最小权限策略（如 `QcloudCOSFullAccess`），并生成 `SecretId` 与 `SecretKey`；所有腾讯云官方 API 统一采用 V3 签名算法 (`TC3-HMAC-SHA256`)。 | `腾讯云 CLI (tccli) / TencentCloud SDK v3` | SSO 同号 · 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **腾讯云开发 CloudBase & 微信云托管 (CloudRun)** | 专为微信小程序/公众号量身定做的免鉴权 Serverless 云数据库、云函数与容器托管底座 | 在微信开发者工具内一键开通，底层自动关联或创建一个腾讯云账号下的 CloudBase 环境 ID (`env-xxxx`)。 | [`微信开发者工具云开发面板 & 腾讯云 CloudBase 控制台`](https://console.cloud.tencent.com/tcb) | 这是微信开发者最爽的「工业区捷径」：当小程序调用绑定在同一主体下的 CloudBase 云函数或微信云托管容器时，**微信底层网关会自动把当前用户的真实 `OPENID`、`UNIONID` 和 `APPID` 注入到云函数的 `cloud.getWXContext()` 或 HTTP 请求头 `X-WX-OPENID` 中**，开发者完全不需要自己写 `wx.login()` 和维护 `session_key`！ | `@cloudbase/cli (tcb) / wx-server-sdk` | SSO 同号 · 服务账号/IAM · Console · CLI/SDK · 计费绑定 · 开放平台 |
| **腾讯云对象存储 COS & 腾讯云计算 (CVM / TKE / SCF)** | 工业级海量对象存储（COS）、云服务器（CVM）、容器服务与音视频实时通讯云（TRTC / 腾讯云点播 VOD） | 归属于腾讯云主账号，COS Bucket 名称强制带有该账号的 `-APPID` 数字尾巴（例如 `avatar-1258888888`）。 | [`腾讯云 COS / CVM 控制台`](https://console.cloud.tencent.com/cos) | 小程序/网页前端直传图片或音视频到腾讯云 COS 时，后端必须通过 CAM 调用 STS `GetFederationToken` 接口生成仅限指定路径的临时 `TmpSecretId + TmpSecretKey + Token` 下发给前端 SDK 上传。 | `coscmd CLI / cos-wx-sdk-v5 (小程序专用) / cos-js-sdk-v5` | 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **腾讯云代码助手 CodeBuddy (IDE & 插件)** | 基于腾讯混元代码大模型 + DeepSeek/GLM 多模型驱动的 AI 智能编程 IDE 与插件（支持 MCP 协议） | 支持微信扫码或腾讯云账号一键登录（个人开发者免费使用，企业版由腾讯云团队管理员分配）。 | [`CodeBuddy 官网与腾讯云控制台`](https://www.codebuddy.cn) | 提供独立 CodeBuddy IDE 以及 VS Code / JetBrains / 微信开发者工具插件，内置对微信小程序 API、腾讯云 SDK 与 Godot/前端工程的深度上下文理解与 Agent 自动编码能力。 | `CodeBuddy IDE / JetBrains & VS Code Plugin` | SSO 同号 · CLI/SDK |

## 🤖 同一套 AI 大模型如何横跨三区？

| 所在区域 | 代表产品 | 账号与计费隔离机制 |
| :--- | :--- | :--- |
| 🏠 生活区 AI | **腾讯元宝 App & 微信搜一搜 AI 搜索** | C 端用户通过微信/QQ 号登录腾讯元宝（或在微信顶部搜索框直接启用 AI 搜索），免费调用混元 Hy3 与满血 DeepSeek，独家检索微信公众号高质量文章。 |
| 🏢 商业区 AI | **腾讯元器 (公众号/小程序 Agent) & 企微/会议 AI** | 运营者在 `yuanqi.tencent.com` 零代码搭建智能体并一键托管接管微信公众号客服与小程序对话；企业员工在腾讯会议与腾讯文档中使用 AI 纪要与 WorkBuddy 效率智能体。 |
| 🏭 工业区 AI | **腾讯云混元 API / 智能体开发平台 ADP / CodeBuddy** | 开发者在腾讯云控制台使用 CAM SecretId/Key 或 OpenAI 兼容 API Key 调用混元大模型与 TokenHub，用 ADP 平台构建企业级 Agent，并用 CodeBuddy 辅助写代码。 |

## ⚠️ 开发者高频踩坑预警

- 小程序和公众号的用户对不上号（只有 OpenID 没有 UnionID）：同一个微信用户在你的不同 AppID 下 OpenID 永远不同！上线前第一件事就是注册 `open.weixin.qq.com`（微信开放平台）把小程序、公众号和移动 App 全绑进去，从此登录接口才会返回统一的 `unionid`。
- 把小程序 `AppSecret` 写在小程序前端 JS 代码里：小程序前端代码包可被轻易反编译！`AppSecret` 和腾讯云 `SecretKey` 严禁出现在前端，换取 OpenID 必须在你自己的后端服务器或使用免密钥的「微信云开发 CloudBase」完成。
- 公众号/小程序『网页授权域名』与『request 合法域名』忘记配白名单：微信沙箱极其严格，任何后端接口域名必须备案、开启 HTTPS，并提前填进 `mp.weixin.qq.com` 开发设置的域名白名单（且校验根目录下放置的 `.txt` 验证文件）才能发起请求。
- 每年 ¥300 的微信认证年审过期导致接口停摆：微信服务号、微信开放平台以及小程序的手机号获取等高级能力均依赖每年一次的企业微信认证（¥300/年），逾期未年审会导致分享卡片、支付或获取手机号接口立刻报错。

---

[← 上一篇：阿里巴巴 (Alibaba & 蚂蚁生态)](./alibaba.md) · [返回知识库目录](../README.md) · [下一篇：华为 (Huawei) →](./huawei.md)
