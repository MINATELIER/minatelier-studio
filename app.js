(function () {
  const DATA = window.MINATELIER_DATA;
  const appEl = document.getElementById("appView");

  let lobbyFeaturedIdx = 0;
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
            <div class="datum-label">ARCHITECTURAL PORTFOLIO · KIM SUNMIN</div>
            <h1 class="lobby-title">CONCEPT IS<br />THE ACT OF<br />REALIZATION.</h1>
            <p class="lobby-lead">
              공주대학교 건축학과 5학년 김선민의 건축 아카이브 <strong>MINATELIER</strong>.<br />
              아래 4개의 메뉴를 통해 건축관, 작품, 실무 성장기, 리서치 안으로 들어가 보세요.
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

            <a href="#/works" class="portal-row" data-preview="0">
              <span class="portal-num">02</span>
              <div class="portal-main">
                <strong>WORKS [04]</strong>
                <span>포트폴리오 작품 결과물 — 천안역 · 신부동 · 토로시아제 · 옥인동 STAY</span>
              </div>
              <span class="portal-arrow">ENTER →</span>
            </a>

            <a href="#/experience" class="portal-row" data-preview="1">
              <span class="portal-num">03</span>
              <div class="portal-main">
                <strong>EXPERIENCE [CV]</strong>
                <span>이력서 &amp; 성장 서사 — 리가온 → 해안 고양창릉 S16 → 세종 EUNA → 현장</span>
              </div>
              <span class="portal-arrow">ENTER →</span>
            </a>

            <a href="#/extrawork" class="portal-row" data-preview="2">
              <span class="portal-num">04</span>
              <div class="portal-main">
                <strong>EXTRAWORK [04]</strong>
                <span>작품 밖의 건축적 태도 — 루이스 칸 노트 · 크리틱 로그 · 동아리 · 2027 도서관</span>
              </div>
              <span class="portal-arrow">ENTER →</span>
            </a>
          </div>

          <div class="lobby-foot">
            <span>HAEAN · SEJONG EUNA · LIGAON · SITE</span>
            <a href="#/contact" style="color:var(--red);font-weight:600">CONTACT →</a>
          </div>
        </div>

        <div class="lobby-right">
          <a href="#/works/${feat.code}" class="lobby-stage" id="lobbyStageLink">
            <img id="lobbyStageImg" src="${feat.plates[0].src}" alt="${feat.title}" />
            <div class="lobby-stage-bar">
              <div>
                <span class="lobby-stage-code" id="lobbyStageCode">${feat.code} / ${feat.typology} · ${feat.year}</span>
                <span class="lobby-stage-title" id="lobbyStageTitle">${feat.title}</span>
              </div>
              <span class="lobby-stage-cta">OPEN PROJECT →</span>
            </div>
          </a>

          <div class="lobby-switcher" id="lobbySwitcher">
            ${DATA.works
              .map(
                (w, i) => `
              <button type="button" class="lobby-sw-btn ${i === lobbyFeaturedIdx ? "active" : ""}" data-lidx="${i}">
                <span>${w.code} · ${w.year}</span>
                <strong>${w.title.split("—")[0].trim()}</strong>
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
      document.getElementById("lobbyStageImg").src = w.plates[0].src;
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

      <div class="about-spread">
        <div class="about-col-left">
          <div class="datum-label">ARCHITECTURAL STATEMENT</div>
          <h2>“같은 바람으로 모이는 장소를,<br />도면과 모형으로 구현해 설득하는 건축”</h2>
          <p>
            건축은 사람마다 경험하는 방식이 달라도 <strong>같은 것을 바라는 이들이 한 장소에 모이게 하는 일</strong>이라고 생각합니다.
            시설(Facility)은 그 공통된 바람(Desire)을 담는 그릇이며, 설계자는 그 바람을 대지분석·모형·도면·3D로 눈에 보이게 구현해 설득하는 사람입니다.
          </p>
          <p>
            저는 <strong>광주 리가온건축</strong>에서 드론 사진과 평단면만으로 3주간 단독 정밀 모델링을 하며 정확한 기초 작업의 힘을 배웠고,
            <strong>서울 해안건축</strong>에서 고양창릉 S16블록 공동주택 공모에 참여하며 빠른 구현과 피드백으로 협업하는 태도를 익혔습니다.
            현재는 <strong>세종 EUNA</strong>에서 1/500·1/50 모형과 직접 손으로 만지는 인테리어 보수를 병행하며, 컨셉을 단어가 아닌 구현의 흔적으로 남기는 훈련을 이어가고 있습니다.
          </p>
          <div style="margin-top:24px;display:flex;gap:10px;flex-wrap:wrap">
            <a href="#/works" class="swiss-btn swiss-btn-dark">작품 결과물 보기 (WORKS) →</a>
            <a href="#/experience" class="swiss-btn">실무 성장기 보기 (EXPERIENCE) →</a>
            <a href="#/extrawork/EX-01" class="swiss-btn">루이스 칸 이론 노트 읽기 →</a>
          </div>
        </div>

        <div class="about-col-right">
          <div>
            <div class="datum-label">PROFILE SNAPSHOT</div>
            <div class="spec-row"><span class="spec-k">NAME</span><span class="spec-v">김선민 (Kim Sunmin) · 건축설계</span></div>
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
          <h3>FAST FEEDBACK LOOP</h3>
          <p>머릿속 고민에 머무르지 않고 모형과 다이어그램으로 가장 먼저 눈에 보이게 만들어 피드백으로 발전시키는 태도.</p>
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
        const lead = w.plates[0];
        const fitCls = lead.fitTop ? "fit-top" : "";
        const badge = w.plates.length > 1 ? `${w.plates.length} PLATES` : "FULL PANEL";
        return `
          <a href="#/works/${w.code}" class="work-card">
            <div class="work-plate">
              <img src="${lead.src}" alt="${w.title}" class="${fitCls}" loading="lazy" />
              <span class="plate-tag">${w.typology}</span>
              <span class="plate-count">${badge}</span>
            </div>
            <div class="work-meta">
              <div class="work-meta-top">
                <span class="work-code">${w.code}</span>
                <span>${w.period} · ${w.site}</span>
              </div>
              <h2 class="work-title">${w.title}</h2>
              <div class="work-title-en">${w.titleEn}</div>
              <p class="work-summary">${w.summary}</p>
              <div class="work-foot">
                <span>${w.scale}</span>
                <span>ENTER MONOGRAPH →</span>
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
            <tr><th>NO.</th><th>YEAR</th><th>PROJECT TITLE</th><th>TYPOLOGY</th><th>SITE</th><th>PLATES</th><th>ROLE</th></tr>
          </thead>
          <tbody>
            ${filtered
              .map(
                (w) => `
              <tr onclick="window.location.hash='#/works/${w.code}'">
                <td class="idx-code">${w.code}</td>
                <td class="idx-mono">${w.year}</td>
                <td><strong>${w.title}</strong></td>
                <td class="idx-mono">${w.typology}</td>
                <td>${w.site}</td>
                <td class="idx-mono">${w.plates.length} PLATES</td>
                <td>${w.role}</td>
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
          <a href="#/">MINATELIER</a> <span>/</span> <span class="bc-cur">02 WORKS</span>
        </div>
        <div class="controls-row">
          <div class="segmented" id="worksFilterGroup">
            ${[
              ["all", "ALL"],
              ["urban", "URBAN"],
              ["cultural", "CULTURAL"],
              ["competition", "COMPETITION"],
              ["housing", "HOUSING"],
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

      <div class="subpage-head">
        <div>
          <div class="datum-label">02 / WORKS — 포트폴리오 작품 결과물</div>
          <h1>SELECTED WORKS [0${filtered.length}]</h1>
          <p class="subpage-desc">각 작품을 클릭하면 전용 모노그래프 페이지로 들어가 멀티 플레이트·단면·도면 확대와 설계 설명을 볼 수 있습니다.</p>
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
     DEPTH 2: FULL WORK MONOGRAPH PAGE (#/works/W-01)
  ========================================================= */
  function renderWorkDetail(code) {
    setActiveNav("works");
    const idx = DATA.works.findIndex((w) => w.code === code);
    const w = DATA.works[idx >= 0 ? idx : 0];
    const safeIdx = idx >= 0 ? idx : 0;
    const prev = DATA.works[(safeIdx - 1 + DATA.works.length) % DATA.works.length];
    const next = DATA.works[(safeIdx + 1) % DATA.works.length];
    let plateIdx = 0;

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
          <div class="datum-label">${w.code} / ${w.typology} · ${w.period}</div>
          <h1>${w.title}</h1>
          <p class="subpage-desc" style="font-family:var(--font-display)">${w.titleEn}</p>
        </div>
      </div>

      <div class="mono-hero" id="monoHero"></div>

      <div class="mono-content">
        <aside class="mono-specs">
          <div class="datum-label">PROJECT SPECIFICATION</div>
          <div class="spec-row"><span class="spec-k">INDEX CODE</span><span class="spec-v">${w.code}</span></div>
          <div class="spec-row"><span class="spec-k">TYPOLOGY</span><span class="spec-v">${w.typology}</span></div>
          <div class="spec-row"><span class="spec-k">SITE</span><span class="spec-v">${w.site}</span></div>
          <div class="spec-row"><span class="spec-k">PERIOD</span><span class="spec-v">${w.period}</span></div>
          <div class="spec-row"><span class="spec-k">SCALE / FOCUS</span><span class="spec-v">${w.scale}</span></div>
          <div class="spec-row"><span class="spec-k">ROLE</span><span class="spec-v">${w.role}</span></div>
        </aside>

        <div class="mono-body">
          <blockquote class="pull-quote">“${w.insight}”</blockquote>
          <div class="essay-text">
            ${w.paragraphs.map((p) => `<p>${p}</p>`).join("")}
          </div>
          <div>
            <div class="datum-label">KEY DELIVERABLES</div>
            <ul class="essay-list">${w.deliverables.map((d) => `<li>${d}</li>`).join("")}</ul>
          </div>
        </div>
      </div>

      <div class="related-strip">
        <span class="datum-label" style="margin:0">CONNECTED EXPERIENCE &amp; NOTES</span>
        <div class="related-links">
          ${w.related.map((r) => `<a href="${r.href}" class="rel-pill">${r.label} →</a>`).join("")}
        </div>
      </div>

      <div class="pager-bar">
        <a href="#/works/${prev.code}" class="pager-link">
          <span>← PREV WORK (${prev.code})</span>
          <span class="pager-sub">${prev.title}</span>
        </a>
        <a href="#/works" class="pager-center">ALL WORKS</a>
        <a href="#/works/${next.code}" class="pager-link right">
          <span>NEXT WORK (${next.code}) →</span>
          <span class="pager-sub">${next.title}</span>
        </a>
      </div>
    `;

    function drawPlate(pIdx) {
      plateIdx = pIdx;
      const p = w.plates[pIdx];
      const hero = document.getElementById("monoHero");
      hero.innerHTML = `
        <div class="mono-stage ${p.containDefault ? "is-contain" : ""}" id="monoStage" title="클릭하여 원본 해상도 확대">
          <img src="${p.src}" alt="${p.caption}" />
        </div>
        <div class="mono-plate-bar">
          <span class="plate-caption">${p.caption} · 클릭 시 전체화면 확대</span>
          <div class="plate-thumbs">
            ${w.plates
              .map((_, i) => `<button type="button" class="plate-thumb-btn ${i === pIdx ? "active" : ""}" data-pi="${i}">PLATE 0${i + 1}</button>`)
              .join("")}
            <button type="button" class="plate-thumb-btn" id="openZoomBtn">FULLSCREEN ↗</button>
          </div>
        </div>
      `;
      document.getElementById("monoStage").addEventListener("click", () => openLightbox(p.src, p.caption));
      document.getElementById("openZoomBtn").addEventListener("click", () => openLightbox(p.src, p.caption));
      hero.querySelectorAll("[data-pi]").forEach((b) => b.addEventListener("click", () => drawPlate(Number(b.dataset.pi))));
    }

    drawPlate(0);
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
          <div class="spec-row"><span class="spec-k">PHYSICAL</span><span class="spec-v">열선 스티로폼 모형 · 1/500 매스 스터디 · 1/50 벽체 모형 · 인테리어 현장 보수</span></div>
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
          <div class="datum-label">04 / EXTRAWORK — 작품 밖의 건축적 태도와 리서치</div>
          <h1>EXTRAWORK &amp; ARCHIVE [04]</h1>
          <p class="subpage-desc">
            작품 결과물과 실무 이력 사이를 잇는 이론 연구, 크리틱 기록, 동아리·공모전 회고, 그리고 2027 졸업전시 리서치 아카이브입니다.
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
            <div class="j-read">ENTER ARCHIVE NOTE →</div>
          </a>
        `
          )
          .join("")}
      </div>
    `;
  }

  /* =========================================================
     DEPTH 2: EXTRAWORK READER (#/extrawork/EX-01)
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
          <span>← PREV NOTE (${prev.code})</span>
          <span class="pager-sub">${prev.title}</span>
        </a>
        <a href="#/extrawork" class="pager-center">ALL EXTRAWORK</a>
        <a href="#/extrawork/${next.code}" class="pager-link right">
          <span>NEXT NOTE (${next.code}) →</span>
          <span class="pager-sub">${next.title}</span>
        </a>
      </div>
    `;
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
              건축설계 신입 채용 및 포트폴리오·프로젝트 협업 문의.<br />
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
              <li><span class="c-k">NAME</span><span>김선민 (Kim Sunmin)</span></li>
              <li><span class="c-k">SCHOOL</span><span>공주대학교 건축학과 5학년</span></li>
              <li><span class="c-k">EMAIL</span><button type="button" class="c-copy" id="copyEmailBtn">arckismk@naver.com [COPY]</button></li>
              <li><span class="c-k">LOCATION</span><span>Seoul / Gongju, South Korea</span></li>
            </ul>
          </div>

          <div style="font-family:var(--font-mono);font-size:11px;color:#8b8b82">
            01 ABOUT · 02 WORKS · 03 EXPERIENCE · 04 EXTRAWORK<br />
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
     ROUTER DISPATCH
  ========================================================= */
  function route() {
    const { section, id } = parseRoute();
    window.scrollTo({ top: 0, behavior: "instant" });

    if (section === "about") {
      renderAbout();
    } else if (section === "works") {
      id ? renderWorkDetail(id) : renderWorksList();
    } else if (section === "experience") {
      id ? renderExperienceDetail(id) : renderExperienceList();
    } else if (section === "extrawork") {
      id ? renderExtraworkDetail(id) : renderExtraworkList();
    } else if (section === "contact") {
      renderContact();
    } else {
      renderLobby();
    }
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
