(function () {
  const DATA = window.MINATELIER_DATA;
  const appEl = document.getElementById("appView");

  let lobbyFeaturedIdx = 2; // Default lobby plate: 03 Interstitial Threshold or 02 Continuity of Context (idx 1)
  lobbyFeaturedIdx = 1;
  let worksFilter = "all";
  let worksViewMode = "grid";

  function updateClock() {
    const el = document.getElementById("seoulClock");
    if (!el) return;
    try {
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Seoul",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      el.textContent = `KST ${fmt}`;
    } catch {
      el.textContent = "KST";
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__studioToast);
    window.__studioToast = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function openLightbox(src, caption) {
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightboxImg").alt = caption;
    document.getElementById("lightboxCaption").textContent = caption;
    document.getElementById("lightbox").classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    document.getElementById("lightbox").classList.add("hidden");
    document.body.style.overflow = "";
  }

  function setActiveNav(section) {
    document.querySelectorAll("#mainNav a").forEach((a) => {
      a.classList.toggle("active", a.dataset.nav === section);
    });
  }

  function parseRoute() {
    const raw = (window.location.hash || "#/").replace(/^#/, "");
    const parts = raw.split("/").filter(Boolean);
    return { section: parts[0] || "home", id: parts[1] || null };
  }

  function bindZoomables() {
    document.querySelectorAll("[data-zoom-src]").forEach((el) => {
      el.addEventListener("click", () => openLightbox(el.dataset.zoomSrc, el.dataset.zoomCap || "PLATE"));
    });
  }

  /* =========================================================
     DEPTH 0: ARCHITECTURAL LOBBY (#/)
  ========================================================= */
  function renderLobby() {
    setActiveNav("");
    const feat = DATA.works[lobbyFeaturedIdx];
    appEl.innerHTML = `
      <section class="lobby-grid">
        <div class="lobby-left">
          <div class="lobby-top">
            <div class="datum-label">ARCHITECTURAL PORTFOLIO · KIM SEON MIN (2023–2027)</div>
            <h1 class="lobby-title">CONCEPT IS<br />THE ACT OF<br />REALIZATION.</h1>
            <p class="lobby-lead">
              <strong>MY DIFFERENCE: 모형과 구현 행위로 설득하는 건축.</strong><br />
              모든 프로젝트는 1장(메인) → 2장(컨셉·대상지·리서치) → 3장(렌더링·평단면·최종 모형)의 동일한 기본 골격으로 구성됩니다.
            </p>
          </div>

          <div class="portal-list">
            <a href="#/about" class="portal-row" data-preview="3">
              <span class="portal-num">01</span>
              <div class="portal-main">
                <strong>ABOUT</strong>
                <span>나는 어떤 건축을 하고 싶은가? — 공동성(Commonness) · 구현 행위</span>
              </div>
              <span class="portal-arrow">ENTER →</span>
            </a>

            <a href="#/works" class="portal-row" data-preview="1">
              <span class="portal-num">02</span>
              <div class="portal-main">
                <strong>WORKS [04]</strong>
                <span>01 졸업전시(2027) · 02 Continuity of Context · 03 Interstitial Threshold · 04 Contour Sequence</span>
              </div>
              <span class="portal-arrow">ENTER →</span>
            </a>

            <a href="#/experience" class="portal-row" data-preview="2">
              <span class="portal-num">03</span>
              <div class="portal-main">
                <strong>EXPERIENCE [CV]</strong>
                <span>이력서 &amp; 성장 서사 — 리가온 → 해안 고양창릉 S16 → 세종 EUNA → 현장</span>
              </div>
              <span class="portal-arrow">ENTER →</span>
            </a>

            <a href="#/extrawork" class="portal-row" data-preview="0">
              <span class="portal-num">04</span>
              <div class="portal-main">
                <strong>EXTRAWORK [04]</strong>
                <span>Competition (Call of the Sea) · Physical Model Study · Louis Kahn Notes · Club</span>
              </div>
              <span class="portal-arrow">ENTER →</span>
            </a>
          </div>

          <div class="lobby-foot">
            <span>BASE: 3D RENDERING / DIFFERENCE: PHYSICAL MODEL</span>
            <a href="#/contact" style="color:var(--red);font-weight:600">CONTACT →</a>
          </div>
        </div>

        <div class="lobby-right">
          <a href="#/works/${feat.code}" class="lobby-stage" id="lobbyStageLink">
            <img id="lobbyStageImg" src="${feat.coverImg}" alt="${feat.title}" />
            <div class="lobby-stage-bar">
              <div>
                <span class="lobby-stage-code" id="lobbyStageCode">${feat.code} / ${feat.typology} · ${feat.year}</span>
                <span class="lobby-stage-title" id="lobbyStageTitle">${feat.title}</span>
              </div>
              <span class="lobby-stage-cta">OPEN 3-SPREAD →</span>
            </div>
          </a>

          <div class="lobby-switcher">
            ${DATA.works
              .map(
                (w, i) => `
              <button type="button" class="lobby-sw-btn ${i === lobbyFeaturedIdx ? "active" : ""}" data-lidx="${i}">
                <span>${w.code} · ${w.year}</span>
                <strong>${w.title.replace(/\s*\(\d{4}\)/, "")}</strong>
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      </section>
    `;

    function setLobbyPlate(idx) {
      lobbyFeaturedIdx = idx;
      const w = DATA.works[idx];
      document.getElementById("lobbyStageLink").href = `#/works/${w.code}`;
      document.getElementById("lobbyStageImg").src = w.coverImg;
      document.getElementById("lobbyStageImg").alt = w.title;
      document.getElementById("lobbyStageCode").textContent = `${w.code} / ${w.typology} · ${w.year}`;
      document.getElementById("lobbyStageTitle").textContent = w.title;
      document.querySelectorAll(".lobby-sw-btn").forEach((b, i) => b.classList.toggle("active", i === idx));
    }

    document.querySelectorAll(".lobby-sw-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLobbyPlate(Number(btn.dataset.lidx)));
    });
    document.querySelectorAll(".portal-row").forEach((row) => {
      row.addEventListener("mouseenter", () => setLobbyPlate(Number(row.dataset.preview)));
    });
  }

  /* =========================================================
     DEPTH 1: ABOUT (#/about)
  ========================================================= */
  function renderAbout() {
    setActiveNav("about");
    appEl.innerHTML = `
      <div class="subpage-bar">
        <div class="breadcrumb">
          <a href="#/">MINATELIER</a> <span>/</span> <span class="bc-cur">01 ABOUT</span>
        </div>
        <a href="#/works" class="swiss-btn swiss-btn-dark">NEXT: 02 WORKS →</a>
      </div>

      <div class="subpage-head">
        <div>
          <div class="datum-label">01 / ABOUT — 나는 어떤 건축을 하고 싶은가?</div>
          <h1>CONCEPT IS THE ACT OF REALIZATION.</h1>
          <p class="subpage-desc">
            같은 바람(Desire)을 가진 사람들이 한 장소에 모이는 공동성(Commonness)을, 정확한 도면과 모형·3D의 구현 행위로 설득하는 설계자.
          </p>
        </div>
      </div>

      <div class="framework-banner">
        <div class="fw-cell">
          <span class="fw-k">PORTFOLIO BASE</span>
          <span class="fw-v">${DATA.framework.base}</span>
        </div>
        <div class="fw-cell">
          <span class="fw-k">MY DIFFERENCE</span>
          <span class="fw-v">${DATA.framework.difference}</span>
        </div>
      </div>

      <div class="about-spread">
        <div class="about-col-left">
          <div class="datum-label">ARCHITECTURAL STATEMENT</div>
          <h2>“같은 바람으로 모이는 장소를,<br />도면과 모형으로 구현해 설득하는 건축”</h2>
          <p>
            건축은 사람마다 경험하는 방식이 달라도 <strong>같은 것을 바라는 이들이 한 장소에 모이게 하는 일</strong>이라고 생각합니다.
            시설(Facility)은 그 공통된 바람(Desire)을 담는 그릇이며, 설계자는 그 바람을 대지분석·모형·도면·3D로 눈에 보이게 구현해 설득하는 사람입니다.
          </p>
          <p>
            <strong>광주 리가온건축</strong>에서 드론 사진과 평단면만으로 3주간 단독 정밀 모델링을 하며 정확한 기초 작업의 힘을 배웠고,
            <strong>서울 해안건축</strong>에서 고양창릉 S16블록 공동주택 공모에 참여하며 빠른 구현과 피드백으로 협업하는 태도를 익혔습니다.
            현재는 <strong>세종 EUNA</strong>에서 1/500·1/50 모형과 직접 손으로 만지는 인테리어 보수를 병행하며, 모든 프로젝트에 동일한 3단 골격과 모형 차별화를 쌓아가고 있습니다.
          </p>
          <div style="margin-top:24px;display:flex;gap:10px;flex-wrap:wrap">
            <a href="#/works" class="swiss-btn swiss-btn-dark">포트폴리오 작품 보기 (02 WORKS) →</a>
            <a href="#/experience" class="swiss-btn">실무 성장기 (03 EXPERIENCE) →</a>
            <a href="#/extrawork/EX-03" class="swiss-btn">루이스 칸 이론 노트 →</a>
          </div>
        </div>

        <div class="about-col-right">
          <div>
            <div class="datum-label">PROFILE SNAPSHOT</div>
            <div class="spec-row"><span class="spec-k">NAME</span><span class="spec-v">김선민 (KIM SEON MIN) · 건축설계</span></div>
            <div class="spec-row"><span class="spec-k">EDUCATION</span><span class="spec-v">공주대학교 건축학과 5학년 재학 (2020–2028 졸업 예정)</span></div>
            <div class="spec-row"><span class="spec-k">PRACTICE</span><span class="spec-v">서울 해안건축 · 세종 EUNA · 광주 리가온 · 아파트 건설현장</span></div>
            <div class="spec-row"><span class="spec-k">TOOLS</span><span class="spec-v">SketchUp · AutoCAD · Rhino · Enscape/V-Ray · Adobe · Physical Model</span></div>
            <div class="spec-row"><span class="spec-k">5-YEAR PLAN</span><span class="spec-v">건축기사 → TOEFL → 건축사 (KIRA)</span></div>
          </div>
        </div>
      </div>

      <div class="principles-3">
        <div class="p3-cell">
          <span class="p3-num">P.01</span>
          <h3>COMMONNESS (공동성)</h3>
          <p>강제된 커뮤니티가 아니라, 같은 바람으로 모인 사람들이 우연히 마주치고 스스로 선택할 수 있는 열린 장소.</p>
        </div>
        <div class="p3-cell">
          <span class="p3-num">P.02</span>
          <h3>ACCURATE REALIZATION</h3>
          <p>도면·사진·지형의 치수와 재료를 정확히 옮겨 팀 전체의 설계 판단과 보고서 바탕을 단단히 세우는 구현력.</p>
        </div>
        <div class="p3-cell">
          <span class="p3-num">P.03</span>
          <h3>DIFFERENCE IN MODEL</h3>
          <p>3D 렌더링을 기본으로 하되, 물리적 모형과 단면 완성도 조절을 통해 공간의 진짜 설득력을 증명하는 태도.</p>
        </div>
      </div>
    `;
  }

  /* =========================================================
     DEPTH 1: WORKS LIST (#/works)
  ========================================================= */
  function renderWorksList() {
    setActiveNav("works");
    const filtered = worksFilter === "all" ? DATA.works : DATA.works.filter((w) => w.category === worksFilter);

    const gridHTML = filtered
      .map((w) => {
        const fitCls = w.coverFitTop ? "fit-top" : "";
        const s2Ready = w.spread2.conceptStatus === "ready" || w.spread2.contextStatus === "ready";
        const s3ModelReady = w.spread3.modelStatus === "ready";
        return `
          <a href="#/works/${w.code}" class="work-card">
            <div class="work-plate">
              <img src="${w.coverImg}" alt="${w.title}" class="${fitCls}" loading="lazy" />
              <span class="plate-tag">${w.typology}</span>
              <span class="plate-count ${w.inDev ? "is-dev" : ""}">${w.tier}</span>
            </div>
            <div class="work-meta">
              <div class="work-meta-top">
                <span class="work-code">${w.code}</span>
                <span>${w.year} · ${w.info.Location}</span>
              </div>
              <h2 class="work-title">${w.title}</h2>
              <div class="work-title-en">${w.subtitleKo}</div>
              <p class="work-summary">${w.summary}</p>
              <div class="framework-dots">
                <span class="fw-dot ready">1. MAIN</span>
                <span class="fw-dot ${s2Ready ? "ready" : ""}">2. CONCEPT·SITE</span>
                <span class="fw-dot ${w.spread3.renderStatus === "ready" ? "ready" : ""}">3. RENDER·SEC</span>
                <span class="fw-dot ${s3ModelReady ? "ready" : "diff"}">★ MODEL ${s3ModelReady ? "OK" : "DEV"}</span>
              </div>
              <div class="work-foot">
                <span>3-SPREAD PORTFOLIO STRUCTURE</span>
                <span>ENTER PROJECT →</span>
              </div>
            </div>
          </a>
        `;
      })
      .join("");

    const indexHTML = `
      <div class="table-wrap">
        <table class="index-table">
          <thead>
            <tr><th>NO.</th><th>YEAR</th><th>PROJECT TITLE</th><th>TYPOLOGY</th><th>TIER</th><th>LOCATION</th><th>MODEL STATUS</th></tr>
          </thead>
          <tbody>
            ${filtered
              .map(
                (w) => `
              <tr onclick="window.location.hash='#/works/${w.code}'">
                <td class="idx-code">${w.code}</td>
                <td class="idx-mono">${w.year}</td>
                <td><strong>${w.title}</strong><br/><span style="font-size:12px;color:var(--ink-soft)">${w.subtitleKo}</span></td>
                <td class="idx-mono">${w.typology}</td>
                <td class="idx-mono">${w.tier}</td>
                <td>${w.info.Location}</td>
                <td class="idx-mono" style="color:${w.spread3.modelStatus === "ready" ? "var(--ink)" : "var(--red)"}">${w.spread3.modelStatus === "ready" ? "MODEL READY" : "MODEL TO DEVELOP"}</td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;

    appEl.innerHTML = `
      <div class="subpage-bar">
        <div class="breadcrumb">
          <a href="#/">MINATELIER</a> <span>/</span> <span class="bc-cur">02 WORKS (2023–2027)</span>
        </div>
        <div class="controls-row">
          <div class="segmented" id="worksFilterGroup">
            ${[
              ["all", "ALL [04]"],
              ["graduation", "01 GRAD"],
              ["urban", "02 URBAN"],
              ["cultural", "03 CULTURAL"],
              ["housing", "04 HOUSING"],
            ]
              .map(([k, lbl]) => `<button type="button" class="seg-btn ${worksFilter === k ? "active" : ""}" data-cat="${k}">${lbl}</button>`)
              .join("")}
          </div>
          <div class="segmented" id="worksViewGroup">
            <button type="button" class="seg-btn ${worksViewMode === "grid" ? "active" : ""}" data-mode="grid">GRID</button>
            <button type="button" class="seg-btn ${worksViewMode === "index" ? "active" : ""}" data-mode="index">INDEX</button>
          </div>
        </div>
      </div>

      <div class="framework-banner">
        <div class="fw-cell">
          <span class="fw-k">PORTFOLIO FRAMEWORK · 모든 프로젝트는 이 골격을 갖는다</span>
          <span class="fw-v">1장 메인페이지(1–2p) → 2장 컨셉·대상지·리서치(3–4p) → 3장 렌더링·평단면·최종 모형(5–8p)</span>
        </div>
        <div class="fw-cell">
          <span class="fw-k">MY DIFFERENCE</span>
          <span class="fw-v">${DATA.framework.difference}</span>
        </div>
      </div>

      ${worksViewMode === "grid" ? `<div class="works-grid">${gridHTML}</div>` : indexHTML}
    `;

    document.querySelectorAll("#worksFilterGroup .seg-btn").forEach((b) => {
      b.addEventListener("click", () => {
        worksFilter = b.dataset.cat;
        renderWorksList();
      });
    });
    document.querySelectorAll("#worksViewGroup .seg-btn").forEach((b) => {
      b.addEventListener("click", () => {
        worksViewMode = b.dataset.mode;
        renderWorksList();
      });
    });
  }

  /* =========================================================
     DEPTH 2: 3-SPREAD PORTFOLIO FRAMEWORK PAGE (#/works/02)
  ========================================================= */
  function renderWorkDetail(code) {
    setActiveNav("works");
    const idx = DATA.works.findIndex((w) => w.code === code);
    const safeIdx = idx >= 0 ? idx : 0;
    const w = DATA.works[safeIdx];
    const prev = DATA.works[(safeIdx - 1 + DATA.works.length) % DATA.works.length];
    const next = DATA.works[(safeIdx + 1) % DATA.works.length];

    const infoRows = Object.entries(w.info)
      .map(([k, v]) => `<div class="spec-row"><span class="spec-k">${k.toUpperCase()}</span><span class="spec-v">${v}</span></div>`)
      .join("");

    // Helper for rendering 1 or multiple plates
    const renderPlateList = (arr) =>
      `<div class="${arr.length > 1 ? "plate-dual" : ""}">
        ${arr
          .map(
            (img) => `
          <div class="plate-box ${img.contain ? "contain" : ""}" data-zoom-src="${img.src}" data-zoom-cap="${img.caption}">
            <img src="${img.src}" alt="${img.caption}" />
            <div class="plate-bar"><span>${img.caption}</span><span>ZOOM ↗</span></div>
          </div>
        `
          )
          .join("")}
      </div>`;

    // Spread 2.1 Concept
    const conceptArr = w.spread2.conceptImages || (w.spread2.conceptImage ? [w.spread2.conceptImage] : null);
    const conceptBlock = conceptArr
      ? `${renderPlateList(conceptArr)}
         <p style="margin:0;font-size:14px;color:var(--ink-muted)">${w.spread2.conceptText}</p>`
      : `<div class="draft-slot">
           <span class="draft-slot-code">SPREAD 2.1 · CONCEPT DIAGRAM SLOT (DEVELOP)</span>
           <h4>건축 컨셉 / 핵심 다이어그램</h4>
           <p>${w.spread2.conceptText}</p>
         </div>`;

    // Spread 2.2 Context
    const contextArr = w.spread2.contextImages || (w.spread2.contextImage ? [w.spread2.contextImage] : null);
    const contextBlock = contextArr
      ? `${renderPlateList(contextArr)}`
      : `<div class="draft-slot">
           <span class="draft-slot-code">SPREAD 2.2 · CONTEXT DIAGRAM SLOT (DEVELOP)</span>
           <h4>대상지 정보 · Context Diagram</h4>
           <p>${w.spread2.contextText}</p>
         </div>`;

    // Spread 3.1 Renders
    const renderBlock =
      w.spread3.renderStatus === "ready" && w.spread3.renders
        ? `<div class="${w.spread3.renders.length > 1 ? "plate-dual" : ""}">
            ${w.spread3.renders
              .map(
                (r) => `
              <div class="plate-box ${r.contain ? "contain" : ""}" data-zoom-src="${r.src}" data-zoom-cap="${r.caption}">
                <img src="${r.src}" alt="${r.caption}" />
                <div class="plate-bar"><span>${r.caption}</span><span>ZOOM ↗</span></div>
              </div>
            `
              )
              .join("")}
          </div>`
        : `<div class="draft-slot">
             <span class="draft-slot-code">SPREAD 3.1 · RENDERING SLOT (DEVELOP)</span>
             <h4>포인트 컬러 강조 렌더링</h4>
             <p>${w.spread3.renderNote}</p>
           </div>`;

    // Spread 3.2 Plan & Section
    const planSectionBlock = w.spread3.planSectionImage
      ? `<div class="plate-box contain" data-zoom-src="${w.spread3.planSectionImage.src}" data-zoom-cap="${w.spread3.planSectionImage.caption}">
           <img src="${w.spread3.planSectionImage.src}" alt="${w.spread3.planSectionImage.caption}" />
           <div class="plate-bar"><span>${w.spread3.planSectionImage.caption}</span><span>ZOOM ↗</span></div>
         </div>
         <p style="margin:0;font-size:13.5px;color:var(--ink-muted)">${w.spread3.planSectionNote}</p>`
      : w.spread3.planSectionStatus === "ready"
        ? `<p style="margin:0;font-size:14px;color:var(--ink-muted)">${w.spread3.planSectionNote}</p>`
        : `<div class="draft-slot">
             <span class="draft-slot-code">SPREAD 3.2 · PLAN &amp; SECTION PERSPECTIVE SLOT (DEVELOP)</span>
             <h4>평면도 · 단면 투시도 (완성도 조절 적용)</h4>
             <p>${w.spread3.planSectionNote}</p>
           </div>`;

    // Spread 3.3 Final Model (MY DIFFERENCE)
    const modelBlock = w.spread3.modelImage
      ? `<div class="plate-box contain" data-zoom-src="${w.spread3.modelImage.src}" data-zoom-cap="${w.spread3.modelImage.caption}">
           <img src="${w.spread3.modelImage.src}" alt="${w.spread3.modelImage.caption}" />
           <div class="plate-bar"><span>${w.spread3.modelImage.caption}</span><span>ZOOM ↗</span></div>
         </div>`
      : `<div class="draft-slot model-focus">
           <span class="draft-slot-code">SPREAD 3.3 · ★ MY DIFFERENCE — FINAL PHYSICAL MODEL SLOT</span>
           <h4>최종 물리적 모형 촬영물 배치 영역</h4>
           <p>${w.spread3.modelNote}</p>
         </div>`;

    appEl.innerHTML = `
      <div class="subpage-bar">
        <div class="breadcrumb">
          <a href="#/">MINATELIER</a> <span>/</span>
          <a href="#/works">02 WORKS</a> <span>/</span>
          <span class="bc-cur">${w.code} · ${w.title}</span>
        </div>
        <a href="#/works" class="swiss-btn">← BACK TO WORKS</a>
      </div>

      <div class="subpage-head">
        <div>
          <div class="datum-label">${w.code} / ${w.typology} · ${w.tier}</div>
          <h1>${w.title}</h1>
          <p class="subpage-desc">${w.subtitleKo}</p>
        </div>
      </div>

      <div class="spread-nav" id="spreadNav">
        <button type="button" class="spread-tab active" data-target="spread-1">
          <strong>1 · 포트폴리오 메인페이지</strong><span>1–2p · 대표 이미지 + 디자인 의도</span>
        </button>
        <button type="button" class="spread-tab" data-target="spread-2">
          <strong>2 · 다음 장 (컨셉·대상지·리서치)</strong><span>3–4p · Diagram · Context</span>
        </button>
        <button type="button" class="spread-tab" data-target="spread-3">
          <strong>3 · 그 다음 장 (렌더·단면·최종 모형)</strong><span>5–8p · ★ MY DIFFERENCE</span>
        </button>
      </div>

      <!-- SPREAD 1: 포트폴리오 메인페이지 (1–2p) -->
      <section class="spread-band" id="spread-1">
        <aside class="spread-rail">
          <div>
            <div class="spread-num">1</div>
            <div class="spread-rail-title">포트폴리오<br />메인페이지</div>
          </div>
          <div class="spread-rail-pages">A4 기준 1–2p<br />펼쳤을 때 한 장</div>
        </aside>
        <div class="spread-body">
          <div class="sub-slot">
            <div class="slot-head">
              <h2 class="slot-title"><span class="slot-idx">1.1</span> 대표 이미지 ‘한 장’</h2>
              <span class="slot-status ready">READY</span>
            </div>
            <p class="slot-hint">렌더링 or 스케치 or 모형사진 (클릭 시 전체화면 확대)</p>
            <div class="plate-box ${w.spread1.mainImage.contain ? "contain" : ""}" data-zoom-src="${w.spread1.mainImage.src}" data-zoom-cap="${w.spread1.mainImage.caption}">
              <img src="${w.spread1.mainImage.src}" alt="${w.spread1.mainImage.caption}" />
              <div class="plate-bar"><span>${w.spread1.mainImage.caption}</span><span>FULLSCREEN ↗</span></div>
            </div>
            ${
              w.spread1.subImage
                ? `<div class="plate-box" data-zoom-src="${w.spread1.subImage.src}" data-zoom-cap="${w.spread1.subImage.caption}">
                     <img src="${w.spread1.subImage.src}" alt="${w.spread1.subImage.caption}" style="max-height:360px" />
                     <div class="plate-bar"><span>${w.spread1.subImage.caption}</span><span>FULLSCREEN ↗</span></div>
                   </div>`
                : ""
            }
          </div>

          <div class="sub-slot">
            <div class="slot-head">
              <h2 class="slot-title"><span class="slot-idx">1.2</span> 프로젝트 전반을 설명하는 디자인 의도 &amp; Project Information</h2>
              <span class="slot-status ready">READY</span>
            </div>
            <div class="intent-grid">
              <div class="intent-copy">
                ${w.spread1.intent.map((p) => `<p>${p}</p>`).join("")}
              </div>
              <div class="info-ledger">
                <div class="datum-label">PROJECT INFORMATION</div>
                ${infoRows}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SPREAD 2: 다음 장 (3–4p) -->
      <section class="spread-band" id="spread-2">
        <aside class="spread-rail">
          <div>
            <div class="spread-num">2</div>
            <div class="spread-rail-title">다음 장<br />컨셉 · 대상지 · 리서치</div>
          </div>
          <div class="spread-rail-pages">A4 기준 3–4p<br />Diagram &amp; Context</div>
        </aside>
        <div class="spread-body">
          <div class="sub-slot">
            <div class="slot-head">
              <h2 class="slot-title"><span class="slot-idx">2.1</span> 건축 컨셉 / 다이어그램 — Diagram</h2>
              <span class="slot-status ${w.spread2.conceptStatus === "ready" ? "ready" : "develop"}">${w.spread2.conceptStatus === "ready" ? "READY" : "TO DEVELOP"}</span>
            </div>
            <p class="slot-hint">프로젝트 핵심 아이디어를 직관적으로 전달하는 다이어그램</p>
            ${conceptBlock}
          </div>

          <div class="sub-slot">
            <div class="slot-head">
              <h2 class="slot-title"><span class="slot-idx">2.2</span> 대상지 정보 — Context Diagram</h2>
              <span class="slot-status ${w.spread2.contextStatus === "ready" ? "ready" : "develop"}">${w.spread2.contextStatus === "ready" ? "READY" : "TO DEVELOP"}</span>
            </div>
            <p class="slot-hint">프로젝트가 놓인 도시·지형적 방향과 경계 조건</p>
            ${contextBlock}
          </div>

          <div class="sub-slot">
            <div class="slot-head">
              <h2 class="slot-title"><span class="slot-idx">2.3</span> 관련 리서치</h2>
              <span class="slot-status ready">READY</span>
            </div>
            <p class="slot-hint">프로젝트의 의도와 프로그램 구성을 뒷받침하는 전반적인 조사</p>
            <div class="research-grid">
              ${w.spread2.researchItems
                .map((it) => `<div class="research-card"><strong>${it.title}</strong><p>${it.body}</p></div>`)
                .join("")}
            </div>
          </div>
        </div>
      </section>

      <!-- SPREAD 3: 그 다음 장 (5–8p) -->
      <section class="spread-band" id="spread-3">
        <aside class="spread-rail">
          <div>
            <div class="spread-num">3</div>
            <div class="spread-rail-title">그 다음 장<br />렌더 · 평단면 · 최종 모형</div>
          </div>
          <div class="spread-rail-pages">A4 기준 5–6p<br />많게는 8p까지<br /><br /><strong style="color:#ff7e67">★ MY DIFFERENCE: 모형</strong></div>
        </aside>
        <div class="spread-body">
          <div class="sub-slot">
            <div class="slot-head">
              <h2 class="slot-title"><span class="slot-idx">3.1</span> 렌더링</h2>
              <span class="slot-status ${w.spread3.renderStatus === "ready" ? "ready" : "develop"}">${w.spread3.renderStatus === "ready" ? "READY" : "TO DEVELOP"}</span>
            </div>
            <p class="slot-hint">강조하는 부분이 포인트 색상으로 잘 전달되도록 구성</p>
            ${renderBlock}
          </div>

          <div class="sub-slot">
            <div class="slot-head">
              <h2 class="slot-title"><span class="slot-idx">3.2</span> 평면도 · 단면 투시도</h2>
              <span class="slot-status ${w.spread3.planSectionStatus === "ready" ? "ready" : "develop"}">${w.spread3.planSectionStatus === "ready" ? "READY" : "TO DEVELOP"}</span>
            </div>
            <p class="slot-hint">프로젝트별로 컨셉이나 나의 의도(단면 실력)를 전달하는 것에 맞추어 완성도 조절</p>
            ${planSectionBlock}
            <div class="control-note">${DATA.framework.controlNote}</div>
          </div>

          <div class="sub-slot">
            <div class="slot-head">
              <h2 class="slot-title"><span class="slot-idx">3.3</span> 최종 모형 <span style="color:var(--red);font-size:13px">★ MY DIFFERENCE</span></h2>
              <span class="slot-status ${w.spread3.modelStatus === "ready" ? "ready" : "develop"}">${w.spread3.modelStatus === "ready" ? "READY" : "MODEL SLOT"}</span>
            </div>
            <p class="slot-hint">디지털(3D 렌더링)은 기본 — 나의 포트폴리오 차별성은 모형에 둔다</p>
            ${modelBlock}
          </div>
        </div>
      </section>

      <div class="related-strip">
        <span class="datum-label" style="margin:0">CONNECTED EXPERIENCE &amp; EXTRAWORK</span>
        <div class="related-links">
          ${w.related.map((r) => `<a href="${r.href}" class="rel-pill">${r.label} →</a>`).join("")}
        </div>
      </div>

      <div class="pager-bar">
        <a href="#/works/${prev.code}" class="pager-link">
          <span>← PREV PROJECT (${prev.code})</span>
          <span class="pager-sub">${prev.title}</span>
        </a>
        <a href="#/works" class="pager-center">ALL WORKS</a>
        <a href="#/works/${next.code}" class="pager-link right">
          <span>NEXT PROJECT (${next.code}) →</span>
          <span class="pager-sub">${next.title}</span>
        </a>
      </div>
    `;

    bindZoomables();

    document.querySelectorAll("#spreadNav .spread-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#spreadNav .spread-tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const target = document.getElementById(btn.dataset.target);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  /* =========================================================
     DEPTH 1: EXPERIENCE & CV (#/experience)
  ========================================================= */
  function renderExperienceList() {
    setActiveNav("experience");
    appEl.innerHTML = `
      <div class="subpage-bar">
        <div class="breadcrumb">
          <a href="#/">MINATELIER</a> <span>/</span> <span class="bc-cur">03 EXPERIENCE &amp; CV</span>
        </div>
        <a href="#/extrawork" class="swiss-btn swiss-btn-dark">NEXT: 04 EXTRAWORK →</a>
      </div>

      <div class="subpage-head">
        <div>
          <div class="datum-label">03 / EXPERIENCE — 어떤 경험과 성장을 했는가?</div>
          <h1>EXPERIENCE &amp; GROWTH STORY</h1>
          <p class="subpage-desc">
            리가온(정확한 구현) → 해안 고양창릉 S16(피드백·협업) → 세종 EUNA(구현 문제해결) → 아파트 건설현장(1:1 시공). 각 카드를 클릭하면 전체 성장 스토리가 열립니다.
          </p>
        </div>
      </div>

      <div class="exp-grid">
        ${DATA.experiences
          .map(
            (ex) => `
          <a href="#/experience/${ex.code}" class="exp-card">
            <div class="exp-top">
              <span class="exp-step">${ex.code}</span>
              <span>${ex.period}</span>
            </div>
            <span class="exp-theme">${ex.step}</span>
            <h3>${ex.office}</h3>
            <div class="exp-role">${ex.role}</div>
            <p class="exp-desc">${ex.summary}</p>
            <div class="exp-result">${ex.result}</div>
            <div class="exp-read">ENTER FULL STORY →</div>
          </a>
        `
          )
          .join("")}
      </div>

      <div class="cv-spread">
        <div class="cv-col">
          <div class="datum-label">CHRONOLOGICAL CV — 학력 · 실무 · 활동</div>
          <div class="cv-row">
            <span class="cv-year">2026.09 — NOW</span>
            <div class="cv-desc"><strong>세종 EUNA 건축사사무소 (금·토 실무)</strong><span>1/500 매스 변주, 1/50 펜션 모형, 대지→평단면/3D 구현, 인테리어 보수</span></div>
          </div>
          <div class="cv-row">
            <span class="cv-year">2026.06 — 08</span>
            <div class="cv-desc"><strong>서울 해안건축사사무소 (인턴)</strong><span>고양창릉 S16블록 공동주택 공모 — 지형 복원 CAD, 열선 모형, 3D 삽도, 단위세대 인테리어 렌더링 (대우건설 컨소시엄 우선협상대상자 선정 기여)</span></div>
          </div>
          <div class="cv-row">
            <span class="cv-year">2024.06 — 07</span>
            <div class="cv-desc"><strong>광주 리가온건축사사무소 (인턴)</strong><span>학교 리모델링 현상설계 — 드론 사진·평단면 기반 SketchUp 3주 단독 모델링 &amp; 투시도 구도</span></div>
          </div>
          <div class="cv-row">
            <span class="cv-year">2023.07 / 2024.12</span>
            <div class="cv-desc"><strong>아파트 건설현장 (각 1개월 · 총 2개월)</strong><span>전기 업무 보조 — 도면이 1:1 시공·타 공종과 맞물려 구현되는 과정 체감</span></div>
          </div>
          <div class="cv-row">
            <span class="cv-year">2020 — 2028</span>
            <div class="cv-desc"><strong>공주대학교 건축학과 (5년제 · 5학년 재학)</strong><span>NOLBO &amp; TOPOI 건축 동아리 · CALL OF THE SEA / eVolo 공모전 참여</span></div>
          </div>
        </div>

        <div class="cv-col">
          <div class="datum-label">TOOLS &amp; 5-YEAR ROADMAP</div>
          <div class="spec-row"><span class="spec-k">DESIGN TOOLS</span><span class="spec-v">SketchUp · AutoCAD · Rhino · Enscape / V-Ray · Photoshop · Illustrator · InDesign</span></div>
          <div class="spec-row"><span class="spec-k">PHYSICAL MODEL</span><span class="spec-v">열선 스티로폼 모형 · 1/500 매스 스터디 · 1/50 벽체 모형 · 인테리어 현장 보수</span></div>
          <div style="margin-top:20px">
            <div class="datum-label">5-YEAR LICENSE PLAN</div>
            <div class="roadmap-strip">
              <span>01 건축기사</span><span class="arrow">→</span><span>02 TOEFL</span><span class="arrow">→</span><span>03 건축사 (KIRA)</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* =========================================================
     DEPTH 2: EXPERIENCE CASE DETAIL (#/experience/EXP-01)
  ========================================================= */
  function renderExperienceDetail(code) {
    setActiveNav("experience");
    const idx = DATA.experiences.findIndex((e) => e.code === code);
    const safeIdx = idx >= 0 ? idx : 0;
    const ex = DATA.experiences[safeIdx];
    const prev = DATA.experiences[(safeIdx - 1 + DATA.experiences.length) % DATA.experiences.length];
    const next = DATA.experiences[(safeIdx + 1) % DATA.experiences.length];

    appEl.innerHTML = `
      <div class="subpage-bar">
        <div class="breadcrumb">
          <a href="#/">MINATELIER</a> <span>/</span>
          <a href="#/experience">03 EXPERIENCE</a> <span>/</span>
          <span class="bc-cur">${ex.code} · ${ex.office}</span>
        </div>
        <a href="#/experience" class="swiss-btn">← BACK TO EXPERIENCE</a>
      </div>

      <article class="reader-shell">
        <div>
          <div class="datum-label">${ex.code} / ${ex.step} · ${ex.period}</div>
          <h1>${ex.office}</h1>
          <p style="margin:6px 0 0;font-weight:600;color:var(--ink-muted)">${ex.role}</p>
        </div>

        <blockquote class="pull-quote">${ex.result}</blockquote>

        <div class="essay-text">
          ${ex.story.map((p) => `<p>${p}</p>`).join("")}
        </div>
      </article>

      <div class="related-strip">
        <span class="datum-label" style="margin:0">CONNECTED WORKS &amp; ARCHIVE</span>
        <div class="related-links">
          ${ex.related.map((r) => `<a href="${r.href}" class="rel-pill">${r.label} →</a>`).join("")}
        </div>
      </div>

      <div class="pager-bar">
        <a href="#/experience/${prev.code}" class="pager-link">
          <span>← PREV (${prev.code})</span>
          <span class="pager-sub">${prev.office}</span>
        </a>
        <a href="#/experience" class="pager-center">ALL EXPERIENCE</a>
        <a href="#/experience/${next.code}" class="pager-link right">
          <span>NEXT (${next.code}) →</span>
          <span class="pager-sub">${next.office}</span>
        </a>
      </div>
    `;
  }

  /* =========================================================
     DEPTH 1: EXTRAWORK (#/extrawork)
  ========================================================= */
  function renderExtraworkList() {
    setActiveNav("extrawork");
    appEl.innerHTML = `
      <div class="subpage-bar">
        <div class="breadcrumb">
          <a href="#/">MINATELIER</a> <span>/</span> <span class="bc-cur">04 EXTRAWORK</span>
        </div>
        <a href="#/contact" class="swiss-btn swiss-btn-dark">CONTACT →</a>
      </div>

      <div class="subpage-head">
        <div>
          <div class="datum-label">04 / EXTRAWORK — Competition · Drawing · Physical Study · Research</div>
          <h1>EXTRAWORK &amp; ARCHIVE [04]</h1>
          <p class="subpage-desc">
            포트폴리오 목차의 Extra Works(공모전 · 드로잉/이론 · 모형 스터디 · 동아리/졸업전시 리서치)를 작품 및 실무 이력과 유기적으로 연결했습니다.
          </p>
        </div>
      </div>

      <div class="extra-grid">
        ${DATA.extraworks
          .map(
            (ex) => `
          <a href="#/extrawork/${ex.code}" class="extra-card">
            <div class="j-top">
              <span class="j-code">${ex.code} / ${ex.tag}</span>
              <span class="link-badge">${ex.linkTag}</span>
            </div>
            <h3>${ex.title}</h3>
            <p>${ex.excerpt}</p>
            <div class="j-keywords">
              ${ex.keywords.map((k) => `<span class="j-chip">${k}</span>`).join("")}
            </div>
            <div class="j-read">ENTER ARCHIVE →</div>
          </a>
        `
          )
          .join("")}
      </div>
    `;
  }

  /* =========================================================
     DEPTH 2: EXTRAWORK DETAIL (#/extrawork/EX-01)
  ========================================================= */
  function renderExtraworkDetail(code) {
    setActiveNav("extrawork");
    const idx = DATA.extraworks.findIndex((e) => e.code === code);
    const safeIdx = idx >= 0 ? idx : 0;
    const ex = DATA.extraworks[safeIdx];
    const prev = DATA.extraworks[(safeIdx - 1 + DATA.extraworks.length) % DATA.extraworks.length];
    const next = DATA.extraworks[(safeIdx + 1) % DATA.extraworks.length];

    appEl.innerHTML = `
      <div class="subpage-bar">
        <div class="breadcrumb">
          <a href="#/">MINATELIER</a> <span>/</span>
          <a href="#/extrawork">04 EXTRAWORK</a> <span>/</span>
          <span class="bc-cur">${ex.code}</span>
        </div>
        <a href="#/extrawork" class="swiss-btn">← BACK TO EXTRAWORK</a>
      </div>

      <article class="reader-shell">
        <div>
          <div class="datum-label">${ex.code} / ${ex.tag} · ${ex.date}</div>
          <h1>${ex.title}</h1>
          <div class="j-keywords" style="margin-top:12px">
            <span class="link-badge">${ex.linkTag}</span>
            ${ex.keywords.map((k) => `<span class="j-chip">${k}</span>`).join("")}
          </div>
        </div>

        ${
          ex.image
            ? `<div class="plate-box contain" data-zoom-src="${ex.image}" data-zoom-cap="${ex.title}">
                 <img src="${ex.image}" alt="${ex.title}" />
                 <div class="plate-bar"><span>${ex.title}</span><span>FULLSCREEN ↗</span></div>
               </div>`
            : ""
        }

        <blockquote class="pull-quote">${ex.quote}</blockquote>

        ${ex.sections
          .map(
            (s) => `
          <div class="reader-section">
            <h3>${s.heading}</h3>
            <p>${s.body}</p>
          </div>
        `
          )
          .join("")}
      </article>

      <div class="related-strip">
        <span class="datum-label" style="margin:0">CONNECTED PAGES</span>
        <div class="related-links">
          ${ex.related.map((r) => `<a href="${r.href}" class="rel-pill">${r.label} →</a>`).join("")}
        </div>
      </div>

      <div class="pager-bar">
        <a href="#/extrawork/${prev.code}" class="pager-link">
          <span>← PREV (${prev.code})</span>
          <span class="pager-sub">${prev.title}</span>
        </a>
        <a href="#/extrawork" class="pager-center">ALL EXTRAWORK</a>
        <a href="#/extrawork/${next.code}" class="pager-link right">
          <span>NEXT (${next.code}) →</span>
          <span class="pager-sub">${next.title}</span>
        </a>
      </div>
    `;

    bindZoomables();
  }

  /* =========================================================
     DEPTH 1: CONTACT (#/contact)
  ========================================================= */
  function renderContact() {
    setActiveNav("contact");
    appEl.innerHTML = `
      <section class="contact-page">
        <div class="contact-left">
          <div>
            <div class="datum-label" style="color:#8b8b82">05 / CONTACT</div>
            <h1 class="contact-big">MINATELIER</h1>
            <p style="color:#b5b5ad;max-width:460px;font-size:15px">
              KIM SEON MIN · Architectural Portfolio (Design in 2023–2027).<br />
              도면과 모형, 3D로 팀의 설계 시간을 줄이고 공간의 본질을 구현하는 설계자로 합류하겠습니다.
            </p>
          </div>
          <div>
            <a href="#/" class="swiss-btn" style="background:transparent;color:#fff;border-color:#555">← RETURN TO LOBBY</a>
          </div>
        </div>

        <div class="contact-right">
          <div>
            <div class="datum-label" style="color:#8b8b82">DIRECT INFORMATION</div>
            <ul class="contact-list">
              <li><span class="c-k">NAME</span><span>김선민 (KIM SEON MIN)</span></li>
              <li><span class="c-k">SCHOOL</span><span>공주대학교 건축학과 5학년</span></li>
              <li><span class="c-k">EMAIL</span><button type="button" class="c-copy" id="copyEmailBtn">arckismk@naver.com [COPY]</button></li>
              <li><span class="c-k">LOCATION</span><span>Seoul / Gongju, South Korea</span></li>
            </ul>
          </div>

          <div style="font-family:var(--font-mono);font-size:11px;color:#8b8b82">
            01 ABOUT · 02 WORKS (3-SPREAD FRAMEWORK) · 03 EXPERIENCE · 04 EXTRAWORK<br />
            © 2026 MINATELIER. All rights reserved.
          </div>
        </div>
      </section>
    `;

    document.getElementById("copyEmailBtn").addEventListener("click", () => {
      const email = "arckismk@naver.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => showToast("COPIED: arckismk@naver.com"));
      } else {
        showToast(email);
      }
    });
  }

  /* =========================================================
     ROUTER
  ========================================================= */
  function route() {
    const { section, id } = parseRoute();
    window.scrollTo({ top: 0, behavior: "instant" });

    if (section === "about") renderAbout();
    else if (section === "works") id ? renderWorkDetail(id) : renderWorksList();
    else if (section === "experience") id ? renderExperienceDetail(id) : renderExperienceList();
    else if (section === "extrawork") id ? renderExtraworkDetail(id) : renderExtraworkList();
    else if (section === "contact") renderContact();
    else renderLobby();
  }

  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxStage").addEventListener("click", (e) => {
    if (e.target.id === "lightboxStage") closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  window.addEventListener("hashchange", route);
  updateClock();
  setInterval(updateClock, 1000);
  route();
})();
