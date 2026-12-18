# 6. 阿里巴巴 (Alibaba & 蚂蚁生态)

> **中国巨头 · 杭州** · 「消费淘宝号、办公钉钉号、商业多套开放平台与阿里云 RAM 分立而治」的商业联邦

[← 返回知识库总览](../README.md) · [查看十企横向对比 →](../comparison-matrix.md)

## 🏙️ 城市规划总览

阿里的城市版图围绕「商业交易、协同办公与云计算」分成几个特征鲜明的行政区：在生活区，一张淘宝/支付宝账号（注：支付宝属关联方蚂蚁集团，但账号底层历史渊源极深，至今仍是阿里系最常用的扫码登录源）通行淘宝、天猫、闲鱼、饿了么、高德与优酷；但在开发者眼里，阿里的商业区和工业区并不是像 Google 那样装在同一个控制台里，而是实行「诸侯分治」——做电商 ERP 要去『淘宝开放平台』拿 AppKey，做企业办公机器人要去『钉钉开放平台』拿 CorpId，做收银台要去『支付宝开放平台』配公私钥，调地图要去『高德开放平台』，而买服务器和调大模型则要去工业区『阿里云控制台 & 百炼平台』用 RAM 子用户 AK/SK！理清这五扇大门的对应关系，你就彻底看懂了阿里生态。

| 维度 | 核心身份 / 载体 |
| :--- | :--- |
| 🏠 **居民个人户口 (C端主账号)** | 淘宝账号 (打通天猫/闲鱼/88VIP) + 支付宝账号 (蚂蚁集团) |
| 🏢 **商户/企业组织执照 (B端租户)** | 钉钉企业组织 (CorpId) + 淘宝/天猫千牛商家号 + 1688 商户 |
| 🏭 **工业区云与权限中枢 (Cloud IAM)** | `阿里云主账号 (Alibaba Cloud Account) → 资源目录 → RAM 子用户 / RAM 角色` |
| 🤖 **2026 旗舰 AI 跨三区矩阵** | 千问 App (原通义 App) / 夸克 AI / 钉钉 AI 助理 / 阿里云百炼 (DashScope) & 通义灵码 |

## 🪪 主体账号与三区鉴权拓扑图

```mermaid
flowchart LR
  root["🪪 根户籍/主体层: 淘宝/支付宝个人号 ∥ 钉钉组织号 ∥ 阿里云主账号\n支持淘宝/支付宝/钉钉扫码互通登录，但各开放平台开发者资质与密钥完全独立"]
  life["🏠 生活区身份 · 淘宝账号 & 高德/夸克/千问通行\n88VIP 串联淘宝、优酷、饿了么、高德、夸克网盘；C 端 AI 统一更名为「千问 App」"]
  biz["🏢 商业区五大门户 · 淘宝开放平台 / 钉钉 / 支付宝 / 阿里妈妈\n每个商业板块拥有独立的开放平台控制台、独立的企业实名认证与独立的 AppKey+AppSecret"]
  ind["🏭 工业区锚点 · 阿里云主账号 → RAM 访问控制\n统管 ECS、OSS 对象存储与阿里云百炼大模型；生产严禁直接用主账号 AK，必须建 RAM 子用户或角色"]
  root -. "淘宝/支付宝 OAuth 授权登录" .-> life
  root -- "TOP 签名 / 钉钉 access_token / 支付宝 RSA2" --> biz
  root == "RAM AK/SK / STS Token / 百炼 API-Key" ==> ind
```

### 🔍 账号户籍与云盘配额四大铁律

- 【扫码能登阿里云 ≠ 凭证互通】你可以用支付宝、淘宝或钉钉 App 扫码一键登录阿里云控制台并自动完成实名认证，但阿里云的 `RAM AccessKey (AK/SK)` 绝对调不通淘宝开放平台、钉钉开放平台或高德地图 API！它们各自有独立的 Key。
- 【2025.11~2026 AI 品牌大统一：从此只有『千问』】阿里在 2025 年 11 月将原 C 端「通义 App」正式升级更名为「千问 App」(v5.0)，并在 2026 年初全面统一 AI 主品牌为「千问 (Qwen)」，解决以往用户分不清通义和千问的困惑；而开发者调用千问大模型 API 的唯一工业区正门是「阿里云百炼 (DashScope)」。
- 【个人云盘 vs 工业对象存储】生活区的「阿里云盘 / 夸克网盘」是面向 C 端用户的个人网盘（挂在个人手机号/88VIP 配额下，阿里云盘开放平台支持第三方 OAuth 挂载）；而工业区的「阿里云 OSS (Object Storage Service)」是面向开发者的海量对象存储 Bucket，两者计费与控制台完全分开。
- 【支付宝与阿里的企业边界】支付宝开放平台（`open.alipay.com`）在法律与股权主体上属于蚂蚁集团（Ant Group），虽然在小程序、移动支付和实名认证上与阿里系水乳交融，但拥有完全独立的商户号（PID/AppID）与公钥证书体系。

## 🗺️ 城市三区产品沙盘与开发者关联方式

### 🏠 生活区 (Consumer Life) — C端流量 · 娱乐 · 硬件 · 个人助手

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **淘宝 / 天猫 / 闲鱼 (消费电商矩阵)** | 中国最大综合电商零售平台与 C2C 闲置交易社区 | C 端统一使用淘宝账号登录，88VIP 会员打通跨应用权益。 | [`淘宝开放平台 (Taobao Open Platform, TOP)`](https://open.taobao.com) | 注意：普通个人开发者无法随便拉取淘宝用户订单！只有入驻「淘宝开放平台」成为认证商家自研或第三方 ISV 服务商（聚石塔安全合规要求），获取 `AppKey + AppSecret` 并经商家 OAuth 授权拿到 `SessionKey` 后，方可调用 TOP 接口。 | `TOP SDK (Java/PHP/Python/.NET) / 淘宝小程序开发者工具` | SSO 同号 · OAuth 2.0 · API Key · Console · 开发者认证 · 开放平台 |
| **千问 App (原通义 App, qianwen.com)** | 2025.11 正式由「通义」升级更名的阿里旗舰个人 AI 助手与全能 AI 生活入口 | 支持手机号、淘宝、支付宝、钉钉账号一键登录。 | [`C 端应用 (开发者调模型请走工业区「阿里云百炼」)`](https://www.qianwen.com) | 千问 App 面向普通用户完全免费开放聊天、文档精读、PPT 生成与智能体交互；开发者若需在自有代码里调用 Qwen3 / Qwen-Max 模型，必须前往阿里云百炼申请 DashScope API-Key。 | `转用工业区 DashScope SDK / OpenAI 兼容接口` | SSO 同号 |
| **高德地图 (Amap)** | 国民级导航出行生活服务与国内开发者使用最广的 LBS 地图底座 | C 端车机与收藏夹绑定高德/淘宝账号；开发者在独立的「高德开放平台」注册并完成个人或企业支付宝实名认证。 | [`高德开放平台控制台`](https://console.amap.com) | 在高德控制台创建应用后，按平台类型生成不同 Key：① `Web 服务 API Key`（后端 HTTP 地理编码/路径规划，配 IP 白名单）；② `Web 端 (JS API) Key`（必须同时配 `安全密钥 jscode` 或通过 Nginx 代理转发防盗刷）；③ Android/iOS SDK Key（绑定包名与 SHA1 签名）。 | `AMap JS API 2.0 / 高德定位与导航 SDK / 高德 MCP Server` | SSO 同号 · API Key · Console · CLI/SDK · 计费绑定 · 开发者认证 |
| **夸克 (Quark) & 阿里云盘 (aDrive)** | AI 搜索智能助手与两大主力个人云盘（88VIP 含夸克网盘 6TB 权益；阿里云盘主打不限速与开发者生态） | 存储容量直接挂载在用户个人的夸克账号或阿里云盘账号会员配额下。 | [`阿里云盘开放平台`](https://www.yuque.com/aliyundrive/zpfszx) | 夸克网盘主要面向 C 端生态封闭运行；而「阿里云盘」专门推出了官方开放平台：开发者申请 `client_id` 与 `client_secret` 后，可通过标准 OAuth 2.0 引导用户扫码授权，调用 `/adrive/v1.0/openFile/*` 接口帮用户做 NAS 挂载（如 AList）、影音播放或自动备份。 | `阿里云盘 OpenAPI (OAuth 2.0)` | SSO 同号 · OAuth 2.0 · 云盘存储 · Console · 开放平台 |
| **支付宝 (Alipay · 蚂蚁集团关联核心)** | 十亿级国民数字支付钱包、城市政务生活服务与小程序超级宿主 | 独立实名金融级支付宝账号（与淘宝号双向绑定）。 | [`支付宝开放平台`](https://open.alipay.com) | 接入支付宝登录、小程序或当面付/手机网站支付，需在 `open.alipay.com` 创建应用获 `APPID`；支付宝强制采用非对称加密：开发者本地生成「应用私钥 + 应用公钥」，把应用公钥上传换取「支付宝公钥」（涉及资金交易接口强制要求使用 **公钥证书模式** `.crt`），所有请求均进行 RSA2 或国密签名。 | `Alipay Easy SDK / Alipay Server SDK / 支付宝小程序 IDE` | SSO 同号 · OAuth 2.0 · 服务账号/IAM · Console · CLI/SDK · 计费绑定 · 开发者认证 · 开放平台 |
| **饿了么 / 优酷 / 大麦 / 飞猪** | 本地生活即时外卖、长视频流媒体、演出票务与在线旅游矩阵 | C 端全面打通淘宝与支付宝账号 SSO 及 88VIP 联合会员。 | [`饿了么商家开放平台 / 飞猪开放平台`](https://open-retail.ele.me) | 餐饮或连锁零售 ERP 对接饿了么接单打单，需入驻「饿了么零售/餐饮开放平台」，通过 OAuth 2.0 商家授权与 AppKey + Secret 签名接收订单推送 Webhook。 | `饿了么开放平台 SDK` | SSO 同号 · OAuth 2.0 · API Key · Console · 开放平台 |

### 🏢 商业区 (Business & Docs) — 办公云盘 · 协同组织 · 广告 · 电商支付

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **钉钉 (DingTalk)** | 中国市场份额领先的企业组织协同办公平台、低代码宜搭与 AI 助理工作台 | 员工个人用手机号登录，但办公数据、云盘（钉盘）与通讯录全部归属于「企业组织 (`CorpId`)」。 | [`钉钉开放平台开发者后台`](https://open-dev.dingtalk.com) | 开发企业内部自动化机器人、酷应用（群聊互动卡片）或 H5 微应用：在钉钉开发者后台切到目标企业组织 → 创建「企业内部应用」获取 `AppKey (Client ID)` 与 `AppSecret (Client Secret)` → 调用接口换取 `access_token` 即可读写经管理员授权的部门通讯录、考勤审批、钉盘文件与 AI 钉钉多维表。 | `dingtalk-stream SDK (免公网 IP 长连接收消息!) / 钉钉 CLI` | SSO 同号 · OAuth 2.0 · API Key · 云盘存储 · Console · CLI/SDK · 开放平台 |
| **千牛商家工作台 & 淘宝开放平台 (TOP / 聚石塔)** | 淘天集团百万电商卖家的商品、订单、客服（阿里旺旺）与仓储 ERP 协同中枢 | 绑定淘宝/天猫卖家店铺主账号及子账号分权体系。 | [`淘宝开放平台控制台`](https://open.taobao.com) | 第三方电商 SaaS（如打单软件、ERP）必须通过淘宝开放平台申请应用，并且涉及买家隐私敏感数据（收件人手机号/地址）的服务必须部署在阿里云「聚石塔（奇门网关 + 御城河安全日志）」专属云环境内，数据全程密文传输检索。 | `Taobao TOP SDK / 奇门 (Qimen) ERP 互通协议` | OAuth 2.0 · API Key · 服务账号/IAM · Console · 开发者认证 · 开放平台 |
| **1688 (国内源头批发) & Alibaba.com (阿里国际站)** | 全球最大内贸 B2B 供应链采销平台与跨境 B2B 外贸出海门户 | 拥有独立的 1688 企业会员号（可与淘宝/支付宝打通一键铺货）及国际站外贸企业账号。 | [`1688 开放平台 / 阿里国际站开放平台`](https://open.1688.com) | 跨境卖家做「1688 一键代发铺货到独立站/亚马逊」时，需在 `open.1688.com` 注册应用获取 `appKey` 与 `secKey`，走 OAuth 2.0 换取 `access_token` 调用跨境分销寻源与自动下单接口。 | `1688 OpenAPI SDK / Alibaba.com Open Platform SDK` | OAuth 2.0 · API Key · Console · 开放平台 |
| **阿里妈妈 (万相台无界版 / 淘宝联盟)** | 淘系电商全域 AI 广告投放引擎（直通车/引力魔方整合）与 CPS 淘客分销返佣平台 | 广告主侧绑定淘宝/天猫卖家号；推广者（淘客）侧使用淘宝账号实名入驻「淘宝联盟」。 | [`淘宝联盟开放平台 / 阿里妈妈营销中心`](https://pub.alimama.com) | 开发导购返利 App/机器人需在淘宝联盟后台申请推广位 `PID (mm_xxx_xxx_xxx)`，关联淘宝开放平台 `AppKey` 调用 `taobao.tbk.*`（淘宝客 API）查询隐藏优惠券与转链。 | `淘宝客 TOP SDK` | SSO 同号 · API Key · Console · 计费绑定 · 开放平台 |
| **菜鸟 (Cainiao 智慧物流) & 电子面单平台** | 覆盖全国与跨境电商的电子面单打印、智能分仓与裹裹物流追踪网络 | 商家与物流网点通过菜鸟电子面单系统关联店铺与快递公司配额。 | [`菜鸟开放平台`](https://open.cainiao.com) | 快递打单发货系统通过菜鸟开放平台 `logistic_provider_id` 与商家授权 Token 调用云打印电子面单接口，配合本地 `菜鸟打印组件` 实现毫秒级面单出纸。 | `菜鸟开放平台 SDK / 菜鸟云打印 WebSocket 组件` | OAuth 2.0 · API Key · Console · 开放平台 |
| **支付宝商家平台 & 芝麻信用 / 蚂蚁链** | 线下收钱码、线上收单分账、花呗分期、免押金租赁（芝麻信用）与企业级服务 | 必须使用完成企业营业执照核验的「支付宝企业账户（商户号 PID / MchID）」。 | [`支付宝商家中心 & 开放平台`](https://b.alipay.com) | 服务商（ISV）代特约商户开发收银或小程序时，在请求头或参数中额外传入 `app_auth_token` 即可一套代码代管成千上万家门店的收款与开票。 | `Alipay Server SDK (Java/Go/Python/Node/PHP)` | 服务账号/IAM · Console · 计费绑定 · 开发者认证 · 开放平台 |

### 🏭 工业区 (Cloud & Developer) — 公有云算力 · 大模型 API · IAM · 对象存储

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **阿里云百炼 (Bailian / DashScope 大模型服务平台)** | 阿里工业区唯一官方旗舰大模型与智能体开发底座：一站式调用千问 (Qwen3 / Qwen-Max / Qwen-VL)、万相 (Wan2.1) 及 DeepSeek 等模型 | 直接使用阿里云账号登录，费用从该阿里云账号余额或购买的百炼模型推理资源包（Token 包）中扣除。 | [`阿里云百炼控制台`](https://bailian.console.aliyun.com) | 原「灵积 (DashScope)」模型服务现已全面融合进「阿里云百炼」！支持两种鉴权：① 最常用的 `DashScope API-Key`（形如 `sk-xxx`，可直接填进任何兼容 OpenAI SDK 的客户端，BaseURL 设为 `https://dashscope.aliyuncs.com/compatible-mode/v1`）；② 企业多团队隔离可创建「百炼业务空间」并结合阿里云 RAM 子用户鉴权。 | `OpenAI 兼容 SDK / dashscope Python/Java SDK` | SSO 同号 · API Key · 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **阿里云 RAM (访问控制) & 资源目录 (Resource Directory)** | 阿里云工业区的最高身份与权限总闸：统管主账号、RAM 子用户、RAM 角色与多账号企业财务汇总 | 每一个阿里云主账号（Root Account，需企业或个人实名认证）下可免费创建无数个 RAM 子用户与 RAM 角色。 | [`阿里云 RAM 访问控制控制台`](https://ram.console.aliyun.com) | 阿里云安全铁律：主账号 AccessKey 具有全盘毁灭权限，严禁创建或使用！正确流程是：进 RAM 控制台 → 创建 RAM 用户（勾选编程访问生成 `AccessKey ID` 与 `AccessKey Secret`）→ 仅授予该子用户所需的最小权限策略（如 `AliyunOSSFullAccess` 或 `AliyunBailianFullAccess`）；或者使用 `STS (Security Token Service)` 签发临时凭证。 | `aliyun CLI / Alibaba Cloud V2.0 Darabonba SDK` | SSO 同号 · 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **阿里云计算 (ECS / ACK 容器服务 / 函数计算 FC)** | 中国市场份额第一的公有云弹性计算、托管 Kubernetes 与事件驱动 Serverless 引擎 | 实例资源归属于阿里云主账号（或资源组 Resource Group），按量付费或包年包月。 | [`阿里云控制台`](https://home.console.aliyun.com) | 在 ECS 实例或函数计算 FC 内部访问其他云资源时，强烈推荐绑定「实例 RAM 角色 (Instance RAM Role)」，代码通过内网元数据服务 `100.100.100.200` 自动轮转获取临时 STS Token，彻底实现代码零 AK/SK 部署。 | `aliyun CLI / Serverless Devs (s CLI) / Terraform alicloud` | 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **阿里云 OSS (对象存储) / PolarDB / MaxCompute** | 工业级海量对象存储（OSS Bucket）、云原生数据库与大数据数仓计算引擎 | 归属于阿里云账号，与个人 C 端的「阿里云盘 / 夸克网盘」在技术架构、接口与计费上完全隔离！ | [`阿里云 OSS 控制台`](https://oss.console.aliyun.com) | App 或前端网页直传文件到 OSS Bucket 时，绝不能把 RAM 子用户的长效 AK/SK 发给前端，必须由后端调用 `sts:AssumeRole` 生成 15~60 分钟有效的 STS 临时凭证或生成 Post Policy 签名给前端直传。 | `ossutil CLI / ali-oss (JS) / oss2 (Python)` | 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **魔搭社区 (ModelScope) & 通义灵码 (Lingma)** | 中国最大开源大模型社区（阿里版 Hugging Face）与基于千问代码大模型的 AI 编程智能体插件/IDE | 魔搭社区支持阿里云账号一键绑定登录并领取免费 GPU 算力 Notebook；通义灵码个人版用阿里云账号免费登录，企业版由管理员在阿里云控制台统一分配席位。 | [`魔搭社区 / 通义灵码控制台`](https://modelscope.cn) | 在魔搭社区使用 `modelscope` Python 库或 SDK Token 即可高速下载千问 (Qwen) 全系开源权重，亦提供免费限额的 ModelScope API-Inference 供开发者快速实验。 | `modelscope CLI & Python SDK / 通义灵码 IDE 插件` | SSO 同号 · API Key · CLI/SDK · 开放平台 |

## 🤖 同一套 AI 大模型如何横跨三区？

| 所在区域 | 代表产品 | 账号与计费隔离机制 |
| :--- | :--- | :--- |
| 🏠 生活区 AI | **千问 App (原通义 App) & 夸克 AI** | 2025.11~2026 阿里全面统一 AI 品牌为「千问」，C 端用户用淘宝/支付宝/手机号登录千问 App 或夸克，免费享受 AI 搜索、深度研究、生图生视频与个人网盘问答。 |
| 🏢 商业区 AI | **钉钉 AI 助理 & 淘天商家生意管家 AI** | 在钉钉组织内基于企业钉盘知识库与审批工作流一键创建企业 AI 助理；在千牛后台帮商家自动生成商品主图、视频与智能客服导购。 |
| 🏭 工业区 AI | **阿里云百炼 (DashScope) + 魔搭社区 + 通义灵码** | 开发者使用阿里云账号在「阿里云百炼」生成 DashScope API-Key (兼容 OpenAI SDK) 按 Token 调用 Qwen3 全家桶并编排 Agent；或从魔搭社区下载开源权重自部署。 |

## ⚠️ 开发者高频踩坑预警

- 拿着阿里云的 AK/SK 去调钉钉或高德地图：虽然同属阿里集团，但阿里云 (RAM AK/SK)、钉钉开放平台 (CorpId/AppKey)、淘宝开放平台 (TOP AppKey)、高德开放平台 (LBS Key)、支付宝开放平台 (APPID+RSA2) 是五套完全独立的凭证体系！
- 找不到旧教程里的『灵积 DashScope』或『通义 App』：C 端的通义 App 已在 2025 年 11 月更名为「千问 App」；工业区的灵积模型服务已整合进「阿里云百炼 (bailian.console.aliyun.com)」，但原有的 `dashscope` SDK 与 API-Key 完全兼容。
- 高德地图 JS API 前端裸奔不配安全密钥：高德 Web 端 JS API 2.0 强制要求配合 `安全密钥 (jscode)` 使用，且生产环境必须通过自建 Nginx 反向代理附加 jscode，不能直接把 jscode 明文写在前端 HTML 里。
- 把个人『阿里云盘』和企业『阿里云 OSS』当成一个东西：阿里云盘是 C 端个人网盘，而阿里云 OSS 是工业区按量计费对象存储，网站图床和业务附件存储必须用 OSS。

---

[← 上一篇：Meta (Facebook / Instagram / WhatsApp)](./meta.md) · [返回知识库目录](../README.md) · [下一篇：腾讯 (Tencent) →](./tencent.md)
