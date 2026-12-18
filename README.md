# 全球十大互联网大厂全产业生态图谱（城市三区 × 开发者账号户籍）

> 数据核验基准：**2026 年 11 月** · 覆盖 **10 家全球科技巨头** · **164 款核心产品** · **Web 交互图谱 + GitHub Markdown 知识库双形态**

面对各家大厂层出不穷的云服务、开放平台与频繁更名的 AI 产品，如果只背名词很容易迷失方向。本项目以**「城市分区规划 + 户籍制度」**作为全局坐标系，将任何互联网巨头拆解为三座功能区与一根账号主线：

- **🪪 户籍管理局（主体账号体系）**：个人消费号（C 端户口）、企业/商户组织租户（B 端执照）、工业云主账号与 IAM 服务账号（云项目付款边界）之间的隔离与打通关系；
- **🏠 生活区（Consumer Life）**：面向消费者的内容娱乐、社交、本地生活、硬件终端与 C 端 AI 助手；
- **🏢 商业区（Business & Docs）**：协同办公文档、**个人/团队云盘**（占用用户或企业租户配额）、商家店铺、广告投放与收银台支付；
- **🏭 工业区（Cloud & Developer）**：公有云算力、**对象存储 Bucket**（占用开发者云账单）、大模型 API 底座与芯片工具链。

---

## 🚀 在线访问与阅读入口

| 交付形态 | 适用场景 | 入口地址 |
| :--- | :--- | :--- |
| 🌐 **在线交互式 Web / H5 图谱** | 支持常驻导航目录、10 种账号关联筛选、三区过滤、全局关键词检索、暗色蓝图切换与接入详情弹窗 | [访问 GitHub Pages 在线版](https://cosmos-voyage.github.io/Internet-map/)（[仓库源码 `./index.html`](./index.html)） |
| 📦 **单文件离线版 HTML** | 零外部依赖，下载后双击即可在任意桌面/手机浏览器离线全屏运行 | [`dist/internet-ecosystem-atlas-standalone.html`](./dist/internet-ecosystem-atlas-standalone.html) · [Pages 直链下载](https://cosmos-voyage.github.io/Internet-map/dist/internet-ecosystem-atlas-standalone.html) |
| 📚 **GitHub Markdown 知识库** | 适合直接在 GitHub 网页端阅读、检索，内置 Mermaid 账号拓扑图、控制台字典与更名避坑表 | [`docs/README.md`](./docs/README.md) · [方法论](./docs/methodology.md) · [十企横向总表](./docs/comparison-matrix.md) |

---

## 🖼️ 交互图谱界面预览

| 亮色暖纸主题 · 城市三区方法论与常驻导航 | 账号户籍与三区鉴权流向 SVG 拓扑图 |
| :---: | :---: |
| ![亮色暖纸主题预览](./docs/images/preview-light.png) | ![账号户籍 SVG 拓扑图预览](./docs/images/preview-topology.png) |
| **暗色工程蓝图 · 滚屏自动跟随高亮** | **点击产品卡片 · 开发者接入全链路弹窗** |
| ![暗色工程蓝图预览](./docs/images/preview-dark.png) | ![开发者接入详情弹窗预览](./docs/images/preview-modal.png) |

---

## 🗺️ 十大互联网巨头「户籍特征」速览与档案直达

### 国际五巨头 (US)

| 互联网大企 | 核心户籍与三区连接模式 | 产品数 | Markdown 档案 |
| :--- | :--- | :---: | :--- |
| **Google (Alphabet)** | 一号通天下，但生活/商业/AI Studio 全部锚定工业区 `GCP Project` | 18 | [`docs/companies/google.md`](./docs/companies/google.md) |
| **Microsoft (微软)** | 个人 `MSA` 与企业 `Entra ID` 双轨并行，`Microsoft Graph` 统管办公数据 | 18 | [`docs/companies/microsoft.md`](./docs/companies/microsoft.md) |
| **Amazon (亚马逊)** | 消费号 / Seller 卖家号 / AWS 12 位云账号三权分立，`AWS Builder ID` 轻装上阵 | 18 | [`docs/companies/amazon.md`](./docs/companies/amazon.md) |
| **Apple (苹果)** | `Apple Account` 软硬锁死，端侧 `Foundation Models` 零 Token 费，年费 \$99 签名围城 | 17 | [`docs/companies/apple.md`](./docs/companies/apple.md) |
| **Meta** | 社交图谱装入 `Business Portfolio`（System User Token），`Llama 4` 与 `dev.meta.ai` 双引擎 | 15 | [`docs/companies/meta.md`](./docs/companies/meta.md) |

### 中国五巨头 (CN)

| 互联网大企 | 核心户籍与三区连接模式 | 产品数 | Markdown 档案 |
| :--- | :--- | :---: | :--- |
| **阿里巴巴 (Alibaba & 蚂蚁生态)** | 淘宝/支付宝/钉钉可扫码互通登录，但五大商业开放平台与阿里云 `RAM` 凭证独立分治 | 17 | [`docs/companies/alibaba.md`](./docs/companies/alibaba.md) |
| **腾讯 (Tencent)** | 微信/QQ 双社交根户口，公众平台 (`OpenID`) ∥ 开放平台 (`UnionID`) ∥ 商户号 ∥ 腾讯云 `CAM` | 17 | [`docs/companies/tencent.md`](./docs/companies/tencent.md) |
| **华为 (Huawei)** | `HarmonyOS 5/6` 纯血原生 + 元服务，`华为账号` ⇄ `华为云账号` 打通实名与 `ModelArts` | 16 | [`docs/companies/huawei.md`](./docs/companies/huawei.md) |
| **字节跳动 (ByteDance)** | 抖音流量场 (`抖音` vs `抖店`)、飞书协同标杆与 `豆包 + 扣子 Coze + 火山方舟` AI 闭环 | 13 | [`docs/companies/bytedance.md`](./docs/companies/bytedance.md) |
| **百度 (Baidu)** | 个人百度号直通全城，百度网盘 `xpan` OAuth 与工业云 `BOS` 二分，`千帆 V2` 兼容 OpenAI | 15 | [`docs/companies/baidu.md`](./docs/companies/baidu.md) |

---

## 📁 仓库目录结构与单源同步机制

本仓库采用**免构建、零外部依赖的单源架构（SSOT）**：所有网页内容、横向总表与 `docs/` 知识库均由 [`data/global.js`](./data/global.js) 和 [`data/china.js`](./data/china.js) 唯一驱动。

```text
.
├── index.html                                   # 在线交互图谱入口（GitHub Pages 根页面）
├── assets/
│   ├── styles.css                               # 双主题样式系统（暖色纸张 / 暗色蓝图）
│   └── app.js                                   # SVG 拓扑渲染、搜索过滤、滚动跟随与弹窗交互
├── data/
│   ├── global.js                                # SSOT：方法论、鉴权场景与国际五巨头数据
│   └── china.js                                 # SSOT：中国五巨头、云盘对比与 2025-2026 更名表
├── scripts/
│   └── build.mjs                                # 零依赖 Node 脚本：校验数据 + 同步生成 docs/ 与 dist/
├── dist/
│   └── internet-ecosystem-atlas-standalone.html # 自动内联打包的离线单文件 HTML
├── docs/
│   ├── README.md                                # 知识库总目录
│   ├── methodology.md                           # 城市三区方法论 + 10 种账号关联词典 + 选型树
│   ├── comparison-matrix.md                     # 十企对比总表 + 164 项 Console 字典 + 更名表
│   ├── companies/*.md                           # 10 篇大厂独立档案（含 Mermaid 拓扑图）
│   └── images/*.png                             # README 预览截图
├── .github/workflows/
│   ├── deploy-pages.yml                         # push main 自动构建并部署至 GitHub Pages
│   └── ci.yml                                   # 自动运行数据 Schema 与文件同步一致性校验
├── LICENSE                                      # 代码与脚本开源协议 (MIT)
└── LICENSE-CONTENT                              # 调研数据与文档授权协议 (CC BY 4.0)
```

### 本地预览与数据同步命令

```bash
# 1. 本地预览交互图谱（在仓库根目录启动静态服务）
python3 -m http.server 8080

# 2. 更新 data/*.js、index.html 或 assets/* 后，一键同步生成 docs/ 与 dist/
node scripts/build.mjs

# 3. 校验数据完整性及产物同步状态（与 GitHub Actions CI 一致）
node scripts/build.mjs --check
```

---

## 📄 开源协议说明

- **代码与构建脚本**（`index.html`、`assets/`、`scripts/`、`.github/`）：采用 [MIT License](./LICENSE)。
- **调研数据集、知识库文档与图表**（`data/`、`docs/`）：采用 [CC BY 4.0](./LICENSE-CONTENT)（署名即可自由分享与改编）。
