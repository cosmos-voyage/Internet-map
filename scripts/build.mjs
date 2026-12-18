#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

const CHECK_MODE = process.argv.includes("--check");

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT_DIR, relPath), "utf8");
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(`[Schema/Build Error] ${message}`);
  }
}

function loadAndValidateData() {
  const globalJs = readText("data/global.js");
  const chinaJs = readText("data/china.js");

  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(globalJs, context, { filename: "data/global.js" });
  vm.runInContext(chinaJs, context, { filename: "data/china.js" });

  const {
    ATLAS_LINK_TYPES,
    ATLAS_AUTH_SCENARIOS,
    GLOBAL_COMPANIES,
    CHINA_COMPANIES,
    ATLAS_RENAME_TRACKER,
    ATLAS_CLOUD_DRIVE_COMPARISON
  } = context.window;

  assert(
    Array.isArray(ATLAS_LINK_TYPES) && ATLAS_LINK_TYPES.length === 10,
    "ATLAS_LINK_TYPES must be an array of length 10"
  );
  assert(
    Array.isArray(ATLAS_AUTH_SCENARIOS) && ATLAS_AUTH_SCENARIOS.length === 6,
    "ATLAS_AUTH_SCENARIOS must be an array of length 6"
  );
  assert(
    Array.isArray(GLOBAL_COMPANIES) && GLOBAL_COMPANIES.length === 5,
    "GLOBAL_COMPANIES must be an array of length 5"
  );
  assert(
    Array.isArray(CHINA_COMPANIES) && CHINA_COMPANIES.length === 5,
    "CHINA_COMPANIES must be an array of length 5"
  );
  assert(
    Array.isArray(ATLAS_RENAME_TRACKER) && ATLAS_RENAME_TRACKER.length > 0,
    "ATLAS_RENAME_TRACKER must be a non-empty array"
  );
  assert(
    ATLAS_CLOUD_DRIVE_COMPARISON && typeof ATLAS_CLOUD_DRIVE_COMPARISON === "object",
    "ATLAS_CLOUD_DRIVE_COMPARISON must be defined in data/china.js"
  );

  const validTagIds = new Set(
    ATLAS_LINK_TYPES.map((lt) => {
      assert(lt.id && lt.label && lt.short && lt.principle && lt.devAction && lt.examples, "Invalid ATLAS_LINK_TYPES entry");
      return lt.id;
    })
  );

  for (const sc of ATLAS_AUTH_SCENARIOS) {
    assert(sc.id && sc.title && sc.zone && sc.authType && sc.accountAnchor && sc.consoleFlow, `Invalid scenario: ${sc.id}`);
  }

  const allCompanies = [...GLOBAL_COMPANIES, ...CHINA_COMPANIES];
  const seenIds = new Set();
  let totalProducts = 0;

  for (const comp of allCompanies) {
    assert(comp.id && typeof comp.id === "string", "Company missing id");
    assert(!seenIds.has(comp.id), `Duplicate company id: ${comp.id}`);
    seenIds.add(comp.id);

    for (const field of ["name", "region", "regionLabel", "monogram", "brandColor", "slogan", "cityMetaphor"]) {
      assert(typeof comp[field] === "string" && comp[field].trim().length > 0, `Company ${comp.id} missing ${field}`);
    }

    assert(comp.idSummary && comp.idSummary.consumerId && comp.idSummary.orgId && comp.idSummary.cloudId && comp.idSummary.aiStack, `Company ${comp.id} invalid idSummary`);
    assert(ATLAS_CLOUD_DRIVE_COMPARISON[comp.id]?.personalDrive && ATLAS_CLOUD_DRIVE_COMPARISON[comp.id]?.indStorage, `ATLAS_CLOUD_DRIVE_COMPARISON missing entry for ${comp.id}`);

    assert(comp.topology && comp.topology.rootTitle && comp.topology.rootSub, `Company ${comp.id} missing topology root`);
    assert(Array.isArray(comp.topology.branches) && comp.topology.branches.length === 3, `Company ${comp.id} topology.branches must have 3 items`);
    assert(Array.isArray(comp.topology.truths) && comp.topology.truths.length > 0, `Company ${comp.id} topology.truths must be non-empty`);

    assert(Array.isArray(comp.aiSpan) && comp.aiSpan.length === 3, `Company ${comp.id} aiSpan must have 3 items`);
    assert(Array.isArray(comp.pitfalls) && comp.pitfalls.length > 0, `Company ${comp.id} pitfalls must be non-empty`);

    for (const zk of ["life", "biz", "ind"]) {
      const list = comp.zones?.[zk];
      assert(Array.isArray(list) && list.length > 0, `Company ${comp.id} zones.${zk} must be non-empty`);
      for (const prod of list) {
        totalProducts++;
        for (const pf of ["name", "role", "accountLink", "consoleName", "consoleUrl", "authDetail", "cliSdk"]) {
          assert(typeof prod[pf] === "string" && prod[pf].trim().length > 0, `Company ${comp.id} product "${prod.name}" missing ${pf}`);
        }
        assert(Array.isArray(prod.tags) && prod.tags.length > 0, `Company ${comp.id} product "${prod.name}" missing tags`);
        for (const t of prod.tags) {
          assert(validTagIds.has(t), `Company ${comp.id} product "${prod.name}" has unknown tag "${t}"`);
        }
      }
    }
  }

  return {
    linkTypes: ATLAS_LINK_TYPES,
    authScenarios: ATLAS_AUTH_SCENARIOS,
    globalCompanies: GLOBAL_COMPANIES,
    chinaCompanies: CHINA_COMPANIES,
    allCompanies,
    renameTracker: ATLAS_RENAME_TRACKER,
    cloudDriveComparison: ATLAS_CLOUD_DRIVE_COMPARISON,
    totalProducts,
    globalJs,
    chinaJs
  };
}

function mdCell(str) {
  return String(str ?? "")
    .replace(/\r?\n/g, " ")
    .replace(/\|/g, "\\|")
    .trim();
}

function mdCode(str) {
  const cleaned = mdCell(str).replace(/`/g, "");
  return `\`${cleaned}\``;
}

function mermaidLabel(str) {
  return String(str ?? "")
    .replace(/\r?\n/g, " ")
    .replace(/"/g, "'")
    .replace(/</g, "‹")
    .replace(/>/g, "›")
    .trim();
}

function buildStandaloneHtml(data) {
  const indexHtml = readText("index.html");
  const stylesCss = readText("assets/styles.css");
  const appJs = readText("assets/app.js");

  const cssTarget = '<link rel="stylesheet" href="./assets/styles.css" />';
  const jsTargetRegex =
    /<script src="\.\/data\/global\.js"><\/script>\s*<script src="\.\/data\/china\.js"><\/script>\s*<script src="\.\/assets\/app\.js"><\/script>/;

  assert(indexHtml.includes(cssTarget), "Could not locate CSS link tag in index.html");
  assert(jsTargetRegex.test(indexHtml), "Could not locate JS script tags in index.html");

  const inlineScripts = `<script>\n${data.globalJs}\n${data.chinaJs}\n${appJs}\n</script>`;

  return indexHtml
    .replace(cssTarget, () => `<style>\n${stylesCss}\n</style>`)
    .replace(jsTargetRegex, () => inlineScripts);
}

function buildDocsReadme(data) {
  const lines = [
    "# 互联网大厂全产业生态知识库（2026.11 核验版）",
    "",
    "> 本目录由唯一数据源 [`data/global.js`](../data/global.js) 与 [`data/china.js`](../data/china.js) 经 `scripts/build.mjs` 自动导出，与根目录交互式网页保持 100% 同步。",
    "",
    "以 **「🏠 生活区（C 端消费与硬件）/ 🏢 商业区（办公云盘、企业协同、广告与支付）/ 🏭 工业区（公有云算力、大模型 API 与对象存储） + 🪪 主体账号户籍」** 为统一坐标系，拆解全球 10 家科技巨头共 **" +
      data.totalProducts +
      " 款核心产品** 的开发者接入路径。",
    "",
    "## 一、 方法论与横向速查",
    "",
    "- [🏙️ 核心方法论：城市三区比喻、10 种账号关联机制与开发者鉴权选型树](./methodology.md)",
    "- [📊 横向对比总表：十企户口对比、个人云盘 vs 工业对象存储、Console 字典与 2025–2026 更名表](./comparison-matrix.md)",
    "",
    "## 二、 国际五巨头 (US)",
    "",
    "| 巨头 | 核心户籍与生态特征 | 产品数 | 深度档案 |",
    "| :--- | :--- | :---: | :--- |"
  ];

  for (const c of data.globalCompanies) {
    const count = c.zones.life.length + c.zones.biz.length + c.zones.ind.length;
    lines.push(
      `| **${mdCell(c.name)}** | ${mdCell(c.slogan)} | ${count} | [查看档案 →](./companies/${c.id}.md) |`
    );
  }

  lines.push(
    "",
    "## 三、 中国五巨头 (CN)",
    "",
    "| 巨头 | 核心户籍与生态特征 | 产品数 | 深度档案 |",
    "| :--- | :--- | :---: | :--- |"
  );

  for (const c of data.chinaCompanies) {
    const count = c.zones.life.length + c.zones.biz.length + c.zones.ind.length;
    lines.push(
      `| **${mdCell(c.name)}** | ${mdCell(c.slogan)} | ${count} | [查看档案 →](./companies/${c.id}.md) |`
    );
  }

  lines.push(
    "",
    "---",
    "",
    "返回 [仓库主页 README](../README.md) · 启动/打开 [交互式 Web 图谱](../index.html) · 下载 [离线单文件版](../dist/internet-ecosystem-atlas-standalone.html)",
    ""
  );

  return lines.join("\n");
}

function buildMethodologyDoc(data) {
  const lines = [
    "# 城市三区方法论与开发者账号关联词典",
    "",
    "[← 返回知识库总览](./README.md) · [查看十企横向对比总表 →](./comparison-matrix.md)",
    "",
    "## 一、 为什么要用「城市三区 + 户籍中枢」来理解大厂生态？",
    "",
    "面对动辄上百个云服务、开放平台与频繁更名的 AI 产品，开发者最核心的抓手只有两个问题：**它坐落在城市的哪个功能区？它挂载在谁的账号户口与计费配额下？**",
    "",
    "| 城市功能区 | 核心定位 | 户口与配额归属 | 开发者标准接入方式 |",
    "| :--- | :--- | :--- | :--- |",
    "| **🪪 户籍管理局**<br>*(主体账号体系)* | 整座城市的身份证与营业执照 | **个人消费号**（如 `@gmail.com`、微信号、淘宝号）<br>**企业组织租户**（Workspace / Entra ID / `CorpId`）<br>**工业云主账号**（GCP Project / Azure 订阅 / AWS 12位账号） | 决定**同一账号能否跨区直登（SSO）**以及**配额/资金扣谁的账单** |",
    "| **🏠 生活区**<br>*(Consumer Life)* | C 端内容社区、零售、出行、硬件终端与个人 AI 助手 | 直接绑定**终端用户个人消费户口**（C 端 VIP 会员额度与开发者 API 额度完全隔离） | **第三方社交登录（OIDC / OAuth）**、宿主小程序/元服务、应用商店签名上架 |",
    "| **🏢 商业区**<br>*(Business & Docs)* | 协同办公文档、**个人/企业云盘**、企业 IM、商家店铺、广告与收银台 | **个人/办公云盘**占**用户个人或企业租户配额**（如 15GB/2TB）；收银台与广告绑定**独立企业商户号** | 读写用户云盘/文档走 **OAuth 2.0 授权**；企业内部机器人走 **Tenant Token**；收单走 **商户公私钥证书** |",
    "| **🏭 工业区**<br>*(Cloud & Infra)* | 公有云虚拟机/容器、**对象存储 Bucket**、大模型 API 底座与芯片算力 | 严格挂载在**开发者自己的云项目/云主账号**下，按量（GB / Token / 算力时长）后付费 | 云控制台通过 **IAM / RAM / CAM** 创建**服务账号或子用户**，签发最小权限 `AK/SK`、`STS` 或 `Bearer API Key` |",
    "",
    "## 二、 开发者视角：生态产品与主体账号的 10 种标准关联方式",
    "",
    "| 关联方式 | 简称标签 | 底层绑定原理 | 开发者实操动作 | 跨大厂典型代表 |",
    "| :--- | :--- | :--- | :--- | :--- |"
  ];

  for (const lt of data.linkTypes) {
    lines.push(
      `| **${mdCell(lt.label)}** | \`${mdCell(lt.id)}\` | ${mdCell(lt.principle)} | ${mdCell(lt.devAction)} | ${mdCell(lt.examples)} |`
    );
  }

  lines.push(
    "",
    "## 三、 开发者鉴权选型速查树（6 大高频业务场景）",
    "",
    "| 业务场景 | 所属功能区 | 标准鉴权凭证选型 | 账号与配额归属锚点 | 开发者接入标准路径 |",
    "| :--- | :--- | :--- | :--- | :--- |"
  );

  for (const sc of data.authScenarios) {
    lines.push(
      `| **${mdCell(sc.title)}** | ${mdCell(sc.zone)} | \`${mdCell(sc.authType)}\` | ${mdCell(sc.accountAnchor)} | ${mdCell(sc.consoleFlow)} |`
    );
  }

  lines.push("");
  return lines.join("\n");
}

function buildComparisonMatrixDoc(data) {
  const tagShortMap = new Map(data.linkTypes.map((lt) => [lt.id, lt.short]));
  const zoneLabels = {
    life: "🏠 生活区",
    biz: "🏢 商业区",
    ind: "🏭 工业区"
  };

  const lines = [
    "# 十大巨头横向对比总表、控制台字典与 2025–2026 更名对照",
    "",
    "[← 返回知识库总览](./README.md) · [查看方法论与 10 种关联机制 →](./methodology.md)",
    "",
    "## 一、 十大巨头「主体户口 · 个人云盘 vs 工业对象存储 · AI 底座」横向总表",
    "",
    "> **关键区分**：商业区「个人/协同云盘」占用用户自己或企业租户配额（走 OAuth）；工业区「对象存储 Bucket」占用开发者云账户按量账单（走 IAM）。",
    "",
    "| 互联网大企 | 🏠 居民个人主账号 (C端户口) | 🏢 商业区企业/商户租户 | ☁️ 商业区个人/协同云盘 | 🗄️ 工业区云对象存储 | 🔐 工业区权限中枢 | 🤖 2026 跨三区 AI 矩阵 |",
    "| :--- | :--- | :--- | :--- | :--- | :--- | :--- |"
  ];

  for (const c of data.allCompanies) {
    const cd = data.cloudDriveComparison[c.id];
    lines.push(
      `| [**${mdCell(c.name)}**](./companies/${c.id}.md) | ${mdCell(c.idSummary.consumerId)} | ${mdCell(c.idSummary.orgId)} | ${mdCell(cd.personalDrive)} | ${mdCell(cd.indStorage)} | ${mdCode(c.idSummary.cloudId)} | ${mdCell(c.idSummary.aiStack)} |`
    );
  }

  lines.push(
    "",
    "## 二、 2025–2026 各大厂高频产品更名与架构演进对照表",
    "",
    "| 所属大厂 | 旧教程常见名称 (历史曾用名) | 2026 最新官方正式名称 | 变更时间节点 | 对开发者的实际影响与向后兼容性 |",
    "| :--- | :--- | :--- | :--- | :--- |"
  );

  for (const item of data.renameTracker) {
    lines.push(
      `| **${mdCell(item.company)}** | ~~${mdCell(item.oldName)}~~ | **${mdCell(item.newName)}** | ${mdCode(item.date)} | ${mdCell(item.devImpact)} |`
    );
  }

  lines.push(
    "",
    `## 三、 开发者高频 Console 控制台与 CLI/SDK 速查字典（共 ${data.totalProducts} 项）`,
    ""
  );

  for (const c of data.allCompanies) {
    lines.push(
      `### ${c.name}（[完整档案](./companies/${c.id}.md)）`,
      "",
      "| 所属功能区 | 生态产品名称 | 开发者控制台 (Console) | 官方入口 URL | 核心 CLI / SDK 工具链 | 关联机制 |",
      "| :--- | :--- | :--- | :--- | :--- | :--- |"
    );

    for (const zk of ["life", "biz", "ind"]) {
      for (const p of c.zones[zk]) {
        const tagsStr = p.tags.map((t) => tagShortMap.get(t) || t).join(" / ");
        lines.push(
          `| ${zoneLabels[zk]} | **${mdCell(p.name)}** | ${mdCode(p.consoleName)} | ${mdCell(p.consoleUrl)} | ${mdCode(p.cliSdk)} | ${mdCell(tagsStr)} |`
        );
      }
    }
    lines.push("");
  }

  return lines.join("\n");
}

function buildCompanyDoc(comp, idx, allCompanies, linkTypes) {
  const tagShortMap = new Map(linkTypes.map((lt) => [lt.id, lt.short]));
  const prevComp = idx > 0 ? allCompanies[idx - 1] : null;
  const nextComp = idx < allCompanies.length - 1 ? allCompanies[idx + 1] : null;

  const t = comp.topology;
  const b0 = t.branches[0];
  const b1 = t.branches[1];
  const b2 = t.branches[2];

  const lines = [
    `# ${idx + 1}. ${comp.name}`,
    "",
    `> **${comp.regionLabel}** · ${comp.slogan}`,
    "",
    `[← 返回知识库总览](../README.md) · [查看十企横向对比 →](../comparison-matrix.md)`,
    "",
    "## 🏙️ 城市规划总览",
    "",
    comp.cityMetaphor,
    "",
    "| 维度 | 核心身份 / 载体 |",
    "| :--- | :--- |",
    `| 🏠 **居民个人户口 (C端主账号)** | ${mdCell(comp.idSummary.consumerId)} |`,
    `| 🏢 **商户/企业组织执照 (B端租户)** | ${mdCell(comp.idSummary.orgId)} |`,
    `| 🏭 **工业区云与权限中枢 (Cloud IAM)** | ${mdCode(comp.idSummary.cloudId)} |`,
    `| 🤖 **2026 旗舰 AI 跨三区矩阵** | ${mdCell(comp.idSummary.aiStack)} |`,
    "",
    "## 🪪 主体账号与三区鉴权拓扑图",
    "",
    "```mermaid",
    "flowchart LR",
    `  root["🪪 根户籍/主体层: ${mermaidLabel(t.rootTitle)}\\n${mermaidLabel(t.rootSub)}"]`,
    `  life["${mermaidLabel(b0.zone)} · ${mermaidLabel(b0.title)}\\n${mermaidLabel(b0.desc)}"]`,
    `  biz["${mermaidLabel(b1.zone)} · ${mermaidLabel(b1.title)}\\n${mermaidLabel(b1.desc)}"]`,
    `  ind["${mermaidLabel(b2.zone)} · ${mermaidLabel(b2.title)}\\n${mermaidLabel(b2.desc)}"]`,
    `  root -. "${mermaidLabel(b0.auth)}" .-> life`,
    `  root -- "${mermaidLabel(b1.auth)}" --> biz`,
    `  root == "${mermaidLabel(b2.auth)}" ==> ind`,
    "```",
    "",
    "### 🔍 账号户籍与云盘配额四大铁律",
    ""
  ];

  for (const truth of comp.topology.truths) {
    lines.push(`- ${truth}`);
  }

  const zoneSections = [
    { key: "life", title: "🏠 生活区 (Consumer Life)", sub: "C端流量 · 娱乐 · 硬件 · 个人助手" },
    { key: "biz", title: "🏢 商业区 (Business & Docs)", sub: "办公云盘 · 协同组织 · 广告 · 电商支付" },
    { key: "ind", title: "🏭 工业区 (Cloud & Developer)", sub: "公有云算力 · 大模型 API · IAM · 对象存储" }
  ];

  lines.push("", "## 🗺️ 城市三区产品沙盘与开发者关联方式", "");

  for (const zs of zoneSections) {
    lines.push(
      `### ${zs.title} — ${zs.sub}`,
      "",
      "| 产品 / 服务 | 一句话定位 | 主体账号绑定 | 开发者控制台 (Console) | 开发者鉴权与 API 接入流程 | CLI / SDK | 关联标签 |",
      "| :--- | :--- | :--- | :--- | :--- | :--- | :--- |"
    );

    for (const p of comp.zones[zs.key]) {
      const tagsStr = p.tags.map((tagId) => tagShortMap.get(tagId) || tagId).join(" · ");
      const consoleCell = `[${mdCode(p.consoleName)}](${mdCell(p.consoleUrl)})`;
      lines.push(
        `| **${mdCell(p.name)}** | ${mdCell(p.role)} | ${mdCell(p.accountLink)} | ${consoleCell} | ${mdCell(p.authDetail)} | ${mdCode(p.cliSdk)} | ${mdCell(tagsStr)} |`
      );
    }
    lines.push("");
  }

  lines.push(
    "## 🤖 同一套 AI 大模型如何横跨三区？",
    "",
    "| 所在区域 | 代表产品 | 账号与计费隔离机制 |",
    "| :--- | :--- | :--- |"
  );

  for (const ai of comp.aiSpan) {
    lines.push(`| ${mdCell(ai.zone)} | **${mdCell(ai.label)}** | ${mdCell(ai.desc)} |`);
  }

  lines.push("", "## ⚠️ 开发者高频踩坑预警", "");

  for (const pf of comp.pitfalls) {
    lines.push(`- ${pf}`);
  }

  const navParts = [];
  if (prevComp) navParts.push(`[← 上一篇：${prevComp.name}](./${prevComp.id}.md)`);
  navParts.push("[返回知识库目录](../README.md)");
  if (nextComp) navParts.push(`[下一篇：${nextComp.name} →](./${nextComp.id}.md)`);

  lines.push("", "---", "", navParts.join(" · "), "");

  return lines.join("\n");
}

function generateOutputs(data) {
  const files = new Map();

  files.set("dist/internet-ecosystem-atlas-standalone.html", buildStandaloneHtml(data));
  files.set("docs/README.md", buildDocsReadme(data));
  files.set("docs/methodology.md", buildMethodologyDoc(data));
  files.set("docs/comparison-matrix.md", buildComparisonMatrixDoc(data));

  data.allCompanies.forEach((comp, idx) => {
    files.set(
      `docs/companies/${comp.id}.md`,
      buildCompanyDoc(comp, idx, data.allCompanies, data.linkTypes)
    );
  });

  return files;
}

function main() {
  const data = loadAndValidateData();
  const outputs = generateOutputs(data);

  if (CHECK_MODE) {
    const outOfSync = [];
    for (const [relPath, expectedContent] of outputs.entries()) {
      const fullPath = path.join(ROOT_DIR, relPath);
      if (!fs.existsSync(fullPath)) {
        outOfSync.push(`${relPath} (missing)`);
        continue;
      }
      const actualContent = fs.readFileSync(fullPath, "utf8");
      if (actualContent !== expectedContent) {
        outOfSync.push(`${relPath} (content differs)`);
      }
    }

    if (outOfSync.length > 0) {
      console.error("[build --check] FAILED. Out-of-sync files:");
      for (const item of outOfSync) {
        console.error(`  - ${item}`);
      }
      console.error("Run `node scripts/build.mjs` to regenerate artifacts.");
      process.exit(1);
    }

    console.log(
      `[build --check] OK: ${data.allCompanies.length} companies, ${data.totalProducts} products, ${outputs.size} generated files are in sync.`
    );
    return;
  }

  for (const [relPath, content] of outputs.entries()) {
    const fullPath = path.join(ROOT_DIR, relPath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content, "utf8");
  }

  console.log(
    `[build] Generated ${outputs.size} files (${data.allCompanies.length} companies, ${data.totalProducts} products):`
  );
  for (const relPath of outputs.keys()) {
    console.log(`  - ${relPath}`);
  }
}

main();
