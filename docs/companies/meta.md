# 5. Meta (Facebook / Instagram / WhatsApp)

> **国际巨头 · 美国** · 「社交图谱挂入 Business Portfolio，开源 Llama 与 Meta Model API 双剑合璧」的社交元宇宙帝国

[← 返回知识库总览](../README.md) · [查看十企横向对比 →](../comparison-matrix.md)

## 🏙️ 城市规划总览

Meta 的城市版图有着鲜明的「双核驱动」特征：在生活区与商业区，它手握全球超 30 亿日活的社交超级矩阵（Facebook、Instagram、WhatsApp、Threads），所有商业资产（广告账户、公共主页、IG 专业号、WhatsApp 企业电话号、像素 Pixel）都不直接挂在个人号下，而是统一装进一个叫「Business Portfolio（业务资产组合，原 Business Manager）」的商业控股箱子里；而在工业区，Meta 不卖传统的虚拟机和云硬盘，却靠开源 Llama 大模型家族、2025-2026 新上线的官方 `Meta Model API (dev.meta.ai)` 与 `Muse Code`，以及 Quest 头显与 Ray-Ban AI 眼镜的 Horizon OS 成为了全球 AI 与空间计算的兵工厂。

| 维度 | 核心身份 / 载体 |
| :--- | :--- |
| 🏠 **居民个人户口 (C端主账号)** | Meta Accounts Center (打通 Facebook / Instagram / Threads / Meta 账号) |
| 🏢 **商户/企业组织执照 (B端租户)** | Meta Business Portfolio (原 Business Manager 商务管理平台资产包) |
| 🏭 **工业区云与权限中枢 (Cloud IAM)** | `Meta for Developers App ID + System User Access Token + Meta Model API Key` |
| 🤖 **2026 旗舰 AI 跨三区矩阵** | Meta AI App / Advantage+ AI 广告 / Llama 4 + Muse Spark (dev.meta.ai) |

## 🪪 主体账号与三区鉴权拓扑图

```mermaid
flowchart LR
  root["🪪 根户籍/主体层: Meta Accounts Center (账号中心)\n连接个人社交身份 (FB/IG/Threads) 与 VR/眼镜硬件 (Meta Account) 的枢纽"]
  life["🏠 生活区身份 · FB / IG / WhatsApp / Meta 硬件号\n个人社交账号可自由绑入 Accounts Center；Quest 与 Ray-Ban 眼镜使用独立的 Meta Account（无需强制有 FB 号）"]
  biz["🏢 商业区容器 · Meta Business Portfolio (商务资产包)\n装入 Pages 主页、IG 商业号、WhatsApp Business Account (WABA)、Ad Accounts 广告户与商品目录"]
  ind["🏭 工业区锚点 · Meta Developer App & dev.meta.ai\n在 developers.meta.com 创建 App 调 Graph API；在 dev.meta.ai 获取 Meta Model API Key 调 Llama / Muse 模型"]
  root -. "Facebook Login / Instagram OAuth" .-> life
  root -- "System User Token (永不过期机器凭证)" --> biz
  root == "Graph API Token / Meta Model API Key" ==> ind
```

### 🔍 账号户籍与云盘配额四大铁律

- 【为什么没有『Meta 云盘』？】Meta 是十大巨头中唯一不卖个人网盘也不卖公有云对象存储的公司。在 Meta 的世界里，最有价值的数据不是文件，而是「Social Graph（社交关系与商业对话图谱）」，全部通过一条统一的 `graph.facebook.com` (Graph API) 对外输出。
- 【个人 Token vs 系统用户 (System User) Token】很多新手用自己的个人 Facebook 账号生成 User Access Token 写进后端去发 WhatsApp 消息或拉广告报表，结果改个密码或者过 60 天 Token 就失效停摆！正确做法是在 Meta Business Suite (商务管理平台) 里创建一个虚拟机器员工——「System User (系统用户)」，把商业资产授权给它并签发长期稳定的 System User Token。
- 【Instagram 个人号 API 已彻底谢幕】Meta 已于 2024 年底正式关停了面向普通个人 IG 账号的 `Instagram Basic Display API`！在 2026 年，任何第三方应用想要通过 API 读取或代发 Instagram 内容，目标用户的 IG 账号必须先免费切换为「Professional Account（专业号：Creator 创作者或 Business 商家）」，再走 Instagram API with Instagram Login 或 Facebook Login。
- 【Workplace 企业协同已关停，转向 WhatsApp 商业化】Meta 旗下的企业内部协同软件 Workplace from Meta 已于 2025-2026 年正式关停退役；如今 Meta 在商业区的核心抓手是 **WhatsApp Business Platform (Cloud API)** 与 **Meta Business Suite**。

## 🗺️ 城市三区产品沙盘与开发者关联方式

### 🏠 生活区 (Consumer Life) — C端流量 · 娱乐 · 硬件 · 个人助手

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Facebook & Messenger** | 全球最大熟人社交网络、兴趣群组、Marketplace 二手集市与即时通讯 | 用户的个人 Facebook 账号是开通 Meta 开发者后台与创建商业主页的根基身份。 | [`Meta for Developers Portal`](https://developers.meta.com/apps) | 第三方应用接入「Facebook 登录」使用 Facebook Login (OAuth 2.0 / OIDC)。注意：自 2024/2025 起，若需申请除 `public_profile` 和 `email` 以外的任何权限，你的 Developer App 必须完成「Business Verification（企业资质认证）」与「App Review（应用权限人工审核）」。 | `Facebook SDK (iOS/Android/JS) / Graph API v21+` | SSO 同号 · OAuth 2.0 · Console · 开发者认证 |
| **Instagram & Threads** | 全球视觉潮流生活方式社区与实时公共文本社交广场 | 可通过 Meta Accounts Center 与 Facebook 账号互通登录，亦可完全独立运作。 | [`Meta for Developers (Instagram / Threads API)`](https://developers.meta.com/docs/threads) | ① `Threads API`：允许任何普通 Threads 用户通过 OAuth 2.0 (`threads_basic`, `threads_content_publish`) 授权第三方工具发帖与看数据；② `Instagram Graph API`：仅支持 IG 专业号（Creator/Business），2025+ 支持直接用 Instagram 账号 OAuth 登录，不再强制要求用户先绑一个 Facebook 公共主页！ | `Instagram Graph API / Threads REST API` | SSO 同号 · OAuth 2.0 · Console · 开放平台 |
| **WhatsApp (个人版)** | 全球超 25 亿月活的手机号端到端加密即时通讯工具 | 以用户真实手机号码为唯一主体账号（可选择关联进 Meta Accounts Center）。 | [`Meta for Developers (WhatsApp Business Platform)`](https://developers.meta.com/docs/whatsapp) | 极其重要：WhatsApp 严禁把普通个人手机号做成自动群发机器人（用非官方爬虫协议会被秒封号）！任何自动化收发消息、验证码推送与 AI 客服，必须注册商业区的 `WhatsApp Business Platform (Cloud API)`。 | `WhatsApp Cloud API (Graph API 托管)` | OAuth 2.0 · API Key · Console · 计费绑定 |
| **Meta AI App (meta.ai) & AI Studio** | 独立 Meta AI 个人语音/视觉助手 App，以及内置于 WhatsApp/IG/FB 搜索框的 `@Meta AI` 和创作者分身工坊 | 通过 Meta Accounts Center 登录同步跨端记忆，创作者可在 `ai.meta.com/ai-studio` 零代码捏自己的 AI 数字分身自动回复粉丝私信。 | [`Meta AI Studio (面向创作者) / dev.meta.ai (面向开发者)`](https://www.meta.ai) | C 端与创作者端零代码配置；若要在自有 App 中调用底层模型，请转向工业区的 `Meta Model API (dev.meta.ai)`。 | `Meta AI Studio / Meta Model API` | SSO 同号 · 开放平台 |
| **Meta Quest (Horizon OS) & Ray-Ban Meta AI 眼镜** | 全球销量第一的 MR 混合现实头显与智能 AI 穿戴眼镜硬件生态 | 自 Meta 废除「玩 VR 必须绑 Facebook 号」的旧规后，所有硬件统一使用独立的 `Meta Account`（邮箱注册即可）。 | [`Meta Horizon Developer Center`](https://developers.meta.com/horizon) | 开发者用 Meta Account 开启开发者模式并在后台创建 Organization，使用 Meta Spatial SDK / Unity / Unreal 或 WebXR 构建 MR 应用上架 Meta Horizon Store；2026 年在 Meta Connect 上亦开放了面向 AI 眼镜的开发者工具链。 | `Meta Spatial SDK / Meta Quest Developer Hub (MQDH)` | SSO 同号 · Console · CLI/SDK · 开发者认证 · 开放平台 |

### 🏢 商业区 (Business & Docs) — 办公云盘 · 协同组织 · 广告 · 电商支付

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Meta Business Suite & Business Portfolio** | 统管企业名下所有 FB 主页、IG 账号、WhatsApp 号码、广告户与员工权限的「商业资产控股中心」 | 需要一位拥有个人 Facebook 账号的管理员创建 Business Portfolio（原 Business Manager），随后通过「工作邮箱邀请」把员工和代理商拉进资产包并分配细粒度资产权限。 | [`Meta Business Suite Settings`](https://business.facebook.com/settings) | 开发者在 Business Settings → Users → System Users 下创建「系统用户」，将目标 Ad Account 或 WhatsApp Account 分配给该系统用户，并点击 Generate Token 生成不随员工离职或改密码而失效的长期机器 Token。 | `Meta Business SDK (Python/Node/Java/PHP)` | SSO 同号 · 服务账号/IAM · Console · 开发者认证 |
| **WhatsApp Business Platform (Cloud API)** | 全球出海企业必接的官方商业消息通道：通知模板推送、AI 导购对话与应用内表单 (WhatsApp Flows) | 电话号码必须挂载在企业的 Meta Business Portfolio 下的 WhatsApp Business Account (WABA) 中，并绑定企业信用卡按会话/模板消息分类计费。 | [`Meta App Dashboard (WhatsApp → API Setup)`](https://developers.meta.com/apps) | Meta 官方免费托管服务器（Cloud API）：只需向 `https://graph.facebook.com/v21.0/<PHONE_NUMBER_ID>/messages` 发送携带 System User Bearer Token 的 POST JSON 请求即可发消息；接收用户回复则配置 Webhook 回调并校验 `X-Hub-Signature-256`。 | `WhatsApp Cloud API / WhatsApp Flows JSON` | 服务账号/IAM · API Key · Console · 计费绑定 |
| **Meta Ads Manager & Marketing API (含 Conversions API)** | 基于 Advantage+ AI 算法的全球精准广告投放平台与服务端归因回传系统 | 广告账户 (Ad Account ID: `act_XXXXXX`) 与数据像素 (Dataset / Pixel ID) 均归属于 Business Portfolio。 | [`Meta Ads Manager & Events Manager`](https://adsmanager.facebook.com) | 受浏览器隐私限制，现代独立站与 App 除了前端埋 Meta Pixel 外，必须在后端服务器通过 `Conversions API (CAPI)` 使用 System User Access Token 直接将购买转化事件回传给 Meta Graph API。 | `facebook-nodejs-business-sdk / facebook-python-business-sdk` | OAuth 2.0 · 服务账号/IAM · API Key · Console · 计费绑定 |
| **Facebook Pages & Instagram Professional 商家运营** | 品牌海外官方阵地：图文 Reels 内容矩阵、评论互动与 Messenger/IG Direct 私域客服 | Facebook Page 与 Instagram Business 账号双向绑定并共同归入 Business Portfolio。 | [`Meta Graph API Explorer`](https://developers.meta.com/tools/explorer/) | 注意区分 Token 层级：用你的「User Access Token」请求 `/me/accounts` 换取特定主页的「Page Access Token」，再用 Page Access Token 代主页发帖、拉取洞察数据或通过 Send API 自动回复粉丝私信。 | `Meta Graph API / Messenger Platform Webhook` | OAuth 2.0 · 服务账号/IAM · Console · 开放平台 |
| **Meta Commerce Manager (Shops 商品目录)** | 跨 Facebook、Instagram 与 WhatsApp 聊天窗口的商品目录（Catalog）与社交电商中心 | 商品目录 Catalog ID 挂载于 Business Portfolio 下，可与 Shopify、WooCommerce 或自建库同步。 | [`Meta Commerce Manager`](https://business.facebook.com/commerce) | 开发者通过 Graph API 的 `/<CATALOG_ID>/items_batch` 接口结合 System User Token 实时批量同步商品库存、价格与多语言变体，供 WhatsApp 聊天窗口内直接发送商品卡片。 | `Catalog Batch API (Graph API)` | 服务账号/IAM · Console · 开放平台 |

### 🏭 工业区 (Cloud & Developer) — 公有云算力 · 大模型 API · IAM · 对象存储

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Meta Model API & Muse Code (dev.meta.ai)** | 2025-2026 Meta 官方直接推出的大模型开发者 API 平台（提供 Llama 4 与 Muse Spark `muse-wonder-1.0` 模型）与 Muse Code 编程工具 | 开发者直接访问 `dev.meta.ai` 登录创建 API Key，无需自己买 GPU 服务器部署开源权重。 | [`Meta AI Developer Portal (dev.meta.ai)`](https://dev.meta.ai) | 2025 年 LlamaCon 发布 Llama API 后，于 2026 年全面升级为 `Meta Model API`（基础端点 `https://api.meta.ai/v1`，高度兼容 OpenAI SDK 格式），直接用 Bearer API Key 即可调用旗舰 `muse-wonder-1.0` 与 Llama 系列模型，并支持在终端/IDE 运行 `Muse Code` 智能编程助手。 | `Meta Model API (https://api.meta.ai/v1) / Muse Code CLI / llama-stack` | SSO 同号 · API Key · Console · CLI/SDK · 计费绑定 |
| **Llama 开源模型家族 & Llama Stack** | 全球下载量最大的开源基础大模型体系（Llama 3 / Llama 4）与标准化 Agent 接口规范层（Llama Stack） | 在 `llama.com` 或 Hugging Face 签署 Meta 社区许可协议（月活 7 亿以下企业免费商用）即可下载权重，或通过 AWS Bedrock / Microsoft Foundry / GCP 等云厂商托管调用。 | [`Llama Developer Website & Hugging Face`](https://www.llama.com) | 若自行私有化部署，使用 `llama-stack` CLI 统一封装推理、RAG 向量检索、安全护栏（Llama Guard）与工具调用接口，实现「本地开发用 Ollama/vLLM，上线无缝切云端托管端点」。 | `llama-stack CLI / Python SDK / TorchTune` | CLI/SDK · 开放平台 |
| **Meta Graph API & Webhooks 开放平台底座** | 贯穿 Facebook、Instagram、WhatsApp、Threads 与广告系统的统一 HTTP 图谱接口网关 | 一切调用均锚定在 `developers.meta.com` 创建的 Meta App ID 上，并按季度版本（如 `v21.0`、`v22.0`）演进，每个版本提供至少 2 年兼容期。 | [`Meta App Dashboard & Graph API Explorer`](https://developers.meta.com/tools/explorer/) | 生产环境安全加固建议开启 `appsecret_proof`：后端在每次请求 Graph API 时，用 App Secret 对当前的 Access Token 做 HMAC-SHA256 签名一并传过去，防止 Access Token 在客户端被窃取后遭异地盗刷。 | `Graph API REST / Meta Webhooks` | OAuth 2.0 · 服务账号/IAM · API Key · Console |
| **PyTorch / React / React Native / Docusaurus / GraphQL** | 由 Meta 孵化并影响整个现代软件工程与深度学习工业界的顶级开源基础设施矩阵 | 开源无账号锁定（PyTorch 现由 Linux 基金会旗下的 PyTorch Foundation 运作，React 亦已移交 React Foundation）。 | [`GitHub Open Source Repositories`](https://opensource.fb.com) | 完全开源免费（MIT / BSD 协议），无需任何 Meta 账号或 API Key 即可在任意云或本地构建全球顶级的 AI 模型与跨端前端应用。 | `pytorch / react / react-native CLI` | CLI/SDK |
| **Meta Horizon OS & Spatial SDK (XR 空间计算底座)** | 驱动 Meta Quest 头显与第三方合作硬件（如联想、华硕 XR 设备）的开放空间计算操作系统 | 绑定开发者的 Meta Account 与经过认证的 Horizon Developer Organization。 | [`Meta Horizon Developer Dashboard`](https://dashboard.oculus.com) | 通过 Meta Platform SDK 接入虚拟形象（Meta Avatars）、空间锚点共享（Shared Spatial Anchors）、混合现实透视（Passthrough API）与应用内支付。 | `Meta Spatial SDK / OpenXR / Meta Quest Developer Hub` | SSO 同号 · Console · CLI/SDK · 开发者认证 · 开放平台 |

## 🤖 同一套 AI 大模型如何横跨三区？

| 所在区域 | 代表产品 | 账号与计费隔离机制 |
| :--- | :--- | :--- |
| 🏠 生活区 AI | **Meta AI App & Ray-Ban Meta AI 眼镜** | 绑定个人 Meta Accounts Center，在独立 Meta AI App、WhatsApp/IG/FB 聊天框以及 Ray-Ban 智能眼镜中提供实时语音对话、第一视角视觉识别与图片生成。 |
| 🏢 商业区 AI | **Advantage+ 广告 AI & WhatsApp 商业 Agent** | 在 Meta Ads Manager 中自动生成多版本广告素材与人群投放（Advantage+），并在 WhatsApp Business 商业号中为商家提供 AI 自动导购与售后客服。 |
| 🏭 工业区 AI | **Meta Model API (Muse Spark / Llama 4) & Muse Code** | 开发者既可在 `dev.meta.ai` 申请 API Key 直接调用官方托管的 `muse-wonder-1.0` 与 Llama 4 模型、使用 `Muse Code` 辅助编程；也可免费下载 Llama 开源权重私有化部署。 |

## ⚠️ 开发者高频踩坑预警

- 拿着个人短期 Token 上生产环境：在 Graph API Explorer 里随手点生成的 User Token 只有 1~2 小时有效期（换长效也只有 60 天）。企业后端自动化必须用 Business Portfolio 里的 `System User Token`。
- 还在找旧教程里的 Instagram Basic Display API：该接口已在 2024 年底彻底废弃报错！现在接入 IG API 必须要求用户把 IG 账号切为 Professional（专业号），并使用新版 Instagram API with Instagram Login。
- 用个人微信号/WhatsApp 模拟器思路做 WhatsApp 群发：用非官方开源爬虫库模拟网页版 WhatsApp 发营销消息会触发严厉的设备指纹封号；正规业务必须走官方 `WhatsApp Business Cloud API` 按模板计费发送。
- App Review 权限审核未提交录屏与测试号：Meta 的开放平台审核极其严格，申请 `pages_manage_posts` 或 `instagram_content_publish` 上线(Live Mode)时，必须提交完整展示 OAuth 授权全过程的英文说明与操作录屏。

---

[← 上一篇：Apple (苹果)](./apple.md) · [返回知识库目录](../README.md) · [下一篇：阿里巴巴 (Alibaba & 蚂蚁生态) →](./alibaba.md)
