# 3. Amazon (亚马逊)

> **国际巨头 · 美国** · 「消费电商、跨境卖家与 AWS 工业云严格分权，AWS Builder ID 轻装上阵」的硬核工业帝国

[← 返回知识库总览](../README.md) · [查看十企横向对比 →](../comparison-matrix.md)

## 🏙️ 城市规划总览

Amazon 是全球云计算工业区的开山鼻祖，它的城市规划理念与 Google 截然相反——讲究「政企隔离、最小权限」。你在 amazon.com 买东西看 Prime Video 的消费账号、你在 Seller Central 开跨境网店的卖家账号，以及你在 AWS 开服务器的云主账号（Root User），在现代架构中是高度隔离的独立户口！更有意思的是，为了不让个人开发者为了用一下 AI 编程助手（Amazon Q Developer / Kiro IDE）还得绑信用卡开一个重型 AWS 云账号，亚马逊专门发明了一张「轻量级开发者身份证」——AWS Builder ID。

| 维度 | 核心身份 / 载体 |
| :--- | :--- |
| 🏠 **居民个人户口 (C端主账号)** | Amazon Customer Account (amazon.com 购物/Prime/Kindle) |
| 🏢 **商户/企业组织执照 (B端租户)** | Amazon Seller Central (卖家) / Amazon Ads / AWS Organization |
| 🏭 **工业区云与权限中枢 (Cloud IAM)** | `AWS Account Root User → IAM User/Role + AWS Builder ID (个人开发者)` |
| 🤖 **2026 旗舰 AI 跨三区矩阵** | Alexa+ / Amazon Q Business / Amazon Bedrock (Nova & Claude) + Kiro IDE |

## 🪪 主体账号与三区鉴权拓扑图

```mermaid
flowchart LR
  root["🪪 根户籍/主体层: 三权分立户口：Customer ∥ Seller ∥ AWS Account ∥ Builder ID\n亚马逊生态四大独立身份域（即使填同一个邮箱，权限与账单也彼此隔离）"]
  life["🏠 生活区身份 · Amazon.com 消费号 + Developer Portal\n管购物、Prime Video、Kindle、Alexa 设备；通过 developer.amazon.com 开发 Alexa 技能与 Fire TV 应用"]
  biz["🏢 商业区身份 · Seller Central (卖家) & Ads 广告户\n跨境电商卖家店铺、FBA 物流库存与广告投放，实行极其严苛的防关联风控"]
  ind["🏭 工业区锚点 · AWS Account (12位ID) + Builder ID\n企业用 AWS Organizations + IAM Role 管云资源；个人直接用免费 AWS Builder ID 登录 Kiro IDE 与 Q Developer"]
  root -. "Login with Amazon (LWA OAuth 2.0)" .-> life
  root -- "SP-API (LWA Token + AWS IAM/SigV4)" --> biz
  root == "IAM Role (STS SigV4) / Builder ID" ==> ind
```

### 🔍 账号户籍与云盘配额四大铁律

- 【AWS 账号 ≠ 亚马逊购物账号】早期 AWS 曾与 amazon.com 共享底层密码，导致不少开发者因为买书触发电商风控而连带锁死公司生产服务器！如今 AWS 强烈建议为每个 AWS Account (12位数字 ID) 使用独立企业邮箱，并通过 AWS Organizations + IAM Identity Center 集中管理。
- 【AWS Builder ID 是什么新户口？】这是亚马逊为「自然人开发者」推出的免费个人通行证（无需绑信用卡、不属于任何公司 AWS 账号）。你用它就能直接登录 Kiro IDE (kiro.dev)、Amazon Q Developer 免费版、AWS Skill Builder 培训和 Builder Center 社区。
- 【Root 主账号必须锁进保险柜】在 AWS 工业区，注册账号时的邮箱叫 Root User（根用户）。最佳实践是：给 Root 开启硬件 MFA 后立刻封存，绝不给 Root 生成 AccessKey；日常无论人机操作全部走 IAM Identity Center (SSO) 或 IAM Role (STS 临时凭证)。
- 【云盘变迁史】亚马逊早在 2023 年底就关闭了 C 端个人网盘 Amazon Drive（仅保留 Amazon Photos 供 Prime 会员存照片）；在亚马逊生态里，一切文件存储几乎全部直奔工业区的鼻祖——Amazon S3 Bucket。

## 🗺️ 城市三区产品沙盘与开发者关联方式

### 🏠 生活区 (Consumer Life) — C端流量 · 娱乐 · 硬件 · 个人助手

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Amazon.com Marketplace & Prime** | 全球电商零售旗舰与 Prime 会员生活服务体系 | 绑定个人 Amazon Customer Account（含收货地址、Prime 会员与礼品卡余额）。 | [`Amazon Developer Portal (Login with Amazon)`](https://developer.amazon.com) | 第三方网站想接入「使用亚马逊账号登录」或成为亚马逊联盟客，分别使用 Login with Amazon (LWA OAuth 2.0) 与 Product Advertising API (PA-API 5.0，需 Amazon Associates 联盟号生成 AccessKey)。 | `Login with Amazon SDK / PA-API 5.0 SDK` | SSO 同号 · OAuth 2.0 · API Key · Console |
| **Alexa & Alexa+ (Echo 智能家居)** | 2025-2026 全面生成式 AI 化的家庭语音助手与智能家居中枢 | 用户侧绑定个人 Amazon 账号；开发者侧登录 Amazon Developer Portal 构建 Alexa Skills。 | [`Alexa Developer Console`](https://developer.amazon.com/alexa/console/ask) | 2025-2026 亚马逊推出由大模型驱动的 Alexa+，开发者可使用 Alexa Skills Kit (ASK) 或接入 LLM Agent 协议，后台逻辑通常直接托管在 AWS Lambda 上，通过 Skill ID 与 LWA OAuth 进行 Account Linking（关联用户外部智能家居账号）。 | `ASK CLI / Alexa Skills Kit SDK` | SSO 同号 · OAuth 2.0 · Console · CLI/SDK · 开放平台 |
| **Prime Video / Amazon Music / Audible** | 流媒体影视、音乐与有声书数字内容矩阵 | 订阅权益直接挂载在个人 Amazon Customer Account / Prime 会员下。 | [`Prime Video Direct / ACX Portal`](https://videodirect.amazon.com) | 面向内容发行方提供封闭式内容管理后台，无面向普通第三方开发者的公开读写 API。 | `仅官方合作硬件集成 SDK` | SSO 同号 · 计费绑定 |
| **Kindle & Fire TV / Vega OS (Appstore)** | 电子书阅读生态与客厅电视流媒体硬件平台 | 用户购书与数字版权归属 Amazon 购物号；App 开发者通过 Amazon Developer Portal 免费入驻上架。 | [`Amazon Appstore Developer Console`](https://developer.amazon.com/apps-and-games) | 注册 Amazon Developer Account（免费，无需年费），提交 Fire TV / Fire Tablet 应用并使用 Appstore Billing SDK 实现应用内购买 (IAP)。 | `Amazon Appstore SDK / App Testing Service` | SSO 同号 · Console · 开发者认证 · 开放平台 |
| **Twitch** | 全球最大游戏与泛娱乐互动直播社区 | 拥有独立的 Twitch 账号体系（可绑定 Amazon Prime 账号领取 Prime Gaming 免费订阅权益）。 | [`Twitch Developer Console`](https://dev.twitch.tv/console) | 需在独立的 dev.twitch.tv 启用双重验证并注册应用，获取 Client ID 与 Client Secret，通过 Twitch OAuth 2.0 调取 Helix REST API 或订阅 EventSub WebSocket 弹幕/打赏实时事件。 | `Twitch CLI / Helix API / EventSub` | OAuth 2.0 · Console · CLI/SDK · 开放平台 |
| **Amazon Photos (原 Amazon Drive 照片库)** | 面向 Prime 会员的无限量原画质照片云端备份相册 | 挂载在个人 Amazon 消费账号配额下（非 Prime 会员享 5GB 免费空间）。 | [`无公开第三方写入 API（Amazon Drive 已停服）`](https://www.amazon.com/photos) | 重要提醒：Amazon Drive 通用个人网盘已于 2023 年底正式关停，Amazon Photos 亦已关闭向普通第三方开发者发放新的 Cloud Drive API 权限；任何云存储需求请直接使用工业区 Amazon S3。 | `已迁往 Amazon S3 SDK` | SSO 同号 · 云盘存储 |

### 🏢 商业区 (Business & Docs) — 办公云盘 · 协同组织 · 广告 · 电商支付

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Amazon Seller Central & Vendor Central** | 全球跨境电商第三方卖家（3P）与自营供应商（1P）经营大本营 | 完全独立的卖家商业户口，严格校验公司营业执照、法人身份证、双币信用卡与收款银行账户（严禁同一主体无报备多开关联店铺）。 | [`Seller Central Developer Central`](https://sellercentral.amazon.com) | 自动化 ERP 对接亚马逊店铺必须调用「Selling Partner API (SP-API)」：需要先完成开发者资质审核，结合 Login with Amazon (LWA) OAuth 2.0 Refresh Token 获取卖家店铺授权（最新 SP-API 已简化掉早期繁琐的 AWS IAM SigV4 双重签名，直接基于 LWA OAuth 2.0 Bearer Token 调用）。 | `Selling Partner API (SP-API) SDK` | OAuth 2.0 · Console · 开发者认证 · 开放平台 |
| **Amazon Ads (Sponsored Products / DSP)** | 全球第三大数字广告平台，覆盖站内商品搜索广告与 Prime Video 视频流广告 | 与 Seller Central 或 Vendor Central 店铺账号关联，拥有独立的广告 Profile ID 与广告预算账单。 | [`Amazon Ads API Developer Portal`](https://advertising.amazon.com/API/docs) | 通过 Login with Amazon (LWA) 创建 Client ID，申请 Amazon Ads API 权限；调用时请求头必须同时携带 `Authorization: Bearer <access_token>`、`Amazon-Advertising-API-ClientId` 与目标店铺的 `Amazon-Advertising-API-Scope (Profile ID)`。 | `Amazon Ads REST API v3` | OAuth 2.0 · Console · 计费绑定 |
| **Buy with Prime & Amazon Pay / MCF** | 将亚马逊 Prime 结账按钮与 FBA 多渠道物流配送能力输出给独立站 | 商户侧绑定 Seller Central / Amazon Pay 商户号；消费者侧用自己的 Amazon 购物号一键付款。 | [`Amazon Pay Merchant Central`](https://pay.amazon.com) | 商户生成 Public/Private RSA 密钥对与 Store ID，使用非对称签名调用 Amazon Pay API v2 处理独立站收单。 | `Amazon Pay SDK / Buy with Prime GraphQL API` | SSO 同号 · OAuth 2.0 · 服务账号/IAM · 计费绑定 |
| **Amazon Q Business (原 Amazon Kendra 企业助手)** | 面向企业员工的内部知识库问答、BI 报表生成与业务流程智能体 | 不绑定个人消费号！必须对接企业内部身份源（通过 AWS IAM Identity Center 对接 Okta、Entra ID 或 Google Workspace）。 | [`AWS Management Console (Amazon Q Business)`](https://console.aws.amazon.com/amazonq) | 按企业订阅席位（Lite/Pro）计费，最核心能力是「ACL 权限感知检索」——员工在 Q Business 里提问时，系统根据其 IAM Identity Center 身份只检索该员工在 S3/SharePoint/Jira 中有权限看到的文档。 | `AWS SDK (QBusiness client)` | SSO 同号 · 服务账号/IAM · Console · 计费绑定 |
| **Amazon Connect & AWS Wickr / WorkSpaces** | AI 云呼叫中心客服系统、端到端加密企业通讯与云桌面 | 作为托管企业 SaaS 运行在公司的 AWS Account 下，客服坐席可对接企业 SAML 2.0 SSO。 | [`AWS Console (Amazon Connect)`](https://console.aws.amazon.com/connect) | 通过 AWS IAM Role 与 Amazon Lex / Amazon Bedrock 实时语音流无缝集成，实现 AI 电话客服自动接听与工单录入。 | `Amazon Connect Streams JS API / AWS SDK` | SSO 同号 · 服务账号/IAM · Console · 计费绑定 |
| **AWS Marketplace (企业软件采购商城)** | 全球最大云端 B2B 软件与第三方大模型订阅采购市场 | 买方与卖方均使用各自的 12 位 AWS Account ID，软件订阅费直接合并进公司的月度 AWS 账单。 | [`AWS Marketplace Management Portal`](https://aws.amazon.com/marketplace/management) | SaaS 厂商上架产品需接入 AWS Marketplace Metering & Entitlement API，通过 IAM Role 校验客户是否已付费订阅。 | `AWS Marketplace Catalog & Metering API` | 服务账号/IAM · Console · 计费绑定 · 开放平台 |

### 🏭 工业区 (Cloud & Developer) — 公有云算力 · 大模型 API · IAM · 对象存储

| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Amazon Bedrock (含 Amazon Nova / Claude / AgentCore)** | AWS 旗舰 Serverless 大模型托管底座（汇聚自研 Nova 全系、Anthropic Claude 4.x、Llama 4 等）与 AgentCore 智能体运行时 | 完全归属于 12 位 AWS Account ID，按 Region（如 us-east-1）与 IAM 策略管控模型访问权限与按 Token 计费。 | [`AWS Management Console (Amazon Bedrock)`](https://console.aws.amazon.com/bedrock) | 既支持传统的 AWS IAM Role + SigV4 签名调用（`InvokeModel` / `Converse` API），也支持 2025-2026 新增的 Bedrock API Key 简化接入，并推出 Bedrock AgentCore 托管生产级 MCP 智能体。 | `boto3 (bedrock-runtime) / AWS CLI / Strands Agents SDK` | 服务账号/IAM · API Key · Console · CLI/SDK · 计费绑定 |
| **Kiro IDE (kiro.dev) & Amazon Q Developer** | 2025-2026 AWS 重磅推出的 Spec 驱动型 AI 编程 IDE (Kiro) 与全生命周期代码/运维助手 (Q Developer) | 支持「双轨登录」：① 个人开发者用免费的 AWS Builder ID 一键登录（无需 AWS 账号）；② 企业员工用公司 AWS IAM Identity Center 登录享 Pro 订阅。 | [`Kiro IDE / AWS IAM Identity Center`](https://kiro.dev) | Kiro 基于 Amazon Bedrock 构建（自动路由 Claude Sonnet/Opus 与 Amazon Nova），支持 Spec-driven 开发与原生 MCP 协议；同一套凭证同时打通 Kiro IDE 桌面端、Kiro CLI 与 VS Code 中的 Amazon Q 插件。 | `Kiro IDE / Kiro CLI / Amazon Q CLI` | SSO 同号 · 服务账号/IAM · CLI/SDK |
| **AWS IAM / AWS Organizations / IAM Identity Center** | 工业云权限鼻祖：多账号组织治理（Organizations）、员工单点登录（Identity Center）与细粒度角色策略（IAM） | 顶层由 Management Account 统管多个 Member AWS Accounts（如 dev/staging/prod 分账号隔离），所有账单由 Consolidated Billing 汇总。 | [`AWS IAM Console`](https://console.aws.amazon.com/iam) | 核心铁律：弃用长期静态 IAM User AccessKey (`AKIA...`)，全面改用 IAM Role + AWS STS `AssumeRole` 生成临时凭证 (`ASIA...`)。本地开发用 `aws sso login` 走 IAM Identity Center；GitHub Actions 用 OIDC 角色扮演。 | `AWS CLI v2 / boto3 / AWS CDK` | SSO 同号 · 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **Amazon EC2 / ECS / EKS / AWS Lambda** | 弹性云服务器、容器集群与全球 Serverless 函数计算标杆 | 运行在指定 AWS Account 与 VPC 网络边界内。 | [`AWS Management Console`](https://console.aws.amazon.com) | EC2 通过 Instance Profile (IMDSv2)、EKS 通过 Pod Identity、Lambda 通过 Execution Role 自动在运行环境中注入临时 IAM 凭证，代码内零密钥直连 S3 或 DynamoDB。 | `AWS CLI / AWS SAM / AWS CDK / Terraform` | 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **Amazon S3 / DynamoDB / Aurora** | 全球对象存储事实标准（S3）、毫秒级 Serverless NoSQL（DynamoDB）与云原生关系数据库 | 完全归属于 AWS Account 的工业级存储，是全球无数 App 真正的底层「云盘与数据库底座」。 | [`AWS S3 / DynamoDB Console`](https://console.aws.amazon.com/s3) | S3 默认开启 Block Public Access（严防配置失误导致数据裸奔），前端网页/App 上传文件通过后端 IAM Role 签发 S3 Presigned URL；静态网站分发则通过 CloudFront OAC (Origin Access Control) 私有回源。 | `aws s3 CLI / @aws-sdk/client-s3 / boto3` | 服务账号/IAM · Console · CLI/SDK · 计费绑定 |
| **Amazon SageMaker Unified Studio** | 融合数据湖仓、Spark 分析、模型训练微调与 Bedrock 生成式 AI 的一体化数据科学工作台 | 绑定在企业 AWS Account 与 IAM Identity Center 域下，实现数据工程与 AI 团队共享项目空间。 | [`Amazon SageMaker Console`](https://console.aws.amazon.com/sagemaker) | 通过 IAM Identity Center 为数据科学家分配 SSO 登录权限，底层细粒度表级权限由 AWS Lake Formation 与 IAM Role 共同裁决。 | `SageMaker Python SDK / boto3` | SSO 同号 · 服务账号/IAM · Console · CLI/SDK · 计费绑定 |

## 🤖 同一套 AI 大模型如何横跨三区？

| 所在区域 | 代表产品 | 账号与计费隔离机制 |
| :--- | :--- | :--- |
| 🏠 生活区 AI | **Alexa+ & Rufus 购物助手** | 绑定个人 Amazon 购物账号，在 Echo 音箱与手机 App 上提供生成式语音管家 Alexa+（Prime 会员免费包含），以及电商搜品 AI 导购 Rufus。 |
| 🏢 商业区 AI | **Amazon Q Business & 卖家 AI 工具** | 面向企业员工的内部知识问答智能体（按 IAM Identity Center 席位订阅），以及 Seller Central 后台帮跨境卖家自动写商品 Listing 和生成广告图的 AI 套件。 |
| 🏭 工业区 AI | **Amazon Bedrock (Nova/Claude) + Kiro IDE** | 开发者在 AWS 账号下通过 Bedrock API 调用自研 Amazon Nova 与 Anthropic Claude 4.x 并用 Bedrock AgentCore 部署智能体；写代码则用 AWS Builder ID 登录 Kiro IDE (kiro.dev) 与 Amazon Q Developer。 |

## ⚠️ 开发者高频踩坑预警

- 把 Root 账号的 AccessKey 写进代码：AWS Root User 拥有删库销号的最高权限。一旦泄漏在 GitHub 上，几分钟内就会被黑客扫走挖矿产生天价账单！务必用 IAM Role + 预算告警 (AWS Budgets)。
- 跨境卖家 SP-API 与 AWS 云账号混淆：申请亚马逊电商卖家接口 (SP-API) 必须在 Seller Central 后台注册开发者资料并走 Login with Amazon (LWA) OAuth，单开一个 AWS 云计算账号是拿不到卖家店铺数据的。
- 寻找个人网盘 API 无果：Amazon Drive 早已关停，亚马逊没有类似 Google Drive / OneDrive 的通用办公网盘开放接口，文件存储请一律用工业区 Amazon S3。
- Kiro IDE 与 Amazon Q Developer 的关系：2025-2026 亚马逊推出独立 Agentic IDE —— Kiro (kiro.dev)，主打 Spec-driven（先写需求规范再由 Agent 自动规划实现），与现有 VS Code/JetBrains 插件形态的 Amazon Q Developer 互补，两者均支持 AWS Builder ID 登录。

---

[← 上一篇：Microsoft (微软)](./microsoft.md) · [返回知识库目录](../README.md) · [下一篇：Apple (苹果) →](./apple.md)
