/* ==========================================================================
   Interactive Application Logic for Big Tech Ecosystem Urban Planning Atlas
   ========================================================================== */

(function () {
  const ALL_COMPANIES = [
    ...(window.GLOBAL_COMPANIES || []),
    ...(window.CHINA_COMPANIES || [])
  ];
  const LINK_TYPES = window.ATLAS_LINK_TYPES || [];
  const AUTH_SCENARIOS = window.ATLAS_AUTH_SCENARIOS || [];
  const RENAME_TRACKER = window.ATLAS_RENAME_TRACKER || [];

  const TAG_LABEL_MAP = {};
  LINK_TYPES.forEach((lt) => {
    TAG_LABEL_MAP[lt.id] = lt.short;
  });

  const state = {
    theme: "light",
    viewMode: "all", // 'all' | 'single'
    activeCompanyId: "google",
    activeZone: "all", // 'all' | 'life' | 'biz' | 'ind'
    activeLinkType: "ALL", // 'ALL' or LINK_TYPES[i].id
    activeScenarioId: AUTH_SCENARIOS[0] ? AUTH_SCENARIOS[0].id : "",
    searchQuery: "",
    consoleFilterCompany: "all"
  };

  /* ------------------------------------------------------------------------
     Utility: HTML Escaping & Inline Code/Bold Formatter
     ------------------------------------------------------------------------ */
  function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmt(str) {
    return esc(str)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  /* ------------------------------------------------------------------------
     1. Build Dynamic SVG Account & Household Topology Diagram for Each Giant
     ------------------------------------------------------------------------ */
  function buildTopologySVG(comp) {
    const t = comp.topology;
    const b0 = t.branches[0] || { zone: "🏠 生活区", title: "", auth: "" };
    const b1 = t.branches[1] || { zone: "🏢 商业区", title: "", auth: "" };
    const b2 = t.branches[2] || { zone: "🏭 工业区", title: "", auth: "" };

    return `
      <svg viewBox="0 0 620 368" role="img" aria-label="${esc(comp.name)} 账号与三区拓扑图">
        <defs>
          <marker id="arrow-${esc(comp.id)}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
          </marker>
        </defs>

        <!-- Top Blueprint Header Strip -->
        <rect x="8" y="8" width="604" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border-subtle)" />
        <circle cx="24" cy="24" r="5" fill="${esc(comp.brandColor)}" />
        <text x="36" y="28" font-size="12" font-weight="800" fill="var(--text-primary)">${esc(comp.name.split(" ")[0])} 账号户籍 → 城市三区鉴权流向图</text>
        <text x="598" y="28" text-anchor="end" font-size="11" font-family="JetBrains Mono, monospace" fill="var(--text-muted)">IDENTITY &amp; AUTH TOPOLOGY</text>

        <!-- Root Master Account Node (Left) -->
        <rect x="8" y="82" width="196" height="214" rx="10" fill="var(--zone-id-bg)" stroke="var(--zone-id-accent)" stroke-width="2" />
        <rect x="20" y="96" width="112" height="22" rx="4" fill="var(--zone-id-badge)" />
        <text x="76" y="111" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--zone-id-text)">🪪 根户籍 / 主体层</text>

        <text x="20" y="140" font-size="13" font-weight="800" fill="var(--text-primary)">${esc(t.rootTitle.slice(0, 18))}</text>
        <text x="20" y="159" font-size="12.5" font-weight="700" fill="var(--text-primary)">${esc(truncateText(t.rootTitle.slice(18).trim(), 19))}</text>

        <line x1="20" y1="172" x2="192" y2="172" stroke="var(--zone-id-border)" stroke-dasharray="3 3" />

        <text x="20" y="194" font-size="11.5" fill="var(--text-secondary)">${esc(t.rootSub.slice(0, 17))}</text>
        <text x="20" y="213" font-size="11.5" fill="var(--text-secondary)">${esc(t.rootSub.slice(17, 34))}</text>
        <text x="20" y="232" font-size="11.5" fill="var(--text-secondary)">${esc(truncateText(t.rootSub.slice(34), 18))}</text>

        <rect x="20" y="254" width="172" height="28" rx="5" fill="var(--bg-surface)" stroke="var(--zone-id-border)" />
        <text x="106" y="272" text-anchor="middle" font-size="11" font-weight="700" fill="var(--zone-id-text)">主体隔离 · 最小权限授权</text>

        <!-- Connecting Paths from Root to 3 Urban Zones -->
        <path d="M 204 140 C 236 140, 236 90, 266 90" fill="none" stroke="var(--zone-life-accent)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arrow-${esc(comp.id)})" />
        <path d="M 204 189 L 266 189" fill="none" stroke="var(--zone-biz-accent)" stroke-width="2" marker-end="url(#arrow-${esc(comp.id)})" />
        <path d="M 204 238 C 236 238, 236 288, 266 288" fill="none" stroke="var(--zone-ind-accent)" stroke-width="2" marker-end="url(#arrow-${esc(comp.id)})" />

        <!-- Branch 1: Consumer Life Zone (Top Right) -->
        <rect x="270" y="48" width="342" height="86" rx="8" fill="var(--zone-life-bg)" stroke="var(--zone-life-border)" stroke-width="1.6" />
        <text x="284" y="70" font-size="12.5" font-weight="800" fill="var(--zone-life-text)">${esc(b0.zone)} · ${esc(truncateText(b0.title, 20))}</text>
        <text x="284" y="91" font-size="11.5" fill="var(--text-secondary)">${esc(truncateText(b0.desc, 31))}</text>
        <rect x="284" y="102" width="314" height="23" rx="4" fill="var(--bg-surface)" stroke="var(--zone-life-border)" />
        <text x="292" y="117" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--zone-life-accent)">🔑 凭证: ${esc(truncateText(b0.auth, 33))}</text>

        <!-- Branch 2: Commercial Zone (Middle Right) -->
        <rect x="270" y="146" width="342" height="86" rx="8" fill="var(--zone-biz-bg)" stroke="var(--zone-biz-border)" stroke-width="1.6" />
        <text x="284" y="168" font-size="12.5" font-weight="800" fill="var(--zone-biz-text)">${esc(b1.zone)} · ${esc(truncateText(b1.title, 20))}</text>
        <text x="284" y="189" font-size="11.5" fill="var(--text-secondary)">${esc(truncateText(b1.desc, 31))}</text>
        <rect x="284" y="200" width="314" height="23" rx="4" fill="var(--bg-surface)" stroke="var(--zone-biz-border)" />
        <text x="292" y="215" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--zone-biz-accent)">🔑 凭证: ${esc(truncateText(b1.auth, 33))}</text>

        <!-- Branch 3: Industrial Cloud Zone (Bottom Right) -->
        <rect x="270" y="244" width="342" height="86" rx="8" fill="var(--zone-ind-bg)" stroke="var(--zone-ind-border)" stroke-width="1.6" />
        <text x="284" y="266" font-size="12.5" font-weight="800" fill="var(--zone-ind-text)">${esc(b2.zone)} · ${esc(truncateText(b2.title, 20))}</text>
        <text x="284" y="287" font-size="11.5" fill="var(--text-secondary)">${esc(truncateText(b2.desc, 31))}</text>
        <rect x="284" y="298" width="314" height="23" rx="4" fill="var(--bg-surface)" stroke="var(--zone-ind-border)" />
        <text x="292" y="313" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--zone-ind-accent)">🔑 凭证: ${esc(truncateText(b2.auth, 33))}</text>

        <!-- Bottom Legend Strip -->
        <rect x="8" y="340" width="604" height="22" rx="4" fill="var(--bg-elevated)" />
        <text x="20" y="355" font-size="10.5" fill="var(--text-muted)">虚线 = C端用户登录/授权 (OIDC/OAuth)   |   实线(中) = 商业租户/商户接口   |   实线(下) = 工业云 IAM / 服务账号 AK-SK</text>
      </svg>
    `;
  }

  function truncateText(str, maxLen) {
    if (!str) return "";
    return str.length > maxLen ? str.slice(0, maxLen) + "…" : str;
  }

  /* ------------------------------------------------------------------------
     2. Render Top-Level Interactive Dictionary of 10 Connection Mechanisms
     ------------------------------------------------------------------------ */
  function renderLinkTypesPanel() {
    const chipsContainer = document.getElementById("link-type-chips");
    const detailContainer = document.getElementById("link-type-detail");
    if (!chipsContainer || !detailContainer) return;

    const allBtnHtml = `
      <button type="button" class="link-chip-btn ${state.activeLinkType === "ALL" ? "active" : ""}" data-lt="ALL" id="chip-lt-all">
        <span>全部 10 种关联方式 (不限筛选)</span>
      </button>
    `;

    const chipsHtml = LINK_TYPES.map((lt) => {
      const isActive = state.activeLinkType === lt.id;
      return `
        <button type="button" class="link-chip-btn ${isActive ? "active" : ""}" data-lt="${esc(lt.id)}" id="chip-lt-${esc(lt.id)}">
          <span>${esc(lt.label)}</span>
        </button>
      `;
    }).join("");

    chipsContainer.innerHTML = allBtnHtml + chipsHtml;

    const currentLt =
      LINK_TYPES.find((item) => item.id === state.activeLinkType) || LINK_TYPES[0];

    if (state.activeLinkType === "ALL") {
      detailContainer.innerHTML = `
        <div>
          <div class="ltd-col-label">💡 交互筛选提示</div>
          <div>当前展示全部产品。点击上方任意一种关联标签（如 <code>② 用户授权 OAuth 2.0</code> 或 <code>⑦ 云盘配额挂载</code>），下方十大巨头的沙盘将自动高亮并筛选出采用该机制的生态产品！</div>
        </div>
        <div>
          <div class="ltd-col-label">🔑 核心区分法则：用户的数据 vs 开发者的数据</div>
          <div>凡是读写<strong>「用户自己的网盘/邮箱/社交关系」</strong>，必走商业区/生活区的 <code>OAuth 2.0 用户弹窗授权</code>；凡是消耗<strong>「开发者自己的云算力/大模型 Token/对象存储 Bucket」</strong>，必走工业区的 <code>IAM 服务账号 (AK/SK) 或 API Key</code>。</div>
        </div>
        <div>
          <div class="ltd-col-label">📌 典型代表</div>
          <div>Google Drive (15GB 个人户口 OAuth) vs Cloud Storage (GCP 项目 IAM)；微信公众平台 (OpenID) vs 微信开放平台 (UnionID)。</div>
        </div>
      `;
    } else if (currentLt) {
      detailContainer.innerHTML = `
        <div>
          <div class="ltd-col-label">⚙️ 底层绑定原理 · ${esc(currentLt.label)}</div>
          <div>${esc(currentLt.principle)}</div>
        </div>
        <div>
          <div class="ltd-col-label">🛠️ 开发者实操动作</div>
          <div>${esc(currentLt.devAction)}</div>
        </div>
        <div>
          <div class="ltd-col-label">🌍 跨大厂典型代表 (已为您筛选下方沙盘)</div>
          <div>${esc(currentLt.examples)}</div>
        </div>
      `;
    }

    chipsContainer.querySelectorAll(".link-chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ltId = btn.getAttribute("data-lt");
        state.activeLinkType = ltId;
        renderLinkTypesPanel();
        applyFiltersToDOM();
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Render Interactive Developer Authentication Decision Wizard
     ------------------------------------------------------------------------ */
  function renderAuthDecisionWizard() {
    const btnWrap = document.getElementById("scenario-buttons");
    const resWrap = document.getElementById("scenario-result");
    if (!btnWrap || !resWrap) return;

    btnWrap.innerHTML = AUTH_SCENARIOS.map((sc) => {
      const active = sc.id === state.activeScenarioId ? "active" : "";
      return `
        <button type="button" class="scenario-btn ${active}" data-scen="${esc(sc.id)}" id="btn-${esc(sc.id)}">
          ${esc(sc.title)}
        </button>
      `;
    }).join("");

    const current =
      AUTH_SCENARIOS.find((s) => s.id === state.activeScenarioId) ||
      AUTH_SCENARIOS[0];

    if (current) {
      resWrap.innerHTML = `
        <div class="sr-item">
          <h4>📍 所属城市功能区</h4>
          <p>${esc(current.zone)}</p>
        </div>
        <div class="sr-item">
          <h4>🔐 标准鉴权凭证选型</h4>
          <p><code>${esc(current.authType)}</code></p>
        </div>
        <div class="sr-item">
          <h4>🪪 账号与配额归属锚点</h4>
          <p>${esc(current.accountAnchor)}</p>
        </div>
        <div class="sr-item">
          <h4>🚀 开发者接入标准路径</h4>
          <p>${esc(current.consoleFlow)}</p>
        </div>
      `;
    }

    btnWrap.querySelectorAll(".scenario-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeScenarioId = btn.getAttribute("data-scen");
        renderAuthDecisionWizard();
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Render Sidebar TOC & Top Company Switcher Pills
     ------------------------------------------------------------------------ */
  function renderNavigation() {
    const globalToc = document.getElementById("toc-global-list");
    const chinaToc = document.getElementById("toc-china-list");
    const switcherBar = document.getElementById("company-pills-wrap");

    if (globalToc) {
      globalToc.innerHTML = (window.GLOBAL_COMPANIES || [])
        .map((c) => buildTocItemHtml(c))
        .join("");
    }
    if (chinaToc) {
      chinaToc.innerHTML = (window.CHINA_COMPANIES || [])
        .map((c) => buildTocItemHtml(c))
        .join("");
    }
    if (switcherBar) {
      switcherBar.innerHTML = ALL_COMPANIES.map((c) => {
        const isActive = state.activeCompanyId === c.id;
        return `
          <button type="button" class="company-tab-btn ${isActive ? "active" : ""}" data-comp="${esc(c.id)}" id="tab-comp-${esc(c.id)}">
            <span class="toc-company-dot" style="background:${esc(c.brandColor)}"></span>
            <span>${esc(c.name.split(" ")[0])}</span>
          </button>
        `;
      }).join("");

      switcherBar.querySelectorAll(".company-tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const compId = btn.getAttribute("data-comp");
          selectCompany(compId, true);
        });
      });
    }

    document.querySelectorAll(".toc-company-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        const compId = link.getAttribute("data-comp");
        if (state.viewMode === "single") {
          e.preventDefault();
          selectCompany(compId, true);
        } else {
          state.activeCompanyId = compId;
          updateActiveCompanyHighlights();
        }
        closeMobileSidebar();
      });
    });
  }

  function buildTocItemHtml(c) {
    const totalProducts =
      (c.zones.life?.length || 0) +
      (c.zones.biz?.length || 0) +
      (c.zones.ind?.length || 0);
    return `
      <li>
        <a href="#comp-${esc(c.id)}" class="toc-link toc-company-link ${state.activeCompanyId === c.id ? "active" : ""}" data-comp="${esc(c.id)}" id="toc-link-${esc(c.id)}">
          <span class="toc-link-left">
            <span class="toc-company-dot" style="background:${esc(c.brandColor)}"></span>
            <span class="toc-label">${esc(c.name)}</span>
          </span>
          <span class="toc-badge">${totalProducts}项</span>
        </a>
      </li>
    `;
  }

  function selectCompany(compId, shouldScroll) {
    state.activeCompanyId = compId;
    updateActiveCompanyHighlights();
    applyFiltersToDOM();
    if (shouldScroll) {
      const target = document.getElementById(`comp-${compId}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function updateActiveCompanyHighlights() {
    document.querySelectorAll(".company-tab-btn").forEach((btn) => {
      btn.classList.toggle(
        "active",
        btn.getAttribute("data-comp") === state.activeCompanyId
      );
    });
    const sidebar = document.getElementById("toc-sidebar");
    document.querySelectorAll(".toc-company-link").forEach((link) => {
      const isAct = link.getAttribute("data-comp") === state.activeCompanyId;
      link.classList.toggle("active", isAct);
      if (isAct && sidebar) {
        const linkTop = link.offsetTop;
        const linkBottom = linkTop + link.offsetHeight;
        const viewTop = sidebar.scrollTop;
        const viewBottom = viewTop + sidebar.clientHeight;
        if (linkTop < viewTop + 40 || linkBottom > viewBottom - 40) {
          sidebar.scrollTo({
            top: Math.max(0, linkTop - sidebar.clientHeight / 2),
            behavior: "smooth"
          });
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Render All 10 Company Sections (3-Zone Urban Sandbox + Account Topology)
     ------------------------------------------------------------------------ */
  function renderCompaniesContainer() {
    const container = document.getElementById("companies-atlas-container");
    if (!container) return;

    container.innerHTML = ALL_COMPANIES.map((comp, idx) => {
      const lifeCards = (comp.zones.life || [])
        .map((p, pIdx) => buildProductCardHtml(comp, "life", p, pIdx))
        .join("");
      const bizCards = (comp.zones.biz || [])
        .map((p, pIdx) => buildProductCardHtml(comp, "biz", p, pIdx))
        .join("");
      const indCards = (comp.zones.ind || [])
        .map((p, pIdx) => buildProductCardHtml(comp, "ind", p, pIdx))
        .join("");

      const truthsHtml = (comp.topology.truths || [])
        .map((tr) => `<li>${fmt(tr)}</li>`)
        .join("");

      const aiSpanHtml = (comp.aiSpan || [])
        .map((ai, aIdx) => {
          const zClass = aIdx === 0 ? "z-life" : aIdx === 1 ? "z-biz" : "z-ind";
          return `
            <div class="ai-span-row">
              <span class="ai-zone-badge ${zClass}">${esc(ai.zone)}</span>
              <div>
                <strong>${esc(ai.label)}</strong>：${fmt(ai.desc)}
              </div>
            </div>
          `;
        })
        .join("");

      const pitfallsHtml = (comp.pitfalls || [])
        .map((pf) => `<li>${fmt(pf)}</li>`)
        .join("");

      return `
        <article class="company-section" id="comp-${esc(comp.id)}" data-company-id="${esc(comp.id)}">
          <!-- Company Header Banner -->
          <div class="company-banner">
            <div class="company-banner-top">
              <div class="company-title-group">
                <div class="company-monogram" style="background:${esc(comp.brandColor)}">
                  ${esc(comp.monogram)}
                </div>
                <div class="company-name-wrap">
                  <h2>
                    <span>${idx + 1}. ${esc(comp.name)}</span>
                    <span class="company-region-tag">${esc(comp.regionLabel)}</span>
                  </h2>
                  <p class="company-slogan">${esc(comp.slogan)}</p>
                </div>
              </div>
            </div>

            <div class="company-city-metaphor">
              <strong>🏙️ 城市规划总览：</strong>${fmt(comp.cityMetaphor)}
            </div>

            <div class="company-id-summary">
              <div class="cid-box">
                <div class="cid-label">🏠 居民个人户口 (C端主账号)</div>
                <div class="cid-val">${esc(comp.idSummary.consumerId)}</div>
              </div>
              <div class="cid-box">
                <div class="cid-label">🏢 商户/企业组织执照 (B端租户)</div>
                <div class="cid-val">${esc(comp.idSummary.orgId)}</div>
              </div>
              <div class="cid-box">
                <div class="cid-label">🏭 工业区云与权限中枢 (Cloud IAM)</div>
                <div class="cid-val">${esc(comp.idSummary.cloudId)}</div>
              </div>
              <div class="cid-box">
                <div class="cid-label">🤖 2026 旗舰 AI 跨三区矩阵</div>
                <div class="cid-val">${esc(comp.idSummary.aiStack)}</div>
              </div>
            </div>
          </div>

          <div class="company-body">
            <!-- Sub-block 1: Account Topology SVG & Household Truths -->
            <div>
              <div class="subblock-title-row">
                <h3 class="subblock-title">
                  <span>🪪 主体账号与三区鉴权拓扑图</span>
                  <span class="subblock-pill">开发者视角：同一个账号能否通吃三区？</span>
                </h3>
              </div>
              <div class="topology-layout">
                <div class="topology-svg-wrap">
                  ${buildTopologySVG(comp)}
                </div>
                <div class="account-truth-card">
                  <div class="account-truth-title">🔍 ${esc(comp.name.split(" ")[0])} 账号户籍与云盘配额四大铁律</div>
                  <ul class="account-truth-list">
                    ${truthsHtml}
                  </ul>
                </div>
              </div>
            </div>

            <!-- Sub-block 2: Three Urban Zones Product Matrix -->
            <div>
              <div class="subblock-title-row">
                <h3 class="subblock-title">
                  <span>🗺️ 城市三区产品沙盘与开发者关联方式</span>
                </h3>
                <span style="font-size:0.78rem;color:var(--text-muted)">💡 点击任意产品卡片可弹出「开发者接入全链路与 CLI/SDK 详情」</span>
              </div>

              <div class="three-zones-grid">
                <!-- Column 1: Consumer Life Zone -->
                <div class="zone-column zone-col-life" data-zone-col="life">
                  <div class="zone-col-header">
                    <div class="zone-col-title">🏠 生活区 (Consumer Life)</div>
                    <div class="zone-col-sub">C端流量 · 娱乐 · 硬件 · 个人助手</div>
                  </div>
                  <div class="zone-products-list">
                    ${lifeCards}
                  </div>
                </div>

                <!-- Column 2: Commercial Productivity & Merchant Zone -->
                <div class="zone-column zone-col-biz" data-zone-col="biz">
                  <div class="zone-col-header">
                    <div class="zone-col-title">🏢 商业区 (Business & Docs)</div>
                    <div class="zone-col-sub">办公云盘 · 协同组织 · 广告 · 电商支付</div>
                  </div>
                  <div class="zone-products-list">
                    ${bizCards}
                  </div>
                </div>

                <!-- Column 3: Industrial Cloud & AI Zone -->
                <div class="zone-column zone-col-ind" data-zone-col="ind">
                  <div class="zone-col-header">
                    <div class="zone-col-title">🏭 工业区 (Cloud & Developer)</div>
                    <div class="zone-col-sub">公有云算力 · 大模型 API · IAM · 对象存储</div>
                  </div>
                  <div class="zone-products-list">
                    ${indCards}
                  </div>
                </div>
              </div>
            </div>

            <!-- Sub-block 3: AI Cross-Zone Roadmap & Pitfalls -->
            <div class="company-bottom-grid">
              <div class="ai-span-card">
                <h3 class="subblock-title" style="font-size:0.95rem">🤖 同一套 AI 大模型如何横跨三区？（账号与计费隔离对比）</h3>
                <div class="ai-span-list">
                  ${aiSpanHtml}
                </div>
              </div>
              <div class="pitfalls-card">
                <div class="pitfalls-title">⚠️ 开发者高频踩坑预警 (${esc(comp.name.split(" ")[0])})</div>
                <ul class="pitfalls-list">
                  ${pitfallsHtml}
                </ul>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    // Bind click listener for Product Inspector Modal
    container.querySelectorAll(".product-card").forEach((card) => {
      card.addEventListener("click", () => {
        const compId = card.getAttribute("data-comp-id");
        const zoneKey = card.getAttribute("data-zone-key");
        const prodIdx = parseInt(card.getAttribute("data-prod-idx"), 10);
        openProductModal(compId, zoneKey, prodIdx);
      });
    });
  }

  function buildProductCardHtml(comp, zoneKey, prod, pIdx) {
    const tagsHtml = (prod.tags || [])
      .map((t) => {
        const label = TAG_LABEL_MAP[t] || t;
        const isHighlighted = state.activeLinkType === t;
        return `<span class="conn-tag ${isHighlighted ? "highlight-tag" : ""}" data-tag-id="${esc(t)}">${esc(label)}</span>`;
      })
      .join("");

    const searchHaystack = [
      comp.name,
      prod.name,
      prod.role,
      prod.accountLink,
      prod.consoleName,
      prod.consoleUrl,
      prod.authDetail,
      prod.cliSdk,
      ...(prod.tags || [])
    ]
      .join(" ")
      .toLowerCase();

    return `
      <div class="product-card"
           id="card-${esc(comp.id)}-${esc(zoneKey)}-${pIdx}"
           data-comp-id="${esc(comp.id)}"
           data-zone-key="${esc(zoneKey)}"
           data-prod-idx="${pIdx}"
           data-tags="${esc((prod.tags || []).join(","))}"
           data-search="${esc(searchHaystack)}">
        <div class="pc-top">
          <div class="pc-name">${esc(prod.name)}</div>
          <span class="pc-inspect-hint">详情 ↗</span>
        </div>
        <div class="pc-role">${fmt(prod.role)}</div>
        <div class="pc-dev-box">
          <div class="pc-dev-row">
            <span class="pc-dev-key">🪪 账号绑定:</span>
            <span class="pc-dev-val">${fmt(prod.accountLink)}</span>
          </div>
          <div class="pc-dev-row">
            <span class="pc-dev-key">🖥️ 控制台:</span>
            <span class="pc-dev-val"><code>${esc(prod.consoleName)}</code></span>
          </div>
          <div class="pc-dev-row">
            <span class="pc-dev-key">🔑 开发者鉴权:</span>
            <span class="pc-dev-val">${fmt(prod.authDetail)}</span>
          </div>
        </div>
        <div class="pc-tags">
          ${tagsHtml}
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     6. Apply Live Filters (View Mode, Zone Filter, Link-Type Chip, Search Query)
     ------------------------------------------------------------------------ */
  function applyFiltersToDOM() {
    const query = state.searchQuery.trim().toLowerCase();
    const isSingleZone = state.activeZone !== "all";

    document.querySelectorAll(".three-zones-grid").forEach((grid) => {
      grid.classList.toggle("single-zone-active", isSingleZone);
    });

    document.querySelectorAll(".zone-column").forEach((col) => {
      const z = col.getAttribute("data-zone-col");
      const hideZone = state.activeZone !== "all" && state.activeZone !== z;
      col.classList.toggle("hidden-by-zone", hideZone);
    });

    document.querySelectorAll(".company-section").forEach((sec) => {
      const compId = sec.getAttribute("data-company-id");
      const hideByMode =
        state.viewMode === "single" && compId !== state.activeCompanyId;
      sec.classList.toggle("hidden-by-mode", hideByMode);

      let visibleCardsInComp = 0;

      sec.querySelectorAll(".product-card").forEach((card) => {
        const cardZone = card.getAttribute("data-zone-key");
        const cardTags = (card.getAttribute("data-tags") || "").split(",");
        const cardSearch = card.getAttribute("data-search") || "";

        const matchZone =
          state.activeZone === "all" || state.activeZone === cardZone;
        const matchTag =
          state.activeLinkType === "ALL" ||
          cardTags.includes(state.activeLinkType);
        const matchQuery = !query || cardSearch.includes(query);

        const isVisible = matchZone && matchTag && matchQuery;
        card.classList.toggle("hidden-by-filter", !isVisible);

        // Update tag highlight inside card
        card.querySelectorAll(".conn-tag").forEach((tEl) => {
          tEl.classList.toggle(
            "highlight-tag",
            state.activeLinkType !== "ALL" &&
              tEl.getAttribute("data-tag-id") === state.activeLinkType
          );
        });

        if (isVisible) visibleCardsInComp++;
      });

      // If user is searching or filtering by tag in 'all' mode, hide company only if 0 cards match
      const hideByFilter =
        (query !== "" || state.activeLinkType !== "ALL") &&
        visibleCardsInComp === 0;
      sec.classList.toggle("hidden-by-filter", hideByFilter);
    });
  }

  /* ------------------------------------------------------------------------
     7. Render Part III: Cross-Company Master Matrix, Console Directory & Renames
     ------------------------------------------------------------------------ */
  function renderMasterMatrixTable() {
    const tbody = document.getElementById("master-matrix-tbody");
    if (!tbody) return;

    const cloudDriveComparison = window.ATLAS_CLOUD_DRIVE_COMPARISON || {};

    tbody.innerHTML = ALL_COMPANIES.map((c) => {
      const cd = cloudDriveComparison[c.id] || {
        personalDrive: "-",
        indStorage: "-"
      };
      return `
        <tr>
          <td>
            <div style="display:flex;align-items:center;gap:0.45rem;font-weight:800">
              <span class="toc-company-dot" style="background:${esc(c.brandColor)}"></span>
              <a href="#comp-${esc(c.id)}" style="text-decoration:underline">${esc(c.name)}</a>
            </div>
          </td>
          <td>${esc(c.idSummary.consumerId)}</td>
          <td>${esc(c.idSummary.orgId)}</td>
          <td>${esc(cd.personalDrive)}</td>
          <td>${esc(cd.indStorage)}</td>
          <td><code>${esc(c.idSummary.cloudId)}</code></td>
          <td>${esc(c.idSummary.aiStack)}</td>
        </tr>
      `;
    }).join("");
  }

  function renderConsoleDirectoryTable() {
    const tbody = document.getElementById("console-dict-tbody");
    const selectEl = document.getElementById("console-company-filter");
    if (!tbody) return;

    if (selectEl && selectEl.options.length <= 1) {
      ALL_COMPANIES.forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c.id;
        opt.textContent = c.name;
        selectEl.appendChild(opt);
      });
      selectEl.addEventListener("change", () => {
        state.consoleFilterCompany = selectEl.value;
        renderConsoleDirectoryTable();
      });
    }

    const rows = [];
    const zoneNames = {
      life: "🏠 生活区",
      biz: "🏢 商业区",
      ind: "🏭 工业区"
    };

    ALL_COMPANIES.forEach((comp) => {
      if (
        state.consoleFilterCompany !== "all" &&
        state.consoleFilterCompany !== comp.id
      ) {
        return;
      }
      ["life", "biz", "ind"].forEach((zk) => {
        (comp.zones[zk] || []).forEach((prod) => {
          rows.push({
            compName: comp.name.split(" ")[0],
            compColor: comp.brandColor,
            zoneLabel: zoneNames[zk],
            prodName: prod.name,
            consoleName: prod.consoleName,
            consoleUrl: prod.consoleUrl,
            cliSdk: prod.cliSdk,
            tags: (prod.tags || []).map((t) => TAG_LABEL_MAP[t] || t).join(" / ")
          });
        });
      });
    });

    tbody.innerHTML = rows
      .map(
        (r) => `
        <tr>
          <td style="white-space:nowrap;font-weight:700">
            <span class="toc-company-dot" style="display:inline-block;background:${esc(r.compColor)};margin-right:5px"></span>
            ${esc(r.compName)}
          </td>
          <td style="white-space:nowrap">${esc(r.zoneLabel)}</td>
          <td style="font-weight:700">${esc(r.prodName)}</td>
          <td><code>${esc(r.consoleName)}</code></td>
          <td><a href="${esc(r.consoleUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--zone-ind-accent);text-decoration:underline;font-family:'JetBrains Mono',monospace;font-size:0.78rem">${esc(r.consoleUrl)}</a></td>
          <td><code>${esc(r.cliSdk)}</code></td>
          <td>${esc(r.tags)}</td>
        </tr>
      `
      )
      .join("");
  }

  function renderRenameTrackerTable() {
    const tbody = document.getElementById("rename-tracker-tbody");
    if (!tbody) return;

    tbody.innerHTML = RENAME_TRACKER.map(
      (item) => `
        <tr>
          <td style="font-weight:800;white-space:nowrap">${esc(item.company)}</td>
          <td style="color:var(--text-muted);text-decoration:line-through">${esc(item.oldName)}</td>
          <td style="font-weight:700;color:var(--zone-ind-accent)">${esc(item.newName)}</td>
          <td style="white-space:nowrap;font-family:'JetBrains Mono',monospace;font-size:0.78rem">${esc(item.date)}</td>
          <td>${fmt(item.devImpact)}</td>
        </tr>
      `
    ).join("");
  }

  /* ------------------------------------------------------------------------
     8. Product Deep-Dive Inspector Modal
     ------------------------------------------------------------------------ */
  function openProductModal(compId, zoneKey, prodIdx) {
    const comp = ALL_COMPANIES.find((c) => c.id === compId);
    if (!comp || !comp.zones[zoneKey] || !comp.zones[zoneKey][prodIdx]) return;
    const prod = comp.zones[zoneKey][prodIdx];

    const zoneTitles = {
      life: "🏠 生活区 (Consumer Life Zone)",
      biz: "🏢 商业区 (Business & Productivity Zone)",
      ind: "🏭 工业区 (Cloud & Developer Infrastructure Zone)"
    };

    const backdrop = document.getElementById("product-inspector-modal");
    const titleEl = document.getElementById("modal-prod-title");
    const subEl = document.getElementById("modal-prod-subtitle");
    const bodyEl = document.getElementById("modal-prod-body");
    if (!backdrop || !titleEl || !subEl || !bodyEl) return;

    titleEl.textContent = `${comp.name.split(" ")[0]} · ${prod.name}`;
    subEl.textContent = `${zoneTitles[zoneKey]} — ${prod.role}`;

    const fullTags = (prod.tags || [])
      .map((tId) => {
        const ltObj = LINK_TYPES.find((x) => x.id === tId);
        return ltObj ? `${ltObj.label}` : tId;
      })
      .join("  |  ");

    bodyEl.innerHTML = `
      <div class="modal-grid-2">
        <div class="modal-field-card">
          <div class="modal-field-label">🪪 与主体账号的关联本质</div>
          <div class="modal-field-val">${fmt(prod.accountLink)}</div>
        </div>
        <div class="modal-field-card">
          <div class="modal-field-label">🖥️ 官方开发者控制台 (Console)</div>
          <div class="modal-field-val">
            <div><strong>${esc(prod.consoleName)}</strong></div>
            <div style="margin-top:0.25rem">
              <a href="${esc(prod.consoleUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--zone-ind-accent);text-decoration:underline;font-family:'JetBrains Mono',monospace;font-size:0.8rem">${esc(prod.consoleUrl)} ↗</a>
            </div>
          </div>
        </div>
      </div>

      <div class="modal-field-card">
        <div class="modal-field-label">🔐 开发者鉴权凭证与 API 接入流程</div>
        <div class="modal-field-val">${fmt(prod.authDetail)}</div>
      </div>

      <div class="modal-grid-2">
        <div class="modal-field-card">
          <div class="modal-field-label">🧰 官方 CLI 命令行与 SDK 库</div>
          <div class="modal-field-val"><code>${esc(prod.cliSdk)}</code></div>
        </div>
        <div class="modal-field-card">
          <div class="modal-field-label">🏷️ 关联机制分类标签</div>
          <div class="modal-field-val">${esc(fullTags)}</div>
        </div>
      </div>

      <div>
        <div class="modal-field-label" style="margin-bottom:0.35rem">📋 开发者接入自检清单 (${esc(comp.name.split(" ")[0])} 生态通用)</div>
        <pre class="modal-code-block">1. [主体确认] 当前登录账号: ${esc(comp.idSummary.consumerId)}
2. [租户/项目] 商业组织或云项目容器: ${esc(zoneKey === "ind" ? comp.idSummary.cloudId : comp.idSummary.orgId)}
3. [控制台入口] 打开 ${esc(prod.consoleUrl)}
4. [SDK / CLI] 集成 ${esc(prod.cliSdk)}</pre>
      </div>
    `;

    backdrop.classList.add("open");
  }

  function closeProductModal() {
    const backdrop = document.getElementById("product-inspector-modal");
    if (backdrop) backdrop.classList.remove("open");
  }

  /* ------------------------------------------------------------------------
     9. Event Listeners & Initialization
     ------------------------------------------------------------------------ */
  function closeMobileSidebar() {
    const sb = document.getElementById("toc-sidebar");
    if (sb) sb.classList.remove("mobile-open");
  }

  function initEvents() {
    // Theme Toggle
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        state.theme = state.theme === "light" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", state.theme);
        themeBtn.textContent =
          state.theme === "light" ? "🌙 暗色蓝图" : "☀️ 暖色纸张";
      });
    }

    // View Mode Toggle ('all' vs 'single')
    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-mode");
        state.viewMode = mode;
        document.querySelectorAll(".mode-btn").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-mode") === mode);
        });
        applyFiltersToDOM();
      });
    });

    // Zone Filter Pills in Sidebar
    document.querySelectorAll(".zone-pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const z = btn.getAttribute("data-zone");
        state.activeZone = z;
        document.querySelectorAll(".zone-pill-btn").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-zone") === z);
        });
        applyFiltersToDOM();
      });
    });

    // Live Search Input
    const searchInput = document.getElementById("global-search-input");
    const clearBtn = document.getElementById("search-clear-btn");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.searchQuery = searchInput.value;
        if (clearBtn) {
          clearBtn.classList.toggle("visible", state.searchQuery.length > 0);
        }
        // When searching, automatically switch to 'all' companies mode so matches across all giants appear
        if (state.searchQuery.trim().length > 0 && state.viewMode === "single") {
          state.viewMode = "all";
          document.querySelectorAll(".mode-btn").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-mode") === "all");
          });
        }
        applyFiltersToDOM();
      });
    }
    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        state.searchQuery = "";
        clearBtn.classList.remove("visible");
        applyFiltersToDOM();
      });
    }

    // Mobile Sidebar Drawer Toggle
    const mobileMenuBtn = document.getElementById("mobile-nav-toggle");
    const sidebar = document.getElementById("toc-sidebar");
    if (mobileMenuBtn && sidebar) {
      mobileMenuBtn.addEventListener("click", () => {
        sidebar.classList.toggle("mobile-open");
      });
    }

    // Modal Close
    const modalCloseBtn = document.getElementById("modal-close-btn");
    const modalBackdrop = document.getElementById("product-inspector-modal");
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener("click", closeProductModal);
    }
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) closeProductModal();
      });
    }
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProductModal();
    });

    // IntersectionObserver Scroll-Spy for Company Sections
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (state.viewMode === "single") return;
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const compId = entry.target.getAttribute("data-company-id");
              if (compId && compId !== state.activeCompanyId) {
                state.activeCompanyId = compId;
                updateActiveCompanyHighlights();
              }
            }
          });
        },
        { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
      );
      document.querySelectorAll(".company-section").forEach((sec) => {
        observer.observe(sec);
      });
    }
  }

  function init() {
    renderLinkTypesPanel();
    renderAuthDecisionWizard();
    renderNavigation();
    renderCompaniesContainer();
    renderMasterMatrixTable();
    renderConsoleDirectoryTable();
    renderRenameTrackerTable();
    initEvents();
    applyFiltersToDOM();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
