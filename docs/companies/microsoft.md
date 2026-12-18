# 2. Microsoft (微软)

> **国际巨头 · 美国** · 「个人 MSA 与企业 Entra ID 双轨并行，Microsoft Graph 一网统管」的联邦大都会

[← 返回知识库总览](../README.md) · [查看十企横向对比 →](../comparison-matrix.md)

## 🏙️ 城市规划总览

如果说 Google 是单点户口通天下，微软则是一座严格实行「个人居民（Microsoft Account, MSA）」与「企业公民（Microsoft Entra ID，原 Azure AD）」双轨户籍制的联邦大都会。哪怕你用同一个邮箱地址同时注册了个人版和公司版，登录框也会弹窗问你「选个人账号还是工作/学校账号」。而在开发者眼里，微软最优雅的设计是修了一条贯穿全城的超级地铁——Microsoft Graph API（graph.microsoft.com）：只要在 Entra ID 注册一个应用，就能用同一套 Token 读写用户的 OneDrive 云盘、Outlook 邮件、Teams 消息和 Excel 表格。

| 维度 | 核心身份 / 载体 |
| :--- | :--- |
| 🏠 **居民个人户口 (C端主账号)** | Microsoft Account (MSA: Outlook/Xbox/个人 Windows) |
| 🏢 **商户/企业组织执照 (B端租户)** | Microsoft Entra ID (原 Azure AD 组织租户 Tenant) |
| 🏭 **工业区云与权限中枢 (Cloud IAM)** | `Entra Tenant → Management Group → Azure Subscription → Resource Group` |
| 🤖 **2026 旗舰 AI 跨三区矩阵** | Copilot App / M365 Copilot / GitHub Copilot / Microsoft Foundry |

## 🪪 主体账号与三区鉴权拓扑图

```mermaid
flowchart LR
  root["🪪 根户籍/主体层: MSA (个人户口) ∥ Entra ID (企业租户)\n微软著名的双轨身份引擎（通过 Microsoft Identity Platform 统一发证）"]
  life["🏠 生活区身份 · 个人 MSA + GitHub 独立户口\n管辖 Windows 个人版、Xbox Live、OneDrive 个人版 (5GB) 及关联的 GitHub 账号"]
  biz["🏢 商业区中枢 · M365 组织租户 + Microsoft Graph\n企业员工的 OneDrive for Business (1TB+)、SharePoint、Teams、Outlook 统一挂载于 Entra 租户"]
  ind["🏭 工业区锚点 · Azure Subscription (订阅) & RBAC\n在 Entra 租户下挂载计费「订阅 (Subscription)」→ 资源组 (Resource Group) → 托管标识"]
  root -. "MSA OAuth 2.0 / GitHub OAuth" .-> life
  root -- "Microsoft Graph API (Delegated / App-only)" --> biz
  root == "Service Principal / Managed Identity" ==> ind
```

### 🔍 账号户籍与云盘配额四大铁律

- 【个人号 vs 工作号双轨制】MSA（个人 @outlook.com）和 Entra ID（企业/学校 @company.com）是两套独立的身份目录。开发应用时必须在 Entra App Registration 里选择 Supported account types（仅本企业租户、任意企业租户，或包含个人 MSA）。
- 【OneDrive 云盘也是双胞胎】个人 OneDrive (5GB 免费) 绑在 MSA 上；企业 OneDrive for Business (1TB 起) 底层其实是 SharePoint Online 的个人站点。值得庆幸的是，开发者用同一个 Microsoft Graph API (`/me/drive`) 就能透明读写这两种云盘！
- 【租户管人，订阅管钱】在 Azure 工业区里，Entra ID Tenant（租户）只负责管「人、应用注册（App Registration）和服务主体（Service Principal）」；而真正花钱买虚拟机、调大模型的是 Azure Subscription（订阅）。一个租户下可以挂多个订阅分部门记账。
- 【GitHub 与 LinkedIn 的独立户籍】虽然同属微软帝国，但 GitHub 账号与 LinkedIn 账号至今保持独立的登录体系与独立的开发者控制台（GitHub Developer Settings / LinkedIn Developer Portal），仅在账单或 Copilot Enterprise 层可与 Azure/Entra 关联。

## 🗺️ 城市三区产品沙盘与开发者关联方式

### 🏠 生活区 (Consumer Life) — C端流量 · 娱乐 · 硬件 · 个人助手

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Windows 11 & Microsoft Store** | 全球桌面操作系统霸主与应用分发商店 | 用户使用个人 MSA 或企业 Entra ID 激活登录 Windows 并同步 BitLocker 恢复密钥与设置。 | [`Microsoft Partner Center (合作伙伴中心)`](https://partner.microsoft.com/dashboard) | 使用个人 MSA 关联注册 Windows 开发者账号（自 2025 年起微软已对个人开发者免除 Microsoft Store 入驻注册费！企业账号约 $99），通过 MSIX 打包或 Win32 直接提交上架。 | `Windows App SDK / WinUI 3 / winget CLI` | SSO 同号 · Console · CLI/SDK · 开发者认证 |
| **Xbox Network & Xbox Game Pass** | 主机/PC 跨平台游戏娱乐网络与云游戏订阅生态 | 玩家档案（Gamertag）、成就与云存档直接绑定个人 Microsoft Account (MSA)。 | [`Partner Center & PlayFab Console`](https://developer.microsoft.com/xbox) | 独立游戏走 ID@Xbox 或 Windows Creators Program，游戏内通过 Xbox Live SDK 获取玩家的 MSA XSTS Token；后端多人联机与经济系统常接入 Azure PlayFab API。 | `Microsoft Game Development Kit (GDK) / PlayFab SDK` | SSO 同号 · OAuth 2.0 · Console · 开发者认证 |
| **Microsoft Copilot (个人版) & Bing** | 面向普通消费者的日常 AI 搜索、语音伴侣与跨端助手 | 使用个人 MSA 登录保存对话历史；订阅 Copilot Pro 可在个人版 Word/Excel 中解锁 AI。 | [`Bing Webmaster Tools`](https://www.bing.com/webmasters) | 消费级 Copilot 无直接开发者 API；若要让自家网站进入 Bing/Copilot 检索源，需在 Bing Webmaster Tools 使用 IndexNow API key 实时推送网页更新。 | `IndexNow API` | SSO 同号 · API Key · Console |
| **OneDrive 个人版 & Outlook.com** | 面向个人家庭的照片备份云盘（免费 5GB，M365 家庭版 1TB/人）与个人邮箱 | 直接挂载在个人 MSA 主体账号配额下。 | [`Microsoft Entra Admin Center (App registrations)`](https://entra.microsoft.com) | 即使只针对个人 OneDrive/Outlook 用户，开发者也需要在 Entra (或 Azure Portal 的 App Registrations) 注册应用，勾选支持「Personal Microsoft accounts」，用 OAuth 2.0 申请 `Files.ReadWrite` 或 `Mail.Read` 权限调 Microsoft Graph。 | `Microsoft Graph SDK / OneDrive File Picker SDK` | SSO 同号 · OAuth 2.0 · 云盘存储 · Console |
| **LinkedIn (领英)** | 全球最大职场社交网络与商业人脉图谱 | 拥有完全独立的 LinkedIn 账号体系（不强制绑定 MSA），可自愿与微软工作账号绑定显示日程。 | [`LinkedIn Developer Portal`](https://www.linkedin.com/developers/) | 在 LinkedIn 独立开发者后台创建 App 并关联一个 LinkedIn 公司主页验证，通过标准 OAuth 2.0 (Sign In with LinkedIn using OpenID Connect / `w_member_social`) 分享动态或验证职场身份。 | `LinkedIn REST / Marketing API` | OAuth 2.0 · Console · 开放平台 |
| **Minecraft (我的世界) / Activision Blizzard** | 第一方超级游戏 IP 社区与创作者模组生态 | Minecraft Java/基岩版已全面强制迁移绑定至个人 Microsoft Account (MSA)。 | [`Minecraft Creator Portal`](https://developer.microsoft.com/minecraft) | 第三方启动器登录 Minecraft 必须先引导用户完成 MSA OAuth 2.0 授权 → 换取 Xbox Live Token → 换取 XSTS Token → 最终换取 Minecraft Access Token。 | `Minecraft Bedrock Scripting API` | SSO 同号 · OAuth 2.0 · 开放平台 |

### 🏢 商业区 (Business & Docs) — 办公云盘 · 协同组织 · 广告 · 电商支付

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Microsoft 365 (Word / Excel / PowerPoint / Outlook)** | 全球企业生产力办公套件与组织通讯标准 | 企业版挂载于公司 Microsoft Entra ID 租户并按员工分配 M365 许可证 (License)。 | [`Microsoft 365 Admin Center & Entra Portal`](https://admin.microsoft.com) | 所有办公数据统一通过 `https://graph.microsoft.com/v1.0` 暴露！支持两种模式：① 委托权限 (Delegated)：用户登录，代用户读写其邮件/Excel；② 应用程序权限 (Application)：由租户管理员同意后，后台服务用 Client Secret/证书静默读写全公司数据。 | `Microsoft Graph SDK / Office Add-ins JS API` | SSO 同号 · OAuth 2.0 · 服务账号/IAM · Console · CLI/SDK |
| **OneDrive for Business & SharePoint Online** | 企业级云盘（每员工 1TB+）与部门文档知识库站点 | 挂载于企业 Entra ID 租户配额下，文件受企业 DLP 数据防泄漏与条件访问策略保护。 | [`SharePoint Admin Center & Entra App Registration`](https://entra.microsoft.com) | 通过 Microsoft Graph API 的 `/drives` 与 `/sites` 端点统一访问。若构建企业 RAG 知识库，推荐使用 `Sites.Selected` 权限，仅向你的服务主体授予特定 SharePoint 知识库站点的只读权，避免过度授权。 | `Microsoft Graph SDK / SharePoint Framework (SPFx)` | SSO 同号 · OAuth 2.0 · 服务账号/IAM · 云盘存储 · Console |
| **Microsoft Teams** | 企业即时通讯、音视频会议与协同工作台宿主容器 | 完全基于 Entra ID 组织架构、Microsoft 365 Groups 与 SharePoint 文件底层构建。 | [`Developer Portal for Teams`](https://dev.teams.microsoft.com) | 在 Teams 开发者门户（底层自动在 Entra ID 创建 App Registration 与 Azure Bot 资源）创建群聊机器人、消息扩展或 Tab 页小程序，支持 Teams SSO 免弹窗获取当前员工身份。 | `Teams Toolkit (VS Code) / Bot Framework SDK / Teams AI Library` | SSO 同号 · OAuth 2.0 · Console · CLI/SDK · 开放平台 |
| **Microsoft 365 Copilot & Copilot Studio** | 深入企业办公图谱的 AI 副驾驶与低代码企业智能体定制平台 | 绑定在企业 Entra ID 租户下，严格继承当前员工在 Microsoft Graph 中的文件阅读权限（不会越权搜出老板的薪资表）。 | [`Microsoft Copilot Studio`](https://copilotstudio.microsoft.com) | 开发者可通过 TypeSpec / OpenAPI 编写 Declarative Agents（声明式智能体）或 Graph Connectors，将公司内部 ERP 数据库接入 M365 Copilot 对话框。 | `Microsoft 365 Agents Toolkit / Copilot Studio` | SSO 同号 · OAuth 2.0 · Console · 开放平台 |
| **Power Platform (Power Apps / Automate / BI)** | 企业商业智能大屏、RPA 流程自动化与低代码应用平台 | 基于 Entra ID 员工身份与 Dataverse 企业数据底座运行。 | [`Power Platform Admin Center`](https://admin.powerplatform.microsoft.com) | 专业开发者可将自建的后端 REST API 封装为 Custom Connector（自定义连接器，支持 OAuth 2.0 或 API Key），供业务人员在 Power Automate 工作流中拖拽调用。 | `Power Platform CLI (pac) / Power BI REST API` | SSO 同号 · OAuth 2.0 · API Key · Console · CLI/SDK |
| **Dynamics 365 & Microsoft Advertising** | 企业级 ERP/CRM 核心业务系统与必应/跨网广告投放平台 | Dynamics 365 深度绑定企业 Entra ID 租户；Microsoft Advertising 支持 MSA 或工作账号登录。 | [`Dynamics 365 / Microsoft Advertising Portal`](https://ads.microsoft.com) | Dynamics 365 底层即 Dataverse Web API，使用 Entra ID OAuth 2.0 Service Principal 鉴权；广告 API 则需申请 Developer Token + OAuth 2.0。 | `Dataverse SDK / Bing Ads SDK` | SSO 同号 · OAuth 2.0 · 服务账号/IAM · 计费绑定 |

### 🏭 工业区 (Cloud & Developer) — 公有云算力 · 大模型 API · IAM · 对象存储

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Microsoft Foundry (原 Azure AI Foundry / AI Studio)** | 2026 统一企业级 AI 平台：汇聚 Azure OpenAI (GPT-4.5/5)、Claude、Llama、DeepSeek 与 Foundry Agent Service | 构建在 Azure Subscription 之上，通过 Foundry Hub → Foundry Project 两级架构组织团队资源与配额。 | [`Microsoft Foundry Portal`](https://ai.azure.com) | 重要演进：经历了 Azure AI Studio → Azure AI Foundry → Microsoft Foundry (2025.11~2026) 的品牌统一，检索组件同步升级为 Foundry IQ (原 Azure AI Search)。支持 Project API Key 极速调用，生产环境强烈推荐启用 Microsoft Entra ID (DefaultAzureCredential / Managed Identity) 免密钥鉴权。 | `Azure AI Foundry SDK (azure-ai-projects) / az ai` | SSO 同号 · 服务账号/IAM · API Key · Console · CLI/SDK · 计费绑定 |
| **GitHub & GitHub Copilot / Models** | 全球代码托管心脏、CI/CD Actions 与 AI 结对编程智能体 | 拥有独立的 GitHub Account 户口（企业版 GitHub Enterprise Managed Users 可由公司 Entra ID 统一接管 SSO）。 | [`GitHub Developer Settings`](https://github.com/settings/developers) | 提供三类核心凭证：① Fine-grained Personal Access Token (PAT，精确到单仓库权限)；② GitHub App (最推荐的组织级细粒度自动化身份)；③ OAuth App。GitHub Actions 部署到 Azure/AWS/GCP 支持 OIDC 免密钥直连。 | `gh CLI / Octokit SDK / GitHub Copilot Extensions` | SSO 同号 · OAuth 2.0 · API Key · 服务账号/IAM · Console · CLI/SDK |
| **Microsoft Entra ID (原 Azure Active Directory)** | 微软全生态的身份户籍总局：统管员工 SSO、App 注册、服务主体与外部客户 CIAM | 每个 Azure 订阅与 M365 组织都必须唯一信任一个 Entra ID Tenant (租户 ID / Directory ID)。 | [`Microsoft Entra Admin Center`](https://entra.microsoft.com) | 开发者在「App registrations」登记应用获 `Application (client) ID` 与 `Directory (tenant) ID`；该应用在当前租户内自动实例化为一个「Service Principal (服务主体，类似 GCP 的服务账号)」，可为其分配客户端密码 (Client Secret)、X.509 证书或联合身份凭据。 | `MSAL (Microsoft Authentication Library) / az ad` | SSO 同号 · OAuth 2.0 · 服务账号/IAM · Console · CLI/SDK |
| **Azure Compute (VMs / AKS / Container Apps / Functions)** | 全球级弹性云计算、托管 Kubernetes 与 Serverless 函数计算 | 层级严格遵循：Entra Tenant → Management Group → Subscription (计费边界) → Resource Group (资源组) → Resource。 | [`Azure Portal`](https://portal.azure.com) | 在工业区内部强烈推荐使用「托管标识 (Managed Identity)」：给 Azure Container App 或 VM 勾选开启 System-assigned Managed Identity，代码里只需一行 `new DefaultAzureCredential()` 就能免密码安全访问 Key Vault、数据库或大模型。 | `Azure CLI (az) / Bicep / Terraform azurerm` | SSO 同号 · 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **Azure Storage (Blob) / Cosmos DB / Microsoft Fabric** | 工业级海量对象存储、全球分布式多模数据库与 OneLake 大数据一体机 | 归属于 Azure Subscription 下的 Resource Group，与个人/企业 OneDrive 云盘彻底隔离。 | [`Azure Portal & Microsoft Fabric Portal`](https://app.fabric.microsoft.com) | Azure Blob Storage 支持三种鉴权：① Entra ID RBAC 角色（如 Storage Blob Data Contributor，最安全）；② Storage Account Access Key（主密钥，权限过大慎用）；③ SAS (Shared Access Signature，带过期时间的临时签名 URL)。 | `@azure/storage-blob / @azure/cosmos / az storage` | 服务账号/IAM · API Key · Console · CLI/SDK · 计费绑定 |
| **VS Code & Visual Studio / Dev Box** | 全球最流行代码编辑器、插件市场与云端开发工作站 | VS Code 可选择用 GitHub Account 或 Microsoft Account 登录以同步配置与启用 Copilot。 | [`Visual Studio Marketplace Publisher Portal`](https://marketplace.visualstudio.com/manage) | 发布 VS Code 插件需在 Azure DevOps 后台生成一条具有 Marketplace (Publish) 权限的 Personal Access Token (PAT)，通过 `vsce publish` 命令行一键推送到插件市场。 | `vsce CLI / VS Code Extension API` | SSO 同号 · API Key · Console · CLI/SDK · 开放平台 |

## 🤖 同一套 AI 大模型如何横跨三区？

| 所在区域 | 代表产品 | 账号与计费隔离机制 |
| :--- | :--- | :--- |
| 🏠 生活区 AI | **Microsoft Copilot (个人版)** | 绑定个人 MSA 账号，在 Windows 11、Edge 浏览器与手机 App 提供日常对话与图像生成；付费版 Copilot Pro 解锁个人版 Office AI。 |
| 🏢 商业区 AI | **Microsoft 365 Copilot & Copilot Studio** | 绑定企业 Entra ID 租户席位（通常需 M365 基础许可证 + Copilot 附加许可），通过 Microsoft Graph 检索企业内部 SharePoint/OneDrive/Teams 数据。 |
| 🏭 工业区 AI | **Microsoft Foundry & GitHub Copilot** | 开发者在 ai.azure.com (Microsoft Foundry，原 Azure AI Foundry) 使用 Azure Subscription 按 Token 调用 OpenAI/Claude/Llama/DeepSeek 模型并构建 Agent；写代码则用绑定 GitHub 账号的 GitHub Copilot。 |

## ⚠️ 开发者高频踩坑预警

- 同名邮箱的「个人号 vs 工作号」精神分裂：如果开发者用公司邮箱同时注册过个人 MSA，登录 Azure Portal 时选错身份会导致找不到订阅。务必检查右上角当前所在的 Entra Directory (Tenant)。
- Azure AD 与 Azure AI Studio 连续改名：Azure AD 现已全面改称 Microsoft Entra ID；而 Azure AI Studio 在 2024 年底改名 Azure AI Foundry 后，于 2025 年底至 2026 年再次更名为 Microsoft Foundry（其中 Azure AI Search 在 AI 场景下亦称为 Foundry IQ）。
- App Registration 与 Enterprise Application 傻傻分不清：在 Entra ID 中，「App Registration（应用注册）」是你在自家租户里定义的软件图纸（全局唯一 AppID）；而「Enterprise Application（企业应用/Service Principal）」是这张图纸在某个具体租户里落地生成的权限实例。
- 把 OneDrive API 当成 Azure Blob 用：OneDrive 属于商业区协同云盘（受 Microsoft Graph 用户速率限制），应用生产环境的静态资源与海量文件必须存工业区的 Azure Blob Storage。

---

[← 上一篇：Google (Alphabet)](./google.md) · [返回知识库目录](../README.md) · [下一篇：Amazon (亚马逊) →](./amazon.md)
