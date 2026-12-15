(function () {
  const DATA = window.MINATELIER_DATA;

  let quoteIdx = 0;
  let activeCategory = "all";
  let activeView = "grid";
  let modalState = { type: null, index: 0 };

  // Architectural SVG Drawing Plates (SoA / Mass Studies editorial line drawings)
  function getArchitecturalSVG(type) {
    const common = `viewBox="0 0 640 480" xmlns="http://www.w3.org/2000/svg"`;
    switch (type) {
      case "school-diagram":
        return `
          <svg ${common}>
            <rect width="640" height="480" fill="#F2F2ED"/>
            <g stroke="#DCDCD4" stroke-width="1">
              <line x1="80" y1="0" x2="80" y2="480"/><line x1="160" y1="0" x2="160" y2="480"/>
              <line x1="240" y1="0" x2="240" y2="480"/><line x1="320" y1="0" x2="320" y2="480"/>
              <line x1="400" y1="0" x2="400" y2="480"/><line x1="480" y1="0" x2="480" y2="480"/>
              <line x1="560" y1="0" x2="560" y2="480"/>
              <line x1="0" y1="80" x2="640" y2="80"/><line x1="0" y1="160" x2="640" y2="160"/>
              <line x1="0" y1="240" x2="640" y2="240"/><line x1="0" y1="320" x2="640" y2="320"/>
              <line x1="0" y1="400" x2="640" y2="400"/>
            </g>
            <!-- 5 School Masses -->
            <g fill="#FFFFFF" stroke="#141413" stroke-width="1.6">
              <rect x="96" y="88" width="128" height="72"/>
              <rect x="256" y="76" width="144" height="68"/>
              <rect x="432" y="96" width="112" height="84"/>
              <rect x="112" y="296" width="160" height="76"/>
              <rect x="376" y="284" width="168" height="88"/>
            </g>
            <!-- Open Public Courtyard -->
            <rect x="224" y="176" width="192" height="96" fill="none" stroke="#141413" stroke-width="1" stroke-dasharray="4 4"/>
            <text x="320" y="228" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#141413">OPEN COURTYARD / COMMONNESS</text>
            <!-- Student Flow (Black) -->
            <path d="M 160 160 L 160 296 M 320 144 L 320 176 M 488 180 L 488 284" fill="none" stroke="#141413" stroke-width="1.5"/>
            <!-- Public Flow (Swiss Red) -->
            <path d="M 48 224 L 224 224 M 416 224 L 592 224" fill="none" stroke="#D9381E" stroke-width="2"/>
            <circle cx="224" cy="224" r="4" fill="#D9381E"/>
            <circle cx="416" cy="224" r="4" fill="#D9381E"/>
            <text x="60" y="212" font-family="IBM Plex Mono, monospace" font-size="10" fill="#D9381E">PUBLIC FLOW →</text>
            <text x="104" y="106" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#555">BLDG.01</text>
            <text x="264" y="94" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#555">BLDG.02</text>
            <text x="440" y="114" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#555">BLDG.03</text>
            <text x="120" y="314" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#555">BLDG.04</text>
            <text x="384" y="302" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#555">BLDG.05</text>
            <text x="32" y="452" font-family="IBM Plex Mono, monospace" font-size="10" fill="#777">DIAGRAM / SEPARATED STUDENT &amp; PUBLIC CIRCULATION · 5 UNITS</text>
          </svg>`;

      case "housing-diagram":
        return `
          <svg ${common}>
            <rect width="640" height="480" fill="#EFEFEA"/>
            <!-- Isometric Housing Cluster -->
            <g stroke="#141413" stroke-width="1.4" fill="#FFFFFF">
              <polygon points="140,260 220,214 300,260 220,306"/>
              <polygon points="140,260 220,306 220,166 140,120" fill="#F8F8F4"/>
              <polygon points="220,306 300,260 300,120 220,166" fill="#E6E6DF"/>
              <polygon points="140,120 220,74 300,120 220,166" fill="#FFFFFF"/>

              <polygon points="320,290 420,232 520,290 420,348"/>
              <polygon points="320,290 420,348 420,192 320,134" fill="#F8F8F4"/>
              <polygon points="420,348 520,290 520,134 420,192" fill="#E6E6DF"/>
              <polygon points="320,134 420,76 520,134 420,192" fill="#FFFFFF"/>
            </g>
            <!-- Floor Plates Lines -->
            <g stroke="#8A8A82" stroke-width="0.9">
              <line x1="140" y1="155" x2="220" y2="201"/><line x1="140" y1="190" x2="220" y2="236"/>
              <line x1="140" y1="225" x2="220" y2="271"/>
              <line x1="320" y1="173" x2="420" y2="231"/><line x1="320" y1="212" x2="420" y2="270"/>
              <line x1="320" y1="251" x2="420" y2="309"/>
            </g>
            <!-- Red datum connector -->
            <line x1="220" y1="306" x2="420" y2="348" stroke="#D9381E" stroke-width="1.6" stroke-dasharray="5 4"/>
            <circle cx="320" cy="327" r="4.5" fill="#D9381E"/>
            <text x="32" y="452" font-family="IBM Plex Mono, monospace" font-size="10" fill="#666">AXONOMETRIC STUDY / COLLECTIVE HOUSING MASS &amp; COURTYARD DATUM</text>
          </svg>`;

      case "site-diagram":
        return `
          <svg ${common}>
            <rect width="640" height="480" fill="#181817"/>
            <g stroke="#2F2F2C" stroke-width="1">
              <line x1="0" y1="120" x2="640" y2="120"/><line x1="0" y1="240" x2="640" y2="240"/>
              <line x1="0" y1="360" x2="640" y2="360"/>
              <line x1="160" y1="0" x2="160" y2="480"/><line x1="320" y1="0" x2="320" y2="480"/>
              <line x1="480" y1="0" x2="480" y2="480"/>
            </g>
            <!-- Structural Columns -->
            <g fill="none" stroke="#F0F0EB" stroke-width="1.6">
              <rect x="148" y="108" width="24" height="24"/>
              <rect x="308" y="108" width="24" height="24"/>
              <rect x="468" y="108" width="24" height="24"/>
              <rect x="148" y="348" width="24" height="24"/>
              <rect x="308" y="348" width="24" height="24"/>
              <rect x="468" y="348" width="24" height="24"/>
            </g>
            <!-- Electrical Conduit / Service Lines in Red -->
            <path d="M 160 120 L 240 120 L 240 240 L 400 240 L 400 360 L 480 360" fill="none" stroke="#D9381E" stroke-width="2"/>
            <circle cx="240" cy="240" r="5" fill="#D9381E"/>
            <circle cx="400" cy="240" r="5" fill="#D9381E"/>
            <text x="160" y="92" font-family="IBM Plex Mono, monospace" font-size="10" fill="#A0A098">GRID X1</text>
            <text x="320" y="92" font-family="IBM Plex Mono, monospace" font-size="10" fill="#A0A098">GRID X2</text>
            <text x="480" y="92" font-family="IBM Plex Mono, monospace" font-size="10" fill="#A0A098">GRID X3</text>
            <text x="252" y="232" font-family="IBM Plex Mono, monospace" font-size="10" fill="#D9381E">CONDUIT / MEP NODE</text>
            <text x="32" y="452" font-family="IBM Plex Mono, monospace" font-size="10" fill="#9A9A92">TECTONIC OVERLAY / DRAWING TO 1:1 CONSTRUCTION SITE REALIZATION</text>
          </svg>`;

      case "street-diagram":
      default:
        return `
          <svg ${common}>
            <rect width="640" height="480" fill="#F4F4EF"/>
            <!-- Section Cut: Outside - Threshold - Inside - Courtyard -->
            <line x1="40" y1="340" x2="600" y2="340" stroke="#141413" stroke-width="2.2"/>
            <!-- Building Section Envelope -->
            <path d="M 150 340 L 150 160 L 280 160 L 280 260 L 380 260 L 380 130 L 520 130 L 520 340" fill="none" stroke="#141413" stroke-width="2"/>
            <!-- Room Divisions -->
            <line x1="150" y1="250" x2="280" y2="250" stroke="#141413" stroke-width="1.2"/>
            <line x1="380" y1="220" x2="520" y2="220" stroke="#141413" stroke-width="1.2"/>
            <!-- Street penetrating through courtyard -->
            <path d="M 52 326 L 260 326 L 310 296 L 390 296 L 560 326" fill="none" stroke="#D9381E" stroke-width="2"/>
            <polygon points="560,326 548,320 550,331" fill="#D9381E"/>
            <!-- Labels -->
            <text x="72" y="314" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#D9381E">OUTSIDE</text>
            <text x="296" y="244" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#141413">THRESHOLD / COURT</text>
            <text x="424" y="182" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#141413">ROOM (방)</text>
            <text x="190" y="210" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#141413">ROOM (방)</text>
            <text x="32" y="452" font-family="IBM Plex Mono, monospace" font-size="10" fill="#666">SECTION STUDY / A STREET WANTS TO BE A BUILDING (INSIDE · BETWEEN · OUTSIDE)</text>
          </svg>`;
    }
  }

  function renderPlateHTML(work) {
    if (work.image) {
      return `<img src="${work.image}" alt="${work.title}" loading="lazy" onerror="this.outerHTML = window.__fallbackSVG('${work.svgType}')" />`;
    }
    return getArchitecturalSVG(work.svgType);
  }

  window.__fallbackSVG = getArchitecturalSVG;

  // Live Seoul KST Clock
  function updateClock() {
    const el = document.getElementById("seoulClock");
    if (!el) return;
    try {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Seoul",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);
      el.textContent = `SEOUL ${fmt} KST`;
    } catch {
      el.textContent = "SEOUL KST";
    }
  }

  // Masthead Quote Cycle
  function renderQuote() {
    const q = DATA.quotes[quoteIdx];
    document.getElementById("mastheadQuote").textContent = q.text;
    document.getElementById("mastheadQuoteSrc").textContent = q.source;
  }

  // Filtered Works
  function getFilteredWorks() {
    if (activeCategory === "all") return DATA.works;
    return DATA.works.filter((w) => w.category === activeCategory);
  }

  function renderWorks() {
    const list = getFilteredWorks();
    const gridEl = document.getElementById("worksGrid");
    const indexWrap = document.getElementById("worksIndex");
    const indexBody = document.getElementById("worksIndexBody");

    gridEl.innerHTML = list
      .map((w) => {
        const realIdx = DATA.works.findIndex((x) => x.code === w.code);
        return `
          <article class="work-card" data-work-idx="${realIdx}" tabindex="0" role="button" aria-label="${w.title} 상세 보기">
            <div class="work-plate">
              ${renderPlateHTML(w)}
              <span class="plate-tag">${w.typology}</span>
              <span class="plate-scale">${w.scale}</span>
            </div>
            <div class="work-meta">
              <div class="work-meta-top">
                <span class="work-code">${w.code}</span>
                <span>${w.period}</span>
              </div>
              <h3 class="work-title">${w.title}</h3>
              <div class="work-title-en">${w.titleEn}</div>
              <p class="work-summary">${w.summary}</p>
              <div class="work-foot">
                <span>${w.office}</span>
                <span>VIEW MONOGRAPH →</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    indexBody.innerHTML = list
      .map((w) => {
        const realIdx = DATA.works.findIndex((x) => x.code === w.code);
        return `
          <tr data-work-idx="${realIdx}" tabindex="0">
            <td class="idx-code">${w.code}</td>
            <td class="idx-mono">${w.year}</td>
            <td><strong>${w.title}</strong></td>
            <td class="idx-mono">${w.typology}</td>
            <td>${w.office}</td>
            <td class="idx-mono">${w.location}</td>
            <td>${w.role}</td>
          </tr>
        `;
      })
      .join("");

    if (activeView === "grid") {
      gridEl.classList.remove("hidden");
      indexWrap.classList.add("hidden");
    } else {
      gridEl.classList.add("hidden");
      indexWrap.classList.remove("hidden");
    }

    document.querySelectorAll("[data-work-idx]").forEach((el) => {
      const open = () => openModal("work", Number(el.dataset.workIdx));
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderJournals() {
    const grid = document.getElementById("journalGrid");
    grid.innerHTML = DATA.journals
      .map(
        (j, idx) => `
          <article class="journal-card" data-journal-idx="${idx}" tabindex="0" role="button" aria-label="${j.title} 읽기">
            <div class="j-top">
              <span class="j-code">${j.code} / ${j.tag}</span>
              <span>${j.date}</span>
            </div>
            <h3>${j.title}</h3>
            <p>${j.excerpt}</p>
            <div class="j-keywords">
              ${j.keywords.map((k) => `<span class="j-chip">${k}</span>`).join("")}
            </div>
            <div class="j-read">READ FULL NOTE →</div>
          </article>
        `
      )
      .join("");

    grid.querySelectorAll("[data-journal-idx]").forEach((el) => {
      const open = () => openModal("journal", Number(el.dataset.journalIdx));
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openModal(type, index) {
    modalState = { type, index };
    const backdrop = document.getElementById("detailModal");
    const codeEl = document.getElementById("modalCode");
    const bodyEl = document.getElementById("modalBody");

    if (type === "work") {
      const w = DATA.works[index];
      codeEl.textContent = `${w.code} / ${w.typology} · ${w.period}`;
      bodyEl.innerHTML = `
        <div>
          <h2 class="modal-title" id="modalTitle">${w.title}</h2>
          <div class="modal-subtitle">${w.titleEn}</div>
        </div>
        <div class="modal-plate">${renderPlateHTML(w)}</div>
        <div class="modal-spec-grid">
          <div class="modal-spec-cell"><span class="modal-spec-k">ORGANIZATION / CONTEXT</span>${w.office}</div>
          <div class="modal-spec-cell"><span class="modal-spec-k">LOCATION</span>${w.location}</div>
          <div class="modal-spec-cell"><span class="modal-spec-k">PERIOD</span>${w.period}</div>
          <div class="modal-spec-cell"><span class="modal-spec-k">ROLE &amp; OUTPUT</span>${w.role}</div>
        </div>
        <blockquote class="modal-quote">“${w.insight}”</blockquote>
        <div class="modal-essay">
          ${w.paragraphs.map((p) => `<p>${p}</p>`).join("")}
        </div>
        <div>
          <div class="datum-label">KEY DELIVERABLES &amp; NOTES</div>
          <ul class="modal-list">${w.deliverables.map((d) => `<li>${d}</li>`).join("")}</ul>
        </div>
      `;
    } else {
      const j = DATA.journals[index];
      codeEl.textContent = `${j.code} / ${j.tag} · ${j.date}`;
      bodyEl.innerHTML = `
        <div>
          <h2 class="modal-title" id="modalTitle">${j.title}</h2>
          <div class="j-keywords" style="margin-top:12px">
            ${j.keywords.map((k) => `<span class="j-chip">${k}</span>`).join("")}
          </div>
        </div>
        <blockquote class="modal-quote">${j.quote}</blockquote>
        <div class="modal-essay">
          ${j.sections
            .map(
              (s) => `
              <div style="margin-bottom:22px">
                <div class="datum-label" style="color:#111110;margin-bottom:6px">${s.heading}</div>
                <p>${s.body}</p>
              </div>
            `
            )
            .join("")}
        </div>
      `;
    }

    backdrop.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    bodyEl.scrollTop = 0;
  }

  function closeModal() {
    document.getElementById("detailModal").classList.add("hidden");
    document.body.style.overflow = "";
    modalState.type = null;
  }

  function stepModal(delta) {
    if (!modalState.type) return;
    const len = modalState.type === "work" ? DATA.works.length : DATA.journals.length;
    const nextIdx = (modalState.index + delta + len) % len;
    openModal(modalState.type, nextIdx);
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__studioToast);
    window.__studioToast = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function init() {
    document.getElementById("navWorksCount").textContent = `[0${DATA.works.length}]`;
    document.getElementById("navJournalCount").textContent = `[0${DATA.journals.length}]`;

    updateClock();
    setInterval(updateClock, 1000);
    renderQuote();
    renderWorks();
    renderJournals();

    document.getElementById("nextQuoteBtn").addEventListener("click", () => {
      quoteIdx = (quoteIdx + 1) % DATA.quotes.length;
      renderQuote();
    });

    document.querySelectorAll("#worksFilterBar .strip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        document.querySelectorAll("#worksFilterBar .strip-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderWorks();
      });
    });

    document.querySelectorAll(".view-switch .view-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeView = btn.dataset.view;
        document.querySelectorAll(".view-switch .view-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderWorks();
      });
    });

    document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
    document.getElementById("modalPrevBtn").addEventListener("click", () => stepModal(-1));
    document.getElementById("modalNextBtn").addEventListener("click", () => stepModal(1));
    document.getElementById("detailModal").addEventListener("click", (e) => {
      if (e.target.id === "detailModal") closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (!modalState.type) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") stepModal(-1);
      if (e.key === "ArrowRight") stepModal(1);
    });

    document.getElementById("copyEmailBtn").addEventListener("click", () => {
      const email = "arckismk@naver.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => showToast("COPIED: arckismk@naver.com"));
      } else {
        showToast(email);
      }
    });
  }

  init();
})();
