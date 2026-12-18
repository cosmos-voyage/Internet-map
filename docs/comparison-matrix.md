# 十大巨头横向对比总表、控制台字典与 2025–2026 更名对照

[← 返回知识库总览](./README.md) · [查看方法论与 10 种关联机制 →](./methodology.md)

## 一、 十大巨头「主体户口 · 个人云盘 vs 工业对象存储 · AI 底座」横向总表

> **关键区分**：商业区「个人/协同云盘」占用用户自己或企业租户配额（走 OAuth）；工业区「对象存储 Bucket」占用开发者云账户按量账单（走 IAM）。

| 互联网大企 | 🏠 居民个人主账号 (C端户口) | 🏢 商业区企业/商户租户 | ☁️ 商业区个人/协同云盘 | 🗄️ 工业区云对象存储 | 🔐 工业区权限中枢 | 🤖 2026 跨三区 AI 矩阵 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [**Google (Alphabet)**](./companies/google.md) | Google Account (@gmail.com) | Google Workspace / Cloud Identity (域名租户) | Google Drive (15GB 挂个人号，走 Drive OAuth API) | Cloud Storage GCS Bucket (挂 GCP Project，走 IAM) | `GCP Organization → Folder → Project + Service Account` | Gemini App / Workspace Gemini / AI Studio & Gemini Enterprise Agent Platform |
| [**Microsoft (微软)**](./companies/microsoft.md) | Microsoft Account (MSA: Outlook/Xbox/个人 Windows) | Microsoft Entra ID (原 Azure AD 组织租户 Tenant) | OneDrive 个人版 5GB / 企业版 1TB (统一走 Microsoft Graph API) | Azure Blob Storage (挂 Azure 订阅，走 Entra RBAC / SAS) | `Entra Tenant → Management Group → Azure Subscription → Resource Group` | Copilot App / M365 Copilot / GitHub Copilot / Microsoft Foundry |
| [**Amazon (亚马逊)**](./companies/amazon.md) | Amazon Customer Account (amazon.com 购物/Prime/Kindle) | Amazon Seller Central (卖家) / Amazon Ads / AWS Organization | Amazon Photos (Amazon Drive 网盘已停服，无通用个人网盘 API) | Amazon S3 Bucket (挂 AWS 账号，走 IAM Role + SigV4) | `AWS Account Root User → IAM User/Role + AWS Builder ID (个人开发者)` | Alexa+ / Amazon Q Business / Amazon Bedrock (Nova & Claude) + Kiro IDE |
| [**Apple (苹果)**](./companies/apple.md) | Apple Account (原 Apple ID，全系硬件与 iCloud 唯一钥匙) | Apple Business Manager (ABM) / Managed Apple Account | iCloud Drive (5GB~12TB 挂 Apple Account，App 仅可读写自身 CloudKit 容器) | CloudKit Public DB (随 App 免费配额，无通用出租公有云对象存储) | `Apple Developer Team ID + App Store Connect API Key (.p8)` | Apple Intelligence (Siri) / Foundation Models Framework (端侧 Swift API) / Xcode AI |
| [**Meta (Facebook / Instagram / WhatsApp)**](./companies/meta.md) | Meta Accounts Center (打通 Facebook / Instagram / Threads / Meta 账号) | Meta Business Portfolio (原 Business Manager 商务管理平台资产包) | 无个人网盘（核心资产为 Social Graph 社交与商业图谱） | 无公有云对象存储（通过 Graph API 输出社交/WhatsApp 消息流） | `Meta for Developers App ID + System User Access Token + Meta Model API Key` | Meta AI App / Advantage+ AI 广告 / Llama 4 + Muse Spark (dev.meta.ai) |
| [**阿里巴巴 (Alibaba & 蚂蚁生态)**](./companies/alibaba.md) | 淘宝账号 (打通天猫/闲鱼/88VIP) + 支付宝账号 (蚂蚁集团) | 钉钉企业组织 (CorpId) + 淘宝/天猫千牛商家号 + 1688 商户 | 阿里云盘 (开放平台 OAuth) / 夸克网盘 / 钉盘 (挂钉钉组织 CorpId) | 阿里云对象存储 OSS (挂阿里云账号，走 RAM 子用户 AK/SK + STS) | `阿里云主账号 (Alibaba Cloud Account) → 资源目录 → RAM 子用户 / RAM 角色` | 千问 App (原通义 App) / 夸克 AI / 钉钉 AI 助理 / 阿里云百炼 (DashScope) & 通义灵码 |
| [**腾讯 (Tencent)**](./companies/tencent.md) | 微信号 (WeChat ID) & QQ 号 (双社交根户口) | 企业微信组织 (CorpID) + 微信公众平台主体 + 微信支付商户号 (MchID) | 腾讯微云 (C端封闭) / 企业微信微盘 & 腾讯文档 (走企微 CorpID API) | 腾讯云对象存储 COS (Bucket 带 -APPID 后缀，走 CAM SecretId/Key) | `腾讯云主账号 (UIN/AppID) → CAM 访问管理子用户 / 角色 (SecretId / SecretKey)` | 腾讯元宝 App / 腾讯元器 (公众号·小程序智能体) / 腾讯云混元大模型 & ADP 智能体平台 & CodeBuddy |
| [**华为 (Huawei)**](./companies/huawei.md) | 华为账号 (HUAWEI ID：通行鸿蒙手机/PC/平板/车机/云空间) | 华为开发者联盟企业认证主体 + 华为云企业组织 / WeLink 租户 | 华为云空间 (5GB+ 挂华为账号，走鸿蒙 Cloud Foundation Kit) | 华为云对象存储 OBS (挂华为云账号 + Region Project ID，走 IAM AK/SK) | `华为云主账号 (可由华为账号一键授权登录) → IAM 子用户 / 委托 (AK/SK)` | 小艺 (Celia) 系统 Agent / 盘古大模型 (Pangu) / 华为云 ModelArts Studio (MaaS) + 昇腾 CANN |
| [**字节跳动 (ByteDance)**](./companies/bytedance.md) | 抖音账号 (打通今日头条/西瓜/懂车帝/剪映/汽水音乐) + 豆包账号 | 飞书企业租户 (TenantKey) + 抖店商家号 + 巨量引擎广告户 | 飞书云盘 & 飞书多维表格 Base (挂飞书企业租户，走 tenant_access_token) | 火山引擎对象存储 TOS (挂火山引擎主账号，走 IAM 子用户 AK/SK) | `火山引擎主账号 (Account ID) → IAM 访问控制子用户 / 角色 (AK/SK) + 火山方舟 API Key` | 豆包 App / 飞书智能伙伴 & 多维表格 AI / 扣子 Coze / 火山方舟 (豆包大模型 2.0) + Trae IDE |
| [**百度 (Baidu)**](./companies/baidu.md) | 百度账号 (Baidu Account：通行百度App/百度网盘/贴吧/文库/文心) | 百度营销推广企业号 + 百度智能云企业主账号 / 如流企业协同 | 百度网盘 (2TB+ 挂个人百度号，走百度网盘开放平台 xpan OAuth API) | 百度智能云对象存储 BOS (挂百度智能云账号，走 IAM AK/SK) | `百度智能云主账号 → IAM 子用户 / 角色 (AK/SK) + 千帆大模型 API Key (Bearer)` | 文心 App (文小言) / 百度文库 AI / 百度智能云千帆 (文心 5.0) + 文心快码 Comate + 飞桨 |

## 二、 2025–2026 各大厂高频产品更名与架构演进对照表

| 所属大厂 | 旧教程常见名称 (历史曾用名) | 2026 最新官方正式名称 | 变更时间节点 | 对开发者的实际影响与向后兼容性 |
| :--- | :--- | :--- | :--- | :--- |
| **Google** | ~~Vertex AI (企业级 AI 平台)~~ | **Gemini Enterprise Agent Platform (含 Agent Studio)** | `2026.04 (Cloud Next 26)` | Google Cloud 控制台导航与文档全面更名为 Gemini Enterprise Agent Platform，强化企业多智能体编排；但现有代码中的 `vertexai` SDK 与 API 端点完全向后兼容，无需改代码。 |
| **Microsoft** | ~~Azure AI Studio → Azure AI Foundry & Azure AI Search~~ | **Microsoft Foundry (ai.azure.com) & Foundry IQ** | `2025.11 ~ 2026` | 微软将 AI 平台从 Azure AI Studio 改名 Azure AI Foundry 后，于 2025 年底至 2026 年再次升级为「Microsoft Foundry」，检索服务亦在 Foundry 体系内称为「Foundry IQ」；原 `ai.azure.com` 网址与 SDK 保持兼容。 |
| **Microsoft** | ~~Azure Active Directory (Azure AD)~~ | **Microsoft Entra ID (entra.microsoft.com)** | `2023.07 ~ 2026 全面完成` | 所有身份认证、App Registration、Tenant ID 与 Service Principal 统一归入 Microsoft Entra 管理中心，MSAL 库与 OAuth 端点 (`login.microsoftonline.com`) 不变。 |
| **Amazon** | ~~CodeWhisperer → Amazon Q Developer (单一插件)~~ | **Kiro IDE (kiro.dev) + Amazon Q Developer + Bedrock AgentCore** | `2025.06 ~ 2026` | AWS 推出基于 Bedrock (Claude 4.x + Amazon Nova) 的独立 Spec 驱动型 AI 编程 IDE「Kiro (含 Kiro CLI)」，个人开发者无需注册 AWS 云账号，直接用免费 `AWS Builder ID` 即可登录 Kiro 与 Q Developer。 |
| **Apple** | ~~Apple ID + 纯云端第三方 LLM API 接入~~ | **Apple Account + Foundation Models Framework (端侧原生 Swift API)** | `2024.09 ~ 2026 (WWDC25/26)` | Apple ID 全面更名为「Apple Account」；iOS 26 / macOS 推出原生 `FoundationModels` Swift 框架，开发者可零 Token 费用直接调用设备本地 Apple Intelligence 核心大模型。 |
| **Meta** | ~~仅提供开源 Llama 权重下载 + Instagram Basic Display API~~ | **Meta Model API (dev.meta.ai: Muse Spark / Llama 4) + Muse Code** | `2025.04 ~ 2026.10` | Meta 上线官方托管大模型接口 `dev.meta.ai` (`https://api.meta.ai/v1`) 提供 `muse-wonder-1.0` 与 Llama 4 API 及 `Muse Code` 工具；同时彻底废弃个人版 IG Basic Display API，强制要求 IG 专业号授权。 |
| **阿里巴巴** | ~~通义 App / 通义千问 + 灵积 (DashScope) 独立控制台~~ | **千问 App (v5.0+) + 阿里云百炼 (bailian.console.aliyun.com)** | `2025.11 ~ 2026.02` | 阿里统一 AI 品牌为「千问 (Qwen)」，C 端通义 App 正式改名「千问 App」；开发者侧原「灵积 DashScope」完全并入「阿里云百炼」控制台，使用兼容 OpenAI 的 DashScope API-Key 调用。 |
| **腾讯** | ~~腾讯云早期的独立模型 API & 视频号小店~~ | **腾讯元宝 (C端) / 腾讯元器 (创作者) / 腾讯云 ADP & CodeBuddy + 微信小店** | `2025 ~ 2026.06` | AI 分为 C 端「元宝」、微信生态免代码智能体「元器 (`yuanqi.tencent.com`)」、工业区「腾讯云智能体开发平台 ADP / TokenHub」与编程 IDE「CodeBuddy」；视频号小店全面升级为全域「微信小店」。 |
| **华为** | ~~兼容安卓双框架鸿蒙 + 华为广告 (HUAWEI Ads)~~ | **HarmonyOS 5 / 6 纯血原生架构 + 鲸鸿动能 (Petal Ads) + ModelArts Studio (MaaS)** | `2025 ~ 2026` | HarmonyOS 5/6 彻底移除 Android AOSP 运行时，仅支持基于 ArkTS 的鸿蒙原生应用与元服务（在 AppGallery Connect 统一管理）；华为账号与华为云账号打通实名授权；大模型集中在 ModelArts Studio 提供 OpenAI 兼容接口。 |
| **字节跳动** | ~~云雀大模型 + 早期独立 Coze 免费调用~~ | **豆包大模型 2.0 (火山方舟 Ark) + 扣子 Coze 火山账号打通 + Trae IDE** | `2025 ~ 2026.04` | 模型全面定名「豆包大模型」（含 `doubao-seed-2.0-code`），在工业区「火山方舟」提供 OpenAI 兼容 API 与 Coding Plan；扣子 (`coze.cn`) 商业计费打通火山引擎账号；推出爆款 AI 编程 IDE「Trae」。 |
| **百度** | ~~文心一言 App + 千帆 V1 (AK/SK 换 30天 access_token)~~ | **文心 App (文小言) + 文心大模型 5.0 (百度千帆 V2 OpenAI 兼容 Bearer Key)** | `2025 ~ 2026.11` | C 端升级为文心 App / 文小言；2026.01 发布 2.4 万亿参数原生全模态「文心 5.0」，2026.11 发布「文心闪电/文心一镜」；千帆 V2 全面采用 `bce-v3/ALTAK-...` Bearer API Key 兼容 OpenAI SDK，告别繁琐的换 Token 流程。 |

## 三、 开发者高频 Console 控制台与 CLI/SDK 速查字典（共 164 项）

### Google (Alphabet)（[完整档案](./companies/google.md)）

| 所属功能区 | 生态产品名称 | 开发者控制台 (Console) | 官方入口 URL | 核心 CLI / SDK 工具链 | 关联机制 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 🏠 生活区 | **YouTube & YouTube Music** | `Google Cloud Console (API & Services)` | https://console.cloud.google.com/apis/library/youtube.googleapis.com | `googleapis (Node/Python) / YouTube Data API v3` | SSO 同号 / OAuth 2.0 / API Key / Console |
| 🏠 生活区 | **Google Search / Maps / Earth** | `Google Maps Platform (GCP Console)` | https://console.cloud.google.com/google/maps-apis/ | `Maps JavaScript API / Places API / Routes API` | SSO 同号 / API Key / Console / 计费绑定 |
| 🏠 生活区 | **Android & Google Play Store** | `Google Play Console` | https://play.google.com/console | `Android Studio / Play Billing Library / Google Play Developer API` | SSO 同号 / 服务账号/IAM / Console / 开发者认证 |
| 🏠 生活区 | **Google Photos (相册)** | `Google Cloud Console (Photos APIs)` | https://developers.google.com/photos | `Google Photos Picker API / REST` | SSO 同号 / OAuth 2.0 / 云盘存储 / Console |
| 🏠 生活区 | **Gemini App (gemini.google.com)** | `仅 C 端交互 (开发者请转工业区 AI Studio)` | https://gemini.google.com | `无直接 C 端 API（转用 google-genai SDK）` | SSO 同号 / 计费绑定 |
| 🏠 生活区 | **Chrome & Chrome Web Store** | `Chrome Web Store Developer Dashboard` | https://chrome.google.com/webstore/devconsole | `Manifest V3 Extensions API / WebStore API` | SSO 同号 / OAuth 2.0 / 开发者认证 / 开放平台 |
| 🏢 商业区 | **Google Drive (云端硬盘)** | `Google Cloud Console (Drive API)` | https://console.cloud.google.com/apis/library/drive.googleapis.com | `Google Drive API v3 / Google Picker API` | SSO 同号 / OAuth 2.0 / 服务账号/IAM / 云盘存储 / Console |
| 🏢 商业区 | **Google Docs / Sheets / Slides** | `GCP Console & Google Apps Script` | https://script.google.com | `Google Sheets API v4 / Apps Script (clasp CLI)` | SSO 同号 / OAuth 2.0 / 服务账号/IAM / 云盘存储 / CLI/SDK |
| 🏢 商业区 | **Gmail & Google Calendar** | `Google Cloud Console (Gmail/Calendar API)` | https://console.cloud.google.com/apis/library/gmail.googleapis.com | `Gmail API / Google Calendar API` | SSO 同号 / OAuth 2.0 / 服务账号/IAM / 云盘存储 |
| 🏢 商业区 | **Google Workspace Admin & Marketplace** | `Google Admin Console` | https://admin.google.com | `Admin SDK Directory API / Workspace Add-ons` | SSO 同号 / OAuth 2.0 / 服务账号/IAM / 开放平台 |
| 🏢 商业区 | **Google Ads / AdSense / AdMob** | `Google Ads / AdMob Console` | https://ads.google.com | `Google Ads API (gRPC/REST) / Google Mobile Ads SDK` | SSO 同号 / OAuth 2.0 / API Key / 计费绑定 |
| 🏢 商业区 | **Google Analytics 4 & Merchant Center** | `Google Analytics / Merchant Center` | https://analytics.google.com | `gtag.js / GA4 Data API / Merchant API` | SSO 同号 / OAuth 2.0 / 服务账号/IAM / Console |
| 🏭 工业区 | **Google AI Studio (Gemini Developer API)** | `Google AI Studio` | https://aistudio.google.com | `google-genai SDK (Python/JS/Go) / REST API` | SSO 同号 / API Key / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **Gemini Enterprise Agent Platform (原 Vertex AI)** | `Google Cloud Console (Gemini Platform / Vertex AI)` | https://console.cloud.google.com/vertex-ai | `google-genai SDK (vertexai=True) / gcloud ai` | SSO 同号 / 服务账号/IAM / API Key / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **Google Cloud Compute (GCE / GKE / Cloud Run)** | `Google Cloud Console` | https://console.cloud.google.com | `gcloud CLI / Terraform google provider` | SSO 同号 / 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **Cloud Storage (GCS) & BigQuery** | `GCP Console (Storage / BigQuery)` | https://console.cloud.google.com/storage | `gcloud storage / bq CLI / @google-cloud/storage` | 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **Cloud IAM & Google Identity Platform** | `GCP IAM & Admin Console` | https://console.cloud.google.com/iam-admin | `gcloud iam / Google Auth Library` | SSO 同号 / OAuth 2.0 / 服务账号/IAM / Console / CLI/SDK |
| 🏭 工业区 | **Firebase & Project IDX / Firebase Studio** | `Firebase Console` | https://console.firebase.google.com | `firebase-tools CLI / Firebase JS/Android/iOS SDK` | SSO 同号 / 服务账号/IAM / API Key / Console / CLI/SDK |

### Microsoft (微软)（[完整档案](./companies/microsoft.md)）

| 所属功能区 | 生态产品名称 | 开发者控制台 (Console) | 官方入口 URL | 核心 CLI / SDK 工具链 | 关联机制 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 🏠 生活区 | **Windows 11 & Microsoft Store** | `Microsoft Partner Center (合作伙伴中心)` | https://partner.microsoft.com/dashboard | `Windows App SDK / WinUI 3 / winget CLI` | SSO 同号 / Console / CLI/SDK / 开发者认证 |
| 🏠 生活区 | **Xbox Network & Xbox Game Pass** | `Partner Center & PlayFab Console` | https://developer.microsoft.com/xbox | `Microsoft Game Development Kit (GDK) / PlayFab SDK` | SSO 同号 / OAuth 2.0 / Console / 开发者认证 |
| 🏠 生活区 | **Microsoft Copilot (个人版) & Bing** | `Bing Webmaster Tools` | https://www.bing.com/webmasters | `IndexNow API` | SSO 同号 / API Key / Console |
| 🏠 生活区 | **OneDrive 个人版 & Outlook.com** | `Microsoft Entra Admin Center (App registrations)` | https://entra.microsoft.com | `Microsoft Graph SDK / OneDrive File Picker SDK` | SSO 同号 / OAuth 2.0 / 云盘存储 / Console |
| 🏠 生活区 | **LinkedIn (领英)** | `LinkedIn Developer Portal` | https://www.linkedin.com/developers/ | `LinkedIn REST / Marketing API` | OAuth 2.0 / Console / 开放平台 |
| 🏠 生活区 | **Minecraft (我的世界) / Activision Blizzard** | `Minecraft Creator Portal` | https://developer.microsoft.com/minecraft | `Minecraft Bedrock Scripting API` | SSO 同号 / OAuth 2.0 / 开放平台 |
| 🏢 商业区 | **Microsoft 365 (Word / Excel / PowerPoint / Outlook)** | `Microsoft 365 Admin Center & Entra Portal` | https://admin.microsoft.com | `Microsoft Graph SDK / Office Add-ins JS API` | SSO 同号 / OAuth 2.0 / 服务账号/IAM / Console / CLI/SDK |
| 🏢 商业区 | **OneDrive for Business & SharePoint Online** | `SharePoint Admin Center & Entra App Registration` | https://entra.microsoft.com | `Microsoft Graph SDK / SharePoint Framework (SPFx)` | SSO 同号 / OAuth 2.0 / 服务账号/IAM / 云盘存储 / Console |
| 🏢 商业区 | **Microsoft Teams** | `Developer Portal for Teams` | https://dev.teams.microsoft.com | `Teams Toolkit (VS Code) / Bot Framework SDK / Teams AI Library` | SSO 同号 / OAuth 2.0 / Console / CLI/SDK / 开放平台 |
| 🏢 商业区 | **Microsoft 365 Copilot & Copilot Studio** | `Microsoft Copilot Studio` | https://copilotstudio.microsoft.com | `Microsoft 365 Agents Toolkit / Copilot Studio` | SSO 同号 / OAuth 2.0 / Console / 开放平台 |
| 🏢 商业区 | **Power Platform (Power Apps / Automate / BI)** | `Power Platform Admin Center` | https://admin.powerplatform.microsoft.com | `Power Platform CLI (pac) / Power BI REST API` | SSO 同号 / OAuth 2.0 / API Key / Console / CLI/SDK |
| 🏢 商业区 | **Dynamics 365 & Microsoft Advertising** | `Dynamics 365 / Microsoft Advertising Portal` | https://ads.microsoft.com | `Dataverse SDK / Bing Ads SDK` | SSO 同号 / OAuth 2.0 / 服务账号/IAM / 计费绑定 |
| 🏭 工业区 | **Microsoft Foundry (原 Azure AI Foundry / AI Studio)** | `Microsoft Foundry Portal` | https://ai.azure.com | `Azure AI Foundry SDK (azure-ai-projects) / az ai` | SSO 同号 / 服务账号/IAM / API Key / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **GitHub & GitHub Copilot / Models** | `GitHub Developer Settings` | https://github.com/settings/developers | `gh CLI / Octokit SDK / GitHub Copilot Extensions` | SSO 同号 / OAuth 2.0 / API Key / 服务账号/IAM / Console / CLI/SDK |
| 🏭 工业区 | **Microsoft Entra ID (原 Azure Active Directory)** | `Microsoft Entra Admin Center` | https://entra.microsoft.com | `MSAL (Microsoft Authentication Library) / az ad` | SSO 同号 / OAuth 2.0 / 服务账号/IAM / Console / CLI/SDK |
| 🏭 工业区 | **Azure Compute (VMs / AKS / Container Apps / Functions)** | `Azure Portal` | https://portal.azure.com | `Azure CLI (az) / Bicep / Terraform azurerm` | SSO 同号 / 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **Azure Storage (Blob) / Cosmos DB / Microsoft Fabric** | `Azure Portal & Microsoft Fabric Portal` | https://app.fabric.microsoft.com | `@azure/storage-blob / @azure/cosmos / az storage` | 服务账号/IAM / API Key / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **VS Code & Visual Studio / Dev Box** | `Visual Studio Marketplace Publisher Portal` | https://marketplace.visualstudio.com/manage | `vsce CLI / VS Code Extension API` | SSO 同号 / API Key / Console / CLI/SDK / 开放平台 |

### Amazon (亚马逊)（[完整档案](./companies/amazon.md)）

| 所属功能区 | 生态产品名称 | 开发者控制台 (Console) | 官方入口 URL | 核心 CLI / SDK 工具链 | 关联机制 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 🏠 生活区 | **Amazon.com Marketplace & Prime** | `Amazon Developer Portal (Login with Amazon)` | https://developer.amazon.com | `Login with Amazon SDK / PA-API 5.0 SDK` | SSO 同号 / OAuth 2.0 / API Key / Console |
| 🏠 生活区 | **Alexa & Alexa+ (Echo 智能家居)** | `Alexa Developer Console` | https://developer.amazon.com/alexa/console/ask | `ASK CLI / Alexa Skills Kit SDK` | SSO 同号 / OAuth 2.0 / Console / CLI/SDK / 开放平台 |
| 🏠 生活区 | **Prime Video / Amazon Music / Audible** | `Prime Video Direct / ACX Portal` | https://videodirect.amazon.com | `仅官方合作硬件集成 SDK` | SSO 同号 / 计费绑定 |
| 🏠 生活区 | **Kindle & Fire TV / Vega OS (Appstore)** | `Amazon Appstore Developer Console` | https://developer.amazon.com/apps-and-games | `Amazon Appstore SDK / App Testing Service` | SSO 同号 / Console / 开发者认证 / 开放平台 |
| 🏠 生活区 | **Twitch** | `Twitch Developer Console` | https://dev.twitch.tv/console | `Twitch CLI / Helix API / EventSub` | OAuth 2.0 / Console / CLI/SDK / 开放平台 |
| 🏠 生活区 | **Amazon Photos (原 Amazon Drive 照片库)** | `无公开第三方写入 API（Amazon Drive 已停服）` | https://www.amazon.com/photos | `已迁往 Amazon S3 SDK` | SSO 同号 / 云盘存储 |
| 🏢 商业区 | **Amazon Seller Central & Vendor Central** | `Seller Central Developer Central` | https://sellercentral.amazon.com | `Selling Partner API (SP-API) SDK` | OAuth 2.0 / Console / 开发者认证 / 开放平台 |
| 🏢 商业区 | **Amazon Ads (Sponsored Products / DSP)** | `Amazon Ads API Developer Portal` | https://advertising.amazon.com/API/docs | `Amazon Ads REST API v3` | OAuth 2.0 / Console / 计费绑定 |
| 🏢 商业区 | **Buy with Prime & Amazon Pay / MCF** | `Amazon Pay Merchant Central` | https://pay.amazon.com | `Amazon Pay SDK / Buy with Prime GraphQL API` | SSO 同号 / OAuth 2.0 / 服务账号/IAM / 计费绑定 |
| 🏢 商业区 | **Amazon Q Business (原 Amazon Kendra 企业助手)** | `AWS Management Console (Amazon Q Business)` | https://console.aws.amazon.com/amazonq | `AWS SDK (QBusiness client)` | SSO 同号 / 服务账号/IAM / Console / 计费绑定 |
| 🏢 商业区 | **Amazon Connect & AWS Wickr / WorkSpaces** | `AWS Console (Amazon Connect)` | https://console.aws.amazon.com/connect | `Amazon Connect Streams JS API / AWS SDK` | SSO 同号 / 服务账号/IAM / Console / 计费绑定 |
| 🏢 商业区 | **AWS Marketplace (企业软件采购商城)** | `AWS Marketplace Management Portal` | https://aws.amazon.com/marketplace/management | `AWS Marketplace Catalog & Metering API` | 服务账号/IAM / Console / 计费绑定 / 开放平台 |
| 🏭 工业区 | **Amazon Bedrock (含 Amazon Nova / Claude / AgentCore)** | `AWS Management Console (Amazon Bedrock)` | https://console.aws.amazon.com/bedrock | `boto3 (bedrock-runtime) / AWS CLI / Strands Agents SDK` | 服务账号/IAM / API Key / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **Kiro IDE (kiro.dev) & Amazon Q Developer** | `Kiro IDE / AWS IAM Identity Center` | https://kiro.dev | `Kiro IDE / Kiro CLI / Amazon Q CLI` | SSO 同号 / 服务账号/IAM / CLI/SDK |
| 🏭 工业区 | **AWS IAM / AWS Organizations / IAM Identity Center** | `AWS IAM Console` | https://console.aws.amazon.com/iam | `AWS CLI v2 / boto3 / AWS CDK` | SSO 同号 / 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **Amazon EC2 / ECS / EKS / AWS Lambda** | `AWS Management Console` | https://console.aws.amazon.com | `AWS CLI / AWS SAM / AWS CDK / Terraform` | 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **Amazon S3 / DynamoDB / Aurora** | `AWS S3 / DynamoDB Console` | https://console.aws.amazon.com/s3 | `aws s3 CLI / @aws-sdk/client-s3 / boto3` | 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **Amazon SageMaker Unified Studio** | `Amazon SageMaker Console` | https://console.aws.amazon.com/sagemaker | `SageMaker Python SDK / boto3` | SSO 同号 / 服务账号/IAM / Console / CLI/SDK / 计费绑定 |

### Apple (苹果)（[完整档案](./companies/apple.md)）

| 所属功能区 | 生态产品名称 | 开发者控制台 (Console) | 官方入口 URL | 核心 CLI / SDK 工具链 | 关联机制 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 🏠 生活区 | **iPhone / Mac / iPad / Vision Pro & App Store** | `App Store Connect` | https://appstoreconnect.apple.com | `Xcode / Swift / TestFlight / xcrun altool & notarytool` | SSO 同号 / Console / CLI/SDK / 开发者认证 / 开放平台 |
| 🏠 生活区 | **iCloud Drive & iCloud Photos (云盘与相册)** | `CloudKit Console (Apple Developer)` | https://icloud.developer.apple.com | `CloudKit Framework / SwiftData iCloud Sync / CloudKit JS` | SSO 同号 / 云盘存储 / Console / CLI/SDK |
| 🏠 生活区 | **Apple Intelligence & Siri / App Intents** | `Xcode & Apple Developer Documentation` | https://developer.apple.com/apple-intelligence/ | `App Intents Framework / SiriKit / WritingTools API` | SSO 同号 / CLI/SDK / 开放平台 |
| 🏠 生活区 | **Apple Pay & Apple Wallet (钱包)** | `Apple Developer Portal (Merchant IDs & Pass Type IDs)` | https://developer.apple.com/account/resources | `PassKit (Apple Pay & Wallet) / Apple Pay JS API` | 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏠 生活区 | **Apple Music / Apple TV+ / Apple Arcade** | `Apple Developer Portal (Media Identifiers)` | https://developer.apple.com/musickit/ | `MusicKit (Swift / JS / Android)` | SSO 同号 / OAuth 2.0 / API Key / Console |
| 🏠 生活区 | **Apple Health (健康) & HomeKit / Matter** | `Xcode Capabilities (HealthKit / HomeKit)` | https://developer.apple.com/health-fitness/ | `HealthKit / WorkoutKit / HomeKit` | SSO 同号 / CLI/SDK / 开发者认证 |
| 🏢 商业区 | **App Store Connect & In-App Purchase (IAP)** | `App Store Connect (Users and Access → Integrations)` | https://appstoreconnect.apple.com/access/integrations/api | `StoreKit 2 / App Store Server Library (Node/Python/Java/Swift)` | 服务账号/IAM / API Key / Console / CLI/SDK / 计费绑定 |
| 🏢 商业区 | **Apple Business Manager (ABM) & Managed Apple Accounts** | `Apple Business Manager Portal` | https://business.apple.com | `Apple Declarative Device Management (DDM) Protocol` | SSO 同号 / 服务账号/IAM / Console / 开发者认证 |
| 🏢 商业区 | **Apple Business Connect & Apple Maps 企业认领** | `Apple Business Connect Portal` | https://businessconnect.apple.com | `Business Connect API` | SSO 同号 / OAuth 2.0 / Console |
| 🏢 商业区 | **Apple Search Ads (App Store 搜索广告)** | `Apple Search Ads Console` | https://searchads.apple.com | `AdServices Framework / Search Ads API v5` | OAuth 2.0 / 服务账号/IAM / Console / 计费绑定 |
| 🏢 商业区 | **iWork (Pages / Numbers / Keynote) & Freeform** | `无独立云端 REST API (基于本地 AppleScript / Shortcuts)` | https://www.icloud.com | `Shortcuts / AppleScript` | SSO 同号 / 云盘存储 |
| 🏭 工业区 | **Foundation Models Framework (Apple Intelligence 端侧大模型 SDK)** | `Xcode 26/27 & Apple Developer Documentation` | https://developer.apple.com/documentation/foundationmodels | `Foundation Models Framework (Swift) / Core ML / MLX` | CLI/SDK / 开发者认证 |
| 🏭 工业区 | **Apple Developer Program & Code Signing (证书与签名体系)** | `Apple Developer Account Portal` | https://developer.apple.com/account | `Xcode Automatic Signing / Fastlane / App Store Connect API` | SSO 同号 / 服务账号/IAM / Console / CLI/SDK / 计费绑定 / 开发者认证 |
| 🏭 工业区 | **Sign in with Apple (苹果一键登录服务)** | `Apple Developer Portal (Keys & Services IDs)` | https://developer.apple.com/sign-in-with-apple/ | `AuthenticationServices Framework / Sign in with Apple JS` | SSO 同号 / OAuth 2.0 / 服务账号/IAM / Console / 开发者认证 |
| 🏭 工业区 | **CloudKit & APNs (Apple Push Notification service)** | `CloudKit Console & Developer Keys` | https://icloud.developer.apple.com | `UserNotifications / CloudKit / HTTP/2 APNs API` | 服务账号/IAM / API Key / Console / CLI/SDK / 云盘存储 |
| 🏭 工业区 | **MapKit / MapKit JS & WeatherKit** | `Apple Developer Portal (Identifiers & Keys)` | https://developer.apple.com/maps/ | `MapKit / MapKit JS / WeatherKit` | 服务账号/IAM / API Key / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **Xcode & Xcode Cloud / TestFlight** | `Xcode & App Store Connect (Xcode Cloud / TestFlight)` | https://appstoreconnect.apple.com | `Xcode / xcodebuild CLI / Fastlane` | SSO 同号 / Console / CLI/SDK / 计费绑定 / 开发者认证 |

### Meta (Facebook / Instagram / WhatsApp)（[完整档案](./companies/meta.md)）

| 所属功能区 | 生态产品名称 | 开发者控制台 (Console) | 官方入口 URL | 核心 CLI / SDK 工具链 | 关联机制 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 🏠 生活区 | **Facebook & Messenger** | `Meta for Developers Portal` | https://developers.meta.com/apps | `Facebook SDK (iOS/Android/JS) / Graph API v21+` | SSO 同号 / OAuth 2.0 / Console / 开发者认证 |
| 🏠 生活区 | **Instagram & Threads** | `Meta for Developers (Instagram / Threads API)` | https://developers.meta.com/docs/threads | `Instagram Graph API / Threads REST API` | SSO 同号 / OAuth 2.0 / Console / 开放平台 |
| 🏠 生活区 | **WhatsApp (个人版)** | `Meta for Developers (WhatsApp Business Platform)` | https://developers.meta.com/docs/whatsapp | `WhatsApp Cloud API (Graph API 托管)` | OAuth 2.0 / API Key / Console / 计费绑定 |
| 🏠 生活区 | **Meta AI App (meta.ai) & AI Studio** | `Meta AI Studio (面向创作者) / dev.meta.ai (面向开发者)` | https://www.meta.ai | `Meta AI Studio / Meta Model API` | SSO 同号 / 开放平台 |
| 🏠 生活区 | **Meta Quest (Horizon OS) & Ray-Ban Meta AI 眼镜** | `Meta Horizon Developer Center` | https://developers.meta.com/horizon | `Meta Spatial SDK / Meta Quest Developer Hub (MQDH)` | SSO 同号 / Console / CLI/SDK / 开发者认证 / 开放平台 |
| 🏢 商业区 | **Meta Business Suite & Business Portfolio** | `Meta Business Suite Settings` | https://business.facebook.com/settings | `Meta Business SDK (Python/Node/Java/PHP)` | SSO 同号 / 服务账号/IAM / Console / 开发者认证 |
| 🏢 商业区 | **WhatsApp Business Platform (Cloud API)** | `Meta App Dashboard (WhatsApp → API Setup)` | https://developers.meta.com/apps | `WhatsApp Cloud API / WhatsApp Flows JSON` | 服务账号/IAM / API Key / Console / 计费绑定 |
| 🏢 商业区 | **Meta Ads Manager & Marketing API (含 Conversions API)** | `Meta Ads Manager & Events Manager` | https://adsmanager.facebook.com | `facebook-nodejs-business-sdk / facebook-python-business-sdk` | OAuth 2.0 / 服务账号/IAM / API Key / Console / 计费绑定 |
| 🏢 商业区 | **Facebook Pages & Instagram Professional 商家运营** | `Meta Graph API Explorer` | https://developers.meta.com/tools/explorer/ | `Meta Graph API / Messenger Platform Webhook` | OAuth 2.0 / 服务账号/IAM / Console / 开放平台 |
| 🏢 商业区 | **Meta Commerce Manager (Shops 商品目录)** | `Meta Commerce Manager` | https://business.facebook.com/commerce | `Catalog Batch API (Graph API)` | 服务账号/IAM / Console / 开放平台 |
| 🏭 工业区 | **Meta Model API & Muse Code (dev.meta.ai)** | `Meta AI Developer Portal (dev.meta.ai)` | https://dev.meta.ai | `Meta Model API (https://api.meta.ai/v1) / Muse Code CLI / llama-stack` | SSO 同号 / API Key / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **Llama 开源模型家族 & Llama Stack** | `Llama Developer Website & Hugging Face` | https://www.llama.com | `llama-stack CLI / Python SDK / TorchTune` | CLI/SDK / 开放平台 |
| 🏭 工业区 | **Meta Graph API & Webhooks 开放平台底座** | `Meta App Dashboard & Graph API Explorer` | https://developers.meta.com/tools/explorer/ | `Graph API REST / Meta Webhooks` | OAuth 2.0 / 服务账号/IAM / API Key / Console |
| 🏭 工业区 | **PyTorch / React / React Native / Docusaurus / GraphQL** | `GitHub Open Source Repositories` | https://opensource.fb.com | `pytorch / react / react-native CLI` | CLI/SDK |
| 🏭 工业区 | **Meta Horizon OS & Spatial SDK (XR 空间计算底座)** | `Meta Horizon Developer Dashboard` | https://dashboard.oculus.com | `Meta Spatial SDK / OpenXR / Meta Quest Developer Hub` | SSO 同号 / Console / CLI/SDK / 开发者认证 / 开放平台 |

### 阿里巴巴 (Alibaba & 蚂蚁生态)（[完整档案](./companies/alibaba.md)）

| 所属功能区 | 生态产品名称 | 开发者控制台 (Console) | 官方入口 URL | 核心 CLI / SDK 工具链 | 关联机制 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 🏠 生活区 | **淘宝 / 天猫 / 闲鱼 (消费电商矩阵)** | `淘宝开放平台 (Taobao Open Platform, TOP)` | https://open.taobao.com | `TOP SDK (Java/PHP/Python/.NET) / 淘宝小程序开发者工具` | SSO 同号 / OAuth 2.0 / API Key / Console / 开发者认证 / 开放平台 |
| 🏠 生活区 | **千问 App (原通义 App, qianwen.com)** | `C 端应用 (开发者调模型请走工业区「阿里云百炼」)` | https://www.qianwen.com | `转用工业区 DashScope SDK / OpenAI 兼容接口` | SSO 同号 |
| 🏠 生活区 | **高德地图 (Amap)** | `高德开放平台控制台` | https://console.amap.com | `AMap JS API 2.0 / 高德定位与导航 SDK / 高德 MCP Server` | SSO 同号 / API Key / Console / CLI/SDK / 计费绑定 / 开发者认证 |
| 🏠 生活区 | **夸克 (Quark) & 阿里云盘 (aDrive)** | `阿里云盘开放平台` | https://www.yuque.com/aliyundrive/zpfszx | `阿里云盘 OpenAPI (OAuth 2.0)` | SSO 同号 / OAuth 2.0 / 云盘存储 / Console / 开放平台 |
| 🏠 生活区 | **支付宝 (Alipay · 蚂蚁集团关联核心)** | `支付宝开放平台` | https://open.alipay.com | `Alipay Easy SDK / Alipay Server SDK / 支付宝小程序 IDE` | SSO 同号 / OAuth 2.0 / 服务账号/IAM / Console / CLI/SDK / 计费绑定 / 开发者认证 / 开放平台 |
| 🏠 生活区 | **饿了么 / 优酷 / 大麦 / 飞猪** | `饿了么商家开放平台 / 飞猪开放平台` | https://open-retail.ele.me | `饿了么开放平台 SDK` | SSO 同号 / OAuth 2.0 / API Key / Console / 开放平台 |
| 🏢 商业区 | **钉钉 (DingTalk)** | `钉钉开放平台开发者后台` | https://open-dev.dingtalk.com | `dingtalk-stream SDK (免公网 IP 长连接收消息!) / 钉钉 CLI` | SSO 同号 / OAuth 2.0 / API Key / 云盘存储 / Console / CLI/SDK / 开放平台 |
| 🏢 商业区 | **千牛商家工作台 & 淘宝开放平台 (TOP / 聚石塔)** | `淘宝开放平台控制台` | https://open.taobao.com | `Taobao TOP SDK / 奇门 (Qimen) ERP 互通协议` | OAuth 2.0 / API Key / 服务账号/IAM / Console / 开发者认证 / 开放平台 |
| 🏢 商业区 | **1688 (国内源头批发) & Alibaba.com (阿里国际站)** | `1688 开放平台 / 阿里国际站开放平台` | https://open.1688.com | `1688 OpenAPI SDK / Alibaba.com Open Platform SDK` | OAuth 2.0 / API Key / Console / 开放平台 |
| 🏢 商业区 | **阿里妈妈 (万相台无界版 / 淘宝联盟)** | `淘宝联盟开放平台 / 阿里妈妈营销中心` | https://pub.alimama.com | `淘宝客 TOP SDK` | SSO 同号 / API Key / Console / 计费绑定 / 开放平台 |
| 🏢 商业区 | **菜鸟 (Cainiao 智慧物流) & 电子面单平台** | `菜鸟开放平台` | https://open.cainiao.com | `菜鸟开放平台 SDK / 菜鸟云打印 WebSocket 组件` | OAuth 2.0 / API Key / Console / 开放平台 |
| 🏢 商业区 | **支付宝商家平台 & 芝麻信用 / 蚂蚁链** | `支付宝商家中心 & 开放平台` | https://b.alipay.com | `Alipay Server SDK (Java/Go/Python/Node/PHP)` | 服务账号/IAM / Console / 计费绑定 / 开发者认证 / 开放平台 |
| 🏭 工业区 | **阿里云百炼 (Bailian / DashScope 大模型服务平台)** | `阿里云百炼控制台` | https://bailian.console.aliyun.com | `OpenAI 兼容 SDK / dashscope Python/Java SDK` | SSO 同号 / API Key / 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **阿里云 RAM (访问控制) & 资源目录 (Resource Directory)** | `阿里云 RAM 访问控制控制台` | https://ram.console.aliyun.com | `aliyun CLI / Alibaba Cloud V2.0 Darabonba SDK` | SSO 同号 / 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **阿里云计算 (ECS / ACK 容器服务 / 函数计算 FC)** | `阿里云控制台` | https://home.console.aliyun.com | `aliyun CLI / Serverless Devs (s CLI) / Terraform alicloud` | 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **阿里云 OSS (对象存储) / PolarDB / MaxCompute** | `阿里云 OSS 控制台` | https://oss.console.aliyun.com | `ossutil CLI / ali-oss (JS) / oss2 (Python)` | 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **魔搭社区 (ModelScope) & 通义灵码 (Lingma)** | `魔搭社区 / 通义灵码控制台` | https://modelscope.cn | `modelscope CLI & Python SDK / 通义灵码 IDE 插件` | SSO 同号 / API Key / CLI/SDK / 开放平台 |

### 腾讯 (Tencent)（[完整档案](./companies/tencent.md)）

| 所属功能区 | 生态产品名称 | 开发者控制台 (Console) | 官方入口 URL | 核心 CLI / SDK 工具链 | 关联机制 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 🏠 生活区 | **微信 (WeChat)：朋友圈 / 视频号 / 公众号 / 小程序** | `微信公众平台 (mp.weixin.qq.com) & 微信开放平台 (open.weixin.qq.com)` | https://mp.weixin.qq.com | `微信开发者工具 / Weixin JS-SDK / miniprogram-ci CLI` | SSO 同号 / OAuth 2.0 / API Key / Console / CLI/SDK / 开发者认证 / 开放平台 |
| 🏠 生活区 | **QQ & QQ 频道 / QQ 小程序** | `QQ 互联 (connect.qq.com) & QQ 开放平台 (q.qq.com)` | https://q.qq.com | `QQ 互联 OAuth SDK / qq-bot-sdk (WebSocket/Webhook)` | SSO 同号 / OAuth 2.0 / Console / 开放平台 |
| 🏠 生活区 | **腾讯元宝 (yuanbao.tencent.com) & 腾讯元器** | `腾讯元器智能体平台 (面向创作者分发至微信生态)` | https://yuanqi.tencent.com | `腾讯元器 OpenAPI / 微信公众号一键授权插件` | SSO 同号 / API Key / Console / 开放平台 |
| 🏠 生活区 | **腾讯位置服务 (腾讯地图 LBS)** | `腾讯位置服务控制台` | https://lbs.qq.com/dev/console/home | `腾讯地图微信小程序 JavaScript SDK / 腾讯地图 GL JS` | SSO 同号 / API Key / Console / 计费绑定 |
| 🏠 生活区 | **腾讯视频 / QQ 音乐 (TME) / 微信读书 / 腾讯游戏** | `腾讯游戏开发者平台 / 腾讯音乐开放平台` | https://game.qq.com | `Tencent MSDK` | SSO 同号 / OAuth 2.0 / 计费绑定 |
| 🏠 生活区 | **腾讯微云 (Weiyun)** | `无面向外部第三方的公开写入 OpenAPI` | https://www.weiyun.com | `无公开 SDK (请转用企业微信微盘或腾讯云 COS)` | SSO 同号 / 云盘存储 |
| 🏢 商业区 | **企业微信 (WeCom / 原企业号)** | `企业微信管理后台 & 开发者中心` | https://work.weixin.qq.com | `企业微信服务端 API / JS-SDK / 群机器人 Webhook Key` | SSO 同号 / OAuth 2.0 / API Key / 云盘存储 / Console / 开放平台 |
| 🏢 商业区 | **微信支付 (WeChat Pay) & 微信支付商户平台** | `微信支付商户平台` | https://pay.weixin.qq.com | `wechatpay-apache-httpclient (Java) / wechatpay-go / wechatpay-node-v3` | 服务账号/IAM / Console / CLI/SDK / 计费绑定 / 开发者认证 |
| 🏢 商业区 | **腾讯文档 (Tencent Docs) & 企业微信微盘** | `腾讯文档开放平台 & 企业微信开发者中心` | https://docs.qq.com/open/ | `企业微信文档/微盘 API / 腾讯文档 Smart Sheet Webhook` | SSO 同号 / OAuth 2.0 / 云盘存储 / Console / 开放平台 |
| 🏢 商业区 | **腾讯会议 (Tencent Meeting / VooV Meeting)** | `腾讯会议开放平台` | https://meeting.tencent.com/open-api.html | `腾讯会议 REST API / Web & 移动端嵌入式会议 SDK` | SSO 同号 / OAuth 2.0 / API Key / Console / 开放平台 |
| 🏢 商业区 | **微信小店 (原视频号小店) & 微信服务商平台** | `微信小店后台 & 微信服务市场` | https://store.weixin.qq.com | `微信小店 OpenAPI` | OAuth 2.0 / API Key / Console / 计费绑定 / 开放平台 |
| 🏢 商业区 | **腾讯广告 (Tencent Ads) & 优量汇 (YLH)** | `腾讯广告开发者平台 (Marketing API)` | https://developers.e.qq.com | `Tencent Ads SDK (Java/PHP/Python/Go)` | SSO 同号 / OAuth 2.0 / Console / 计费绑定 |
| 🏭 工业区 | **腾讯云混元大模型 (Hunyuan Hy3) & 智能体开发平台 ADP / TokenHub** | `腾讯云混元大模型 & 智能体开发平台 ADP 控制台` | https://cloud.tencent.com/product/tclm | `OpenAI 兼容 SDK / tencentcloud-sdk-python-hunyuan` | SSO 同号 / API Key / 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **腾讯云访问管理 CAM (Cloud Access Management)** | `腾讯云 CAM 访问管理控制台` | https://console.cloud.tencent.com/cam | `腾讯云 CLI (tccli) / TencentCloud SDK v3` | SSO 同号 / 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **腾讯云开发 CloudBase & 微信云托管 (CloudRun)** | `微信开发者工具云开发面板 & 腾讯云 CloudBase 控制台` | https://console.cloud.tencent.com/tcb | `@cloudbase/cli (tcb) / wx-server-sdk` | SSO 同号 / 服务账号/IAM / Console / CLI/SDK / 计费绑定 / 开放平台 |
| 🏭 工业区 | **腾讯云对象存储 COS & 腾讯云计算 (CVM / TKE / SCF)** | `腾讯云 COS / CVM 控制台` | https://console.cloud.tencent.com/cos | `coscmd CLI / cos-wx-sdk-v5 (小程序专用) / cos-js-sdk-v5` | 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **腾讯云代码助手 CodeBuddy (IDE & 插件)** | `CodeBuddy 官网与腾讯云控制台` | https://www.codebuddy.cn | `CodeBuddy IDE / JetBrains & VS Code Plugin` | SSO 同号 / CLI/SDK |

### 华为 (Huawei)（[完整档案](./companies/huawei.md)）

| 所属功能区 | 生态产品名称 | 开发者控制台 (Console) | 官方入口 URL | 核心 CLI / SDK 工具链 | 关联机制 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 🏠 生活区 | **HarmonyOS 5 / 6 终端 & 华为应用市场 (AppGallery)** | `华为开发者联盟 & AppGallery Connect (AGC)` | https://developer.huawei.com/consumer/cn/console | `DevEco Studio / ArkTS & ArkUI / ohpm 包管理器 / hdc CLI` | SSO 同号 / 服务账号/IAM / Console / CLI/SDK / 开发者认证 / 开放平台 |
| 🏠 生活区 | **Account Kit (华为账号一键登录服务) & 元服务** | `AppGallery Connect (开发与服务 → Account Kit)` | https://developer.huawei.com/consumer/cn/sdk/account-kit | `@kit.AccountKit (ArkTS) / 华为账号服务端 REST API` | SSO 同号 / OAuth 2.0 / Console / CLI/SDK / 开发者认证 / 开放平台 |
| 🏠 生活区 | **华为云空间 (HUAWEI Mobile Cloud)** | `AppGallery Connect (Cloud Foundation Kit)` | https://developer.huawei.com/consumer/cn/console | `@kit.CloudFoundationKit (ArkTS)` | SSO 同号 / 云盘存储 / Console / CLI/SDK |
| 🏠 生活区 | **小艺 (Celia) 系统级 AI 助手 & 小艺智能体开放平台** | `小艺开放平台 (HUAWEI AI Engine / Agent Platform)` | https://developer.huawei.com/consumer/cn/ | `@kit.IntentsKit / 小艺智能体插件 OpenAPI` | SSO 同号 / OAuth 2.0 / API Key / Console / 开放平台 |
| 🏠 生活区 | **华为钱包 (HUAWEI Wallet / Huawei Pay) & 运动健康** | `华为开发者联盟 (Wallet Kit / Health Kit)` | https://developer.huawei.com/consumer/cn/ | `@kit.WalletKit / @kit.HealthServiceKit` | SSO 同号 / OAuth 2.0 / 服务账号/IAM / Console / 开发者认证 |
| 🏠 生活区 | **鸿蒙智行 (HIMA: 问界/智界/享界/尊界) 智能座舱生态** | `华为开发者联盟 (HarmonyOS 车机开发专版)` | https://developer.huawei.com/consumer/cn/ | `DevEco Studio Multi-device Previewer / ArkUI 响应式栅格` | SSO 同号 / Console / CLI/SDK / 开放平台 |
| 🏢 商业区 | **AppGallery Connect (AGC) 商业化 & 应用内支付 (IAP Kit)** | `AppGallery Connect 控制台` | https://developer.huawei.com/consumer/cn/service/josp/agc/index.html | `@kit.IAPKit / @kit.PushKit / AGC Server REST API` | 服务账号/IAM / API Key / Console / CLI/SDK / 计费绑定 / 开发者认证 |
| 🏢 商业区 | **华为云 WeLink (智能工作平台) & 华为云会议** | `华为云 WeLink 开放平台` | https://open.welink.huaweicloud.com | `WeLink OpenAPI SDK / We码开发者工具` | SSO 同号 / OAuth 2.0 / API Key / 云盘存储 / Console / 开放平台 |
| 🏢 商业区 | **鲸鸿动能 (Petal Ads，原华为广告平台 HUAWEI Ads)** | `鲸鸿动能广告主后台 & 媒体服务平台` | https://ads.huawei.com | `@kit.AdsKit / Petal Ads Marketing API` | SSO 同号 / OAuth 2.0 / Console / 计费绑定 |
| 🏢 商业区 | **华为云云商店 (KooGallery)** | `华为云云商店卖家中心` | https://console.huaweicloud.com/marketplace | `KooGallery SaaS Provisioning Webhook` | SSO 同号 / API Key / Console / 计费绑定 / 开放平台 |
| 🏢 商业区 | **华为企业业务 (ICT 网络 / eSight / 乾坤云管理网络)** | `华为乾坤云平台 / Huawei Enterprise Support` | https://e.huawei.com | `iMaster NCE Northbound REST API / NETCONF YANG` | SSO 同号 / 服务账号/IAM / Console |
| 🏭 工业区 | **华为云大模型开发平台 ModelArts Studio (MaaS) & 盘古大模型** | `华为云 ModelArts Studio (MaaS) 控制台` | https://console.huaweicloud.com/modelarts | `OpenAI 兼容 SDK / ModelArts Python SDK / KooCLI` | SSO 同号 / API Key / 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **华为云统一身份认证服务 IAM & 企业中心** | `华为云 IAM 统一身份认证控制台` | https://console.huaweicloud.com/iam | `华为云 KooCLI (hcloud) / huaweicloud-sdk-*` | SSO 同号 / 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **华为云弹性计算 (ECS / CCE 云容器引擎 / FunctionGraph) & GaussDB** | `华为云管理控制台` | https://console.huaweicloud.com | `hcloud CLI / Terraform huaweicloud provider / GaussDB JDBC` | 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **华为云对象存储服务 OBS (Object Storage Service)** | `华为云 OBS 控制台 & OBS Browser+` | https://console.huaweicloud.com/obs | `obsutil CLI / esdk-obs-python / esdk-obs-nodejs` | 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **昇腾 AI 计算底座 (Ascend CANN / MindSpore) & 开源生态 (OpenHarmony / openEuler)** | `昇腾社区 (HiAscend) & 华为云 CodeArts` | https://www.hiascend.com | `CANN Toolkit / MindSpore / MindIE / DevEco Device Tool` | SSO 同号 / CLI/SDK / 开放平台 |

### 字节跳动 (ByteDance)（[完整档案](./companies/bytedance.md)）

| 所属功能区 | 生态产品名称 | 开发者控制台 (Console) | 官方入口 URL | 核心 CLI / SDK 工具链 | 关联机制 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 🏠 生活区 | **抖音 (Douyin) & TikTok / 今日头条 / 西瓜视频** | `抖音开放平台 (国内) / TikTok for Developers (海外)` | https://developer.open-douyin.com | `抖音开发者工具 (IDE) / TikTok Login Kit & Share Kit` | SSO 同号 / OAuth 2.0 / API Key / Console / CLI/SDK / 开发者认证 / 开放平台 |
| 🏠 生活区 | **豆包 (Doubao App / PC 桌面端 / 浏览器插件)** | `C 端应用 (发布豆包智能体请用「扣子 Coze」；调模型 API 请用「火山方舟」)` | https://www.doubao.com | `通过 Coze 渠道分发 / 火山方舟 Ark SDK` | SSO 同号 / 开放平台 |
| 🏠 生活区 | **剪映 (Jianying / 海外 CapCut) & 即梦 AI (Jimeng)** | `剪映开放平台 / 火山引擎即梦同源视觉大模型 API` | https://jimeng.jianying.com | `火山引擎视觉智能 / 火山方舟多媒体生成 API` | SSO 同号 / 云盘存储 / API Key / 计费绑定 |
| 🏠 生活区 | **汽水音乐 / 番茄小说 / 红果短剧 / 懂车帝** | `番茄小说作家后台 / 抖音短剧开放挂载` | https://developer.open-douyin.com | `抖音小程序短剧播放器组件 & 担保支付 API` | SSO 同号 / 计费绑定 / 开放平台 |
| 🏢 商业区 | **飞书 (Feishu / 海外版 Lark) & 飞书多维表格 / 飞书云盘** | `飞书开放平台开发者后台` | https://open.feishu.cn/app | `@larksuiteoapi/node-sdk / lark-oapi (Python/Go/Java) / lark-openapi-mcp` | SSO 同号 / OAuth 2.0 / API Key / 云盘存储 / Console / CLI/SDK / 开放平台 |
| 🏢 商业区 | **抖店 (抖音电商商家后台) & 抖店开放平台** | `抖店开放平台` | https://op.jinritemai.com | `抖店开放平台 SDK (Java/Go/PHP/Python)` | OAuth 2.0 / API Key / Console / 计费绑定 / 开发者认证 / 开放平台 |
| 🏢 商业区 | **巨量引擎 (Ocean Engine) / 巨量千川 / 穿山甲 (Pangle)** | `巨量引擎开放平台 (Marketing API) & 穿山甲后台` | https://open.oceanengine.com | `OceanEngine Marketing API SDK / 穿山甲 GroMore 聚合变现 SDK` | OAuth 2.0 / API Key / Console / 计费绑定 |
| 🏢 商业区 | **抖音生活服务 (林客 / 抖音来客)** | `抖音生活服务开放平台 (抖音开放平台专版)` | https://developer.open-douyin.com | `抖音生活服务 OpenAPI SDK` | OAuth 2.0 / API Key / Console / 计费绑定 / 开放平台 |
| 🏭 工业区 | **火山方舟 (Volcengine Ark) —— 豆包大模型 MaaS 平台** | `火山方舟控制台 (火山引擎)` | https://console.volcengine.com/ark | `OpenAI 兼容 SDK / volcengine-python-sdk[ark]` | SSO 同号 / API Key / 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **扣子 (Coze: coze.cn / coze.com) & ArkClaw** | `扣子 Coze 开发平台 & API 控制台` | https://www.coze.cn | `@coze/api (JS) / cozepy (Python) / Coze Web SDK (一行代码嵌网页)` | SSO 同号 / OAuth 2.0 / API Key / Console / CLI/SDK / 计费绑定 / 开放平台 |
| 🏭 工业区 | **Trae (trae.cn / trae.ai) —— 字节 AI 原生编程 IDE** | `Trae 官网与客户端` | https://www.trae.cn | `Trae IDE (macOS / Windows)` | SSO 同号 / API Key / CLI/SDK |
| 🏭 工业区 | **火山引擎 IAM 访问控制 & 基础云 (ECS / VKE / veFaas / TOS)** | `火山引擎管理控制台 & 访问控制 IAM` | https://console.volcengine.com/iam | `ve (火山引擎 CLI) / volcengine-sdk / tos-sdk` | SSO 同号 / 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **火山引擎视频云 / RTC 实时音视频 / 语音技术 (豆包语音)** | `火山引擎豆包语音 / 视频云控制台` | https://console.volcengine.com/speech | `Volcengine Speech WebSocket SDK / VolcEngineRTC SDK` | 服务账号/IAM / API Key / Console / CLI/SDK / 计费绑定 |

### 百度 (Baidu)（[完整档案](./companies/baidu.md)）

| 所属功能区 | 生态产品名称 | 开发者控制台 (Console) | 官方入口 URL | 核心 CLI / SDK 工具链 | 关联机制 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 🏠 生活区 | **百度 App / 百度搜索 / 百度贴吧 / 百度百科** | `百度搜索资源平台 (站长平台) & 百度智能小程序平台` | https://ziyuan.baidu.com | `百度开发者工具 (Swan IDE) / 百度搜索推送 API` | SSO 同号 / API Key / Console / CLI/SDK / 开放平台 |
| 🏠 生活区 | **文心 App / 文小言 (wenxin.baidu.com)** | `文心智能体平台 (AgentBuilder，原灵境矩阵)` | https://agents.baidu.com | `文心智能体平台插件协议 / 千帆 AppBuilder SDK` | SSO 同号 / Console / 开放平台 |
| 🏠 生活区 | **百度网盘 (Baidu Netdisk)** | `百度网盘开放平台` | https://pan.baidu.com/union/home | `百度网盘 xpan REST API / 开源 bypy & alist 集成` | SSO 同号 / OAuth 2.0 / 云盘存储 / Console / 开发者认证 / 开放平台 |
| 🏠 生活区 | **百度地图 (Baidu Maps)** | `百度地图开放平台控制台` | https://lbsyun.baidu.com/apiconsole/key | `Baidu Map JSAPI GL / 百度定位 SDK / 百度地图 MCP Server` | SSO 同号 / API Key / Console / CLI/SDK / 计费绑定 / 开发者认证 |
| 🏠 生活区 | **小度智能硬件 (DuerOS) & 爱奇艺 (iQIYI · 百度控股)** | `小度开放平台 (DuerOS)` | https://dueros.baidu.com/dbp | `DuerOS Bot SDK / 小度智能家居控制协议` | SSO 同号 / OAuth 2.0 / Console / 开放平台 |
| 🏠 生活区 | **萝卜快跑 (Apollo Go) 自动驾驶出行** | `Apollo 开放平台 (面向自动驾驶研发者)` | https://apollo.auto | `Baidu Apollo Open Source Framework (Cyber RT)` | SSO 同号 / CLI/SDK / 开放平台 |
| 🏢 商业区 | **百度文库 & 百度网盘企业版 / 橙篇 AI** | `百度网盘企业版控制台 / 文档开放能力` | https://pan.baidu.com/disk/enterprise | `百度网盘开放平台企业接口` | SSO 同号 / OAuth 2.0 / 云盘存储 / 计费绑定 |
| 🏢 商业区 | **百度营销 (原百度凤巢 / 商业推广) & 百家号** | `百度营销开发者中心 (Marketing API)` | https://dev2.baidu.com | `Baidu Marketing API SDK (Java/Python/PHP)` | OAuth 2.0 / API Key / Console / 计费绑定 / 开发者认证 |
| 🏢 商业区 | **如流 (Infoflow) —— 百度新一代 AI 办公协同平台** | `如流开放平台` | https://infoflow.baidu.com | `如流机器人 Webhook / 如流 OpenAPI` | SSO 同号 / OAuth 2.0 / API Key / Console / 开放平台 |
| 🏢 商业区 | **百度百聘 / 爱采购 (B2B) / 柠檬爱美等垂直行业平台** | `百度爱采购商家后台 & 百度商业开发者中心` | https://b2b.baidu.com | `百度爱采购接入 API` | OAuth 2.0 / API Key / Console / 计费绑定 |
| 🏭 工业区 | **百度智能云千帆大模型平台 (Qianfan：文心 5.0 / 文心闪电 / AgentBuilder)** | `百度智能云千帆大模型平台控制台` | https://console.bce.baidu.com/qianfan/overview | `OpenAI 兼容 SDK / qianfan Python SDK / appbuilder-sdk` | SSO 同号 / API Key / 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **百度智能云多层次身份认证 IAM & 基础云 (BCC / CCE / CFC / BOS)** | `百度智能云管理控制台 & IAM 访问控制` | https://console.bce.baidu.com/iam | `bcecmd CLI / bce-python-sdk / bce-sdk-js` | SSO 同号 / 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **百度 AI 开放平台 (ai.baidu.com：语音 / 文字识别 OCR / 人脸 / 翻译)** | `百度智能云文字识别 OCR / 语音技术控制台` | https://console.bce.baidu.com/ai | `baidu-aip Python/Java/Node SDK` | SSO 同号 / API Key / 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
| 🏭 工业区 | **飞桨 (PaddlePaddle) & 星河社区 (AI Studio) / 文心快码 (Comate)** | `飞桨星河社区 & 文心快码 Comate 官网` | https://aistudio.baidu.com | `paddlepaddle / paddleocr CLI / 文心快码 Comate 插件` | SSO 同号 / CLI/SDK / 开放平台 |
| 🏭 工业区 | **昆仑芯 (Kunlunxin AI 加速芯片) & 百舸 AI 异构计算平台** | `百度智能云百舸控制台` | https://cloud.baidu.com/product/baige.html | `XPU Runtime SDK / 百度百舸训练推理加速套件` | 服务账号/IAM / Console / CLI/SDK / 计费绑定 |
