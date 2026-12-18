# 10. 百度 (Baidu)

> **中国巨头 · 北京** · 「百度账号直通全城，百度网盘/地图国民基建，文心 5.0 + 千帆大模型 + 萝卜快跑全栈 AI」的搜索与自动驾驶先驱

[← 返回知识库总览](../README.md) · [查看十企横向对比 →](../comparison-matrix.md)

## 🏙️ 城市规划总览

百度的城市结构在国内大厂里属于「账号统一性最高」的一派——颇有几分中国版 Google 的味道。你手里那张用来登百度贴吧和存 2TB 资料的个人「百度账号」，不仅能通行生活区的百度 App、文心助手（文小言）、百度网盘和百度地图，还能直接免注册登录商业区的百度营销后台，以及工业区的「百度智能云控制台 & 百度千帆大模型平台」和「百度地图开放平台」！作为最早All in AI 的中国巨头，百度在工业区构建了从底层自研 AI 芯片（昆仑芯）、深度学习框架（飞桨 PaddlePaddle）、2.4 万亿参数的原生全模态大模型（2026 文心大模型 5.0 及文心闪电/文心一镜）到应用层智能体平台（千帆）的四层架构。

| 维度 | 核心身份 / 载体 |
| :--- | :--- |
| 🏠 **居民个人户口 (C端主账号)** | 百度账号 (Baidu Account：通行百度App/百度网盘/贴吧/文库/文心) |
| 🏢 **商户/企业组织执照 (B端租户)** | 百度营销推广企业号 + 百度智能云企业主账号 / 如流企业协同 |
| 🏭 **工业区云与权限中枢 (Cloud IAM)** | `百度智能云主账号 → IAM 子用户 / 角色 (AK/SK) + 千帆大模型 API Key (Bearer)` |
| 🤖 **2026 旗舰 AI 跨三区矩阵** | 文心 App (文小言) / 百度文库 AI / 百度智能云千帆 (文心 5.0) + 文心快码 Comate + 飞桨 |

## 🪪 主体账号与三区鉴权拓扑图

```mermaid
flowchart LR
  root["🪪 根户籍/主体层: 百度账号 (Baidu Passport)\n全生态通用根户口（个人百度号可直接实名升级为百度智能云主账号与各开放平台开发者）"]
  life["🏠 生活区身份 · 个人百度号 + 百度网盘配额 (2TB+)\n绑定百度搜索、文心助手 (文小言)、百度网盘个人存储空间、百度地图、百度贴吧与小度音响"]
  biz["🏢 商业区入口 · 百度网盘开放平台 ∥ 百度营销 ∥ 智能小程序\n第三方 NAS/App 经 OAuth 读写用户自己的百度网盘；商家投搜索广告用百度营销 API；做小程序入驻百度搜索"]
  ind["🏭 工业区锚点 · 百度智能云 (IAM) + 千帆大模型 + 地图 AK\n云主账号下设 IAM 子用户，统一管理云服务器 BCC、对象存储 BOS、千帆大模型平台与飞桨星河社区"]
  root -. "百度 OAuth 2.0 / 百度网盘授权" .-> life
  root -- "网盘 OAuth Token / 百度营销 Token" --> biz
  root == "千帆 Bearer API Key / 云 IAM AK-SK / 地图 AK" ==> ind
```

### 🔍 账号户籍与云盘配额四大铁律

- 【一号直通，但『网盘』与『云对象存储 BOS』严格二分】这是百度生态最经典的对照：生活区/商业区的 **百度网盘 (`pan.baidu.com`)** 是国内体量最大的个人云盘（免费数百 GB 至超级会员 5TB+），开发者通过 **百度网盘开放平台 (`pan.baidu.com/union`)** 用 OAuth 2.0 读写的是「终端用户自己的网盘空间」；而工业区的 **百度智能云对象存储 BOS (`cloud.baidu.com/product/bos.html`)** 则是面向开发者的公有云 Bucket，按 GB 与流量扣开发者的云账户余额！
- 【C 端『文心一言 / 文小言 / 文心 App』演进与工业区『百度千帆』】在 C 端生活区，百度的个人 AI 助手经历了「文心一言 → 文小言 / 文心 App (`wenxin.baidu.com`)」的品牌演进；但在工业区，开发者调用文心大模型（含 2026 年 1 月发布的 2.4 万亿参数原生全模态 **文心 5.0** 以及 2026 年 11 月百度世界大会发布的 **文心闪电深度思考模型 / 文心一镜**）的唯一企业级平台始终是 **百度智能云千帆大模型平台 (Qianfan)**！
- 【千帆 V1 (AK/SK 换 Token) → 千帆 V2 (OpenAI 兼容 Bearer API Key)】老百度云开发者一定记得早期调文心一言 API 必须先拿 `API Key + Secret Key` 请求一次 `oauth/2.0/token` 换取 30 天有效的 `access_token`。如今百度千帆已全面升级为 **千帆 V2 (OpenAI 兼容接口)**：只需在百度智能云 IAM 安全认证页面生成一把 `千帆 Bearer API Key (bce-v3/ALTAK-...)`，即可直接用标准 OpenAI SDK 调用 `https://qianfan.baidubce.com/v2`！
- 【百度地图开放平台 (`lbsyun.baidu.com`) 的独立配额】虽然用同一个百度账号登录，但申请百度地图 SDK / Web 服务接口去的是独立的 `lbsyun.baidu.com` 控制台，生成的凭证叫 **地图应用 AK (`Access Key`)**（搭配 `SK` 做 sn 签名校验），与百度智能云的云资源 AK/SK 不是同一把钥匙。

## 🗺️ 城市三区产品沙盘与开发者关联方式

### 🏠 生活区 (Consumer Life) — C端流量 · 娱乐 · 硬件 · 个人助手

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **百度 App / 百度搜索 / 百度贴吧 / 百度百科** | 中文互联网核心搜索引擎门户、兴趣图文社区与知识图谱矩阵 | 统一使用个人「百度账号 (Baidu Passport)」单点登录。 | [`百度搜索资源平台 (站长平台) & 百度智能小程序平台`](https://ziyuan.baidu.com) | 网站开发者在 `ziyuan.baidu.com` 验证域名所有权并使用普通收录 API Token 主动推送 URL 供百度搜索与 AI 检索；移动应用开发者则在 `smartprogram.baidu.com` 开发「百度智能小程序」直接挂载在百度搜索自然结果流中获客。 | `百度开发者工具 (Swan IDE) / 百度搜索推送 API` | SSO 同号 · API Key · Console · CLI/SDK · 开放平台 |
| **文心 App / 文小言 (wenxin.baidu.com)** | 百度旗舰 C 端全能 AI 搜索与个人智能助手（覆盖手机 App、macOS/Windows 桌面端与网页端） | 直接使用个人百度账号登录，历史对话与记忆跨端同步。 | [`文心智能体平台 (AgentBuilder，原灵境矩阵)`](https://agents.baidu.com) | 如果希望你做的智能体直接出现在用户的「百度搜索结果页首屏」与「文心 App」里获取免费搜索流量，应使用百度账号登录 `agents.baidu.com`（文心智能体平台）零代码或低代码创建智能体；若在自有软件中调模型 API 则去工业区「百度智能云千帆」。 | `文心智能体平台插件协议 / 千帆 AppBuilder SDK` | SSO 同号 · Console · 开放平台 |
| **百度网盘 (Baidu Netdisk)** | 中国用户规模最大的个人云存储网盘（超 10 亿用户，支持相册备份、AI 视频听记与跨端同步） | 文件直接存放在用户个人的百度账号网盘容量配额下（普通用户免费空间至 SVIP 超级会员 5TB~30TB）。 | [`百度网盘开放平台`](https://pan.baidu.com/union/home) | 国内极少数真正向个人与企业开发者全面开放读写 API 的国民级个人网盘！在 `pan.baidu.com/union` 实名注册开发者并创建应用获取 `AppKey`、`SecretKey`，通过标准 OAuth 2.0（支持授权码模式与适合电视/NAS/路由器的 `设备码模式 Device Code`）获取用户授权后，即可调用 `xpan` API 读写该用户百度网盘内的 `/apps/<你的应用名>/` 专属目录（申请高级权限后可读写全盘）！ | `百度网盘 xpan REST API / 开源 bypy & alist 集成` | SSO 同号 · OAuth 2.0 · 云盘存储 · Console · 开发者认证 · 开放平台 |
| **百度地图 (Baidu Maps)** | 国民级智能语音导航、北斗车道级定位与打车出行服务 | C 端收藏夹与足迹绑定个人百度账号；开发者使用同一个百度账号登录「百度地图开放平台」并完成个人/企业认证（注册为「百度开发者」免费获赠商用/实验配额）。 | [`百度地图开放平台控制台`](https://lbsyun.baidu.com/apiconsole/key) | 在 `lbsyun.baidu.com` 创建应用并按调用端选择类型：① `服务端 AK`（支持 IP 白名单或 `sn 签名校验`，调用地理编码、路线规划及百度地图 MCP Server）；② `浏览器端 AK`（配置 Referer 白名单，用于 WebGL 3D 地图渲染）；③ `Android/iOS SDK AK`（绑定 PackageName 与签名 SHA1 / Bundle Identifier）。 | `Baidu Map JSAPI GL / 百度定位 SDK / 百度地图 MCP Server` | SSO 同号 · API Key · Console · CLI/SDK · 计费绑定 · 开发者认证 |
| **小度智能硬件 (DuerOS) & 爱奇艺 (iQIYI · 百度控股)** | 中国市场出货量领先的智能音箱/闺蜜机/学习机生态与长视频流媒体平台 | 小度设备直接绑定个人百度账号；爱奇艺拥有独立会员账号（支持百度账号联合登录）。 | [`小度开放平台 (DuerOS)`](https://dueros.baidu.com/dbp) | 智能家居硬件厂商或技能开发者在小度开放平台通过 OAuth 2.0 账号连接（Account Linking）对接自家云端设备控制接口，实现「小度小度，打开空调」。 | `DuerOS Bot SDK / 小度智能家居控制协议` | SSO 同号 · OAuth 2.0 · Console · 开放平台 |
| **萝卜快跑 (Apollo Go) 自动驾驶出行** | 全球最大规模商业化运营的 L4 级无人驾驶网约车出行服务平台 | C 端乘客使用百度账号（在萝卜快跑 App、微信小程序或百度地图内）一键呼叫无人车。 | [`Apollo 开放平台 (面向自动驾驶研发者)`](https://apollo.auto) | C 端乘车为封闭运营服务；面向自动驾驶工程师与高校车队，百度在工业区开源了全球知名的 `Apollo 自动驾驶开放平台` 与云端仿真训练工具链。 | `Baidu Apollo Open Source Framework (Cyber RT)` | SSO 同号 · CLI/SDK · 开放平台 |

### 🏢 商业区 (Business & Docs) — 办公云盘 · 协同组织 · 广告 · 电商支付

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **百度文库 & 百度网盘企业版 / 橙篇 AI** | 超十亿专业文档知识库、AI 全自动 PPT/长文研报生成工作台与企业团队云盘 | 个人版挂载在百度账号与文库 VIP 下；企业网盘挂载在企业认证主体配额下。 | [`百度网盘企业版控制台 / 文档开放能力`](https://pan.baidu.com/disk/enterprise) | 企业或教育机构可通过百度智能云或网盘开放平台接入文档在线预览、企业网盘大文件极速分发与 AI 文档生成接口。 | `百度网盘开放平台企业接口` | SSO 同号 · OAuth 2.0 · 云盘存储 · 计费绑定 |
| **百度营销 (原百度凤巢 / 商业推广) & 百家号** | 中国核心搜索竞价广告、信息流广告与 AI 商家智能体（商家 Bot 自动接单获客）平台 | 注意：百度营销商业推广账号（广告主号）体系与普通个人百度通行证在后台是分库管理的，必须完成严格的企业营业执照、行业资质与对公验证。 | [`百度营销开发者中心 (Marketing API)`](https://dev2.baidu.com) | 广告主或 SEM 代运营工具在 `dev2.baidu.com` 申请开发者权限，通过 OAuth 2.0 获取广告主授权的 `accessToken`，调用百度商业服务市场 Marketing API 自动化管关键词出价、创意投放与线索回传 (oCPC)。 | `Baidu Marketing API SDK (Java/Python/PHP)` | OAuth 2.0 · API Key · Console · 计费绑定 · 开发者认证 |
| **如流 (Infoflow) —— 百度新一代 AI 办公协同平台** | 融合企业即时通讯、知识库管理、音视频会议与 AI 智能工作助手的企业协同套件 | 员工账号归属于如流企业租户组织，可与企业内部 SSO 单点登录打通。 | [`如流开放平台`](https://infoflow.baidu.com) | 支持通过群机器人 Webhook 快速推送研发告警与构建通知，或创建企业内部应用通过 OAuth 2.0 对接企业 OA 审批流。 | `如流机器人 Webhook / 如流 OpenAPI` | SSO 同号 · OAuth 2.0 · API Key · Console · 开放平台 |
| **百度百聘 / 爱采购 (B2B) / 柠檬爱美等垂直行业平台** | 嵌入百度搜索生态的招聘、工业品 B2B 采销与本地行业线索撮合平台 | 绑定百度企业认证账号或爱采购会员商户号。 | [`百度爱采购商家后台 & 百度商业开发者中心`](https://b2b.baidu.com) | B2B 行业软件服务商通过爱采购开放 API 帮助工厂批量同步工业品商品库至百度搜索结果卡。 | `百度爱采购接入 API` | OAuth 2.0 · API Key · Console · 计费绑定 |

### 🏭 工业区 (Cloud & Developer) — 公有云算力 · 大模型 API · IAM · 对象存储

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **百度智能云千帆大模型平台 (Qianfan：文心 5.0 / 文心闪电 / AgentBuilder)** | 百度工业区 AI 核心引擎：托管 2026 原生全模态旗舰「文心大模型 5.0 (ERNIE 5.0)」、文心闪电深度思考模型、文心一镜及 DeepSeek/Llama 等百余款国内外模型，已承载超 130 万企业智能体 | 使用百度账号直登百度智能云并完成实名认证，费用从百度智能云账户余额或千帆模型推理资源包扣除。 | [`百度智能云千帆大模型平台控制台`](https://console.bce.baidu.com/qianfan/overview) | 强烈推荐使用 **千帆 V2 (OpenAI 兼容模式)**：进入百度智能云控制台右上角「安全认证 → API Key」创建一把 `千帆 API Key`（格式如 `bce-v3/ALTAK-...`），直接将标准 OpenAI Python/JS SDK 的 `base_url` 设为 `https://qianfan.baidubce.com/v2`、`api_key` 填入该 Key 即可丝滑调用 `ernie-5.0` 或 `ernie-4.5-turbo`！若使用千帆 AppBuilder 构建 RAG 知识库与工作流智能体，亦可生成 AppBuilder 专属密钥通过 `appbuilder-sdk` 调用。 | `OpenAI 兼容 SDK / qianfan Python SDK / appbuilder-sdk` | SSO 同号 · API Key · 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **百度智能云多层次身份认证 IAM & 基础云 (BCC / CCE / CFC / BOS)** | 百度公有云基础设施：云服务器（BCC）、容器引擎（CCE）、函数计算（CFC）与对象存储（BOS） | 个人百度账号实名后即为百度智能云「主账号」；企业可在 IAM 访问控制下创建多个「子用户 (IAM User)」与「角色 (Role)」。 | [`百度智能云管理控制台 & IAM 访问控制`](https://console.bce.baidu.com/iam) | 管理云基础设施或对象存储 BOS 时，在安全认证中创建主账号或 IAM 子用户的 `Access Key (AK)` 与 `Secret Key (SK)`，所有请求使用百度云 `bce-auth-v1` 算法签名；注意再次区分：**BOS 是工业区对象存储 Bucket，与个人百度网盘完全无关**。 | `bcecmd CLI / bce-python-sdk / bce-sdk-js` | SSO 同号 · 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **百度 AI 开放平台 (ai.baidu.com：语音 / 文字识别 OCR / 人脸 / 翻译)** | 国内开发者普及率极高的传统传统 AI 原子能力工厂：高精度通用/票据 OCR、语音识别合成、人脸核身与百度翻译 API | 直接用百度账号登录 `ai.baidu.com`，底层已与百度智能云控制台全面融合。 | [`百度智能云文字识别 OCR / 语音技术控制台`](https://console.bce.baidu.com/ai) | 调用 OCR 或语音等传统 AI 接口时，在控制台创建应用获取该应用的 `API Key` 与 `Secret Key`，向 `https://aip.baidubce.com/oauth/2.0/token` 换取 30 天有效的 `access_token` 后拼在 URL 参数中请求（或直接使用百度云统一 IAM Bearer API Key / AK-SK 调用）。注：**百度翻译开放平台 (`fanyi-api.baidu.com`)** 拥有独立的 `APP ID + 密钥` 签名体系。 | `baidu-aip Python/Java/Node SDK` | SSO 同号 · API Key · 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **飞桨 (PaddlePaddle) & 星河社区 (AI Studio) / 文心快码 (Comate)** | 中国首个自主研发开源深度学习框架（含 PaddleOCR / PaddleNLP 工业套件）、免费算力学习社区与 AI 编程助手（文心快码 Comate） | 飞桨星河社区 (`aistudio.baidu.com`) 与文心快码 (`comate.baidu.com`) 均直接使用百度账号一键登录。 | [`飞桨星河社区 & 文心快码 Comate 官网`](https://aistudio.baidu.com) | 全球闻名的 `PaddleOCR` 可完全离线开源免费部署在开发者自己的服务器上（零 API 费用）；文心快码 Comate 提供独立 AI IDE 及 VS Code / JetBrains 插件，个人开发者用百度账号免费登录使用代码补全与 Agent 编程。 | `paddlepaddle / paddleocr CLI / 文心快码 Comate 插件` | SSO 同号 · CLI/SDK · 开放平台 |
| **昆仑芯 (Kunlunxin AI 加速芯片) & 百舸 AI 异构计算平台** | 百度自研云端通用 AI 算力芯片（昆仑芯 P800 等）与万卡级大模型算力集群调度底座（百舸） | 作为底层算力实例通过百度智能云账号在「百舸 AI 异构计算平台」或 GPU/XPU 云服务器中开通。 | [`百度智能云百舸控制台`](https://cloud.baidu.com/product/baige.html) | 对上层飞桨与 PyTorch 开发者透明兼容，通过百度智能云 IAM 权限与 Kubernetes (CCE) 集群凭证统一纳管调度。 | `XPU Runtime SDK / 百度百舸训练推理加速套件` | 服务账号/IAM · Console · CLI/SDK · 计费绑定 |

## 🤖 同一套 AI 大模型如何横跨三区？

| 所在区域 | 代表产品 | 账号与计费隔离机制 |
| :--- | :--- | :--- |
| 🏠 生活区 AI | **文心 App (文小言) & 百度搜索 AI 伴侣 / 网盘 AI 助理** | C 端用户通过个人百度账号在文心 App (`wenxin.baidu.com`)、百度搜索与百度网盘内免费或按会员使用多模态问答、视频听记与文档总结。 |
| 🏢 商业区 AI | **文心智能体平台 (搜索分发) / 百度文库橙篇 AI / 商家智能体** | 内容创作者与企业在 `agents.baidu.com` 零代码构建智能体，直接挂进百度搜索自然流量中获客；办公用户用百度文库 AI 一键生成百页研报与 PPT。 |
| 🏭 工业区 AI | **百度智能云千帆 (文心 5.0 / 文心闪电) + 文心快码 Comate + 飞桨** | 开发者在百度智能云千帆控制台生成兼容 OpenAI 的 Bearer API Key 调用 2.4 万亿参数的文心 5.0 及行业模型，用文心快码 Comate 写代码，用开源 PaddleOCR/飞桨本地部署。 |

## ⚠️ 开发者高频踩坑预警

- 还在写旧版『先拿 AK/SK 换 30 天 access_token』的千帆 V1 胶水代码：百度千帆 V2 早已全面支持 OpenAI 兼容协议！现在只需在百度智能云「安全认证 → API Key」生成一个 `bce-v3/ALTAK-...` 格式的 Bearer API Key，直接用标准 OpenAI SDK 请求 `https://qianfan.baidubce.com/v2` 即可。
- 把『百度地图 AK』、『百度翻译 APPID』和『百度智能云 IAM AK/SK』混用：虽然都用同一个百度账号登录，但地图 (`lbsyun.baidu.com`)、翻译 (`fanyi-api.baidu.com`)、网盘 (`pan.baidu.com/union`) 与百度智能云 (`console.bce.baidu.com`) 各自颁发独立的密钥，不能串门。
- 用百度网盘开放平台做网站公共图床：百度网盘开放平台 (xpan API) 设计初衷是让用户授权读写「用户自己的个人网盘」（文件默认保存在 `/apps/应用名/` 下且直链有防盗链与有效期限制）；网站/App 的公共静态资源与图片存储必须使用工业区的 **百度智能云对象存储 BOS**。
- 百度网盘设备码模式与授权码模式选错：如果你开发的是跑在 Linux 服务器、NAS、路由器或智能电视上的无浏览器应用（如 AList 挂载百度网盘），OAuth 2.0 必须选用「设备码模式 (Device Code Flow)」让用户手机扫码授权，而不能用普通网页回调模式。

---

[← 上一篇：字节跳动 (ByteDance)](./bytedance.md) · [返回知识库目录](../README.md)
