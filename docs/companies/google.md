# 1. Google (Alphabet)

> **国际巨头 · 美国** · 「一号通天下，万物皆归 GCP Project」的教科书级单点通行城市

[← 返回知识库总览](../README.md) · [查看十企横向对比 →](../comparison-matrix.md)

## 🏙️ 城市规划总览

Google 是全球互联网中「账号大一统」做得最彻底的模范城市：你手里的那张个人 Google Account (@gmail.com) 既是逛 YouTube、刷 Android 的居民身份证，也是领 15GB Google Drive 云盘的商户卡，还能一秒免注册直接推开 Google Cloud Console 工业区大门。但开发者最容易迷路的地方在于：无论你是调商业区的 Google Docs API、生活区的 YouTube Data API，还是在 AI Studio 里拿一把看似独立的 Gemini API Key，底层统统被强制锚定在一个工业区的「Google Cloud Project（云项目）」上。

| 维度 | 核心身份 / 载体 |
| :--- | :--- |
| 🏠 **居民个人户口 (C端主账号)** | Google Account (@gmail.com) |
| 🏢 **商户/企业组织执照 (B端租户)** | Google Workspace / Cloud Identity (域名租户) |
| 🏭 **工业区云与权限中枢 (Cloud IAM)** | `GCP Organization → Folder → Project + Service Account` |
| 🤖 **2026 旗舰 AI 跨三区矩阵** | Gemini App / Workspace Gemini / AI Studio & Gemini Enterprise Agent Platform |

## 🪪 主体账号与三区鉴权拓扑图

```mermaid
flowchart LR
  root["🪪 根户籍/主体层: Google Account / Cloud Identity\n全生态唯一自然人/企业员工通行证 (SSO)"]
  life["🏠 生活区身份 · 个人 Google 户口\n直接绑定 YouTube 频道、Play 商店、Android 设备备份与 Gemini App"]
  biz["🏢 商业区身份 · Google One / Workspace 租户\n挂载 15GB~2TB+ 共享云盘配额 (Gmail+Drive+Photos) 及广告/商家账户"]
  ind["🏭 工业区锚点 · Google Cloud Project (项目)\n一切 API 开关、配额、OAuth 客户端、Service Account 与 Billing 计费的真正容器"]
  root -. "Google Sign-In (OIDC)" .-> life
  root -- "OAuth 2.0 User Scopes" --> biz
  root == "IAM Role / Service Account / ADC" ==> ind
```

### 🔍 账号户籍与云盘配额四大铁律

- 【一号通吃】同一个 @gmail.com 无需二次注册即可直接登录 console.cloud.google.com 成为 GCP 项目 Owner。
- 【云盘双轨制】Google Drive (15GB 免费) 挂在「个人账号」下，开发者通过 OAuth 2.0 读写的是用户自己的网盘；而工业区的 Cloud Storage (GCS Bucket) 挂在「GCP Project」下，按 GB/流量向项目 Billing Account 扣费。
- 【万法归宗于 Project】哪怕你只写一个读取自己 Google Sheets 表格的小脚本，也必须先在 GCP Console 创建一个 Project，在里面勾选启用 Google Sheets API，并生成 OAuth Client 或 Service Account。
- 【AI Studio 的隐藏项目】在 aistudio.google.com 一键生成的 Gemini Developer API Key，后台其实自动为你创建或绑定了一个 GCP Project；一旦升级付费（Pay-as-you-go），靠的就是给这个底层 GCP Project 绑上 Cloud Billing Account。

## 🗺️ 城市三区产品沙盘与开发者关联方式

### 🏠 生活区 (Consumer Life) — C端流量 · 娱乐 · 硬件 · 个人助手

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **YouTube & YouTube Music** | 全球最大视频内容社区与创作者分发平台 | 频道归属于 Google Account（或挂在账号下的 Brand Account 品牌账号）。 | [`Google Cloud Console (API & Services)`](https://console.cloud.google.com/apis/library/youtube.googleapis.com) | 读取公开视频用 GCP Project API Key；代用户发视频/管评论必须走 OAuth 2.0 (Scope: youtube.upload / youtube.force-ssl)。 | `googleapis (Node/Python) / YouTube Data API v3` | SSO 同号 · OAuth 2.0 · API Key · Console |
| **Google Search / Maps / Earth** | 全球核心搜索入口与地理空间地图基础设施 | C 端搜索历史与地图收藏夹绑定个人 Google Account；开发者调用地图 SDK 则强制绑定 GCP 计费项目。 | [`Google Maps Platform (GCP Console)`](https://console.cloud.google.com/google/maps-apis/) | 必须在 GCP Project 绑定有效信用卡 Billing Account 后生成 Maps API Key（强烈建议限制 HTTP Referrer 或 Android/iOS 包名签名）。 | `Maps JavaScript API / Places API / Routes API` | SSO 同号 · API Key · Console · 计费绑定 |
| **Android & Google Play Store** | 移动操作系统生态与全球应用分发商店 | 用户侧用 Google Account 同步设备与内购；开发者侧需用 Google Account 额外注册并支付 $25 开通 Play Console 开发者户口。 | [`Google Play Console`](https://play.google.com/console) | 支付 $25 一次性注册费 + 开发者身份实名核验（个人需满 20 人封闭测试 14 天，组织需 D-U-N-S 邓白氏编码）；自动化发版用 GCP Service Account 绑定 Play Developer API。 | `Android Studio / Play Billing Library / Google Play Developer API` | SSO 同号 · 服务账号/IAM · Console · 开发者认证 |
| **Google Photos (相册)** | AI 云端相册管理与跨设备影像自动备份 | 相册容量与 Gmail、Google Drive 共同消耗个人 Google Account 的 15GB 免费（或 Google One 付费）云存储池。 | [`Google Cloud Console (Photos APIs)`](https://developers.google.com/photos) | 通过 GCP Project 配置 OAuth 2.0 Client，使用 Google Photos Picker API（2025+ 安全架构，用户主动选图授权）或 Library API（仅管本应用上传的媒体）。 | `Google Photos Picker API / REST` | SSO 同号 · OAuth 2.0 · 云盘存储 · Console |
| **Gemini App (gemini.google.com)** | 面向消费者的全模态个人 AI 助手与 Deep Research 入口 | 直接关联个人 Google Account 或 Google One AI Premium 会员订阅。 | [`仅 C 端交互 (开发者请转工业区 AI Studio)`](https://gemini.google.com) | 重要避坑：购买 C 端 Gemini Advanced 会员【不包含】任何开发者 API 调用额度！开发者必须在 Google AI Studio 或 GCP 申请 API Key。 | `无直接 C 端 API（转用 google-genai SDK）` | SSO 同号 · 计费绑定 |
| **Chrome & Chrome Web Store** | 全球市占率第一浏览器与扩展插件生态 | 书签、密码钥匙串通过 Google Account 云同步；发布插件需在 Chrome Web Store Developer Dashboard 交 $5 注册费。 | [`Chrome Web Store Developer Dashboard`](https://chrome.google.com/webstore/devconsole) | 使用 Google Account 缴纳 $5 开通开发者权限，CI/CD 自动发布扩展可通过 GCP OAuth 2.0 调用 Chrome Web Store Publish API。 | `Manifest V3 Extensions API / WebStore API` | SSO 同号 · OAuth 2.0 · 开发者认证 · 开放平台 |

### 🏢 商业区 (Business & Docs) — 办公云盘 · 协同组织 · 广告 · 电商支付

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Google Drive (云端硬盘)** | 个人与企业团队核心云盘存储与文件协同底座 | 个人版挂载于 Google Account (15GB 共享配额)；企业版挂载于 Google Workspace 组织租户 (Shared Drives 团队盘)。 | [`Google Cloud Console (Drive API)`](https://console.cloud.google.com/apis/library/drive.googleapis.com) | 两种截然不同的接入：① OAuth 2.0 (Scope: drive.file) 读写登录用户自己的网盘；② Service Account (服务账号) 读写机械硬盘，需把目标文件夹主动「共享」给服务账号邮箱（如 bot@proj.iam.gserviceaccount.com）或开启 Workspace 域范围委派。 | `Google Drive API v3 / Google Picker API` | SSO 同号 · OAuth 2.0 · 服务账号/IAM · 云盘存储 · Console |
| **Google Docs / Sheets / Slides** | 实时协同在线文档、电子表格与演示文稿 | 文件实体存储在 Google Drive 中，占用文件所有者（Owner）账号的 Drive 存储配额。 | [`GCP Console & Google Apps Script`](https://script.google.com) | ① 外部后端调用：在 GCP Project 启用 Sheets/Docs API，用 OAuth 2.0 或 Service Account 读写单元格；② 内部自动化：直接在文档内打开 Apps Script 编写 JS，天然继承当前登录账号权限。 | `Google Sheets API v4 / Apps Script (clasp CLI)` | SSO 同号 · OAuth 2.0 · 服务账号/IAM · 云盘存储 · CLI/SDK |
| **Gmail & Google Calendar** | 全球电子邮箱标准与日程事件调度中心 | 个人 @gmail.com 或企业 Workspace 自定义域名邮箱，邮件附件同样计入账号 15GB 共享云存储。 | [`Google Cloud Console (Gmail/Calendar API)`](https://console.cloud.google.com/apis/library/gmail.googleapis.com) | 由于属于高敏感数据（Restricted Scopes），若用 OAuth 2.0 申请读取外部用户邮件（gmail.readonly），应用上线前必须通过 Google 官方 CASA 安全审计；若仅发信或读自己邮箱则无需外部审计。 | `Gmail API / Google Calendar API` | SSO 同号 · OAuth 2.0 · 服务账号/IAM · 云盘存储 |
| **Google Workspace Admin & Marketplace** | 企业组织身份治理、员工目录与办公插件市场 | 独立于个人 Gmail，以企业域名（如 @company.com）建立顶层 Workspace / Cloud Identity 组织户口。 | [`Google Admin Console`](https://admin.google.com) | 企业管理员可在 Security → API Controls 中为 GCP Service Account 配置「域范围委派 (Domain-Wide Delegation)」，允许后端服务免弹窗静默代管全公司员工的日历与网盘。 | `Admin SDK Directory API / Workspace Add-ons` | SSO 同号 · OAuth 2.0 · 服务账号/IAM · 开放平台 |
| **Google Ads / AdSense / AdMob** | 搜索与展示广告投放引擎、网站/App 流量变现平台 | 使用 Google Account 登录，但内部拥有独立的 Ads Customer ID (XXX-XXX-XXXX) 与广告结算账单。 | [`Google Ads / AdMob Console`](https://ads.google.com) | programmatic 自动化投放需两部分凭证叠加：① 在 Ads Manager 经理账号后台申请专属 Developer Token；② 在 GCP Project 配置 OAuth 2.0 获取广告主账号授权。 | `Google Ads API (gRPC/REST) / Google Mobile Ads SDK` | SSO 同号 · OAuth 2.0 · API Key · 计费绑定 |
| **Google Analytics 4 & Merchant Center** | Web/App 全链路增长分析与电商商品 Feed 中台 | 通过 Google Account 授权管理 Account → Property (媒体资源) 层级。 | [`Google Analytics / Merchant Center`](https://analytics.google.com) | 前端埋点通过 Measurement ID (G-XXXXXXX) 上报；后端拉取报表则把 GCP Service Account 邮箱添加为 GA4 Property 的 Viewer 用户，直接调 Google Analytics Data API。 | `gtag.js / GA4 Data API / Merchant API` | SSO 同号 · OAuth 2.0 · 服务账号/IAM · Console |

### 🏭 工业区 (Cloud & Developer) — 公有云算力 · 大模型 API · IAM · 对象存储

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Google AI Studio (Gemini Developer API)** | 面向个人开发者与敏捷团队的 Gemini 模型极速实验室与 API 入口 | 用 Google Account 直登，但每个 API Key 在底层都强制关联一个 Google Cloud Project。 | [`Google AI Studio`](https://aistudio.google.com) | 一键生成 Gemini API Key（支持免费层 Free Tier 与绑定 Cloud Billing 后的 Pay-as-you-go 付费层）。只需一套 google-genai SDK 即可无缝切换到企业级平台。 | `google-genai SDK (Python/JS/Go) / REST API` | SSO 同号 · API Key · Console · CLI/SDK · 计费绑定 |
| **Gemini Enterprise Agent Platform (原 Vertex AI)** | 2026 全面升级的企业级大模型、Agent Studio、Model Garden 与 MLOps 工业底座 | 严格运行在 GCP Organization → Project 体系内，受企业 IAM 角色、VPC Service Controls 与 Cloud Billing 管控。 | [`Google Cloud Console (Gemini Platform / Vertex AI)`](https://console.cloud.google.com/vertex-ai) | 2026 年 4 月 Cloud Next 大会起，Vertex AI 正式整合更名为 Gemini Enterprise Agent Platform。生产环境推荐使用 GCP IAM Service Account 或 Application Default Credentials (ADC) 鉴权，亦支持受限 Cloud API Key。 | `google-genai SDK (vertexai=True) / gcloud ai` | SSO 同号 · 服务账号/IAM · API Key · Console · CLI/SDK · 计费绑定 |
| **Google Cloud Compute (GCE / GKE / Cloud Run)** | 虚拟机、Kubernetes 容器编排与 Serverless 容器托管 | 资源实例全部归属于具体的 GCP Project，通过项目绑定的 Cloud Billing Account 结算。 | [`Google Cloud Console`](https://console.cloud.google.com) | 容器或 VM 内部直接通过元数据服务器自动获取绑定的运行时 Service Account Token（免密钥文件）；外部部署通过 gcloud CLI 或 Workload Identity Federation (联合身份，如 GitHub Actions 免 Key 部署)。 | `gcloud CLI / Terraform google provider` | SSO 同号 · 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **Cloud Storage (GCS) & BigQuery** | 工业级无限容量对象存储 Bucket 与 Serverless EB 级数据仓库 | 归属于 GCP Project，与个人 Google Drive 的 15GB 配额完全没有任何关系！ | [`GCP Console (Storage / BigQuery)`](https://console.cloud.google.com/storage) | 通过 IAM Role（如 roles/storage.objectAdmin 或 roles/bigquery.jobUser）授权给 Service Account 或员工账号；客户端直传使用 V4 Signed URL。 | `gcloud storage / bq CLI / @google-cloud/storage` | 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **Cloud IAM & Google Identity Platform** | 工业区权限中枢、服务账号管理与 CIAM 客户身份认证服务 | 统管「谁 (Principal)」对「哪个资源 (Project/Bucket)」拥有「什么角色 (Role)」。 | [`GCP IAM & Admin Console`](https://console.cloud.google.com/iam-admin) | 管理 User、Group、Service Account（形如 name@project-id.iam.gserviceaccount.com）及 OAuth 2.0 同意屏幕（OAuth Consent Screen）。 | `gcloud iam / Google Auth Library` | SSO 同号 · OAuth 2.0 · 服务账号/IAM · Console · CLI/SDK |
| **Firebase & Project IDX / Firebase Studio** | 移动/Web 全栈 BaaS 后端（Auth、Firestore、FCM 推送）与云端开发环境 | 每一个 Firebase Project 本质上就是一个开启了 Firebase 扩展视图的 GCP Project（两者 Project ID 完全相同）。 | [`Firebase Console`](https://console.firebase.google.com) | 客户端使用 Firebase 配置对象（含公开 Web API Key，靠 Firestore Security Rules 和 App Check 防刷）；服务端使用 Firebase Admin SDK (底层就是 GCP Service Account)。 | `firebase-tools CLI / Firebase JS/Android/iOS SDK` | SSO 同号 · 服务账号/IAM · API Key · Console · CLI/SDK |

## 🤖 同一套 AI 大模型如何横跨三区？

| 所在区域 | 代表产品 | 账号与计费隔离机制 |
| :--- | :--- | :--- |
| 🏠 生活区 AI | **Gemini App / Android AI** | C 端用户通过 Google Account 免费或订阅 Google One AI Premium ($19.99/月) 使用网页/手机端 Gemini 与 NotebookLM，配额仅供人机聊天交互。 |
| 🏢 商业区 AI | **Gemini for Google Workspace** | 内嵌在 Gmail、Docs、Sheets、Drive 侧边栏的办公 AI，按企业 Workspace 账号席位授权，可安全检索当前账号有权限的企业云盘文档。 |
| 🏭 工业区 AI | **AI Studio & Gemini Enterprise Agent Platform** | 开发者通过 Google AI Studio (API Key) 快速原型开发，或通过 GCP Gemini Enterprise Agent Platform (原 Vertex AI，IAM + Agent Studio) 进行企业级多智能体编排与按 Token 计费调用。 |

## ⚠️ 开发者高频踩坑预警

- 把 Google Drive 当成应用图床：Drive API 有严格的每用户速率限制且文件归属个人 15GB 配额；App 的业务图片/文件必须用工业区的 Cloud Storage (GCS Bucket)。
- 以为开了 Google One AI 会员就能调 Gemini API：C 端 Google One 会员与工业区 Cloud Billing 计费账户完全独立，API 付费必须在 GCP / AI Studio 绑信用卡。
- Service Account 建了文件夹自己却看不见：Service Account 是一个没有界面的虚拟机器人邮箱，它在 Drive API 里创建的文件默认在它自己的虚拟空间里，必须显式调 permissions.create 把文件共享给你自己的 @gmail.com 才能在网页端看到。
- Vertex AI 改名迷向：2026 年 4 月 Google Cloud Next 已将 Vertex AI 整体演进更名为 Gemini Enterprise Agent Platform，但现有代码中的 vertexai SDK 端点与 IAM 角色依然完全向后兼容。

---

[返回知识库目录](../README.md) · [下一篇：Microsoft (微软) →](./microsoft.md)
