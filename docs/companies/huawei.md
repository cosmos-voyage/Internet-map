# 8. 华为 (Huawei)

> **中国巨头 · 深圳** · 「软硬芯云全栈纵深，HarmonyOS 5/6 纯血原生，华为账号与华为云账号全面打通」的硬核科技堡垒

[← 返回知识库总览](../README.md) · [查看十企横向对比 →](../comparison-matrix.md)

## 🏙️ 城市规划总览

华为是中国乃至全球极为罕见的「从底层芯片（鲲鹏/昇腾）、操作系统（HarmonyOS / openEuler）、数据库（GaussDB）、云计算（华为云）一直覆盖到手机/PC/智能汽车（鸿蒙智行）终端」的全栈重工城市。对开发者而言，2025-2026 年华为生态发生了两大里程碑式的巨变：第一，终端侧全面迈入 **HarmonyOS 5 / HarmonyOS 6（纯血鸿蒙 NEXT 架构）**，彻底剥离了 Android AOSP Linux 双框架，应用与「元服务（Atomic Service，鸿蒙原生免安装小程序）」全部使用 ArkTS 在 AppGallery Connect 上架，并深度绑定用户的「华为账号 (Account Kit)」与系统级 AI「小艺 Agent」；第二，账号侧实现了 **华为账号与华为云账号的深度授权互通**，一个实名认证主体即可横跨终端『华为开发者联盟』与云端『华为云 IAM & ModelArts Studio 大模型平台』。

| 维度 | 核心身份 / 载体 |
| :--- | :--- |
| 🏠 **居民个人户口 (C端主账号)** | 华为账号 (HUAWEI ID：通行鸿蒙手机/PC/平板/车机/云空间) |
| 🏢 **商户/企业组织执照 (B端租户)** | 华为开发者联盟企业认证主体 + 华为云企业组织 / WeLink 租户 |
| 🏭 **工业区云与权限中枢 (Cloud IAM)** | `华为云主账号 (可由华为账号一键授权登录) → IAM 子用户 / 委托 (AK/SK)` |
| 🤖 **2026 旗舰 AI 跨三区矩阵** | 小艺 (Celia) 系统 Agent / 盘古大模型 (Pangu) / 华为云 ModelArts Studio (MaaS) + 昇腾 CANN |

## 🪪 主体账号与三区鉴权拓扑图

```mermaid
flowchart LR
  root["🪪 根户籍/主体层: 华为账号 (HUAWEI ID) ⇄ 华为云账号\n终端消费者、鸿蒙应用开发者与公有云算力底座的统一实名身份锚点"]
  life["🏠 生活区身份 · 华为账号 + 华为云空间 (5GB~2TB+)\n绑定 HarmonyOS 手机/PC/手表/鸿蒙智行车机、华为云空间备份、华为钱包与华为应用市场"]
  biz["🏢 商业区中枢 · 华为开发者联盟 (AGC) & WeLink 企业号\nAppGallery Connect 统管鸿蒙 App 与元服务上架、IAP 内购结算与鲸鸿动能广告；企业内部协同用 WeLink"]
  ind["🏭 工业区锚点 · 华为云 IAM + ModelArts + 昇腾社区\n管理 ECS/OBS/GaussDB、ModelArts Studio (盘古/DeepSeek MaaS API) 与昇腾 NPU 算力"]
  root -. "Account Kit (华为账号一键登录 OAuth 2.0/OIDC)" .-> life
  root -- "AGC Connect API Client / WeLink OAuth" --> biz
  root == "IAM AK/SK / IAM Token / MaaS API Key" ==> ind
```

### 🔍 账号户籍与云盘配额四大铁律

- 【华为账号与华为云账号的关系】现在开发者用终端的「华为账号」即可直接登录 `huaweicloud.com`（华为云）和 `developer.huawei.com`（华为开发者联盟）。更方便的是，做鸿蒙开发者实名认证时支持「华为云授权认证」——如果你已经在华为云完成了企业/个人实名认证，可一键同步资质到鸿蒙开发者联盟！
- 【HarmonyOS 5/6 的『应用』与『元服务』同源开发】在纯血鸿蒙架构下，同一个 DevEco Studio 工程既可以编译为完整的鸿蒙原生 App (`.hap`/`.app`)，也可以编译为免安装、可加到桌面万能卡片或被小艺 AI 语音直接唤醒的轻量化小程序——**元服务 (Atomic Service)**，两者统一在 `AppGallery Connect (AGC)` 控制台管理 App ID 与签名证书。
- 【华为云空间 vs 华为云 OBS】千万别因为名字里都有「华为云」三个字就搞混！消费者手机设置里的「华为云空间 (HUAWEI Mobile Cloud)」是像 iCloud 一样的个人网盘（默认免费 5GB，通过鸿蒙 `Cloud Foundation Kit / Drive Kit` 存用户个人数据）；而工业区的「华为云对象存储服务 OBS (Object Storage Service)」是像 AWS S3 一样的企业级公有云 Bucket！
- 【软硬芯垂直整合：昇腾 (Ascend) 与 CANN】在华为工业区的最底层，不仅有云 API，还有国产 AI 算力底座——昇腾 NPU 芯片、异构计算架构 `CANN` 与开源深度学习框架 `MindSpore`，开发者在 `hiascend.com`（昇腾社区）同样使用华为账号登录获取固件、驱动与算子开发工具。

## 🗺️ 城市三区产品沙盘与开发者关联方式

### 🏠 生活区 (Consumer Life) — C端流量 · 娱乐 · 硬件 · 个人助手

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **HarmonyOS 5 / 6 终端 & 华为应用市场 (AppGallery)** | 覆盖手机、平板、鸿蒙 PC、穿戴手表、智慧屏与鸿蒙智行汽车的全场景分布式操作系统与官方应用商店 | 终端设备登录同一个「华为账号」即可触发分布式软总线（跨设备剪贴板、键鼠共享、应用接续）。 | [`华为开发者联盟 & AppGallery Connect (AGC)`](https://developer.huawei.com/consumer/cn/console) | 开发者必须用华为账号在 `developer.huawei.com` 完成实名认证（个人支持人脸识别/银行卡，企业支持对公打款或华为云授权认证，**入驻免年费！**）；在 AGC 后台创建 HarmonyOS 应用或元服务获取 `APP ID` 与 `Client ID`，配置 `.p12` 密钥库、`.csr` 与 `.cer` 数字证书及 `.p7b` Profile 描述文件进行严格签名。 | `DevEco Studio / ArkTS & ArkUI / ohpm 包管理器 / hdc CLI` | SSO 同号 · 服务账号/IAM · Console · CLI/SDK · 开发者认证 · 开放平台 |
| **Account Kit (华为账号一键登录服务) & 元服务** | 鸿蒙生态所有原生应用与元服务（免安装万能卡片小程序）的标配一键登录与手机号快速验证底座 | 直接调用当前鸿蒙设备已登录的系统级华为账号身份。 | [`AppGallery Connect (开发与服务 → Account Kit)`](https://developer.huawei.com/consumer/cn/sdk/account-kit) | 基于 OAuth 2.0 与 OIDC 标准：在 AGC 后台为应用开通 Account Kit 权限（申请获取手机号需完成企业开发者认证并勾选 `quickLoginMobilePhone` Scope），端侧使用 `@kit.AccountKit` 调起华为账号一键登录弹窗拿到 `Authorization Code` 传给后端换取用户的 `UnionID`（同一开发者主体下跨应用/元服务唯一）与 `OpenID`。 | `@kit.AccountKit (ArkTS) / 华为账号服务端 REST API` | SSO 同号 · OAuth 2.0 · Console · CLI/SDK · 开发者认证 · 开放平台 |
| **华为云空间 (HUAWEI Mobile Cloud)** | 系统级个人云盘（免费 5GB，付费最高 2TB+）：同步图库照片、联系人、备忘录与整机云备份 | 存储容量挂载在终端用户自己的个人华为账号配额下。 | [`AppGallery Connect (Cloud Foundation Kit)`](https://developer.huawei.com/consumer/cn/console) | 鸿蒙开发者若想将用户个人应用数据（如用户的私人日记、游戏存档）存入用户自己的华为云空间，使用 HarmonyOS 原生 `Cloud Foundation Kit` 或端云一体化（Cloud DB / Cloud Storage for AGC）；若存开发者自己的公共业务资源则用工业区华为云 OBS。 | `@kit.CloudFoundationKit (ArkTS)` | SSO 同号 · 云盘存储 · Console · CLI/SDK |
| **小艺 (Celia) 系统级 AI 助手 & 小艺智能体开放平台** | 常驻鸿蒙系统底部导航条的全局 AI 智能体：具备屏幕识屏理解、跨应用意图执行与元服务分发能力 | 绑定用户的华为账号；开发者使用华为开发者联盟账号入驻「小艺开放平台」。 | [`小艺开放平台 (HUAWEI AI Engine / Agent Platform)`](https://developer.huawei.com/consumer/cn/) | 两种核心接入方式：① 在鸿蒙 App/元服务代码中接入 `Intents Kit (意图框架)`，声明应用支持的业务意图（如点外卖、查快递），小艺就能在系统级主动调度你的服务；② 在小艺开放平台通过可视化工作流或插件 API 创建专属「小艺智能体」上架至小艺智能体广场。 | `@kit.IntentsKit / 小艺智能体插件 OpenAPI` | SSO 同号 · OAuth 2.0 · API Key · Console · 开放平台 |
| **华为钱包 (HUAWEI Wallet / Huawei Pay) & 运动健康** | 基于硬件安全芯片 (inSE) 的银行卡支付、交通卡、鸿蒙智行数字车钥匙与穿戴生命体征平台 | 数字钥匙与健康数据绑定个人华为账号与受信任穿戴/手机硬件。 | [`华为开发者联盟 (Wallet Kit / Health Kit)`](https://developer.huawei.com/consumer/cn/) | 接入数字车钥匙、门禁卡票券使用 `Wallet Kit`（需企业资质与证书加签）；读取华为手表/手环的步数、心率、睡眠数据则申请 `Health Service Kit`，经用户 OAuth 授权后按精细的运动健康数据类型 Scope 读取。 | `@kit.WalletKit / @kit.HealthServiceKit` | SSO 同号 · OAuth 2.0 · 服务账号/IAM · Console · 开发者认证 |
| **鸿蒙智行 (HIMA: 问界/智界/享界/尊界) 智能座舱生态** | 搭载 HarmonyOS 智能座舱的智能电动汽车生态，支持手机应用无缝流转上车与车机原生开发 | 车主在车机端登录个人华为账号，自动同步手机导航、华为音乐、视频与智能家居控制。 | [`华为开发者联盟 (HarmonyOS 车机开发专版)`](https://developer.huawei.com/consumer/cn/) | 遵循 HarmonyOS「一次开发，多端部署」架构：在 DevEco Studio 中为应用增加 `car` 设备形态适配，通过 AGC 统一签名分发至车载应用市场。 | `DevEco Studio Multi-device Previewer / ArkUI 响应式栅格` | SSO 同号 · Console · CLI/SDK · 开放平台 |

### 🏢 商业区 (Business & Docs) — 办公云盘 · 协同组织 · 广告 · 电商支付

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **AppGallery Connect (AGC) 商业化 & 应用内支付 (IAP Kit)** | 鸿蒙生态应用全生命周期运营中心：统管应用上架、云调试、崩溃分析、推送服务 (Push Kit) 与数字商品分账 | 企业开发者在华为开发者联盟后台开通「商户服务」，绑定对公银行账户与税务开票资质。 | [`AppGallery Connect 控制台`](https://developer.huawei.com/consumer/cn/service/josp/agc/index.html) | 端侧使用 `@kit.IAPKit` 拉起华为收银台；服务端自动化调用 AGC 接口（如上传构建包、发 Push 通知、校验订单签名）时，在 AGC 后台生成 `Connect API` 客户端凭证（`Client ID + Client Secret` 换取 Bearer Token）或项目级服务账号密钥。 | `@kit.IAPKit / @kit.PushKit / AGC Server REST API` | 服务账号/IAM · API Key · Console · CLI/SDK · 计费绑定 · 开发者认证 |
| **华为云 WeLink (智能工作平台) & 华为云会议** | 源自华为内部 20 万员工数字化办公实践的政企协同通讯、音视频会议与移动办公宿主平台 | 企业开通 WeLink 租户（分配独立 `Tenant ID`），可与企业内部 AD/LDAP 或华为云账号单点登录。 | [`华为云 WeLink 开放平台`](https://open.welink.huaweicloud.com) | 在 WeLink 开放平台创建「企业自建应用」或「We码小程序」，获取 `client_id` 与 `client_secret`，调用接口换取 `access_token` 即可对接企业通讯录、考勤审批、云空间网盘与智能群聊机器人。 | `WeLink OpenAPI SDK / We码开发者工具` | SSO 同号 · OAuth 2.0 · API Key · 云盘存储 · Console · 开放平台 |
| **鲸鸿动能 (Petal Ads，原华为广告平台 HUAWEI Ads)** | 覆盖全球超 7 亿华为终端设备、应用市场、浏览器与第三方媒体流量的商业广告投放与变现平台 | 使用完成企业实名认证的华为账号开通广告主账户或媒体流量主变现账户。 | [`鲸鸿动能广告主后台 & 媒体服务平台`](https://ads.huawei.com) | 鸿蒙应用开发者接入 `@kit.AdsKit` 即可在 App/元服务内展示开屏、激励视频广告变现；广告主或代理商自动化投放则通过鲸鸿动能 `Marketing API` (OAuth 2.0 `client_id + client_secret`) 批量管创编与拉取转化报表。 | `@kit.AdsKit / Petal Ads Marketing API` | SSO 同号 · OAuth 2.0 · Console · 计费绑定 |
| **华为云云商店 (KooGallery)** | 面向政企客户的 B2B 企业软件、SaaS、大模型行业解决方案与联营商品采购交易平台 | 买家与卖家（伙伴 ISV）均使用华为云实名企业账号交易，账单统一并入客户华为云账户。 | [`华为云云商店卖家中心`](https://console.huaweicloud.com/marketplace) | ISV 软件商上架 SaaS 商品时，需实现华为云商店的「SaaS 生产接口规范」，使用平台分配的加密 Key 对华为云发起的「新购、续费、过期释放」回调通知进行 HMAC-SHA256 验签并自动为客户开通租户。 | `KooGallery SaaS Provisioning Webhook` | SSO 同号 · API Key · Console · 计费绑定 · 开放平台 |
| **华为企业业务 (ICT 网络 / eSight / 乾坤云管理网络)** | 全球园区交换机、Wi-Fi 7、光网络、存储设备与数字化园区智能运维管理平台 | 使用华为企业业务账号（Uniportal 统一身份）管理设备维保合同、License 激活与云管网络。 | [`华为乾坤云平台 / Huawei Enterprise Support`](https://e.huawei.com) | 园区网络自动化运维通过华为 iMaster NCE / 乾坤云提供的北向 RESTful OpenAPI（基于北向 API 账号或 Token）实现 SDN 网络编排与故障订阅。 | `iMaster NCE Northbound REST API / NETCONF YANG` | SSO 同号 · 服务账号/IAM · Console |

### 🏭 工业区 (Cloud & Developer) — 公有云算力 · 大模型 API · IAM · 对象存储

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **华为云大模型开发平台 ModelArts Studio (MaaS) & 盘古大模型** | 华为云一站式大模型即服务 (MaaS) 工业底座：支持自研盘古大模型 (Pangu) 以及满血 DeepSeek、Qwen 等主流模型的训推、微调与 Agent 构建 | 运行在华为云账号体系下，支持免费领取体验 Token 额度或购买 Token Plan / 专属昇腾算力单元计费。 | [`华为云 ModelArts Studio (MaaS) 控制台`](https://console.huaweicloud.com/modelarts) | 针对开发者最关心的调用方式，ModelArts Studio (MaaS) 提供极简的 **OpenAI 兼容接口**：只需在 ModelArts Studio 控制台「API Key 管理」中创建一把 `MaaS API Key`，即可直接用标准 OpenAI Python/JS SDK 请求华为云 MaaS 端点；而传统的模型训练与底层算力编排则使用华为云 IAM 的 `AK/SK` 鉴权。 | `OpenAI 兼容 SDK / ModelArts Python SDK / KooCLI` | SSO 同号 · API Key · 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **华为云统一身份认证服务 IAM & 企业中心** | 华为云工业区的最高权限闸门：统管主账号、IAM 子用户、用户组、委托（Agency）与多账号企业组织 | 每个华为云主账号下可创建多个 IAM 子用户；注意华为云资源按「区域级项目 (Project ID，对应具体 Region 如 `cn-north-4`)」与「企业项目 (Enterprise Project)」双重维度做隔离。 | [`华为云 IAM 统一身份认证控制台`](https://console.huaweicloud.com/iam) | 两种核心 programmatic 鉴权：① **AK/SK 签名鉴权**（在 IAM「我的凭证 → 访问密钥」生成 Access Key ID 与 Secret Access Key，用于 SDK 自动签名，每个用户最多创建 2 对有效 AK/SK）；② **IAM Token 鉴权**（调用 `/v3/auth/tokens` 换取 24 小时有效的 `X-Subject-Token`）。跨云服务授权（如让 ECS 免密读写 OBS）则创建「云服务委托 (Agency)」。 | `华为云 KooCLI (hcloud) / huaweicloud-sdk-*` | SSO 同号 · 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **华为云弹性计算 (ECS / CCE 云容器引擎 / FunctionGraph) & GaussDB** | 基于鲲鹏/x86 双擎的云计算、云原生 Kubernetes、Serverless 函数与金融级分布式数据库 GaussDB | 资源挂载在指定 Region 的 Project ID 下，由华为云费用中心统一结算。 | [`华为云管理控制台`](https://console.huaweicloud.com) | 调用华为云各产品 SDK 时，除了传入 IAM 子用户的 `AK/SK`，通常还需指定目标区域的 `Region` 与对应的 `Project ID`（可在 IAM「我的凭证 → API 凭证」页面一键复制各区域的 Project ID）。 | `hcloud CLI / Terraform huaweicloud provider / GaussDB JDBC` | 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **华为云对象存储服务 OBS (Object Storage Service)** | 工业级 EB 级海量云存储 Bucket，服务于应用静态资源、大数据湖与 AI 训练集存储 | 归属于华为云账号，与手机端的「华为云空间」个人网盘完全独立。 | [`华为云 OBS 控制台 & OBS Browser+`](https://console.huaweicloud.com/obs) | 通过 IAM 策略或桶策略（Bucket Policy）控制读写权限；客户端直传使用 IAM 临时安全凭证（STS Token）或后端签发的预签名 URL（Presigned URL）。提供跨平台图形化工具 `OBS Browser+` 与命令行 `obsutil`。 | `obsutil CLI / esdk-obs-python / esdk-obs-nodejs` | 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **昇腾 AI 计算底座 (Ascend CANN / MindSpore) & 开源生态 (OpenHarmony / openEuler)** | 国产算力与基础软件根技术：昇腾 NPU 异构计算架构 CANN、全场景 AI 框架 MindSpore 及两大捐赠给开放原子开源基金会的根社区 | 昇腾社区 (`hiascend.com`) 与华为云 CodeArts 软件开发生产线均统一使用华为账号登录。 | [`昇腾社区 (HiAscend) & 华为云 CodeArts`](https://www.hiascend.com) | 开发者在昇腾 NPU 服务器或华为云昇腾云服务上使用 `AscendCL` / `PyTorch Ascend Adapter (torch_npu)` / `MindSpore` 进行大模型训练与 vLLM/MindIE 高性能推理部署。 | `CANN Toolkit / MindSpore / MindIE / DevEco Device Tool` | SSO 同号 · CLI/SDK · 开放平台 |

## 🤖 同一套 AI 大模型如何横跨三区？

| 所在区域 | 代表产品 | 账号与计费隔离机制 |
| :--- | :--- | :--- |
| 🏠 生活区 AI | **小艺 (Celia) 系统级 AI Agent & 小艺 App** | 内置于 HarmonyOS 5/6 系统底层，绑定个人华为账号，支持托拽给小艺识屏办事、文档总结与唤醒各类鸿蒙元服务。 |
| 🏢 商业区 AI | **小艺智能体开放平台 & 政企行业盘古助手** | 开发者与商家在小艺开放平台构建领域智能体接入鸿蒙亿级终端分发；企业内部在 WeLink 与政务、矿山、气象、制造场景落地行业大模型助手。 |
| 🏭 工业区 AI | **华为云 ModelArts Studio (MaaS) + 盘古大模型 + 昇腾 CANN** | 开发者在华为云 ModelArts Studio 生成 MaaS API Key 调用盘古或满血 DeepSeek/Qwen 模型，或基于底层昇腾 NPU + CANN + MindIE 部署私有化大模型算力集群。 |

## ⚠️ 开发者高频踩坑预警

- 把旧版『兼容安卓 APK』思路带入 HarmonyOS 5/6 原生开发：HarmonyOS 5 / 6 (HarmonyOS NEXT) 已彻底移除 Android AOSP 运行时，不再直接运行 `.apk` 文件！开发鸿蒙原生应用或元服务必须使用 DevEco Studio + ArkTS 语言（或适配了鸿蒙原生的 Flutter/React Native/Unity 分支）编译为 `.hap` / `.app`。
- 混淆『华为开发者联盟 (AGC)』与『华为云控制台』：上架鸿蒙手机 App/元服务、接华为账号一键登录 (Account Kit)、接华为内购 (IAP) 去的是 **华为开发者联盟 (`developer.huawei.com`)**；而买云服务器 ECS、存对象存储 OBS、调盘古/MaaS 大模型 API 去的是 **华为云 (`huaweicloud.com`)**（虽然两边可以用同一个华为账号登录！）。
- 调华为云 API 时漏填 `Project ID`：华为云大部分云资源是按区域（Region，如华北-北京四 `cn-north-4`）划分 Project ID 的。如果在 IAM「我的凭证」里抄错了其他区域的 Project ID，接口会直接返回找不到资源或鉴权失败。
- 把手机端『华为云空间』当成应用后端对象存储：华为云空间是终端用户的 5GB 个人同步盘；应用自身的静态文件、音视频与业务数据必须存工业区的华为云 `OBS`。

---

[← 上一篇：腾讯 (Tencent)](./tencent.md) · [返回知识库目录](../README.md) · [下一篇：字节跳动 (ByteDance) →](./bytedance.md)
