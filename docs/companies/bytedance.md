# 9. 字节跳动 (ByteDance)

> **中国巨头 · 北京** · 「抖音超级流量场、飞书组织协同标杆、豆包+扣子 Coze+火山方舟 AI 全链路」的算法与智能体工厂

[← 返回知识库总览](../README.md) · [查看十企横向对比 →](../comparison-matrix.md)

## 🏙️ 城市规划总览

字节跳动是近年来在 AI 与开发者生态上进化最迅猛的超级大厂，它的城市规划清晰得像教科书：生活区由国民短视频「抖音（海外 TikTok）」与目前国内月活领跑的 C 端 AI 助手「豆包 (Doubao)」坐镇；商业区一左一右立着两座大厦——左边是管内容电商与广告变现的「抖店 & 巨量引擎」，右边是口碑极佳的现代协同办公平台「飞书 (Feishu / Lark)」；而工业区则是专门把字节内部推荐算法、音视频技术与豆包大模型对外输出的公有云——「火山引擎 (Volcengine，海外版 BytePlus)」，配合风靡开发者圈的智能体编排平台「扣子 (Coze)」与免费 AI 编程 IDE「Trae」，构成了从算力到 Agent 再到 C 端流量的完整闭环。

| 维度 | 核心身份 / 载体 |
| :--- | :--- |
| 🏠 **居民个人户口 (C端主账号)** | 抖音账号 (打通今日头条/西瓜/懂车帝/剪映/汽水音乐) + 豆包账号 |
| 🏢 **商户/企业组织执照 (B端租户)** | 飞书企业租户 (TenantKey) + 抖店商家号 + 巨量引擎广告户 |
| 🏭 **工业区云与权限中枢 (Cloud IAM)** | `火山引擎主账号 (Account ID) → IAM 访问控制子用户 / 角色 (AK/SK) + 火山方舟 API Key` |
| 🤖 **2026 旗舰 AI 跨三区矩阵** | 豆包 App / 飞书智能伙伴 & 多维表格 AI / 扣子 Coze / 火山方舟 (豆包大模型 2.0) + Trae IDE |

## 🪪 主体账号与三区鉴权拓扑图

```mermaid
flowchart LR
  root["🪪 根户籍/主体层: 抖音通行证 ∥ 飞书企业租户 ∥ 火山引擎账号\n流量生态、企业协同与 AI 公有云三套清晰解耦的账号与开放平台体系"]
  life["🏠 生活区身份 · 抖音账号 & 豆包 / 剪映个人号\n抖音号支持一键授权登录头条、剪映、豆包与扣子；小程序内通过 tt.login 获取 openid/unionid"]
  biz["🏢 商业区三驾马车 · 飞书开放平台 ∥ 抖店开放平台 ∥ 巨量引擎\n飞书机器人归属企业租户 (tenant_access_token)；电商归属抖店开放平台；广告归属巨量引擎 Marketing API"]
  ind["🏭 工业区锚点 · 火山引擎 (IAM) + 火山方舟 + 扣子 Coze\n火山引擎主账号下建 IAM 子用户 AK/SK；调豆包大模型用火山方舟 API Key 或 Coding Plan；编排 Agent 用扣子 PAT"]
  root -. "抖音 OAuth 2.0 / 抖音小程序登录" .-> life
  root -- "飞书 AppID+Secret / 抖店 OAuth / 巨量 Token" --> biz
  root == "火山方舟 API Key / IAM AK-SK / Coze PAT" ==> ind
```

### 🔍 账号户籍与云盘配额四大铁律

- 【豆包 App ≠ 扣子 Coze ≠ 火山方舟】这是开发者问得最多的字节 AI 三兄弟区别：① **豆包 (`doubao.com`)** 是生活区给老百姓免费聊天的 C 端 App（无直接 API）；② **扣子 (`coze.cn`)** 是跨在商业区与工业区之间的低代码 Agent/工作流搭建平台（做好一个 Bot 可一键发布到豆包、飞书、微信，也能生成 `Coze Personal Access Token` 通过 API 调用）；③ **火山方舟 (`volcengine.com/product/ark`)** 是纯正的工业区企业级大模型 MaaS 平台，按 Token 售卖底层「豆包大模型 (Doubao Seed 2.0 等)」的原始推理 API 与微调服务！
- 【抖音开放平台 vs 抖店开放平台】就像微信分公众平台和微信小店一样，字节也把「内容/小程序」和「电商交易」彻底分开：① 想做**抖音小程序、小游戏、接入抖音账号登录或代发抖音短视频**，去的是 **抖音开放平台 (`developer.open-douyin.com`)**；② 想做**电商打单 ERP、改商品库存、抓直播带货订单**，去的是 **抖店开放平台 (`op.jinritemai.com`)**！
- 【飞书云文档/多维表格：最对开发者友好的商业区『云盘与数据库』】在十大巨头中，飞书的云空间（飞书云盘 Drive、飞书文档 Docs、尤其是 **飞书多维表格 Base / Bitable**）因其极其干净现代的 REST API 和强大的自动化能力，被无数独立开发者直接拿来当成「带可视化后台的轻量级云数据库与 CMS」使用！
- 【国内 vs 海外全套镜像】字节几乎每款核心产品都有独立的海外镜像（账号与数据按合规要求物理隔离）：抖音 ↔ **TikTok** (`developers.tiktok.com`)、剪映 ↔ **CapCut**、飞书 ↔ **Lark** (`open.larksuite.com`)、扣子国内版 (`coze.cn`) ↔ **Coze 国际版** (`coze.com`)、火山引擎 ↔ **BytePlus** (`byteplus.com`)、Trae 国内版 (`trae.cn`) ↔ **Trae 国际版** (`trae.ai`)。

## 🗺️ 城市三区产品沙盘与开发者关联方式

### 🏠 生活区 (Consumer Life) — C端流量 · 娱乐 · 硬件 · 个人助手

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **抖音 (Douyin) & TikTok / 今日头条 / 西瓜视频** | 全球最具爆发力的短视频直播内容娱乐平台、抖音生活服务（团购）与抖音小程序宿主 | C 端用户以抖音号为核心通行证；开发者需在抖音开放平台完成企业主体实名认证。 | [`抖音开放平台 (国内) / TikTok for Developers (海外)`](https://developer.open-douyin.com) | 在抖音开放平台创建移动/网站应用或抖音小程序，获取 `Client Key (AppID)` 与 `Client Secret`。移动/网页端通过抖音 OAuth 2.0 获取 `access_token` 与 `open_id`（可发布视频、读取用户公开资料）；抖音小程序端调用 `tt.login()` 拿 `code` 换取 `openid` 与同主体跨应用唯一的 `unionid`。 | `抖音开发者工具 (IDE) / TikTok Login Kit & Share Kit` | SSO 同号 · OAuth 2.0 · API Key · Console · CLI/SDK · 开发者认证 · 开放平台 |
| **豆包 (Doubao App / PC 桌面端 / 浏览器插件)** | 中国月活第一的个人全能 AI 助手（实时语音通话、深度思考、AI 阅读、生图与音乐生成） | 支持手机号或抖音账号一键登录，与扣子 (Coze) 发布的智能体生态互通。 | [`C 端应用 (发布豆包智能体请用「扣子 Coze」；调模型 API 请用「火山方舟」)`](https://www.doubao.com) | 豆包客户端本身是 C 端产品，不直接发放 API Key；开发者在 `coze.cn` 搭建的智能体可以一键勾选发布到「豆包」渠道被亿级用户搜到使用，或者在工业区「火山方舟」调用豆包同款底层大模型。 | `通过 Coze 渠道分发 / 火山方舟 Ark SDK` | SSO 同号 · 开放平台 |
| **剪映 (Jianying / 海外 CapCut) & 即梦 AI (Jimeng)** | 全民视频剪辑创作工具、模板社区与字节旗舰 AI 视频/图像生成创作平台（即梦） | 绑定抖音账号体系，剪映云草稿存储在用户的个人剪映云空间（会员配额）中。 | [`剪映开放平台 / 火山引擎即梦同源视觉大模型 API`](https://jimeng.jianying.com) | 开发者若想在自己的产品中集成即梦/豆包同款 AI 生图（Seedream）与 AI 视频生成（Seedance）能力，可直接通过工业区 **火山引擎视觉大模型 / 火山方舟 API** 按次或按 Token 商业调用！ | `火山引擎视觉智能 / 火山方舟多媒体生成 API` | SSO 同号 · 云盘存储 · API Key · 计费绑定 |
| **汽水音乐 / 番茄小说 / 红果短剧 / 懂车帝** | 算法驱动的潮流音乐流媒体、免费网文阅读、爆款微短剧与汽车资讯交易矩阵 | 全面打通抖音账号一键登录（汽水音乐直接同步抖音收藏的歌单与背景音乐）。 | [`番茄小说作家后台 / 抖音短剧开放挂载`](https://developer.open-douyin.com) | 短剧或内容分销开发者主要通过「抖音小程序短剧挂载能力」与抖音开放平台内容挂载 API 实现看剧付费解锁与广告分账。 | `抖音小程序短剧播放器组件 & 担保支付 API` | SSO 同号 · 计费绑定 · 开放平台 |

### 🏢 商业区 (Business & Docs) — 办公云盘 · 协同组织 · 广告 · 电商支付

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **飞书 (Feishu / 海外版 Lark) & 飞书多维表格 / 飞书云盘** | 硅谷级体验的现代企业协同办公平台：整合即时通讯、飞书文档、云盘、妙记会议与现象级「多维表格 (Base)」 | 员工账号归属于所在的「飞书企业组织租户 (`tenant_key`)」，云盘与多维表格配额按企业订阅版本（免费版/商业版/企业版）核计。 | [`飞书开放平台开发者后台`](https://open.feishu.cn/app) | 开发者口碑极佳的开放平台！在 `open.feishu.cn` 创建「企业自建应用」拿到 `App ID` 与 `App Secret`，支持两种核心 Token：① `tenant_access_token`（代表应用自身机器人身份，2 小时有效，SDK 自动刷新，可后台静默读写被授权的飞书多维表格、云盘文件与发群消息）；② `user_access_token`（OAuth 2.0 代表当前登录员工本人权限）。2025-2026 更支持 **长连接 WebSocket 模式接收事件回调**（本地开发无需配公网域名和内网穿透！）以及官方 **飞书 OpenAPI MCP Server**！ | `@larksuiteoapi/node-sdk / lark-oapi (Python/Go/Java) / lark-openapi-mcp` | SSO 同号 · OAuth 2.0 · API Key · 云盘存储 · Console · CLI/SDK · 开放平台 |
| **抖店 (抖音电商商家后台) & 抖店开放平台** | 支撑抖音直播带货、短视频挂车与抖音商城货架电商的百万商家店铺经营中台 | 独立的企业/个体工商户电商营业执照主体，绑定店铺 ID (`shop_id`) 与聚合支付账户。 | [`抖店开放平台`](https://op.jinritemai.com) | 分为「商家自研应用」与「第三方服务市场软件 (ISV)」：在 `op.jinritemai.com` 创建应用获取 `app_key` 与 `app_secret`，经店铺授权换取 `access_token`，所有请求参数按字典序拼接后进行 HMAC-SHA256 签名，即可全自动同步商品、库存、电子面单打单与售后退货。 | `抖店开放平台 SDK (Java/Go/PHP/Python)` | OAuth 2.0 · API Key · Console · 计费绑定 · 开发者认证 · 开放平台 |
| **巨量引擎 (Ocean Engine) / 巨量千川 / 穿山甲 (Pangle)** | 字节跳动商业化印钞机：综合数字广告投放（巨量引擎）、直播电商投流（巨量千川）与全球移动开发者广告变现联盟（穿山甲） | 广告主/代理商拥有独立的巨量引擎纵横组织账户与广告主 ID (`advertiser_id`)。 | [`巨量引擎开放平台 (Marketing API) & 穿山甲后台`](https://open.oceanengine.com) | 在 `open.oceanengine.com` 注册开发者应用获 `APP_ID` 与 `Secret`，通过 OAuth 2.0 引导广告主或商务管家授权换取 `Access-Token`，即可 programmatic 自动化批量建广告计划、上传视频素材与回传深度转化事件。 | `OceanEngine Marketing API SDK / 穿山甲 GroMore 聚合变现 SDK` | OAuth 2.0 · API Key · Console · 计费绑定 |
| **抖音生活服务 (林客 / 抖音来客)** | 餐饮、酒旅、到店团购线下商家的核销验券、门店认领与达人探店撮合平台 | 线下实体门店通过「抖音来客」认证入驻，生成门店 POI 与生活服务商家账号。 | [`抖音生活服务开放平台 (抖音开放平台专版)`](https://developer.open-douyin.com) | 连锁餐饮收银 POS 系统或团购 SaaS 通过抖音开放平台的「生活服务商家应用」能力，获取商家 OAuth 授权后调用团购商品发布与团购券扫码核销 (`验券准备 / 验券确认`) 接口。 | `抖音生活服务 OpenAPI SDK` | OAuth 2.0 · API Key · Console · 计费绑定 · 开放平台 |

### 🏭 工业区 (Cloud & Developer) — 公有云算力 · 大模型 API · IAM · 对象存储

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **火山方舟 (Volcengine Ark) —— 豆包大模型 MaaS 平台** | 字节工业区旗舰大模型服务平台：提供豆包大模型全家族（含 2026 豆包·2.0·Code `doubao-seed-2.0-code`、视觉、实时语音模型）及 DeepSeek 等的高并发推理、精调与火山方舟 Coding Plan | 挂载在「火山引擎主账号」下，按后付费 Token 计费或订阅「火山方舟 Coding Plan」包月编程套餐。 | [`火山方舟控制台 (火山引擎)`](https://console.volcengine.com/ark) | 完全兼容 **OpenAI SDK 规范**！在火山方舟控制台做两步：① 在「API Key 管理」创建一把 `Ark API Key`；② 在「在线推理」开通模型或创建推理接入点（可直接传模型名如 `doubao-seed-2.0-code` 或传接入点 ID `ep-2026xxxx`），将 OpenAI SDK 的 `base_url` 指向 `https://ark.cn-beijing.volces.com/api/v3` 即可开箱调用！亦支持企业级火山引擎 IAM `AK/SK` 鉴权。 | `OpenAI 兼容 SDK / volcengine-python-sdk[ark]` | SSO 同号 · API Key · 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **扣子 (Coze: coze.cn / coze.com) & ArkClaw** | 新一代 AI 智能体 (Agent) 与可视化工作流开发平台：内置插件生态、知识库 RAG、数据库记忆与多渠道一键发布 | 国内版 `coze.cn` 支持抖音号/手机号登录，商业版与企业版已打通 **火山引擎账号** 统一结算 Token 与资源费用！ | [`扣子 Coze 开发平台 & API 控制台`](https://www.coze.cn) | 在扣子搭好智能体或 Workflow 后，不仅能一键发布到飞书、微信、抖音小程序，还能作为「后端 AI 微服务」直接被你的代码调用：进入扣子「API 管理 → 授权」创建 **个人访问令牌 (PAT, Personal Access Token)** 或 **OAuth 应用 (JWT 服务流 / PKCE)**，用官方 `coze-js` / `coze-py` SDK 一行代码流式调用你的 Bot！ | `@coze/api (JS) / cozepy (Python) / Coze Web SDK (一行代码嵌网页)` | SSO 同号 · OAuth 2.0 · API Key · Console · CLI/SDK · 计费绑定 · 开放平台 |
| **Trae (trae.cn / trae.ai) —— 字节 AI 原生编程 IDE** | 2025-2026 字节推出的全功能 AI 原生集成开发环境（支持 Builder 模式从零自动建项目、多模态看设计图写代码与原生 MCP 协议） | 国内版 `trae.cn` 支持手机号/掘金/抖音登录，国际版 `trae.ai` 支持 GitHub/Google 登录；亦可直接绑定「火山方舟 Coding Plan」调用最新 `doubao-seed-2.0-code` 等编码模型。 | [`Trae 官网与客户端`](https://www.trae.cn) | 开箱即用内置顶尖代码大模型，同时支持开发者填入自己的火山方舟 API Key 或第三方模型 API Key，并支持挂载任意标准 MCP Server 工具链。 | `Trae IDE (macOS / Windows)` | SSO 同号 · API Key · CLI/SDK |
| **火山引擎 IAM 访问控制 & 基础云 (ECS / VKE / veFaas / TOS)** | 字节同款云原生基础设施：弹性计算（ECS）、容器服务（VKE）、Serverless 函数（veFaaS）与对象存储（TOS） | 顶层为火山引擎主账号（Account ID，需实名认证），其下通过 IAM 访问控制创建子用户、用户组与角色（TRN 资源标识）。 | [`火山引擎管理控制台 & 访问控制 IAM`](https://console.volcengine.com/iam) | 与 AWS/阿里云最佳实践一致：主账号严禁在代码中硬编码 AK/SK；必须在 IAM 创建子用户并授予最小策略（如 `TOSFullAccess` 或 `ArkFullAccess`），生成子用户的 `AccessKey ID (AK)` 与 `SecretAccessKey (SK)`；云存储文件使用 **火山引擎对象存储 TOS (Tinder Object Storage)**（与飞书个人云盘完全独立）。 | `ve (火山引擎 CLI) / volcengine-sdk / tos-sdk` | SSO 同号 · 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **火山引擎视频云 / RTC 实时音视频 / 语音技术 (豆包语音)** | 抖音同款超低延迟直播点播、实时音视频连麦（RTC）与行业标杆级的豆包大模型语音合成（TTS）/语音识别（ASR） | 挂载在火山引擎账号下，在语音技术或视频云控制台创建应用 `AppID`。 | [`火山引擎豆包语音 / 视频云控制台`](https://console.volcengine.com/speech) | 字节的「豆包语音大模型（超自然拟人 TTS 与双向流式实时语音对话）」在 AI 硬件与陪伴应用中极受欢迎：在控制台创建应用后同时获取 `AppID` 与 `Access Token`，通过 WebSocket 二进制流协议实现百毫秒级超低延迟语音交互。 | `Volcengine Speech WebSocket SDK / VolcEngineRTC SDK` | 服务账号/IAM · API Key · Console · CLI/SDK · 计费绑定 |

## 🤖 同一套 AI 大模型如何横跨三区？

| 所在区域 | 代表产品 | 账号与计费隔离机制 |
| :--- | :--- | :--- |
| 🏠 生活区 AI | **豆包 App (Doubao) & 即梦 AI** | C 端用户通过手机号或抖音号免费使用豆包 App 的实时语音通话、深度搜索、拍照解题与即梦 AI 视频生成。 |
| 🏢 商业区 AI | **飞书智能伙伴 / 多维表格 AI 字段 & 扣子企业版** | 在飞书多维表格中直接在列属性里配置 AI 自动批量提炼合同/分类工单；或用扣子 (Coze) 搭建企业知识库客服一键发布为飞书机器人与抖音小程序。 |
| 🏭 工业区 AI | **火山方舟 (Volcengine Ark) + 豆包大模型 2.0 + Trae IDE** | 开发者在火山引擎开通「火山方舟」，用兼容 OpenAI 的 Ark API Key 调用 `doubao-seed-2.0` 全系模型与视觉/语音接口，并使用 Trae IDE 配合火山方舟 Coding Plan 编码。 |

## ⚠️ 开发者高频踩坑预警

- 去豆包 App 里找 API Key：豆包 (`doubao.com`) 是纯 C 端产品，没有开发者后台！想调豆包底层大模型 API 必须去工业区的 **火山引擎 → 火山方舟 (`console.volcengine.com/ark`)**；想调低代码智能体 API 则去 **扣子 (`coze.cn`)** 生成 PAT。
- 把『抖音开放平台』和『抖店开放平台』当成一个后台：发抖音视频/做抖音小程序去 `developer.open-douyin.com`；管抖音电商店铺商品和订单去 `op.jinritemai.com`，两边的 AppKey 与审核完全独立。
- 飞书机器人调接口报『99991672 权限不足』：飞书开放平台的权限是出了名的精细。你在代码里调任何飞书云盘或多维表格接口前，除了在开发者后台勾选对应的权限 Scope 并**发布一个新版本**让企业管理员审批通过外，还得把「你的机器人应用」作为协作者添加进那篇具体的飞书文档或多维表格里！
- 扣子免费版与专业版 API 调用限流：2025-2026 扣子 (`coze.cn`) 的 API 与生产级 Token 消耗已全面与火山引擎账号打通计费，生产高并发业务务必在扣子后台绑定火山引擎账号开启按量计费以免触发免费额度熔断。

---

[← 上一篇：华为 (Huawei)](./huawei.md) · [返回知识库目录](../README.md) · [下一篇：百度 (Baidu) →](./baidu.md)
