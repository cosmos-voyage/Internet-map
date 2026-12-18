/* ==========================================================================
   Part 2: 5 China Tech Giants (Alibaba, Tencent, Huawei, ByteDance, Baidu)
   + Cross-Company Comparison Matrix & 2025-2026 Rename Tracker
   Verified as of Late 2026
   ========================================================================== */

window.CHINA_COMPANIES = [
  /* ========================================================================
     6. ALIBABA (阿里巴巴 & 蚂蚁集团生态关联)
     ======================================================================== */
  {
    id: "alibaba",
    name: "阿里巴巴 (Alibaba & 蚂蚁生态)",
    region: "china",
    regionLabel: "中国巨头 · 杭州",
    monogram: "阿",
    brandColor: "#EA580C",
    slogan: "「消费淘宝号、办公钉钉号、商业多套开放平台与阿里云 RAM 分立而治」的商业联邦",
    cityMetaphor:
      "阿里的城市版图围绕「商业交易、协同办公与云计算」分成几个特征鲜明的行政区：在生活区，一张淘宝/支付宝账号（注：支付宝属关联方蚂蚁集团，但账号底层历史渊源极深，至今仍是阿里系最常用的扫码登录源）通行淘宝、天猫、闲鱼、饿了么、高德与优酷；但在开发者眼里，阿里的商业区和工业区并不是像 Google 那样装在同一个控制台里，而是实行「诸侯分治」——做电商 ERP 要去『淘宝开放平台』拿 AppKey，做企业办公机器人要去『钉钉开放平台』拿 CorpId，做收银台要去『支付宝开放平台』配公私钥，调地图要去『高德开放平台』，而买服务器和调大模型则要去工业区『阿里云控制台 & 百炼平台』用 RAM 子用户 AK/SK！理清这五扇大门的对应关系，你就彻底看懂了阿里生态。",
    idSummary: {
      consumerId: "淘宝账号 (打通天猫/闲鱼/88VIP) + 支付宝账号 (蚂蚁集团)",
      orgId: "钉钉企业组织 (CorpId) + 淘宝/天猫千牛商家号 + 1688 商户",
      cloudId: "阿里云主账号 (Alibaba Cloud Account) → 资源目录 → RAM 子用户 / RAM 角色",
      aiStack: "千问 App (原通义 App) / 夸克 AI / 钉钉 AI 助理 / 阿里云百炼 (DashScope) & 通义灵码"
    },
    topology: {
      rootTitle: "淘宝/支付宝个人号 ∥ 钉钉组织号 ∥ 阿里云主账号",
      rootSub: "支持淘宝/支付宝/钉钉扫码互通登录，但各开放平台开发者资质与密钥完全独立",
      branches: [
        {
          zone: "🏠 生活区身份",
          title: "淘宝账号 & 高德/夸克/千问通行",
          desc: "88VIP 串联淘宝、优酷、饿了么、高德、夸克网盘；C 端 AI 统一更名为「千问 App」",
          auth: "淘宝/支付宝 OAuth 授权登录"
        },
        {
          zone: "🏢 商业区五大门户",
          title: "淘宝开放平台 / 钉钉 / 支付宝 / 阿里妈妈",
          desc: "每个商业板块拥有独立的开放平台控制台、独立的企业实名认证与独立的 AppKey+AppSecret",
          auth: "TOP 签名 / 钉钉 access_token / 支付宝 RSA2"
        },
        {
          zone: "🏭 工业区锚点",
          title: "阿里云主账号 → RAM 访问控制",
          desc: "统管 ECS、OSS 对象存储与阿里云百炼大模型；生产严禁直接用主账号 AK，必须建 RAM 子用户或角色",
          auth: "RAM AK/SK / STS Token / 百炼 API-Key"
        }
      ],
      truths: [
        "【扫码能登阿里云 ≠ 凭证互通】你可以用支付宝、淘宝或钉钉 App 扫码一键登录阿里云控制台并自动完成实名认证，但阿里云的 `RAM AccessKey (AK/SK)` 绝对调不通淘宝开放平台、钉钉开放平台或高德地图 API！它们各自有独立的 Key。",
        "【2025.11~2026 AI 品牌大统一：从此只有『千问』】阿里在 2025 年 11 月将原 C 端「通义 App」正式升级更名为「千问 App」(v5.0)，并在 2026 年初全面统一 AI 主品牌为「千问 (Qwen)」，解决以往用户分不清通义和千问的困惑；而开发者调用千问大模型 API 的唯一工业区正门是「阿里云百炼 (DashScope)」。",
        "【个人云盘 vs 工业对象存储】生活区的「阿里云盘 / 夸克网盘」是面向 C 端用户的个人网盘（挂在个人手机号/88VIP 配额下，阿里云盘开放平台支持第三方 OAuth 挂载）；而工业区的「阿里云 OSS (Object Storage Service)」是面向开发者的海量对象存储 Bucket，两者计费与控制台完全分开。",
        "【支付宝与阿里的企业边界】支付宝开放平台（`open.alipay.com`）在法律与股权主体上属于蚂蚁集团（Ant Group），虽然在小程序、移动支付和实名认证上与阿里系水乳交融，但拥有完全独立的商户号（PID/AppID）与公钥证书体系。"
      ]
    },
    zones: {
      life: [
        {
          name: "淘宝 / 天猫 / 闲鱼 (消费电商矩阵)",
          role: "中国最大综合电商零售平台与 C2C 闲置交易社区",
          accountLink: "C 端统一使用淘宝账号登录，88VIP 会员打通跨应用权益。",
          consoleName: "淘宝开放平台 (Taobao Open Platform, TOP)",
          consoleUrl: "https://open.taobao.com",
          authDetail: "注意：普通个人开发者无法随便拉取淘宝用户订单！只有入驻「淘宝开放平台」成为认证商家自研或第三方 ISV 服务商（聚石塔安全合规要求），获取 `AppKey + AppSecret` 并经商家 OAuth 授权拿到 `SessionKey` 后，方可调用 TOP 接口。",
          cliSdk: "TOP SDK (Java/PHP/Python/.NET) / 淘宝小程序开发者工具",
          tags: ["SSO", "OAuth", "APIKey", "Console", "DevProgram", "OpenPlatform"]
        },
        {
          name: "千问 App (原通义 App, qianwen.com)",
          role: "2025.11 正式由「通义」升级更名的阿里旗舰个人 AI 助手与全能 AI 生活入口",
          accountLink: "支持手机号、淘宝、支付宝、钉钉账号一键登录。",
          consoleName: "C 端应用 (开发者调模型请走工业区「阿里云百炼」)",
          consoleUrl: "https://www.qianwen.com",
          authDetail: "千问 App 面向普通用户完全免费开放聊天、文档精读、PPT 生成与智能体交互；开发者若需在自有代码里调用 Qwen3 / Qwen-Max 模型，必须前往阿里云百炼申请 DashScope API-Key。",
          cliSdk: "转用工业区 DashScope SDK / OpenAI 兼容接口",
          tags: ["SSO"]
        },
        {
          name: "高德地图 (Amap)",
          role: "国民级导航出行生活服务与国内开发者使用最广的 LBS 地图底座",
          accountLink: "C 端车机与收藏夹绑定高德/淘宝账号；开发者在独立的「高德开放平台」注册并完成个人或企业支付宝实名认证。",
          consoleName: "高德开放平台控制台",
          consoleUrl: "https://console.amap.com",
          authDetail: "在高德控制台创建应用后，按平台类型生成不同 Key：① `Web 服务 API Key`（后端 HTTP 地理编码/路径规划，配 IP 白名单）；② `Web 端 (JS API) Key`（必须同时配 `安全密钥 jscode` 或通过 Nginx 代理转发防盗刷）；③ Android/iOS SDK Key（绑定包名与 SHA1 签名）。",
          cliSdk: "AMap JS API 2.0 / 高德定位与导航 SDK / 高德 MCP Server",
          tags: ["SSO", "APIKey", "Console", "CLI", "Billing", "DevProgram"]
        },
        {
          name: "夸克 (Quark) & 阿里云盘 (aDrive)",
          role: "AI 搜索智能助手与两大主力个人云盘（88VIP 含夸克网盘 6TB 权益；阿里云盘主打不限速与开发者生态）",
          accountLink: "存储容量直接挂载在用户个人的夸克账号或阿里云盘账号会员配额下。",
          consoleName: "阿里云盘开放平台",
          consoleUrl: "https://www.yuque.com/aliyundrive/zpfszx",
          authDetail: "夸克网盘主要面向 C 端生态封闭运行；而「阿里云盘」专门推出了官方开放平台：开发者申请 `client_id` 与 `client_secret` 后，可通过标准 OAuth 2.0 引导用户扫码授权，调用 `/adrive/v1.0/openFile/*` 接口帮用户做 NAS 挂载（如 AList）、影音播放或自动备份。",
          cliSdk: "阿里云盘 OpenAPI (OAuth 2.0)",
          tags: ["SSO", "OAuth", "CloudDrive", "Console", "OpenPlatform"]
        },
        {
          name: "支付宝 (Alipay · 蚂蚁集团关联核心)",
          role: "十亿级国民数字支付钱包、城市政务生活服务与小程序超级宿主",
          accountLink: "独立实名金融级支付宝账号（与淘宝号双向绑定）。",
          consoleName: "支付宝开放平台",
          consoleUrl: "https://open.alipay.com",
          authDetail: "接入支付宝登录、小程序或当面付/手机网站支付，需在 `open.alipay.com` 创建应用获 `APPID`；支付宝强制采用非对称加密：开发者本地生成「应用私钥 + 应用公钥」，把应用公钥上传换取「支付宝公钥」（涉及资金交易接口强制要求使用 **公钥证书模式** `.crt`），所有请求均进行 RSA2 或国密签名。",
          cliSdk: "Alipay Easy SDK / Alipay Server SDK / 支付宝小程序 IDE",
          tags: ["SSO", "OAuth", "IAM", "Console", "CLI", "Billing", "DevProgram", "OpenPlatform"]
        },
        {
          name: "饿了么 / 优酷 / 大麦 / 飞猪",
          role: "本地生活即时外卖、长视频流媒体、演出票务与在线旅游矩阵",
          accountLink: "C 端全面打通淘宝与支付宝账号 SSO 及 88VIP 联合会员。",
          consoleName: "饿了么商家开放平台 / 飞猪开放平台",
          consoleUrl: "https://open-retail.ele.me",
          authDetail: "餐饮或连锁零售 ERP 对接饿了么接单打单，需入驻「饿了么零售/餐饮开放平台」，通过 OAuth 2.0 商家授权与 AppKey + Secret 签名接收订单推送 Webhook。",
          cliSdk: "饿了么开放平台 SDK",
          tags: ["SSO", "OAuth", "APIKey", "Console", "OpenPlatform"]
        }
      ],
      biz: [
        {
          name: "钉钉 (DingTalk)",
          role: "中国市场份额领先的企业组织协同办公平台、低代码宜搭与 AI 助理工作台",
          accountLink: "员工个人用手机号登录，但办公数据、云盘（钉盘）与通讯录全部归属于「企业组织 (`CorpId`)」。",
          consoleName: "钉钉开放平台开发者后台",
          consoleUrl: "https://open-dev.dingtalk.com",
          authDetail: "开发企业内部自动化机器人、酷应用（群聊互动卡片）或 H5 微应用：在钉钉开发者后台切到目标企业组织 → 创建「企业内部应用」获取 `AppKey (Client ID)` 与 `AppSecret (Client Secret)` → 调用接口换取 `access_token` 即可读写经管理员授权的部门通讯录、考勤审批、钉盘文件与 AI 钉钉多维表。",
          cliSdk: "dingtalk-stream SDK (免公网 IP 长连接收消息!) / 钉钉 CLI",
          tags: ["SSO", "OAuth", "APIKey", "CloudDrive", "Console", "CLI", "OpenPlatform"]
        },
        {
          name: "千牛商家工作台 & 淘宝开放平台 (TOP / 聚石塔)",
          role: "淘天集团百万电商卖家的商品、订单、客服（阿里旺旺）与仓储 ERP 协同中枢",
          accountLink: "绑定淘宝/天猫卖家店铺主账号及子账号分权体系。",
          consoleName: "淘宝开放平台控制台",
          consoleUrl: "https://open.taobao.com",
          authDetail: "第三方电商 SaaS（如打单软件、ERP）必须通过淘宝开放平台申请应用，并且涉及买家隐私敏感数据（收件人手机号/地址）的服务必须部署在阿里云「聚石塔（奇门网关 + 御城河安全日志）」专属云环境内，数据全程密文传输检索。",
          cliSdk: "Taobao TOP SDK / 奇门 (Qimen) ERP 互通协议",
          tags: ["OAuth", "APIKey", "IAM", "Console", "DevProgram", "OpenPlatform"]
        },
        {
          name: "1688 (国内源头批发) & Alibaba.com (阿里国际站)",
          role: "全球最大内贸 B2B 供应链采销平台与跨境 B2B 外贸出海门户",
          accountLink: "拥有独立的 1688 企业会员号（可与淘宝/支付宝打通一键铺货）及国际站外贸企业账号。",
          consoleName: "1688 开放平台 / 阿里国际站开放平台",
          consoleUrl: "https://open.1688.com",
          authDetail: "跨境卖家做「1688 一键代发铺货到独立站/亚马逊」时，需在 `open.1688.com` 注册应用获取 `appKey` 与 `secKey`，走 OAuth 2.0 换取 `access_token` 调用跨境分销寻源与自动下单接口。",
          cliSdk: "1688 OpenAPI SDK / Alibaba.com Open Platform SDK",
          tags: ["OAuth", "APIKey", "Console", "OpenPlatform"]
        },
        {
          name: "阿里妈妈 (万相台无界版 / 淘宝联盟)",
          role: "淘系电商全域 AI 广告投放引擎（直通车/引力魔方整合）与 CPS 淘客分销返佣平台",
          accountLink: "广告主侧绑定淘宝/天猫卖家号；推广者（淘客）侧使用淘宝账号实名入驻「淘宝联盟」。",
          consoleName: "淘宝联盟开放平台 / 阿里妈妈营销中心",
          consoleUrl: "https://pub.alimama.com",
          authDetail: "开发导购返利 App/机器人需在淘宝联盟后台申请推广位 `PID (mm_xxx_xxx_xxx)`，关联淘宝开放平台 `AppKey` 调用 `taobao.tbk.*`（淘宝客 API）查询隐藏优惠券与转链。",
          cliSdk: "淘宝客 TOP SDK",
          tags: ["SSO", "APIKey", "Console", "Billing", "OpenPlatform"]
        },
        {
          name: "菜鸟 (Cainiao 智慧物流) & 电子面单平台",
          role: "覆盖全国与跨境电商的电子面单打印、智能分仓与裹裹物流追踪网络",
          accountLink: "商家与物流网点通过菜鸟电子面单系统关联店铺与快递公司配额。",
          consoleName: "菜鸟开放平台",
          consoleUrl: "https://open.cainiao.com",
          authDetail: "快递打单发货系统通过菜鸟开放平台 `logistic_provider_id` 与商家授权 Token 调用云打印电子面单接口，配合本地 `菜鸟打印组件` 实现毫秒级面单出纸。",
          cliSdk: "菜鸟开放平台 SDK / 菜鸟云打印 WebSocket 组件",
          tags: ["OAuth", "APIKey", "Console", "OpenPlatform"]
        },
        {
          name: "支付宝商家平台 & 芝麻信用 / 蚂蚁链",
          role: "线下收钱码、线上收单分账、花呗分期、免押金租赁（芝麻信用）与企业级服务",
          accountLink: "必须使用完成企业营业执照核验的「支付宝企业账户（商户号 PID / MchID）」。",
          consoleName: "支付宝商家中心 & 开放平台",
          consoleUrl: "https://b.alipay.com",
          authDetail: "服务商（ISV）代特约商户开发收银或小程序时，在请求头或参数中额外传入 `app_auth_token` 即可一套代码代管成千上万家门店的收款与开票。",
          cliSdk: "Alipay Server SDK (Java/Go/Python/Node/PHP)",
          tags: ["IAM", "Console", "Billing", "DevProgram", "OpenPlatform"]
        }
      ],
      ind: [
        {
          name: "阿里云百炼 (Bailian / DashScope 大模型服务平台)",
          role: "阿里工业区唯一官方旗舰大模型与智能体开发底座：一站式调用千问 (Qwen3 / Qwen-Max / Qwen-VL)、万相 (Wan2.1) 及 DeepSeek 等模型",
          accountLink: "直接使用阿里云账号登录，费用从该阿里云账号余额或购买的百炼模型推理资源包（Token 包）中扣除。",
          consoleName: "阿里云百炼控制台",
          consoleUrl: "https://bailian.console.aliyun.com",
          authDetail: "原「灵积 (DashScope)」模型服务现已全面融合进「阿里云百炼」！支持两种鉴权：① 最常用的 `DashScope API-Key`（形如 `sk-xxx`，可直接填进任何兼容 OpenAI SDK 的客户端，BaseURL 设为 `https://dashscope.aliyuncs.com/compatible-mode/v1`）；② 企业多团队隔离可创建「百炼业务空间」并结合阿里云 RAM 子用户鉴权。",
          cliSdk: "OpenAI 兼容 SDK / dashscope Python/Java SDK",
          tags: ["SSO", "APIKey", "IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "阿里云 RAM (访问控制) & 资源目录 (Resource Directory)",
          role: "阿里云工业区的最高身份与权限总闸：统管主账号、RAM 子用户、RAM 角色与多账号企业财务汇总",
          accountLink: "每一个阿里云主账号（Root Account，需企业或个人实名认证）下可免费创建无数个 RAM 子用户与 RAM 角色。",
          consoleName: "阿里云 RAM 访问控制控制台",
          consoleUrl: "https://ram.console.aliyun.com",
          authDetail: "阿里云安全铁律：主账号 AccessKey 具有全盘毁灭权限，严禁创建或使用！正确流程是：进 RAM 控制台 → 创建 RAM 用户（勾选编程访问生成 `AccessKey ID` 与 `AccessKey Secret`）→ 仅授予该子用户所需的最小权限策略（如 `AliyunOSSFullAccess` 或 `AliyunBailianFullAccess`）；或者使用 `STS (Security Token Service)` 签发临时凭证。",
          cliSdk: "aliyun CLI / Alibaba Cloud V2.0 Darabonba SDK",
          tags: ["SSO", "IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "阿里云计算 (ECS / ACK 容器服务 / 函数计算 FC)",
          role: "中国市场份额第一的公有云弹性计算、托管 Kubernetes 与事件驱动 Serverless 引擎",
          accountLink: "实例资源归属于阿里云主账号（或资源组 Resource Group），按量付费或包年包月。",
          consoleName: "阿里云控制台",
          consoleUrl: "https://home.console.aliyun.com",
          authDetail: "在 ECS 实例或函数计算 FC 内部访问其他云资源时，强烈推荐绑定「实例 RAM 角色 (Instance RAM Role)」，代码通过内网元数据服务 `100.100.100.200` 自动轮转获取临时 STS Token，彻底实现代码零 AK/SK 部署。",
          cliSdk: "aliyun CLI / Serverless Devs (`s` CLI) / Terraform alicloud",
          tags: ["IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "阿里云 OSS (对象存储) / PolarDB / MaxCompute",
          role: "工业级海量对象存储（OSS Bucket）、云原生数据库与大数据数仓计算引擎",
          accountLink: "归属于阿里云账号，与个人 C 端的「阿里云盘 / 夸克网盘」在技术架构、接口与计费上完全隔离！",
          consoleName: "阿里云 OSS 控制台",
          consoleUrl: "https://oss.console.aliyun.com",
          authDetail: "App 或前端网页直传文件到 OSS Bucket 时，绝不能把 RAM 子用户的长效 AK/SK 发给前端，必须由后端调用 `sts:AssumeRole` 生成 15~60 分钟有效的 STS 临时凭证或生成 Post Policy 签名给前端直传。",
          cliSdk: "ossutil CLI / ali-oss (JS) / oss2 (Python)",
          tags: ["IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "魔搭社区 (ModelScope) & 通义灵码 (Lingma)",
          role: "中国最大开源大模型社区（阿里版 Hugging Face）与基于千问代码大模型的 AI 编程智能体插件/IDE",
          accountLink: "魔搭社区支持阿里云账号一键绑定登录并领取免费 GPU 算力 Notebook；通义灵码个人版用阿里云账号免费登录，企业版由管理员在阿里云控制台统一分配席位。",
          consoleName: "魔搭社区 / 通义灵码控制台",
          consoleUrl: "https://modelscope.cn",
          authDetail: "在魔搭社区使用 `modelscope` Python 库或 SDK Token 即可高速下载千问 (Qwen) 全系开源权重，亦提供免费限额的 ModelScope API-Inference 供开发者快速实验。",
          cliSdk: "modelscope CLI & Python SDK / 通义灵码 IDE 插件",
          tags: ["SSO", "APIKey", "CLI", "OpenPlatform"]
        }
      ]
    },
    aiSpan: [
      {
        zone: "🏠 生活区 AI",
        label: "千问 App (原通义 App) & 夸克 AI",
        desc: "2025.11~2026 阿里全面统一 AI 品牌为「千问」，C 端用户用淘宝/支付宝/手机号登录千问 App 或夸克，免费享受 AI 搜索、深度研究、生图生视频与个人网盘问答。"
      },
      {
        zone: "🏢 商业区 AI",
        label: "钉钉 AI 助理 & 淘天商家生意管家 AI",
        desc: "在钉钉组织内基于企业钉盘知识库与审批工作流一键创建企业 AI 助理；在千牛后台帮商家自动生成商品主图、视频与智能客服导购。"
      },
      {
        zone: "🏭 工业区 AI",
        label: "阿里云百炼 (DashScope) + 魔搭社区 + 通义灵码",
        desc: "开发者使用阿里云账号在「阿里云百炼」生成 DashScope API-Key (兼容 OpenAI SDK) 按 Token 调用 Qwen3 全家桶并编排 Agent；或从魔搭社区下载开源权重自部署。"
      }
    ],
    pitfalls: [
      "拿着阿里云的 AK/SK 去调钉钉或高德地图：虽然同属阿里集团，但阿里云 (RAM AK/SK)、钉钉开放平台 (CorpId/AppKey)、淘宝开放平台 (TOP AppKey)、高德开放平台 (LBS Key)、支付宝开放平台 (APPID+RSA2) 是五套完全独立的凭证体系！",
      "找不到旧教程里的『灵积 DashScope』或『通义 App』：C 端的通义 App 已在 2025 年 11 月更名为「千问 App」；工业区的灵积模型服务已整合进「阿里云百炼 (bailian.console.aliyun.com)」，但原有的 `dashscope` SDK 与 API-Key 完全兼容。",
      "高德地图 JS API 前端裸奔不配安全密钥：高德 Web 端 JS API 2.0 强制要求配合 `安全密钥 (jscode)` 使用，且生产环境必须通过自建 Nginx 反向代理附加 jscode，不能直接把 jscode 明文写在前端 HTML 里。",
      "把个人『阿里云盘』和企业『阿里云 OSS』当成一个东西：阿里云盘是 C 端个人网盘，而阿里云 OSS 是工业区按量计费对象存储，网站图床和业务附件存储必须用 OSS。"
    ]
  },

  /* ========================================================================
     7. TENCENT (腾讯)
     ======================================================================== */
  {
    id: "tencent",
    name: "腾讯 (Tencent)",
    region: "china",
    regionLabel: "中国巨头 · 深圳",
    monogram: "腾",
    brandColor: "#059669",
    slogan: "「微信/QQ 双社交户口统治，OpenID 与 UnionID 精密隔离，腾讯云 CAM 工业底座」的连接器帝国",
    cityMetaphor:
      "腾讯的城市规划有一条核心法则——「一切皆连接，但公众号、小程序、移动 App 与企业微信各自有独立城门」。在中国互联网开发者的必修课里，最让人抓狂的莫过于微信的户籍制度：虽然 C 端用户只有一个微信号，但你的用户在你的公众号里有一个 `OpenID_A`，在你的小程序里又是另一个 `OpenID_B`！如果你不额外注册一个『微信开放平台 (`open.weixin.qq.com`)』账号并交 ¥300 认证费把公众号和小程序绑到同一个主体下，你甚至拿不到把它们识别为同一个人的全局身份证——`UnionID`！理解了 OpenID、UnionID、公众号平台、开放平台、微信支付商户平台与腾讯云 CAM 的关系，你就拿到了腾讯帝国的通关密钥。",
    idSummary: {
      consumerId: "微信号 (WeChat ID) & QQ 号 (双社交根户口)",
      orgId: "企业微信组织 (CorpID) + 微信公众平台主体 + 微信支付商户号 (MchID)",
      cloudId: "腾讯云主账号 (UIN/AppID) → CAM 访问管理子用户 / 角色 (SecretId / SecretKey)",
      aiStack: "腾讯元宝 App / 腾讯元器 (公众号·小程序智能体) / 腾讯云混元大模型 & ADP 智能体平台 & CodeBuddy"
    },
    topology: {
      rootTitle: "微信号 (WeChat) ∥ QQ 号",
      rootSub: "全生态扫码认证源头，但在开发者侧衍化出五大独立后台与 OpenID/UnionID 双层标识",
      branches: [
        {
          zone: "🏠 生活区身份",
          title: "微信 / QQ / 腾讯元宝 / 娱乐矩阵",
          desc: "同一用户在每个独立 AppID（小程序/公众号/小游戏）下生成隔离的 OpenID；跨应用归一必须靠 UnionID",
          auth: "wx.login() / 微信网页 OAuth / QQ 互联"
        },
        {
          zone: "🏢 商业区四大后台",
          title: "公众平台 ∥ 开放平台 ∥ 微信支付 ∥ 企业微信",
          desc: "mp.weixin.qq.com (公众号/小程序)、open.weixin.qq.com (绑 UnionID/移动App)、pay.weixin.qq.com (商户号)、work.weixin.qq.com (企微)",
          auth: "AppID+AppSecret / 商户 APIv3 证书 / CorpID"
        },
        {
          zone: "🏭 工业区锚点",
          title: "腾讯云主账号 (UIN) → CAM 访问管理",
          desc: "微信扫码即可开通腾讯云主账号；生产调用 COS、云开发 CloudBase 或混元 API 统一走 CAM 子用户 SecretId + SecretKey",
          auth: "CAM SecretId/SecretKey (TC3-HMAC-SHA256)"
        }
      ],
      truths: [
        "【史上最大迷思：微信公众平台 (`mp`) vs 微信开放平台 (`open`)】90% 的新手会把这两个网站搞混：① `mp.weixin.qq.com` 叫**微信公众平台**，用来注册管理「服务号、订阅号、微信小程序、微信小游戏」（每个发一个独立的 AppID）；② `open.weixin.qq.com` 叫**微信开放平台**，用来给你的「原生 iOS/Android 移动 App 或 PC 网站」申请微信登录/分享，以及最关键的——**把你名下的多个公众号和小程序绑定在一起，从而激活返回跨应用唯一的 `UnionID`**！",
        "【微信支付不是在公众号后台配密钥！】虽然公众号/小程序后台有「微信支付」菜单，但真正管资金、配 `APIv3 密钥`、下载 `商户 API 证书 (apiclient_key.pem)` 和处理退款的，是一个完全独立的商业区后台——**微信支付商户平台 (`pay.weixin.qq.com`)**，凭证是 10 位数字的 `商户号 (mchid)`。",
        "【企业微信与个人微信的互通桥梁】企业微信拥有独立的 `CorpID（企业 ID）` 与员工 `UserID`。当企业微信员工添加外部个人微信客户时，开发者可通过企业微信 API 获取外部联系人的 `external_userid` 以及（在绑定微信开放平台后）换取该客户的微信 `UnionID`，从而实现私域 SCRM 客户身份打通。",
        "【个人云盘 vs 腾讯云 COS】生活区/商业区的「腾讯微云」与「企业微信微盘」是面向人机协同的网盘；而工业区的「腾讯云对象存储 COS (Cloud Object Storage)」才是供代码读写的云存储 Bucket（注意 COS Bucket 命名格式自带腾讯云账户的数字 `APPID` 后缀，如 `mybucket-1250000000`）。"
      ]
    },
    zones: {
      life: [
        {
          name: "微信 (WeChat)：朋友圈 / 视频号 / 公众号 / 小程序",
          role: "13 亿+ 月活的中国移动互联网基础设施与小程序应用操作系统",
          accountLink: "C 端用户使用个人微信号；开发者每个小程序或公众号都是一个必须单独注册认证的独立账号主体（一个邮箱对应一个 AppID）。",
          consoleName: "微信公众平台 (mp.weixin.qq.com) & 微信开放平台 (open.weixin.qq.com)",
          consoleUrl: "https://mp.weixin.qq.com",
          authDetail: "小程序端调 `wx.login()` 拿 5 分钟有效的 `code` 传给后端 → 后端带小程序 `appid + secret + js_code` 调 `jscode2session` 换取 `openid` 和 `session_key`（以及绑定开放平台后的 `unionid`）；获取用户手机号则必须用 `<button open-type=\"getPhoneNumber\">` 拿到动态 `code` 调后端接口付费校验（企业认证小程序专享）。",
          cliSdk: "微信开发者工具 / Weixin JS-SDK / miniprogram-ci CLI",
          tags: ["SSO", "OAuth", "APIKey", "Console", "CLI", "DevProgram", "OpenPlatform"]
        },
        {
          name: "QQ & QQ 频道 / QQ 小程序",
          role: "年轻世代核心社交网络、兴趣社群频道与跨端娱乐中枢",
          accountLink: "以 QQ 号为根户口（早期微信号亦支持与 QQ 号绑定）。",
          consoleName: "QQ 互联 (connect.qq.com) & QQ 开放平台 (q.qq.com)",
          consoleUrl: "https://q.qq.com",
          authDetail: "网站或移动 App 接入「QQ 登录」去 `connect.qq.com` 申请 APP ID 与 APP Key 走 OAuth 2.0；开发 QQ 小程序、QQ 机器人或官方频道 Bot 则统一前往 `q.qq.com` (QQ 开放平台) 获取 BotAppID 与 Token。",
          cliSdk: "QQ 互联 OAuth SDK / qq-bot-sdk (WebSocket/Webhook)",
          tags: ["SSO", "OAuth", "Console", "OpenPlatform"]
        },
        {
          name: "腾讯元宝 (yuanbao.tencent.com) & 腾讯元器",
          role: "腾讯旗舰 C 端 AI 助手（双核驱动：腾讯混元 Hy3 + DeepSeek）与零代码智能体创作者平台（元器）",
          accountLink: "使用微信或 QQ 一键登录，深度打通微信公众号权威内容源、微信读书与腾讯文档。",
          consoleName: "腾讯元器智能体平台 (面向创作者分发至微信生态)",
          consoleUrl: "https://yuanqi.tencent.com",
          authDetail: "若想把 AI 智能体一键发布到「微信公众号自动回复、微信小程序、QQ 群机器人」里，个人/创作者用微信扫码登录 `yuanqi.tencent.com`（腾讯元器）即可免费配置工作流并获取元器 Agent API Token；若做企业高并发 API 调用则走工业区「腾讯云混元 & 智能体开发平台 ADP」。",
          cliSdk: "腾讯元器 OpenAPI / 微信公众号一键授权插件",
          tags: ["SSO", "APIKey", "Console", "OpenPlatform"]
        },
        {
          name: "腾讯位置服务 (腾讯地图 LBS)",
          role: "微信发位置、小程序点餐打车与出行导航的官方默认地理信息底座",
          accountLink: "使用微信、QQ 或腾讯云账号直接登录腾讯位置服务控制台完成实名认证。",
          consoleName: "腾讯位置服务控制台",
          consoleUrl: "https://lbs.qq.com/dev/console/home",
          authDetail: "创建应用生成 `开发密钥 (Key)`，可分别授权给「微信小程序 AppID 白名单」、「WebServiceAPI (域名/IP 白名单 + SecretKey 签名校验)」或「Javascript API GL」。",
          cliSdk: "腾讯地图微信小程序 JavaScript SDK / 腾讯地图 GL JS",
          tags: ["SSO", "APIKey", "Console", "Billing"]
        },
        {
          name: "腾讯视频 / QQ 音乐 (TME) / 微信读书 / 腾讯游戏",
          role: "覆盖长视频、数字音乐、出版阅读与全球最大游戏矩阵的数字文娱生活区",
          accountLink: "注意一个经典的腾讯历史坑：同一款腾讯游戏或腾讯视频 VIP，用「微信登录」和用「QQ 登录」在底层默认是【两个完全独立的账号角色与会员档案】，互不相通！",
          consoleName: "腾讯游戏开发者平台 / 腾讯音乐开放平台",
          consoleUrl: "https://game.qq.com",
          authDetail: "内部及合作游戏通过腾讯 MSDK (Mobile SDK) 统一封装微信授权登录、QQ 授权登录与米大师 (Midas) 虚拟货币支付。",
          cliSdk: "Tencent MSDK",
          tags: ["SSO", "OAuth", "Billing"]
        },
        {
          name: "腾讯微云 (Weiyun)",
          role: "面向个人微信与 QQ 用户的照片、文件与微信聊天文件自动备份云盘",
          accountLink: "直接挂载在用户的个人 QQ 号或微信号存储配额下。",
          consoleName: "无面向外部第三方的公开写入 OpenAPI",
          consoleUrl: "https://www.weiyun.com",
          authDetail: "微云属于封闭式 C 端个人网盘，不对外提供第三方开发者 API；若需读写办公云盘请用商业区的「企业微信微盘 API / 腾讯文档 API」，若需应用云存储请用工业区的「腾讯云 COS」。",
          cliSdk: "无公开 SDK (请转用企业微信微盘或腾讯云 COS)",
          tags: ["SSO", "CloudDrive"]
        }
      ],
      biz: [
        {
          name: "企业微信 (WeCom / 原企业号)",
          role: "唯一能合法合规「直接添加个人微信好友、拉外部客户微信群」的企业办公协同与私域 SCRM 底座",
          accountLink: "企业注册后分配全局唯一 `CorpID（企业 ID）`；员工账号通过手机号关联个人微信，文件存储在企业的「微盘 (WeDrive)」配额中。",
          consoleName: "企业微信管理后台 & 开发者中心",
          consoleUrl: "https://work.weixin.qq.com",
          authDetail: "在企业微信管理后台 → 应用管理 创建自建应用，获取该应用的 `AgentId` 与专属 `Secret`；后端用 `corpid + corpsecret` 换取 `access_token`，即可调用通讯录同步、客户联系（私域外部群）、微盘文件读写 (`wedrive` API)、智能表格与群机器人 Webhook！",
          cliSdk: "企业微信服务端 API / JS-SDK / 群机器人 Webhook Key",
          tags: ["SSO", "OAuth", "APIKey", "CloudDrive", "Console", "OpenPlatform"]
        },
        {
          name: "微信支付 (WeChat Pay) & 微信支付商户平台",
          role: "覆盖小程序、公众号 JSAPI、Native 扫码、App 与线下刷掌/刷脸的商业交易清算引擎",
          accountLink: "必须使用营业执照（个体户/企业/政府）在 `pay.weixin.qq.com` 独立申请「微信支付商户号 (`mchid`)」，并与你的小程序或公众号 `AppID` 进行绑定授权。",
          consoleName: "微信支付商户平台",
          consoleUrl: "https://pay.weixin.qq.com",
          authDetail: "现代开发强制采用 **微信支付 APIv3**：开发者需要在商户后台设置 32 位 `APIv3 密钥`（用于解密异步回调通知的 AES-256-GCM 密文），并申请下载 `商户 API 证书 (apiclient_cert.pem / apiclient_key.pem)` 或使用微信支付公钥。每次请求均需用商户私钥生成 `WECHATPAY2-SHA256-RSA2048` Authorization 签名头。",
          cliSdk: "wechatpay-apache-httpclient (Java) / wechatpay-go / wechatpay-node-v3",
          tags: ["IAM", "Console", "CLI", "Billing", "DevProgram"]
        },
        {
          name: "腾讯文档 (Tencent Docs) & 企业微信微盘",
          role: "深度嵌入微信/QQ/企业微信的在线协同文档、Smart Sheet 智能表格与团队云盘",
          accountLink: "个人版文档归属微信/QQ 号；企业版归属企业微信组织架构与微盘空间配额。",
          consoleName: "腾讯文档开放平台 & 企业微信开发者中心",
          consoleUrl: "https://docs.qq.com/open/",
          authDetail: "可通过「企业微信微盘/文档 API」（使用企微 `corpid + secret`）自动化创建在线表格、写入业务数据并分配成员阅读权限，亦可接入腾讯文档开放平台 OAuth 2.0 读写用户文档。",
          cliSdk: "企业微信文档/微盘 API / 腾讯文档 Smart Sheet Webhook",
          tags: ["SSO", "OAuth", "CloudDrive", "Console", "OpenPlatform"]
        },
        {
          name: "腾讯会议 (Tencent Meeting / VooV Meeting)",
          role: "中国市场覆盖率第一的云视频会议、网络研讨会 (Webinar) 与 AI 会议纪要平台",
          accountLink: "个人版用微信/手机号登录；企业版/商业版分配独立 `企业 CorpId` 并支持对接企业 SAML 2.0 / OAuth SSO。",
          consoleName: "腾讯会议开放平台",
          consoleUrl: "https://meeting.tencent.com/open-api.html",
          authDetail: "企业版管理员在后台创建企业自建应用获取 `AppId`、`SdkId` 与 `SecretId / SecretKey`，通过 HTTP 请求头签名（或 OAuth 2.0）即可在公司 OA 系统中一行代码自动预约会议、拉取参会人签到明细与导出 AI 录制转写文本。",
          cliSdk: "腾讯会议 REST API / Web & 移动端嵌入式会议 SDK",
          tags: ["SSO", "OAuth", "APIKey", "Console", "OpenPlatform"]
        },
        {
          name: "微信小店 (原视频号小店) & 微信服务商平台",
          role: "打通微信视频号直播带货、公众号文章挂车、小程序与朋友圈全域流量的微信原生电商店铺",
          accountLink: "升级后的「微信小店」拥有独立店铺 AppID 与后台，自动接入微信支付商户号结算。",
          consoleName: "微信小店后台 & 微信服务市场",
          consoleUrl: "https://store.weixin.qq.com",
          authDetail: "商家自研或 ERP 服务商在微信小店后台（或微信服务平台 `fuwu.weixin.qq.com`）获取微信小店专属 `AppID + AppSecret`，调用微信小店 API 同步商品上下架、订单打单发货与售后维权。",
          cliSdk: "微信小店 OpenAPI",
          tags: ["OAuth", "APIKey", "Console", "Billing", "OpenPlatform"]
        },
        {
          name: "腾讯广告 (Tencent Ads) & 优量汇 (YLH)",
          role: "覆盖微信朋友圈、视频号、公众号、小程序激励视频与 QQ 全域流量的商业广告投放与变现平台",
          accountLink: "广告主通过微信或 QQ 开通腾讯广告账户 (`Account ID`)；小程序流量主直接在 `mp.weixin.qq.com` 开通流量主收广告分成。",
          consoleName: "腾讯广告开发者平台 (Marketing API)",
          consoleUrl: "https://developers.e.qq.com",
          authDetail: "在 `developers.e.qq.com` 创建应用获取 `Client ID` 与 `Client Secret`，通过 OAuth 2.0 引导广告主或代理商授权换取 `access_token`，调用腾讯广告 Marketing API (v3.0) 批量创建朋友圈广告并回传转化归因数据。",
          cliSdk: "Tencent Ads SDK (Java/PHP/Python/Go)",
          tags: ["SSO", "OAuth", "Console", "Billing"]
        }
      ],
      ind: [
        {
          name: "腾讯云混元大模型 (Hunyuan Hy3) & 智能体开发平台 ADP / TokenHub",
          role: "腾讯工业区大模型底座：提供自研混元 Hy3 系列（文本/生图/3D 生成）及 TokenHub 第三方主流模型统一接入与企业级 Agent 编排 (ADP)",
          accountLink: "完全运行在腾讯云主账号 (UIN) 下，通过腾讯云费用中心按 Token 后付费或抵扣资源包。",
          consoleName: "腾讯云混元大模型 & 智能体开发平台 ADP 控制台",
          consoleUrl: "https://cloud.tencent.com/product/tclm",
          authDetail: "支持两种调用方式：① **OpenAI 兼容接口模式**：在控制台生成专属 `API Key`，直接用标准 OpenAI SDK 请求 `https://api.hunyuan.cloud.tencent.com/v1`；② **腾讯云原生 SDK 模式**：使用腾讯云 CAM 子用户的 `SecretId + SecretKey` 进行 TC3-HMAC-SHA256 签名调用。同时推出企业效率智能体 `WorkBuddy` 与管控平台 `ClawPro`。",
          cliSdk: "OpenAI 兼容 SDK / tencentcloud-sdk-python-hunyuan",
          tags: ["SSO", "APIKey", "IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "腾讯云访问管理 CAM (Cloud Access Management)",
          role: "腾讯云工业区的身份与权限中枢：管理主账号、子用户、角色（CAM Role）与联合身份",
          accountLink: "每一个腾讯云主账号拥有唯一数字标识 `UIN (Account ID)` 与用于对象存储等资源的短数字标识 `APPID`（如 `125xxxxxxx`）。",
          consoleName: "腾讯云 CAM 访问管理控制台",
          consoleUrl: "https://console.cloud.tencent.com/cam",
          authDetail: "支持个人微信扫码一键注册登录主账号；但生产代码调用任何腾讯云 API 时，必须进入 CAM 创建「子用户」，为其分配最小权限策略（如 `QcloudCOSFullAccess`），并生成 `SecretId` 与 `SecretKey`；所有腾讯云官方 API 统一采用 V3 签名算法 (`TC3-HMAC-SHA256`)。",
          cliSdk: "腾讯云 CLI (tccli) / TencentCloud SDK v3",
          tags: ["SSO", "IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "腾讯云开发 CloudBase & 微信云托管 (CloudRun)",
          role: "专为微信小程序/公众号量身定做的免鉴权 Serverless 云数据库、云函数与容器托管底座",
          accountLink: "在微信开发者工具内一键开通，底层自动关联或创建一个腾讯云账号下的 CloudBase 环境 ID (`env-xxxx`)。",
          consoleName: "微信开发者工具云开发面板 & 腾讯云 CloudBase 控制台",
          consoleUrl: "https://console.cloud.tencent.com/tcb",
          authDetail: "这是微信开发者最爽的「工业区捷径」：当小程序调用绑定在同一主体下的 CloudBase 云函数或微信云托管容器时，**微信底层网关会自动把当前用户的真实 `OPENID`、`UNIONID` 和 `APPID` 注入到云函数的 `cloud.getWXContext()` 或 HTTP 请求头 `X-WX-OPENID` 中**，开发者完全不需要自己写 `wx.login()` 和维护 `session_key`！",
          cliSdk: "@cloudbase/cli (`tcb`) / wx-server-sdk",
          tags: ["SSO", "IAM", "Console", "CLI", "Billing", "OpenPlatform"]
        },
        {
          name: "腾讯云对象存储 COS & 腾讯云计算 (CVM / TKE / SCF)",
          role: "工业级海量对象存储（COS）、云服务器（CVM）、容器服务与音视频实时通讯云（TRTC / 腾讯云点播 VOD）",
          accountLink: "归属于腾讯云主账号，COS Bucket 名称强制带有该账号的 `-APPID` 数字尾巴（例如 `avatar-1258888888`）。",
          consoleName: "腾讯云 COS / CVM 控制台",
          consoleUrl: "https://console.cloud.tencent.com/cos",
          authDetail: "小程序/网页前端直传图片或音视频到腾讯云 COS 时，后端必须通过 CAM 调用 STS `GetFederationToken` 接口生成仅限指定路径的临时 `TmpSecretId + TmpSecretKey + Token` 下发给前端 SDK 上传。",
          cliSdk: "coscmd CLI / cos-wx-sdk-v5 (小程序专用) / cos-js-sdk-v5",
          tags: ["IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "腾讯云代码助手 CodeBuddy (IDE & 插件)",
          role: "基于腾讯混元代码大模型 + DeepSeek/GLM 多模型驱动的 AI 智能编程 IDE 与插件（支持 MCP 协议）",
          accountLink: "支持微信扫码或腾讯云账号一键登录（个人开发者免费使用，企业版由腾讯云团队管理员分配）。",
          consoleName: "CodeBuddy 官网与腾讯云控制台",
          consoleUrl: "https://www.codebuddy.cn",
          authDetail: "提供独立 CodeBuddy IDE 以及 VS Code / JetBrains / 微信开发者工具插件，内置对微信小程序 API、腾讯云 SDK 与 Godot/前端工程的深度上下文理解与 Agent 自动编码能力。",
          cliSdk: "CodeBuddy IDE / JetBrains & VS Code Plugin",
          tags: ["SSO", "CLI"]
        }
      ]
    },
    aiSpan: [
      {
        zone: "🏠 生活区 AI",
        label: "腾讯元宝 App & 微信搜一搜 AI 搜索",
        desc: "C 端用户通过微信/QQ 号登录腾讯元宝（或在微信顶部搜索框直接启用 AI 搜索），免费调用混元 Hy3 与满血 DeepSeek，独家检索微信公众号高质量文章。"
      },
      {
        zone: "🏢 商业区 AI",
        label: "腾讯元器 (公众号/小程序 Agent) & 企微/会议 AI",
        desc: "运营者在 `yuanqi.tencent.com` 零代码搭建智能体并一键托管接管微信公众号客服与小程序对话；企业员工在腾讯会议与腾讯文档中使用 AI 纪要与 WorkBuddy 效率智能体。"
      },
      {
        zone: "🏭 工业区 AI",
        label: "腾讯云混元 API / 智能体开发平台 ADP / CodeBuddy",
        desc: "开发者在腾讯云控制台使用 CAM SecretId/Key 或 OpenAI 兼容 API Key 调用混元大模型与 TokenHub，用 ADP 平台构建企业级 Agent，并用 CodeBuddy 辅助写代码。"
      }
    ],
    pitfalls: [
      "小程序和公众号的用户对不上号（只有 OpenID 没有 UnionID）：同一个微信用户在你的不同 AppID 下 OpenID 永远不同！上线前第一件事就是注册 `open.weixin.qq.com`（微信开放平台）把小程序、公众号和移动 App 全绑进去，从此登录接口才会返回统一的 `unionid`。",
      "把小程序 `AppSecret` 写在小程序前端 JS 代码里：小程序前端代码包可被轻易反编译！`AppSecret` 和腾讯云 `SecretKey` 严禁出现在前端，换取 OpenID 必须在你自己的后端服务器或使用免密钥的「微信云开发 CloudBase」完成。",
      "公众号/小程序『网页授权域名』与『request 合法域名』忘记配白名单：微信沙箱极其严格，任何后端接口域名必须备案、开启 HTTPS，并提前填进 `mp.weixin.qq.com` 开发设置的域名白名单（且校验根目录下放置的 `.txt` 验证文件）才能发起请求。",
      "每年 ¥300 的微信认证年审过期导致接口停摆：微信服务号、微信开放平台以及小程序的手机号获取等高级能力均依赖每年一次的企业微信认证（¥300/年），逾期未年审会导致分享卡片、支付或获取手机号接口立刻报错。"
    ]
  },

  /* ========================================================================
     8. HUAWEI (华为)
     ======================================================================== */
  {
    id: "huawei",
    name: "华为 (Huawei)",
    region: "china",
    regionLabel: "中国巨头 · 深圳",
    monogram: "华",
    brandColor: "#DC2626",
    slogan: "「软硬芯云全栈纵深，HarmonyOS 5/6 纯血原生，华为账号与华为云账号全面打通」的硬核科技堡垒",
    cityMetaphor:
      "华为是中国乃至全球极为罕见的「从底层芯片（鲲鹏/昇腾）、操作系统（HarmonyOS / openEuler）、数据库（GaussDB）、云计算（华为云）一直覆盖到手机/PC/智能汽车（鸿蒙智行）终端」的全栈重工城市。对开发者而言，2025-2026 年华为生态发生了两大里程碑式的巨变：第一，终端侧全面迈入 **HarmonyOS 5 / HarmonyOS 6（纯血鸿蒙 NEXT 架构）**，彻底剥离了 Android AOSP Linux 双框架，应用与「元服务（Atomic Service，鸿蒙原生免安装小程序）」全部使用 ArkTS 在 AppGallery Connect 上架，并深度绑定用户的「华为账号 (Account Kit)」与系统级 AI「小艺 Agent」；第二，账号侧实现了 **华为账号与华为云账号的深度授权互通**，一个实名认证主体即可横跨终端『华为开发者联盟』与云端『华为云 IAM & ModelArts Studio 大模型平台』。",
    idSummary: {
      consumerId: "华为账号 (HUAWEI ID：通行鸿蒙手机/PC/平板/车机/云空间)",
      orgId: "华为开发者联盟企业认证主体 + 华为云企业组织 / WeLink 租户",
      cloudId: "华为云主账号 (可由华为账号一键授权登录) → IAM 子用户 / 委托 (AK/SK)",
      aiStack: "小艺 (Celia) 系统 Agent / 盘古大模型 (Pangu) / 华为云 ModelArts Studio (MaaS) + 昇腾 CANN"
    },
    topology: {
      rootTitle: "华为账号 (HUAWEI ID) ⇄ 华为云账号",
      rootSub: "终端消费者、鸿蒙应用开发者与公有云算力底座的统一实名身份锚点",
      branches: [
        {
          zone: "🏠 生活区身份",
          title: "华为账号 + 华为云空间 (5GB~2TB+)",
          desc: "绑定 HarmonyOS 手机/PC/手表/鸿蒙智行车机、华为云空间备份、华为钱包与华为应用市场",
          auth: "Account Kit (华为账号一键登录 OAuth 2.0/OIDC)"
        },
        {
          zone: "🏢 商业区中枢",
          title: "华为开发者联盟 (AGC) & WeLink 企业号",
          desc: "AppGallery Connect 统管鸿蒙 App 与元服务上架、IAP 内购结算与鲸鸿动能广告；企业内部协同用 WeLink",
          auth: "AGC Connect API Client / WeLink OAuth"
        },
        {
          zone: "🏭 工业区锚点",
          title: "华为云 IAM + ModelArts + 昇腾社区",
          desc: "管理 ECS/OBS/GaussDB、ModelArts Studio (盘古/DeepSeek MaaS API) 与昇腾 NPU 算力",
          auth: "IAM AK/SK / IAM Token / MaaS API Key"
        }
      ],
      truths: [
        "【华为账号与华为云账号的关系】现在开发者用终端的「华为账号」即可直接登录 `huaweicloud.com`（华为云）和 `developer.huawei.com`（华为开发者联盟）。更方便的是，做鸿蒙开发者实名认证时支持「华为云授权认证」——如果你已经在华为云完成了企业/个人实名认证，可一键同步资质到鸿蒙开发者联盟！",
        "【HarmonyOS 5/6 的『应用』与『元服务』同源开发】在纯血鸿蒙架构下，同一个 DevEco Studio 工程既可以编译为完整的鸿蒙原生 App (`.hap`/`.app`)，也可以编译为免安装、可加到桌面万能卡片或被小艺 AI 语音直接唤醒的轻量化小程序——**元服务 (Atomic Service)**，两者统一在 `AppGallery Connect (AGC)` 控制台管理 App ID 与签名证书。",
        "【华为云空间 vs 华为云 OBS】千万别因为名字里都有「华为云」三个字就搞混！消费者手机设置里的「华为云空间 (HUAWEI Mobile Cloud)」是像 iCloud 一样的个人网盘（默认免费 5GB，通过鸿蒙 `Cloud Foundation Kit / Drive Kit` 存用户个人数据）；而工业区的「华为云对象存储服务 OBS (Object Storage Service)」是像 AWS S3 一样的企业级公有云 Bucket！",
        "【软硬芯垂直整合：昇腾 (Ascend) 与 CANN】在华为工业区的最底层，不仅有云 API，还有国产 AI 算力底座——昇腾 NPU 芯片、异构计算架构 `CANN` 与开源深度学习框架 `MindSpore`，开发者在 `hiascend.com`（昇腾社区）同样使用华为账号登录获取固件、驱动与算子开发工具。"
      ]
    },
    zones: {
      life: [
        {
          name: "HarmonyOS 5 / 6 终端 & 华为应用市场 (AppGallery)",
          role: "覆盖手机、平板、鸿蒙 PC、穿戴手表、智慧屏与鸿蒙智行汽车的全场景分布式操作系统与官方应用商店",
          accountLink: "终端设备登录同一个「华为账号」即可触发分布式软总线（跨设备剪贴板、键鼠共享、应用接续）。",
          consoleName: "华为开发者联盟 & AppGallery Connect (AGC)",
          consoleUrl: "https://developer.huawei.com/consumer/cn/console",
          authDetail: "开发者必须用华为账号在 `developer.huawei.com` 完成实名认证（个人支持人脸识别/银行卡，企业支持对公打款或华为云授权认证，**入驻免年费！**）；在 AGC 后台创建 HarmonyOS 应用或元服务获取 `APP ID` 与 `Client ID`，配置 `.p12` 密钥库、`.csr` 与 `.cer` 数字证书及 `.p7b` Profile 描述文件进行严格签名。",
          cliSdk: "DevEco Studio / ArkTS & ArkUI / ohpm 包管理器 / hdc CLI",
          tags: ["SSO", "IAM", "Console", "CLI", "DevProgram", "OpenPlatform"]
        },
        {
          name: "Account Kit (华为账号一键登录服务) & 元服务",
          role: "鸿蒙生态所有原生应用与元服务（免安装万能卡片小程序）的标配一键登录与手机号快速验证底座",
          accountLink: "直接调用当前鸿蒙设备已登录的系统级华为账号身份。",
          consoleName: "AppGallery Connect (开发与服务 → Account Kit)",
          consoleUrl: "https://developer.huawei.com/consumer/cn/sdk/account-kit",
          authDetail: "基于 OAuth 2.0 与 OIDC 标准：在 AGC 后台为应用开通 Account Kit 权限（申请获取手机号需完成企业开发者认证并勾选 `quickLoginMobilePhone` Scope），端侧使用 `@kit.AccountKit` 调起华为账号一键登录弹窗拿到 `Authorization Code` 传给后端换取用户的 `UnionID`（同一开发者主体下跨应用/元服务唯一）与 `OpenID`。",
          cliSdk: "@kit.AccountKit (ArkTS) / 华为账号服务端 REST API",
          tags: ["SSO", "OAuth", "Console", "CLI", "DevProgram", "OpenPlatform"]
        },
        {
          name: "华为云空间 (HUAWEI Mobile Cloud)",
          role: "系统级个人云盘（免费 5GB，付费最高 2TB+）：同步图库照片、联系人、备忘录与整机云备份",
          accountLink: "存储容量挂载在终端用户自己的个人华为账号配额下。",
          consoleName: "AppGallery Connect (Cloud Foundation Kit)",
          consoleUrl: "https://developer.huawei.com/consumer/cn/console",
          authDetail: "鸿蒙开发者若想将用户个人应用数据（如用户的私人日记、游戏存档）存入用户自己的华为云空间，使用 HarmonyOS 原生 `Cloud Foundation Kit` 或端云一体化（Cloud DB / Cloud Storage for AGC）；若存开发者自己的公共业务资源则用工业区华为云 OBS。",
          cliSdk: "@kit.CloudFoundationKit (ArkTS)",
          tags: ["SSO", "CloudDrive", "Console", "CLI"]
        },
        {
          name: "小艺 (Celia) 系统级 AI 助手 & 小艺智能体开放平台",
          role: "常驻鸿蒙系统底部导航条的全局 AI 智能体：具备屏幕识屏理解、跨应用意图执行与元服务分发能力",
          accountLink: "绑定用户的华为账号；开发者使用华为开发者联盟账号入驻「小艺开放平台」。",
          consoleName: "小艺开放平台 (HUAWEI AI Engine / Agent Platform)",
          consoleUrl: "https://developer.huawei.com/consumer/cn/",
          authDetail: "两种核心接入方式：① 在鸿蒙 App/元服务代码中接入 `Intents Kit (意图框架)`，声明应用支持的业务意图（如点外卖、查快递），小艺就能在系统级主动调度你的服务；② 在小艺开放平台通过可视化工作流或插件 API 创建专属「小艺智能体」上架至小艺智能体广场。",
          cliSdk: "@kit.IntentsKit / 小艺智能体插件 OpenAPI",
          tags: ["SSO", "OAuth", "APIKey", "Console", "OpenPlatform"]
        },
        {
          name: "华为钱包 (HUAWEI Wallet / Huawei Pay) & 运动健康",
          role: "基于硬件安全芯片 (inSE) 的银行卡支付、交通卡、鸿蒙智行数字车钥匙与穿戴生命体征平台",
          accountLink: "数字钥匙与健康数据绑定个人华为账号与受信任穿戴/手机硬件。",
          consoleName: "华为开发者联盟 (Wallet Kit / Health Kit)",
          consoleUrl: "https://developer.huawei.com/consumer/cn/",
          authDetail: "接入数字车钥匙、门禁卡票券使用 `Wallet Kit`（需企业资质与证书加签）；读取华为手表/手环的步数、心率、睡眠数据则申请 `Health Service Kit`，经用户 OAuth 授权后按精细的运动健康数据类型 Scope 读取。",
          cliSdk: "@kit.WalletKit / @kit.HealthServiceKit",
          tags: ["SSO", "OAuth", "IAM", "Console", "DevProgram"]
        },
        {
          name: "鸿蒙智行 (HIMA: 问界/智界/享界/尊界) 智能座舱生态",
          role: "搭载 HarmonyOS 智能座舱的智能电动汽车生态，支持手机应用无缝流转上车与车机原生开发",
          accountLink: "车主在车机端登录个人华为账号，自动同步手机导航、华为音乐、视频与智能家居控制。",
          consoleName: "华为开发者联盟 (HarmonyOS 车机开发专版)",
          consoleUrl: "https://developer.huawei.com/consumer/cn/",
          authDetail: "遵循 HarmonyOS「一次开发，多端部署」架构：在 DevEco Studio 中为应用增加 `car` 设备形态适配，通过 AGC 统一签名分发至车载应用市场。",
          cliSdk: "DevEco Studio Multi-device Previewer / ArkUI 响应式栅格",
          tags: ["SSO", "Console", "CLI", "OpenPlatform"]
        }
      ],
      biz: [
        {
          name: "AppGallery Connect (AGC) 商业化 & 应用内支付 (IAP Kit)",
          role: "鸿蒙生态应用全生命周期运营中心：统管应用上架、云调试、崩溃分析、推送服务 (Push Kit) 与数字商品分账",
          accountLink: "企业开发者在华为开发者联盟后台开通「商户服务」，绑定对公银行账户与税务开票资质。",
          consoleName: "AppGallery Connect 控制台",
          consoleUrl: "https://developer.huawei.com/consumer/cn/service/josp/agc/index.html",
          authDetail: "端侧使用 `@kit.IAPKit` 拉起华为收银台；服务端自动化调用 AGC 接口（如上传构建包、发 Push 通知、校验订单签名）时，在 AGC 后台生成 `Connect API` 客户端凭证（`Client ID + Client Secret` 换取 Bearer Token）或项目级服务账号密钥。",
          cliSdk: "@kit.IAPKit / @kit.PushKit / AGC Server REST API",
          tags: ["IAM", "APIKey", "Console", "CLI", "Billing", "DevProgram"]
        },
        {
          name: "华为云 WeLink (智能工作平台) & 华为云会议",
          role: "源自华为内部 20 万员工数字化办公实践的政企协同通讯、音视频会议与移动办公宿主平台",
          accountLink: "企业开通 WeLink 租户（分配独立 `Tenant ID`），可与企业内部 AD/LDAP 或华为云账号单点登录。",
          consoleName: "华为云 WeLink 开放平台",
          consoleUrl: "https://open.welink.huaweicloud.com",
          authDetail: "在 WeLink 开放平台创建「企业自建应用」或「We码小程序」，获取 `client_id` 与 `client_secret`，调用接口换取 `access_token` 即可对接企业通讯录、考勤审批、云空间网盘与智能群聊机器人。",
          cliSdk: "WeLink OpenAPI SDK / We码开发者工具",
          tags: ["SSO", "OAuth", "APIKey", "CloudDrive", "Console", "OpenPlatform"]
        },
        {
          name: "鲸鸿动能 (Petal Ads，原华为广告平台 HUAWEI Ads)",
          role: "覆盖全球超 7 亿华为终端设备、应用市场、浏览器与第三方媒体流量的商业广告投放与变现平台",
          accountLink: "使用完成企业实名认证的华为账号开通广告主账户或媒体流量主变现账户。",
          consoleName: "鲸鸿动能广告主后台 & 媒体服务平台",
          consoleUrl: "https://ads.huawei.com",
          authDetail: "鸿蒙应用开发者接入 `@kit.AdsKit` 即可在 App/元服务内展示开屏、激励视频广告变现；广告主或代理商自动化投放则通过鲸鸿动能 `Marketing API` (OAuth 2.0 `client_id + client_secret`) 批量管创编与拉取转化报表。",
          cliSdk: "@kit.AdsKit / Petal Ads Marketing API",
          tags: ["SSO", "OAuth", "Console", "Billing"]
        },
        {
          name: "华为云云商店 (KooGallery)",
          role: "面向政企客户的 B2B 企业软件、SaaS、大模型行业解决方案与联营商品采购交易平台",
          accountLink: "买家与卖家（伙伴 ISV）均使用华为云实名企业账号交易，账单统一并入客户华为云账户。",
          consoleName: "华为云云商店卖家中心",
          consoleUrl: "https://console.huaweicloud.com/marketplace",
          authDetail: "ISV 软件商上架 SaaS 商品时，需实现华为云商店的「SaaS 生产接口规范」，使用平台分配的加密 Key 对华为云发起的「新购、续费、过期释放」回调通知进行 HMAC-SHA256 验签并自动为客户开通租户。",
          cliSdk: "KooGallery SaaS Provisioning Webhook",
          tags: ["SSO", "APIKey", "Console", "Billing", "OpenPlatform"]
        },
        {
          name: "华为企业业务 (ICT 网络 / eSight / 乾坤云管理网络)",
          role: "全球园区交换机、Wi-Fi 7、光网络、存储设备与数字化园区智能运维管理平台",
          accountLink: "使用华为企业业务账号（Uniportal 统一身份）管理设备维保合同、License 激活与云管网络。",
          consoleName: "华为乾坤云平台 / Huawei Enterprise Support",
          consoleUrl: "https://e.huawei.com",
          authDetail: "园区网络自动化运维通过华为 iMaster NCE / 乾坤云提供的北向 RESTful OpenAPI（基于北向 API 账号或 Token）实现 SDN 网络编排与故障订阅。",
          cliSdk: "iMaster NCE Northbound REST API / NETCONF YANG",
          tags: ["SSO", "IAM", "Console"]
        }
      ],
      ind: [
        {
          name: "华为云大模型开发平台 ModelArts Studio (MaaS) & 盘古大模型",
          role: "华为云一站式大模型即服务 (MaaS) 工业底座：支持自研盘古大模型 (Pangu) 以及满血 DeepSeek、Qwen 等主流模型的训推、微调与 Agent 构建",
          accountLink: "运行在华为云账号体系下，支持免费领取体验 Token 额度或购买 Token Plan / 专属昇腾算力单元计费。",
          consoleName: "华为云 ModelArts Studio (MaaS) 控制台",
          consoleUrl: "https://console.huaweicloud.com/modelarts",
          authDetail: "针对开发者最关心的调用方式，ModelArts Studio (MaaS) 提供极简的 **OpenAI 兼容接口**：只需在 ModelArts Studio 控制台「API Key 管理」中创建一把 `MaaS API Key`，即可直接用标准 OpenAI Python/JS SDK 请求华为云 MaaS 端点；而传统的模型训练与底层算力编排则使用华为云 IAM 的 `AK/SK` 鉴权。",
          cliSdk: "OpenAI 兼容 SDK / ModelArts Python SDK / KooCLI",
          tags: ["SSO", "APIKey", "IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "华为云统一身份认证服务 IAM & 企业中心",
          role: "华为云工业区的最高权限闸门：统管主账号、IAM 子用户、用户组、委托（Agency）与多账号企业组织",
          accountLink: "每个华为云主账号下可创建多个 IAM 子用户；注意华为云资源按「区域级项目 (Project ID，对应具体 Region 如 `cn-north-4`)」与「企业项目 (Enterprise Project)」双重维度做隔离。",
          consoleName: "华为云 IAM 统一身份认证控制台",
          consoleUrl: "https://console.huaweicloud.com/iam",
          authDetail: "两种核心 programmatic 鉴权：① **AK/SK 签名鉴权**（在 IAM「我的凭证 → 访问密钥」生成 Access Key ID 与 Secret Access Key，用于 SDK 自动签名，每个用户最多创建 2 对有效 AK/SK）；② **IAM Token 鉴权**（调用 `/v3/auth/tokens` 换取 24 小时有效的 `X-Subject-Token`）。跨云服务授权（如让 ECS 免密读写 OBS）则创建「云服务委托 (Agency)」。",
          cliSdk: "华为云 KooCLI (`hcloud`) / huaweicloud-sdk-*",
          tags: ["SSO", "IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "华为云弹性计算 (ECS / CCE 云容器引擎 / FunctionGraph) & GaussDB",
          role: "基于鲲鹏/x86 双擎的云计算、云原生 Kubernetes、Serverless 函数与金融级分布式数据库 GaussDB",
          accountLink: "资源挂载在指定 Region 的 Project ID 下，由华为云费用中心统一结算。",
          consoleName: "华为云管理控制台",
          consoleUrl: "https://console.huaweicloud.com",
          authDetail: "调用华为云各产品 SDK 时，除了传入 IAM 子用户的 `AK/SK`，通常还需指定目标区域的 `Region` 与对应的 `Project ID`（可在 IAM「我的凭证 → API 凭证」页面一键复制各区域的 Project ID）。",
          cliSdk: "hcloud CLI / Terraform huaweicloud provider / GaussDB JDBC",
          tags: ["IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "华为云对象存储服务 OBS (Object Storage Service)",
          role: "工业级 EB 级海量云存储 Bucket，服务于应用静态资源、大数据湖与 AI 训练集存储",
          accountLink: "归属于华为云账号，与手机端的「华为云空间」个人网盘完全独立。",
          consoleName: "华为云 OBS 控制台 & OBS Browser+",
          consoleUrl: "https://console.huaweicloud.com/obs",
          authDetail: "通过 IAM 策略或桶策略（Bucket Policy）控制读写权限；客户端直传使用 IAM 临时安全凭证（STS Token）或后端签发的预签名 URL（Presigned URL）。提供跨平台图形化工具 `OBS Browser+` 与命令行 `obsutil`。",
          cliSdk: "obsutil CLI / esdk-obs-python / esdk-obs-nodejs",
          tags: ["IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "昇腾 AI 计算底座 (Ascend CANN / MindSpore) & 开源生态 (OpenHarmony / openEuler)",
          role: "国产算力与基础软件根技术：昇腾 NPU 异构计算架构 CANN、全场景 AI 框架 MindSpore 及两大捐赠给开放原子开源基金会的根社区",
          accountLink: "昇腾社区 (`hiascend.com`) 与华为云 CodeArts 软件开发生产线均统一使用华为账号登录。",
          consoleName: "昇腾社区 (HiAscend) & 华为云 CodeArts",
          consoleUrl: "https://www.hiascend.com",
          authDetail: "开发者在昇腾 NPU 服务器或华为云昇腾云服务上使用 `AscendCL` / `PyTorch Ascend Adapter (torch_npu)` / `MindSpore` 进行大模型训练与 vLLM/MindIE 高性能推理部署。",
          cliSdk: "CANN Toolkit / MindSpore / MindIE / DevEco Device Tool",
          tags: ["SSO", "CLI", "OpenPlatform"]
        }
      ]
    },
    aiSpan: [
      {
        zone: "🏠 生活区 AI",
        label: "小艺 (Celia) 系统级 AI Agent & 小艺 App",
        desc: "内置于 HarmonyOS 5/6 系统底层，绑定个人华为账号，支持托拽给小艺识屏办事、文档总结与唤醒各类鸿蒙元服务。"
      },
      {
        zone: "🏢 商业区 AI",
        label: "小艺智能体开放平台 & 政企行业盘古助手",
        desc: "开发者与商家在小艺开放平台构建领域智能体接入鸿蒙亿级终端分发；企业内部在 WeLink 与政务、矿山、气象、制造场景落地行业大模型助手。"
      },
      {
        zone: "🏭 工业区 AI",
        label: "华为云 ModelArts Studio (MaaS) + 盘古大模型 + 昇腾 CANN",
        desc: "开发者在华为云 ModelArts Studio 生成 MaaS API Key 调用盘古或满血 DeepSeek/Qwen 模型，或基于底层昇腾 NPU + CANN + MindIE 部署私有化大模型算力集群。"
      }
    ],
    pitfalls: [
      "把旧版『兼容安卓 APK』思路带入 HarmonyOS 5/6 原生开发：HarmonyOS 5 / 6 (HarmonyOS NEXT) 已彻底移除 Android AOSP 运行时，不再直接运行 `.apk` 文件！开发鸿蒙原生应用或元服务必须使用 DevEco Studio + ArkTS 语言（或适配了鸿蒙原生的 Flutter/React Native/Unity 分支）编译为 `.hap` / `.app`。",
      "混淆『华为开发者联盟 (AGC)』与『华为云控制台』：上架鸿蒙手机 App/元服务、接华为账号一键登录 (Account Kit)、接华为内购 (IAP) 去的是 **华为开发者联盟 (`developer.huawei.com`)**；而买云服务器 ECS、存对象存储 OBS、调盘古/MaaS 大模型 API 去的是 **华为云 (`huaweicloud.com`)**（虽然两边可以用同一个华为账号登录！）。",
      "调华为云 API 时漏填 `Project ID`：华为云大部分云资源是按区域（Region，如华北-北京四 `cn-north-4`）划分 Project ID 的。如果在 IAM「我的凭证」里抄错了其他区域的 Project ID，接口会直接返回找不到资源或鉴权失败。",
      "把手机端『华为云空间』当成应用后端对象存储：华为云空间是终端用户的 5GB 个人同步盘；应用自身的静态文件、音视频与业务数据必须存工业区的华为云 `OBS`。"
    ]
  },

  /* ========================================================================
     9. BYTEDANCE (字节跳动)
     ======================================================================== */
  {
    id: "bytedance",
    name: "字节跳动 (ByteDance)",
    region: "china",
    regionLabel: "中国巨头 · 北京",
    monogram: "字",
    brandColor: "#06B6D4",
    slogan: "「抖音超级流量场、飞书组织协同标杆、豆包+扣子 Coze+火山方舟 AI 全链路」的算法与智能体工厂",
    cityMetaphor:
      "字节跳动是近年来在 AI 与开发者生态上进化最迅猛的超级大厂，它的城市规划清晰得像教科书：生活区由国民短视频「抖音（海外 TikTok）」与目前国内月活领跑的 C 端 AI 助手「豆包 (Doubao)」坐镇；商业区一左一右立着两座大厦——左边是管内容电商与广告变现的「抖店 & 巨量引擎」，右边是口碑极佳的现代协同办公平台「飞书 (Feishu / Lark)」；而工业区则是专门把字节内部推荐算法、音视频技术与豆包大模型对外输出的公有云——「火山引擎 (Volcengine，海外版 BytePlus)」，配合风靡开发者圈的智能体编排平台「扣子 (Coze)」与免费 AI 编程 IDE「Trae」，构成了从算力到 Agent 再到 C 端流量的完整闭环。",
    idSummary: {
      consumerId: "抖音账号 (打通今日头条/西瓜/懂车帝/剪映/汽水音乐) + 豆包账号",
      orgId: "飞书企业租户 (TenantKey) + 抖店商家号 + 巨量引擎广告户",
      cloudId: "火山引擎主账号 (Account ID) → IAM 访问控制子用户 / 角色 (AK/SK) + 火山方舟 API Key",
      aiStack: "豆包 App / 飞书智能伙伴 & 多维表格 AI / 扣子 Coze / 火山方舟 (豆包大模型 2.0) + Trae IDE"
    },
    topology: {
      rootTitle: "抖音通行证 ∥ 飞书企业租户 ∥ 火山引擎账号",
      rootSub: "流量生态、企业协同与 AI 公有云三套清晰解耦的账号与开放平台体系",
      branches: [
        {
          zone: "🏠 生活区身份",
          title: "抖音账号 & 豆包 / 剪映个人号",
          desc: "抖音号支持一键授权登录头条、剪映、豆包与扣子；小程序内通过 tt.login 获取 openid/unionid",
          auth: "抖音 OAuth 2.0 / 抖音小程序登录"
        },
        {
          zone: "🏢 商业区三驾马车",
          title: "飞书开放平台 ∥ 抖店开放平台 ∥ 巨量引擎",
          desc: "飞书机器人归属企业租户 (tenant_access_token)；电商归属抖店开放平台；广告归属巨量引擎 Marketing API",
          auth: "飞书 AppID+Secret / 抖店 OAuth / 巨量 Token"
        },
        {
          zone: "🏭 工业区锚点",
          title: "火山引擎 (IAM) + 火山方舟 + 扣子 Coze",
          desc: "火山引擎主账号下建 IAM 子用户 AK/SK；调豆包大模型用火山方舟 API Key 或 Coding Plan；编排 Agent 用扣子 PAT",
          auth: "火山方舟 API Key / IAM AK-SK / Coze PAT"
        }
      ],
      truths: [
        "【豆包 App ≠ 扣子 Coze ≠ 火山方舟】这是开发者问得最多的字节 AI 三兄弟区别：① **豆包 (`doubao.com`)** 是生活区给老百姓免费聊天的 C 端 App（无直接 API）；② **扣子 (`coze.cn`)** 是跨在商业区与工业区之间的低代码 Agent/工作流搭建平台（做好一个 Bot 可一键发布到豆包、飞书、微信，也能生成 `Coze Personal Access Token` 通过 API 调用）；③ **火山方舟 (`volcengine.com/product/ark`)** 是纯正的工业区企业级大模型 MaaS 平台，按 Token 售卖底层「豆包大模型 (Doubao Seed 2.0 等)」的原始推理 API 与微调服务！",
        "【抖音开放平台 vs 抖店开放平台】就像微信分公众平台和微信小店一样，字节也把「内容/小程序」和「电商交易」彻底分开：① 想做**抖音小程序、小游戏、接入抖音账号登录或代发抖音短视频**，去的是 **抖音开放平台 (`developer.open-douyin.com`)**；② 想做**电商打单 ERP、改商品库存、抓直播带货订单**，去的是 **抖店开放平台 (`op.jinritemai.com`)**！",
        "【飞书云文档/多维表格：最对开发者友好的商业区『云盘与数据库』】在十大巨头中，飞书的云空间（飞书云盘 Drive、飞书文档 Docs、尤其是 **飞书多维表格 Base / Bitable**）因其极其干净现代的 REST API 和强大的自动化能力，被无数独立开发者直接拿来当成「带可视化后台的轻量级云数据库与 CMS」使用！",
        "【国内 vs 海外全套镜像】字节几乎每款核心产品都有独立的海外镜像（账号与数据按合规要求物理隔离）：抖音 ↔ **TikTok** (`developers.tiktok.com`)、剪映 ↔ **CapCut**、飞书 ↔ **Lark** (`open.larksuite.com`)、扣子国内版 (`coze.cn`) ↔ **Coze 国际版** (`coze.com`)、火山引擎 ↔ **BytePlus** (`byteplus.com`)、Trae 国内版 (`trae.cn`) ↔ **Trae 国际版** (`trae.ai`)。"
      ]
    },
    zones: {
      life: [
        {
          name: "抖音 (Douyin) & TikTok / 今日头条 / 西瓜视频",
          role: "全球最具爆发力的短视频直播内容娱乐平台、抖音生活服务（团购）与抖音小程序宿主",
          accountLink: "C 端用户以抖音号为核心通行证；开发者需在抖音开放平台完成企业主体实名认证。",
          consoleName: "抖音开放平台 (国内) / TikTok for Developers (海外)",
          consoleUrl: "https://developer.open-douyin.com",
          authDetail: "在抖音开放平台创建移动/网站应用或抖音小程序，获取 `Client Key (AppID)` 与 `Client Secret`。移动/网页端通过抖音 OAuth 2.0 获取 `access_token` 与 `open_id`（可发布视频、读取用户公开资料）；抖音小程序端调用 `tt.login()` 拿 `code` 换取 `openid` 与同主体跨应用唯一的 `unionid`。",
          cliSdk: "抖音开发者工具 (IDE) / TikTok Login Kit & Share Kit",
          tags: ["SSO", "OAuth", "APIKey", "Console", "CLI", "DevProgram", "OpenPlatform"]
        },
        {
          name: "豆包 (Doubao App / PC 桌面端 / 浏览器插件)",
          role: "中国月活第一的个人全能 AI 助手（实时语音通话、深度思考、AI 阅读、生图与音乐生成）",
          accountLink: "支持手机号或抖音账号一键登录，与扣子 (Coze) 发布的智能体生态互通。",
          consoleName: "C 端应用 (发布豆包智能体请用「扣子 Coze」；调模型 API 请用「火山方舟」)",
          consoleUrl: "https://www.doubao.com",
          authDetail: "豆包客户端本身是 C 端产品，不直接发放 API Key；开发者在 `coze.cn` 搭建的智能体可以一键勾选发布到「豆包」渠道被亿级用户搜到使用，或者在工业区「火山方舟」调用豆包同款底层大模型。",
          cliSdk: "通过 Coze 渠道分发 / 火山方舟 Ark SDK",
          tags: ["SSO", "OpenPlatform"]
        },
        {
          name: "剪映 (Jianying / 海外 CapCut) & 即梦 AI (Jimeng)",
          role: "全民视频剪辑创作工具、模板社区与字节旗舰 AI 视频/图像生成创作平台（即梦）",
          accountLink: "绑定抖音账号体系，剪映云草稿存储在用户的个人剪映云空间（会员配额）中。",
          consoleName: "剪映开放平台 / 火山引擎即梦同源视觉大模型 API",
          consoleUrl: "https://jimeng.jianying.com",
          authDetail: "开发者若想在自己的产品中集成即梦/豆包同款 AI 生图（Seedream）与 AI 视频生成（Seedance）能力，可直接通过工业区 **火山引擎视觉大模型 / 火山方舟 API** 按次或按 Token 商业调用！",
          cliSdk: "火山引擎视觉智能 / 火山方舟多媒体生成 API",
          tags: ["SSO", "CloudDrive", "APIKey", "Billing"]
        },
        {
          name: "汽水音乐 / 番茄小说 / 红果短剧 / 懂车帝",
          role: "算法驱动的潮流音乐流媒体、免费网文阅读、爆款微短剧与汽车资讯交易矩阵",
          accountLink: "全面打通抖音账号一键登录（汽水音乐直接同步抖音收藏的歌单与背景音乐）。",
          consoleName: "番茄小说作家后台 / 抖音短剧开放挂载",
          consoleUrl: "https://developer.open-douyin.com",
          authDetail: "短剧或内容分销开发者主要通过「抖音小程序短剧挂载能力」与抖音开放平台内容挂载 API 实现看剧付费解锁与广告分账。",
          cliSdk: "抖音小程序短剧播放器组件 & 担保支付 API",
          tags: ["SSO", "Billing", "OpenPlatform"]
        }
      ],
      biz: [
        {
          name: "飞书 (Feishu / 海外版 Lark) & 飞书多维表格 / 飞书云盘",
          role: "硅谷级体验的现代企业协同办公平台：整合即时通讯、飞书文档、云盘、妙记会议与现象级「多维表格 (Base)」",
          accountLink: "员工账号归属于所在的「飞书企业组织租户 (`tenant_key`)」，云盘与多维表格配额按企业订阅版本（免费版/商业版/企业版）核计。",
          consoleName: "飞书开放平台开发者后台",
          consoleUrl: "https://open.feishu.cn/app",
          authDetail: "开发者口碑极佳的开放平台！在 `open.feishu.cn` 创建「企业自建应用」拿到 `App ID` 与 `App Secret`，支持两种核心 Token：① `tenant_access_token`（代表应用自身机器人身份，2 小时有效，SDK 自动刷新，可后台静默读写被授权的飞书多维表格、云盘文件与发群消息）；② `user_access_token`（OAuth 2.0 代表当前登录员工本人权限）。2025-2026 更支持 **长连接 WebSocket 模式接收事件回调**（本地开发无需配公网域名和内网穿透！）以及官方 **飞书 OpenAPI MCP Server**！",
          cliSdk: "@larksuiteoapi/node-sdk / lark-oapi (Python/Go/Java) / lark-openapi-mcp",
          tags: ["SSO", "OAuth", "APIKey", "CloudDrive", "Console", "CLI", "OpenPlatform"]
        },
        {
          name: "抖店 (抖音电商商家后台) & 抖店开放平台",
          role: "支撑抖音直播带货、短视频挂车与抖音商城货架电商的百万商家店铺经营中台",
          accountLink: "独立的企业/个体工商户电商营业执照主体，绑定店铺 ID (`shop_id`) 与聚合支付账户。",
          consoleName: "抖店开放平台",
          consoleUrl: "https://op.jinritemai.com",
          authDetail: "分为「商家自研应用」与「第三方服务市场软件 (ISV)」：在 `op.jinritemai.com` 创建应用获取 `app_key` 与 `app_secret`，经店铺授权换取 `access_token`，所有请求参数按字典序拼接后进行 HMAC-SHA256 签名，即可全自动同步商品、库存、电子面单打单与售后退货。",
          cliSdk: "抖店开放平台 SDK (Java/Go/PHP/Python)",
          tags: ["OAuth", "APIKey", "Console", "Billing", "DevProgram", "OpenPlatform"]
        },
        {
          name: "巨量引擎 (Ocean Engine) / 巨量千川 / 穿山甲 (Pangle)",
          role: "字节跳动商业化印钞机：综合数字广告投放（巨量引擎）、直播电商投流（巨量千川）与全球移动开发者广告变现联盟（穿山甲）",
          accountLink: "广告主/代理商拥有独立的巨量引擎纵横组织账户与广告主 ID (`advertiser_id`)。",
          consoleName: "巨量引擎开放平台 (Marketing API) & 穿山甲后台",
          consoleUrl: "https://open.oceanengine.com",
          authDetail: "在 `open.oceanengine.com` 注册开发者应用获 `APP_ID` 与 `Secret`，通过 OAuth 2.0 引导广告主或商务管家授权换取 `Access-Token`，即可 programmatic 自动化批量建广告计划、上传视频素材与回传深度转化事件。",
          cliSdk: "OceanEngine Marketing API SDK / 穿山甲 GroMore 聚合变现 SDK",
          tags: ["OAuth", "APIKey", "Console", "Billing"]
        },
        {
          name: "抖音生活服务 (林客 / 抖音来客)",
          role: "餐饮、酒旅、到店团购线下商家的核销验券、门店认领与达人探店撮合平台",
          accountLink: "线下实体门店通过「抖音来客」认证入驻，生成门店 POI 与生活服务商家账号。",
          consoleName: "抖音生活服务开放平台 (抖音开放平台专版)",
          consoleUrl: "https://developer.open-douyin.com",
          authDetail: "连锁餐饮收银 POS 系统或团购 SaaS 通过抖音开放平台的「生活服务商家应用」能力，获取商家 OAuth 授权后调用团购商品发布与团购券扫码核销 (`验券准备 / 验券确认`) 接口。",
          cliSdk: "抖音生活服务 OpenAPI SDK",
          tags: ["OAuth", "APIKey", "Console", "Billing", "OpenPlatform"]
        }
      ],
      ind: [
        {
          name: "火山方舟 (Volcengine Ark) —— 豆包大模型 MaaS 平台",
          role: "字节工业区旗舰大模型服务平台：提供豆包大模型全家族（含 2026 豆包·2.0·Code `doubao-seed-2.0-code`、视觉、实时语音模型）及 DeepSeek 等的高并发推理、精调与火山方舟 Coding Plan",
          accountLink: "挂载在「火山引擎主账号」下，按后付费 Token 计费或订阅「火山方舟 Coding Plan」包月编程套餐。",
          consoleName: "火山方舟控制台 (火山引擎)",
          consoleUrl: "https://console.volcengine.com/ark",
          authDetail: "完全兼容 **OpenAI SDK 规范**！在火山方舟控制台做两步：① 在「API Key 管理」创建一把 `Ark API Key`；② 在「在线推理」开通模型或创建推理接入点（可直接传模型名如 `doubao-seed-2.0-code` 或传接入点 ID `ep-2026xxxx`），将 OpenAI SDK 的 `base_url` 指向 `https://ark.cn-beijing.volces.com/api/v3` 即可开箱调用！亦支持企业级火山引擎 IAM `AK/SK` 鉴权。",
          cliSdk: "OpenAI 兼容 SDK / volcengine-python-sdk[ark]",
          tags: ["SSO", "APIKey", "IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "扣子 (Coze: coze.cn / coze.com) & ArkClaw",
          role: "新一代 AI 智能体 (Agent) 与可视化工作流开发平台：内置插件生态、知识库 RAG、数据库记忆与多渠道一键发布",
          accountLink: "国内版 `coze.cn` 支持抖音号/手机号登录，商业版与企业版已打通 **火山引擎账号** 统一结算 Token 与资源费用！",
          consoleName: "扣子 Coze 开发平台 & API 控制台",
          consoleUrl: "https://www.coze.cn",
          authDetail: "在扣子搭好智能体或 Workflow 后，不仅能一键发布到飞书、微信、抖音小程序，还能作为「后端 AI 微服务」直接被你的代码调用：进入扣子「API 管理 → 授权」创建 **个人访问令牌 (PAT, Personal Access Token)** 或 **OAuth 应用 (JWT 服务流 / PKCE)**，用官方 `coze-js` / `coze-py` SDK 一行代码流式调用你的 Bot！",
          cliSdk: "@coze/api (JS) / cozepy (Python) / Coze Web SDK (一行代码嵌网页)",
          tags: ["SSO", "OAuth", "APIKey", "Console", "CLI", "Billing", "OpenPlatform"]
        },
        {
          name: "Trae (trae.cn / trae.ai) —— 字节 AI 原生编程 IDE",
          role: "2025-2026 字节推出的全功能 AI 原生集成开发环境（支持 Builder 模式从零自动建项目、多模态看设计图写代码与原生 MCP 协议）",
          accountLink: "国内版 `trae.cn` 支持手机号/掘金/抖音登录，国际版 `trae.ai` 支持 GitHub/Google 登录；亦可直接绑定「火山方舟 Coding Plan」调用最新 `doubao-seed-2.0-code` 等编码模型。",
          consoleName: "Trae 官网与客户端",
          consoleUrl: "https://www.trae.cn",
          authDetail: "开箱即用内置顶尖代码大模型，同时支持开发者填入自己的火山方舟 API Key 或第三方模型 API Key，并支持挂载任意标准 MCP Server 工具链。",
          cliSdk: "Trae IDE (macOS / Windows)",
          tags: ["SSO", "APIKey", "CLI"]
        },
        {
          name: "火山引擎 IAM 访问控制 & 基础云 (ECS / VKE / veFaas / TOS)",
          role: "字节同款云原生基础设施：弹性计算（ECS）、容器服务（VKE）、Serverless 函数（veFaaS）与对象存储（TOS）",
          accountLink: "顶层为火山引擎主账号（Account ID，需实名认证），其下通过 IAM 访问控制创建子用户、用户组与角色（TRN 资源标识）。",
          consoleName: "火山引擎管理控制台 & 访问控制 IAM",
          consoleUrl: "https://console.volcengine.com/iam",
          authDetail: "与 AWS/阿里云最佳实践一致：主账号严禁在代码中硬编码 AK/SK；必须在 IAM 创建子用户并授予最小策略（如 `TOSFullAccess` 或 `ArkFullAccess`），生成子用户的 `AccessKey ID (AK)` 与 `SecretAccessKey (SK)`；云存储文件使用 **火山引擎对象存储 TOS (Tinder Object Storage)**（与飞书个人云盘完全独立）。",
          cliSdk: "ve (火山引擎 CLI) / volcengine-sdk / tos-sdk",
          tags: ["SSO", "IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "火山引擎视频云 / RTC 实时音视频 / 语音技术 (豆包语音)",
          role: "抖音同款超低延迟直播点播、实时音视频连麦（RTC）与行业标杆级的豆包大模型语音合成（TTS）/语音识别（ASR）",
          accountLink: "挂载在火山引擎账号下，在语音技术或视频云控制台创建应用 `AppID`。",
          consoleName: "火山引擎豆包语音 / 视频云控制台",
          consoleUrl: "https://console.volcengine.com/speech",
          authDetail: "字节的「豆包语音大模型（超自然拟人 TTS 与双向流式实时语音对话）」在 AI 硬件与陪伴应用中极受欢迎：在控制台创建应用后同时获取 `AppID` 与 `Access Token`，通过 WebSocket 二进制流协议实现百毫秒级超低延迟语音交互。",
          cliSdk: "Volcengine Speech WebSocket SDK / VolcEngineRTC SDK",
          tags: ["IAM", "APIKey", "Console", "CLI", "Billing"]
        }
      ]
    },
    aiSpan: [
      {
        zone: "🏠 生活区 AI",
        label: "豆包 App (Doubao) & 即梦 AI",
        desc: "C 端用户通过手机号或抖音号免费使用豆包 App 的实时语音通话、深度搜索、拍照解题与即梦 AI 视频生成。"
      },
      {
        zone: "🏢 商业区 AI",
        label: "飞书智能伙伴 / 多维表格 AI 字段 & 扣子企业版",
        desc: "在飞书多维表格中直接在列属性里配置 AI 自动批量提炼合同/分类工单；或用扣子 (Coze) 搭建企业知识库客服一键发布为飞书机器人与抖音小程序。"
      },
      {
        zone: "🏭 工业区 AI",
        label: "火山方舟 (Volcengine Ark) + 豆包大模型 2.0 + Trae IDE",
        desc: "开发者在火山引擎开通「火山方舟」，用兼容 OpenAI 的 Ark API Key 调用 `doubao-seed-2.0` 全系模型与视觉/语音接口，并使用 Trae IDE 配合火山方舟 Coding Plan 编码。"
      }
    ],
    pitfalls: [
      "去豆包 App 里找 API Key：豆包 (`doubao.com`) 是纯 C 端产品，没有开发者后台！想调豆包底层大模型 API 必须去工业区的 **火山引擎 → 火山方舟 (`console.volcengine.com/ark`)**；想调低代码智能体 API 则去 **扣子 (`coze.cn`)** 生成 PAT。",
      "把『抖音开放平台』和『抖店开放平台』当成一个后台：发抖音视频/做抖音小程序去 `developer.open-douyin.com`；管抖音电商店铺商品和订单去 `op.jinritemai.com`，两边的 AppKey 与审核完全独立。",
      "飞书机器人调接口报『99991672 权限不足』：飞书开放平台的权限是出了名的精细。你在代码里调任何飞书云盘或多维表格接口前，除了在开发者后台勾选对应的权限 Scope 并**发布一个新版本**让企业管理员审批通过外，还得把「你的机器人应用」作为协作者添加进那篇具体的飞书文档或多维表格里！",
      "扣子免费版与专业版 API 调用限流：2025-2026 扣子 (`coze.cn`) 的 API 与生产级 Token 消耗已全面与火山引擎账号打通计费，生产高并发业务务必在扣子后台绑定火山引擎账号开启按量计费以免触发免费额度熔断。"
    ]
  },

  /* ========================================================================
     10. BAIDU (百度)
     ======================================================================== */
  {
    id: "baidu",
    name: "百度 (Baidu)",
    region: "china",
    regionLabel: "中国巨头 · 北京",
    monogram: "百",
    brandColor: "#4F46E5",
    slogan: "「百度账号直通全城，百度网盘/地图国民基建，文心 5.0 + 千帆大模型 + 萝卜快跑全栈 AI」的搜索与自动驾驶先驱",
    cityMetaphor:
      "百度的城市结构在国内大厂里属于「账号统一性最高」的一派——颇有几分中国版 Google 的味道。你手里那张用来登百度贴吧和存 2TB 资料的个人「百度账号」，不仅能通行生活区的百度 App、文心助手（文小言）、百度网盘和百度地图，还能直接免注册登录商业区的百度营销后台，以及工业区的「百度智能云控制台 & 百度千帆大模型平台」和「百度地图开放平台」！作为最早All in AI 的中国巨头，百度在工业区构建了从底层自研 AI 芯片（昆仑芯）、深度学习框架（飞桨 PaddlePaddle）、2.4 万亿参数的原生全模态大模型（2026 文心大模型 5.0 及文心闪电/文心一镜）到应用层智能体平台（千帆）的四层架构。",
    idSummary: {
      consumerId: "百度账号 (Baidu Account：通行百度App/百度网盘/贴吧/文库/文心)",
      orgId: "百度营销推广企业号 + 百度智能云企业主账号 / 如流企业协同",
      cloudId: "百度智能云主账号 → IAM 子用户 / 角色 (AK/SK) + 千帆大模型 API Key (Bearer)",
      aiStack: "文心 App (文小言) / 百度文库 AI / 百度智能云千帆 (文心 5.0) + 文心快码 Comate + 飞桨"
    },
    topology: {
      rootTitle: "百度账号 (Baidu Passport)",
      rootSub: "全生态通用根户口（个人百度号可直接实名升级为百度智能云主账号与各开放平台开发者）",
      branches: [
        {
          zone: "🏠 生活区身份",
          title: "个人百度号 + 百度网盘配额 (2TB+)",
          desc: "绑定百度搜索、文心助手 (文小言)、百度网盘个人存储空间、百度地图、百度贴吧与小度音响",
          auth: "百度 OAuth 2.0 / 百度网盘授权"
        },
        {
          zone: "🏢 商业区入口",
          title: "百度网盘开放平台 ∥ 百度营销 ∥ 智能小程序",
          desc: "第三方 NAS/App 经 OAuth 读写用户自己的百度网盘；商家投搜索广告用百度营销 API；做小程序入驻百度搜索",
          auth: "网盘 OAuth Token / 百度营销 Token"
        },
        {
          zone: "🏭 工业区锚点",
          title: "百度智能云 (IAM) + 千帆大模型 + 地图 AK",
          desc: "云主账号下设 IAM 子用户，统一管理云服务器 BCC、对象存储 BOS、千帆大模型平台与飞桨星河社区",
          auth: "千帆 Bearer API Key / 云 IAM AK-SK / 地图 AK"
        }
      ],
      truths: [
        "【一号直通，但『网盘』与『云对象存储 BOS』严格二分】这是百度生态最经典的对照：生活区/商业区的 **百度网盘 (`pan.baidu.com`)** 是国内体量最大的个人云盘（免费数百 GB 至超级会员 5TB+），开发者通过 **百度网盘开放平台 (`pan.baidu.com/union`)** 用 OAuth 2.0 读写的是「终端用户自己的网盘空间」；而工业区的 **百度智能云对象存储 BOS (`cloud.baidu.com/product/bos.html`)** 则是面向开发者的公有云 Bucket，按 GB 与流量扣开发者的云账户余额！",
        "【C 端『文心一言 / 文小言 / 文心 App』演进与工业区『百度千帆』】在 C 端生活区，百度的个人 AI 助手经历了「文心一言 → 文小言 / 文心 App (`wenxin.baidu.com`)」的品牌演进；但在工业区，开发者调用文心大模型（含 2026 年 1 月发布的 2.4 万亿参数原生全模态 **文心 5.0** 以及 2026 年 11 月百度世界大会发布的 **文心闪电深度思考模型 / 文心一镜**）的唯一企业级平台始终是 **百度智能云千帆大模型平台 (Qianfan)**！",
        "【千帆 V1 (AK/SK 换 Token) → 千帆 V2 (OpenAI 兼容 Bearer API Key)】老百度云开发者一定记得早期调文心一言 API 必须先拿 `API Key + Secret Key` 请求一次 `oauth/2.0/token` 换取 30 天有效的 `access_token`。如今百度千帆已全面升级为 **千帆 V2 (OpenAI 兼容接口)**：只需在百度智能云 IAM 安全认证页面生成一把 `千帆 Bearer API Key (bce-v3/ALTAK-...)`，即可直接用标准 OpenAI SDK 调用 `https://qianfan.baidubce.com/v2`！",
        "【百度地图开放平台 (`lbsyun.baidu.com`) 的独立配额】虽然用同一个百度账号登录，但申请百度地图 SDK / Web 服务接口去的是独立的 `lbsyun.baidu.com` 控制台，生成的凭证叫 **地图应用 AK (`Access Key`)**（搭配 `SK` 做 sn 签名校验），与百度智能云的云资源 AK/SK 不是同一把钥匙。"
      ]
    },
    zones: {
      life: [
        {
          name: "百度 App / 百度搜索 / 百度贴吧 / 百度百科",
          role: "中文互联网核心搜索引擎门户、兴趣图文社区与知识图谱矩阵",
          accountLink: "统一使用个人「百度账号 (Baidu Passport)」单点登录。",
          consoleName: "百度搜索资源平台 (站长平台) & 百度智能小程序平台",
          consoleUrl: "https://ziyuan.baidu.com",
          authDetail: "网站开发者在 `ziyuan.baidu.com` 验证域名所有权并使用普通收录 API Token 主动推送 URL 供百度搜索与 AI 检索；移动应用开发者则在 `smartprogram.baidu.com` 开发「百度智能小程序」直接挂载在百度搜索自然结果流中获客。",
          cliSdk: "百度开发者工具 (Swan IDE) / 百度搜索推送 API",
          tags: ["SSO", "APIKey", "Console", "CLI", "OpenPlatform"]
        },
        {
          name: "文心 App / 文小言 (wenxin.baidu.com)",
          role: "百度旗舰 C 端全能 AI 搜索与个人智能助手（覆盖手机 App、macOS/Windows 桌面端与网页端）",
          accountLink: "直接使用个人百度账号登录，历史对话与记忆跨端同步。",
          consoleName: "文心智能体平台 (AgentBuilder，原灵境矩阵)",
          consoleUrl: "https://agents.baidu.com",
          authDetail: "如果希望你做的智能体直接出现在用户的「百度搜索结果页首屏」与「文心 App」里获取免费搜索流量，应使用百度账号登录 `agents.baidu.com`（文心智能体平台）零代码或低代码创建智能体；若在自有软件中调模型 API 则去工业区「百度智能云千帆」。",
          cliSdk: "文心智能体平台插件协议 / 千帆 AppBuilder SDK",
          tags: ["SSO", "Console", "OpenPlatform"]
        },
        {
          name: "百度网盘 (Baidu Netdisk)",
          role: "中国用户规模最大的个人云存储网盘（超 10 亿用户，支持相册备份、AI 视频听记与跨端同步）",
          accountLink: "文件直接存放在用户个人的百度账号网盘容量配额下（普通用户免费空间至 SVIP 超级会员 5TB~30TB）。",
          consoleName: "百度网盘开放平台",
          consoleUrl: "https://pan.baidu.com/union/home",
          authDetail: "国内极少数真正向个人与企业开发者全面开放读写 API 的国民级个人网盘！在 `pan.baidu.com/union` 实名注册开发者并创建应用获取 `AppKey`、`SecretKey`，通过标准 OAuth 2.0（支持授权码模式与适合电视/NAS/路由器的 `设备码模式 Device Code`）获取用户授权后，即可调用 `xpan` API 读写该用户百度网盘内的 `/apps/<你的应用名>/` 专属目录（申请高级权限后可读写全盘）！",
          cliSdk: "百度网盘 xpan REST API / 开源 bypy & alist 集成",
          tags: ["SSO", "OAuth", "CloudDrive", "Console", "DevProgram", "OpenPlatform"]
        },
        {
          name: "百度地图 (Baidu Maps)",
          role: "国民级智能语音导航、北斗车道级定位与打车出行服务",
          accountLink: "C 端收藏夹与足迹绑定个人百度账号；开发者使用同一个百度账号登录「百度地图开放平台」并完成个人/企业认证（注册为「百度开发者」免费获赠商用/实验配额）。",
          consoleName: "百度地图开放平台控制台",
          consoleUrl: "https://lbsyun.baidu.com/apiconsole/key",
          authDetail: "在 `lbsyun.baidu.com` 创建应用并按调用端选择类型：① `服务端 AK`（支持 IP 白名单或 `sn 签名校验`，调用地理编码、路线规划及百度地图 MCP Server）；② `浏览器端 AK`（配置 Referer 白名单，用于 WebGL 3D 地图渲染）；③ `Android/iOS SDK AK`（绑定 PackageName 与签名 SHA1 / Bundle Identifier）。",
          cliSdk: "Baidu Map JSAPI GL / 百度定位 SDK / 百度地图 MCP Server",
          tags: ["SSO", "APIKey", "Console", "CLI", "Billing", "DevProgram"]
        },
        {
          name: "小度智能硬件 (DuerOS) & 爱奇艺 (iQIYI · 百度控股)",
          role: "中国市场出货量领先的智能音箱/闺蜜机/学习机生态与长视频流媒体平台",
          accountLink: "小度设备直接绑定个人百度账号；爱奇艺拥有独立会员账号（支持百度账号联合登录）。",
          consoleName: "小度开放平台 (DuerOS)",
          consoleUrl: "https://dueros.baidu.com/dbp",
          authDetail: "智能家居硬件厂商或技能开发者在小度开放平台通过 OAuth 2.0 账号连接（Account Linking）对接自家云端设备控制接口，实现「小度小度，打开空调」。",
          cliSdk: "DuerOS Bot SDK / 小度智能家居控制协议",
          tags: ["SSO", "OAuth", "Console", "OpenPlatform"]
        },
        {
          name: "萝卜快跑 (Apollo Go) 自动驾驶出行",
          role: "全球最大规模商业化运营的 L4 级无人驾驶网约车出行服务平台",
          accountLink: "C 端乘客使用百度账号（在萝卜快跑 App、微信小程序或百度地图内）一键呼叫无人车。",
          consoleName: "Apollo 开放平台 (面向自动驾驶研发者)",
          consoleUrl: "https://apollo.auto",
          authDetail: "C 端乘车为封闭运营服务；面向自动驾驶工程师与高校车队，百度在工业区开源了全球知名的 `Apollo 自动驾驶开放平台` 与云端仿真训练工具链。",
          cliSdk: "Baidu Apollo Open Source Framework (Cyber RT)",
          tags: ["SSO", "CLI", "OpenPlatform"]
        }
      ],
      biz: [
        {
          name: "百度文库 & 百度网盘企业版 / 橙篇 AI",
          role: "超十亿专业文档知识库、AI 全自动 PPT/长文研报生成工作台与企业团队云盘",
          accountLink: "个人版挂载在百度账号与文库 VIP 下；企业网盘挂载在企业认证主体配额下。",
          consoleName: "百度网盘企业版控制台 / 文档开放能力",
          consoleUrl: "https://pan.baidu.com/disk/enterprise",
          authDetail: "企业或教育机构可通过百度智能云或网盘开放平台接入文档在线预览、企业网盘大文件极速分发与 AI 文档生成接口。",
          cliSdk: "百度网盘开放平台企业接口",
          tags: ["SSO", "OAuth", "CloudDrive", "Billing"]
        },
        {
          name: "百度营销 (原百度凤巢 / 商业推广) & 百家号",
          role: "中国核心搜索竞价广告、信息流广告与 AI 商家智能体（商家 Bot 自动接单获客）平台",
          accountLink: "注意：百度营销商业推广账号（广告主号）体系与普通个人百度通行证在后台是分库管理的，必须完成严格的企业营业执照、行业资质与对公验证。",
          consoleName: "百度营销开发者中心 (Marketing API)",
          consoleUrl: "https://dev2.baidu.com",
          authDetail: "广告主或 SEM 代运营工具在 `dev2.baidu.com` 申请开发者权限，通过 OAuth 2.0 获取广告主授权的 `accessToken`，调用百度商业服务市场 Marketing API 自动化管关键词出价、创意投放与线索回传 (oCPC)。",
          cliSdk: "Baidu Marketing API SDK (Java/Python/PHP)",
          tags: ["OAuth", "APIKey", "Console", "Billing", "DevProgram"]
        },
        {
          name: "如流 (Infoflow) —— 百度新一代 AI 办公协同平台",
          role: "融合企业即时通讯、知识库管理、音视频会议与 AI 智能工作助手的企业协同套件",
          accountLink: "员工账号归属于如流企业租户组织，可与企业内部 SSO 单点登录打通。",
          consoleName: "如流开放平台",
          consoleUrl: "https://infoflow.baidu.com",
          authDetail: "支持通过群机器人 Webhook 快速推送研发告警与构建通知，或创建企业内部应用通过 OAuth 2.0 对接企业 OA 审批流。",
          cliSdk: "如流机器人 Webhook / 如流 OpenAPI",
          tags: ["SSO", "OAuth", "APIKey", "Console", "OpenPlatform"]
        },
        {
          name: "百度百聘 / 爱采购 (B2B) / 柠檬爱美等垂直行业平台",
          role: "嵌入百度搜索生态的招聘、工业品 B2B 采销与本地行业线索撮合平台",
          accountLink: "绑定百度企业认证账号或爱采购会员商户号。",
          consoleName: "百度爱采购商家后台 & 百度商业开发者中心",
          consoleUrl: "https://b2b.baidu.com",
          authDetail: "B2B 行业软件服务商通过爱采购开放 API 帮助工厂批量同步工业品商品库至百度搜索结果卡。",
          cliSdk: "百度爱采购接入 API",
          tags: ["OAuth", "APIKey", "Console", "Billing"]
        }
      ],
      ind: [
        {
          name: "百度智能云千帆大模型平台 (Qianfan：文心 5.0 / 文心闪电 / AgentBuilder)",
          role: "百度工业区 AI 核心引擎：托管 2026 原生全模态旗舰「文心大模型 5.0 (ERNIE 5.0)」、文心闪电深度思考模型、文心一镜及 DeepSeek/Llama 等百余款国内外模型，已承载超 130 万企业智能体",
          accountLink: "使用百度账号直登百度智能云并完成实名认证，费用从百度智能云账户余额或千帆模型推理资源包扣除。",
          consoleName: "百度智能云千帆大模型平台控制台",
          consoleUrl: "https://console.bce.baidu.com/qianfan/overview",
          authDetail: "强烈推荐使用 **千帆 V2 (OpenAI 兼容模式)**：进入百度智能云控制台右上角「安全认证 → API Key」创建一把 `千帆 API Key`（格式如 `bce-v3/ALTAK-...`），直接将标准 OpenAI Python/JS SDK 的 `base_url` 设为 `https://qianfan.baidubce.com/v2`、`api_key` 填入该 Key 即可丝滑调用 `ernie-5.0` 或 `ernie-4.5-turbo`！若使用千帆 AppBuilder 构建 RAG 知识库与工作流智能体，亦可生成 AppBuilder 专属密钥通过 `appbuilder-sdk` 调用。",
          cliSdk: "OpenAI 兼容 SDK / qianfan Python SDK / appbuilder-sdk",
          tags: ["SSO", "APIKey", "IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "百度智能云多层次身份认证 IAM & 基础云 (BCC / CCE / CFC / BOS)",
          role: "百度公有云基础设施：云服务器（BCC）、容器引擎（CCE）、函数计算（CFC）与对象存储（BOS）",
          accountLink: "个人百度账号实名后即为百度智能云「主账号」；企业可在 IAM 访问控制下创建多个「子用户 (IAM User)」与「角色 (Role)」。",
          consoleName: "百度智能云管理控制台 & IAM 访问控制",
          consoleUrl: "https://console.bce.baidu.com/iam",
          authDetail: "管理云基础设施或对象存储 BOS 时，在安全认证中创建主账号或 IAM 子用户的 `Access Key (AK)` 与 `Secret Key (SK)`，所有请求使用百度云 `bce-auth-v1` 算法签名；注意再次区分：**BOS 是工业区对象存储 Bucket，与个人百度网盘完全无关**。",
          cliSdk: "bcecmd CLI / bce-python-sdk / bce-sdk-js",
          tags: ["SSO", "IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "百度 AI 开放平台 (ai.baidu.com：语音 / 文字识别 OCR / 人脸 / 翻译)",
          role: "国内开发者普及率极高的传统传统 AI 原子能力工厂：高精度通用/票据 OCR、语音识别合成、人脸核身与百度翻译 API",
          accountLink: "直接用百度账号登录 `ai.baidu.com`，底层已与百度智能云控制台全面融合。",
          consoleName: "百度智能云文字识别 OCR / 语音技术控制台",
          consoleUrl: "https://console.bce.baidu.com/ai",
          authDetail: "调用 OCR 或语音等传统 AI 接口时，在控制台创建应用获取该应用的 `API Key` 与 `Secret Key`，向 `https://aip.baidubce.com/oauth/2.0/token` 换取 30 天有效的 `access_token` 后拼在 URL 参数中请求（或直接使用百度云统一 IAM Bearer API Key / AK-SK 调用）。注：**百度翻译开放平台 (`fanyi-api.baidu.com`)** 拥有独立的 `APP ID + 密钥` 签名体系。",
          cliSdk: "baidu-aip Python/Java/Node SDK",
          tags: ["SSO", "APIKey", "IAM", "Console", "CLI", "Billing"]
        },
        {
          name: "飞桨 (PaddlePaddle) & 星河社区 (AI Studio) / 文心快码 (Comate)",
          role: "中国首个自主研发开源深度学习框架（含 PaddleOCR / PaddleNLP 工业套件）、免费算力学习社区与 AI 编程助手（文心快码 Comate）",
          accountLink: "飞桨星河社区 (`aistudio.baidu.com`) 与文心快码 (`comate.baidu.com`) 均直接使用百度账号一键登录。",
          consoleName: "飞桨星河社区 & 文心快码 Comate 官网",
          consoleUrl: "https://aistudio.baidu.com",
          authDetail: "全球闻名的 `PaddleOCR` 可完全离线开源免费部署在开发者自己的服务器上（零 API 费用）；文心快码 Comate 提供独立 AI IDE 及 VS Code / JetBrains 插件，个人开发者用百度账号免费登录使用代码补全与 Agent 编程。",
          cliSdk: "paddlepaddle / paddleocr CLI / 文心快码 Comate 插件",
          tags: ["SSO", "CLI", "OpenPlatform"]
        },
        {
          name: "昆仑芯 (Kunlunxin AI 加速芯片) & 百舸 AI 异构计算平台",
          role: "百度自研云端通用 AI 算力芯片（昆仑芯 P800 等）与万卡级大模型算力集群调度底座（百舸）",
          accountLink: "作为底层算力实例通过百度智能云账号在「百舸 AI 异构计算平台」或 GPU/XPU 云服务器中开通。",
          consoleName: "百度智能云百舸控制台",
          consoleUrl: "https://cloud.baidu.com/product/baige.html",
          authDetail: "对上层飞桨与 PyTorch 开发者透明兼容，通过百度智能云 IAM 权限与 Kubernetes (CCE) 集群凭证统一纳管调度。",
          cliSdk: "XPU Runtime SDK / 百度百舸训练推理加速套件",
          tags: ["IAM", "Console", "CLI", "Billing"]
        }
      ]
    },
    aiSpan: [
      {
        zone: "🏠 生活区 AI",
        label: "文心 App (文小言) & 百度搜索 AI 伴侣 / 网盘 AI 助理",
        desc: "C 端用户通过个人百度账号在文心 App (`wenxin.baidu.com`)、百度搜索与百度网盘内免费或按会员使用多模态问答、视频听记与文档总结。"
      },
      {
        zone: "🏢 商业区 AI",
        label: "文心智能体平台 (搜索分发) / 百度文库橙篇 AI / 商家智能体",
        desc: "内容创作者与企业在 `agents.baidu.com` 零代码构建智能体，直接挂进百度搜索自然流量中获客；办公用户用百度文库 AI 一键生成百页研报与 PPT。"
      },
      {
        zone: "🏭 工业区 AI",
        label: "百度智能云千帆 (文心 5.0 / 文心闪电) + 文心快码 Comate + 飞桨",
        desc: "开发者在百度智能云千帆控制台生成兼容 OpenAI 的 Bearer API Key 调用 2.4 万亿参数的文心 5.0 及行业模型，用文心快码 Comate 写代码，用开源 PaddleOCR/飞桨本地部署。"
      }
    ],
    pitfalls: [
      "还在写旧版『先拿 AK/SK 换 30 天 access_token』的千帆 V1 胶水代码：百度千帆 V2 早已全面支持 OpenAI 兼容协议！现在只需在百度智能云「安全认证 → API Key」生成一个 `bce-v3/ALTAK-...` 格式的 Bearer API Key，直接用标准 OpenAI SDK 请求 `https://qianfan.baidubce.com/v2` 即可。",
      "把『百度地图 AK』、『百度翻译 APPID』和『百度智能云 IAM AK/SK』混用：虽然都用同一个百度账号登录，但地图 (`lbsyun.baidu.com`)、翻译 (`fanyi-api.baidu.com`)、网盘 (`pan.baidu.com/union`) 与百度智能云 (`console.bce.baidu.com`) 各自颁发独立的密钥，不能串门。",
      "用百度网盘开放平台做网站公共图床：百度网盘开放平台 (xpan API) 设计初衷是让用户授权读写「用户自己的个人网盘」（文件默认保存在 `/apps/应用名/` 下且直链有防盗链与有效期限制）；网站/App 的公共静态资源与图片存储必须使用工业区的 **百度智能云对象存储 BOS**。",
      "百度网盘设备码模式与授权码模式选错：如果你开发的是跑在 Linux 服务器、NAS、路由器或智能电视上的无浏览器应用（如 AList 挂载百度网盘），OAuth 2.0 必须选用「设备码模式 (Device Code Flow)」让用户手机扫码授权，而不能用普通网页回调模式。"
    ]
  }
];

/* ==========================================================================
   Part 3: Cross-Company Master Matrix & 2025-2026 Rename Tracker
   ========================================================================== */

window.ATLAS_RENAME_TRACKER = [
  {
    company: "Google",
    oldName: "Vertex AI (企业级 AI 平台)",
    newName: "Gemini Enterprise Agent Platform (含 Agent Studio)",
    date: "2026.04 (Cloud Next 26)",
    devImpact: "Google Cloud 控制台导航与文档全面更名为 Gemini Enterprise Agent Platform，强化企业多智能体编排；但现有代码中的 `vertexai` SDK 与 API 端点完全向后兼容，无需改代码。"
  },
  {
    company: "Microsoft",
    oldName: "Azure AI Studio → Azure AI Foundry & Azure AI Search",
    newName: "Microsoft Foundry (ai.azure.com) & Foundry IQ",
    date: "2025.11 ~ 2026",
    devImpact: "微软将 AI 平台从 Azure AI Studio 改名 Azure AI Foundry 后，于 2025 年底至 2026 年再次升级为「Microsoft Foundry」，检索服务亦在 Foundry 体系内称为「Foundry IQ」；原 `ai.azure.com` 网址与 SDK 保持兼容。"
  },
  {
    company: "Microsoft",
    oldName: "Azure Active Directory (Azure AD)",
    newName: "Microsoft Entra ID (entra.microsoft.com)",
    date: "2023.07 ~ 2026 全面完成",
    devImpact: "所有身份认证、App Registration、Tenant ID 与 Service Principal 统一归入 Microsoft Entra 管理中心，MSAL 库与 OAuth 端点 (`login.microsoftonline.com`) 不变。"
  },
  {
    company: "Amazon",
    oldName: "CodeWhisperer → Amazon Q Developer (单一插件)",
    newName: "Kiro IDE (kiro.dev) + Amazon Q Developer + Bedrock AgentCore",
    date: "2025.06 ~ 2026",
    devImpact: "AWS 推出基于 Bedrock (Claude 4.x + Amazon Nova) 的独立 Spec 驱动型 AI 编程 IDE「Kiro (含 Kiro CLI)」，个人开发者无需注册 AWS 云账号，直接用免费 `AWS Builder ID` 即可登录 Kiro 与 Q Developer。"
  },
  {
    company: "Apple",
    oldName: "Apple ID + 纯云端第三方 LLM API 接入",
    newName: "Apple Account + Foundation Models Framework (端侧原生 Swift API)",
    date: "2024.09 ~ 2026 (WWDC25/26)",
    devImpact: "Apple ID 全面更名为「Apple Account」；iOS 26 / macOS 推出原生 `FoundationModels` Swift 框架，开发者可零 Token 费用直接调用设备本地 Apple Intelligence 核心大模型。"
  },
  {
    company: "Meta",
    oldName: "仅提供开源 Llama 权重下载 + Instagram Basic Display API",
    newName: "Meta Model API (dev.meta.ai: Muse Spark / Llama 4) + Muse Code",
    date: "2025.04 ~ 2026.10",
    devImpact: "Meta 上线官方托管大模型接口 `dev.meta.ai` (`https://api.meta.ai/v1`) 提供 `muse-wonder-1.0` 与 Llama 4 API 及 `Muse Code` 工具；同时彻底废弃个人版 IG Basic Display API，强制要求 IG 专业号授权。"
  },
  {
    company: "阿里巴巴",
    oldName: "通义 App / 通义千问 + 灵积 (DashScope) 独立控制台",
    newName: "千问 App (v5.0+) + 阿里云百炼 (bailian.console.aliyun.com)",
    date: "2025.11 ~ 2026.02",
    devImpact: "阿里统一 AI 品牌为「千问 (Qwen)」，C 端通义 App 正式改名「千问 App」；开发者侧原「灵积 DashScope」完全并入「阿里云百炼」控制台，使用兼容 OpenAI 的 DashScope API-Key 调用。"
  },
  {
    company: "腾讯",
    oldName: "腾讯云早期的独立模型 API & 视频号小店",
    newName: "腾讯元宝 (C端) / 腾讯元器 (创作者) / 腾讯云 ADP & CodeBuddy + 微信小店",
    date: "2025 ~ 2026.06",
    devImpact: "AI 分为 C 端「元宝」、微信生态免代码智能体「元器 (`yuanqi.tencent.com`)」、工业区「腾讯云智能体开发平台 ADP / TokenHub」与编程 IDE「CodeBuddy」；视频号小店全面升级为全域「微信小店」。"
  },
  {
    company: "华为",
    oldName: "兼容安卓双框架鸿蒙 + 华为广告 (HUAWEI Ads)",
    newName: "HarmonyOS 5 / 6 纯血原生架构 + 鲸鸿动能 (Petal Ads) + ModelArts Studio (MaaS)",
    date: "2025 ~ 2026",
    devImpact: "HarmonyOS 5/6 彻底移除 Android AOSP 运行时，仅支持基于 ArkTS 的鸿蒙原生应用与元服务（在 AppGallery Connect 统一管理）；华为账号与华为云账号打通实名授权；大模型集中在 ModelArts Studio 提供 OpenAI 兼容接口。"
  },
  {
    company: "字节跳动",
    oldName: "云雀大模型 + 早期独立 Coze 免费调用",
    newName: "豆包大模型 2.0 (火山方舟 Ark) + 扣子 Coze 火山账号打通 + Trae IDE",
    date: "2025 ~ 2026.04",
    devImpact: "模型全面定名「豆包大模型」（含 `doubao-seed-2.0-code`），在工业区「火山方舟」提供 OpenAI 兼容 API 与 Coding Plan；扣子 (`coze.cn`) 商业计费打通火山引擎账号；推出爆款 AI 编程 IDE「Trae」。"
  },
  {
    company: "百度",
    oldName: "文心一言 App + 千帆 V1 (AK/SK 换 30天 access_token)",
    newName: "文心 App (文小言) + 文心大模型 5.0 (百度千帆 V2 OpenAI 兼容 Bearer Key)",
    date: "2025 ~ 2026.11",
    devImpact: "C 端升级为文心 App / 文小言；2026.01 发布 2.4 万亿参数原生全模态「文心 5.0」，2026.11 发布「文心闪电/文心一镜」；千帆 V2 全面采用 `bce-v3/ALTAK-...` Bearer API Key 兼容 OpenAI SDK，告别繁琐的换 Token 流程。"
  }
];

window.ATLAS_CLOUD_DRIVE_COMPARISON = {
  google: {
    personalDrive: "Google Drive (15GB 挂个人号，走 Drive OAuth API)",
    indStorage: "Cloud Storage GCS Bucket (挂 GCP Project，走 IAM)"
  },
  microsoft: {
    personalDrive: "OneDrive 个人版 5GB / 企业版 1TB (统一走 Microsoft Graph API)",
    indStorage: "Azure Blob Storage (挂 Azure 订阅，走 Entra RBAC / SAS)"
  },
  amazon: {
    personalDrive: "Amazon Photos (Amazon Drive 网盘已停服，无通用个人网盘 API)",
    indStorage: "Amazon S3 Bucket (挂 AWS 账号，走 IAM Role + SigV4)"
  },
  apple: {
    personalDrive: "iCloud Drive (5GB~12TB 挂 Apple Account，App 仅可读写自身 CloudKit 容器)",
    indStorage: "CloudKit Public DB (随 App 免费配额，无通用出租公有云对象存储)"
  },
  meta: {
    personalDrive: "无个人网盘（核心资产为 Social Graph 社交与商业图谱）",
    indStorage: "无公有云对象存储（通过 Graph API 输出社交/WhatsApp 消息流）"
  },
  alibaba: {
    personalDrive: "阿里云盘 (开放平台 OAuth) / 夸克网盘 / 钉盘 (挂钉钉组织 CorpId)",
    indStorage: "阿里云对象存储 OSS (挂阿里云账号，走 RAM 子用户 AK/SK + STS)"
  },
  tencent: {
    personalDrive: "腾讯微云 (C端封闭) / 企业微信微盘 & 腾讯文档 (走企微 CorpID API)",
    indStorage: "腾讯云对象存储 COS (Bucket 带 -APPID 后缀，走 CAM SecretId/Key)"
  },
  huawei: {
    personalDrive: "华为云空间 (5GB+ 挂华为账号，走鸿蒙 Cloud Foundation Kit)",
    indStorage: "华为云对象存储 OBS (挂华为云账号 + Region Project ID，走 IAM AK/SK)"
  },
  bytedance: {
    personalDrive: "飞书云盘 & 飞书多维表格 Base (挂飞书企业租户，走 tenant_access_token)",
    indStorage: "火山引擎对象存储 TOS (挂火山引擎主账号，走 IAM 子用户 AK/SK)"
  },
  baidu: {
    personalDrive: "百度网盘 (2TB+ 挂个人百度号，走百度网盘开放平台 xpan OAuth API)",
    indStorage: "百度智能云对象存储 BOS (挂百度智能云账号，走 IAM AK/SK)"
  }
};

