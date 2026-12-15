(function () {
  const DATA = window.MINATELIER_DATA;

  let activeCategory = "all";
  let activeView = "grid";
  let modalState = { type: null, index: 0, plateIndex: 0 };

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
        const lead = w.plates[0];
        const fitCls = lead.fitTop ? "fit-top" : "";
        const plateBadge =
          w.plates.length > 1
            ? `<span class="plate-count">${w.plates.length} PLATES</span>`
            : `<span class="plate-count">FULL PANEL</span>`;
        return `
          <article class="work-card" data-work-idx="${realIdx}" tabindex="0" role="button" aria-label="${w.title} 상세 보기">
            <div class="work-plate">
              <img src="${lead.src}" alt="${w.title}" class="${fitCls}" loading="lazy" />
              <span class="plate-tag">${w.typology}</span>
              ${plateBadge}
            </div>
            <div class="work-meta">
              <div class="work-meta-top">
                <span class="work-code">${w.code}</span>
                <span>${w.period} · ${w.site}</span>
              </div>
              <h3 class="work-title">${w.title}</h3>
              <div class="work-title-en">${w.titleEn}</div>
              <p class="work-summary">${w.summary}</p>
              <div class="work-foot">
                <span>${w.scale}</span>
                <span>OPEN MONOGRAPH →</span>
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
            <td>${w.site}</td>
            <td class="idx-mono">${w.plates.length} PLATES</td>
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
      const open = () => openModal("work", Number(el.dataset.workIdx), 0);
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderExperiences() {
    const grid = document.getElementById("expGrid");
    grid.innerHTML = DATA.experiences
      .map(
        (ex, idx) => `
          <article class="exp-card" data-exp-idx="${idx}" tabindex="0" role="button" aria-label="${ex.office} 상세 스토리 보기">
            <div class="exp-top">
              <span class="exp-step">${ex.code}</span>
              <span>${ex.period}</span>
            </div>
            <span class="exp-theme">${ex.step}</span>
            <h3>${ex.office}</h3>
            <div class="exp-role">${ex.role}</div>
            <p class="exp-desc">${ex.summary}</p>
            <div class="exp-result">${ex.result}</div>
            <div class="exp-read">READ FULL STORY →</div>
          </article>
        `
      )
      .join("");

    grid.querySelectorAll("[data-exp-idx]").forEach((el) => {
      const open = () => openModal("exp", Number(el.dataset.expIdx), 0);
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderExtraworks() {
    const grid = document.getElementById("extraGrid");
    grid.innerHTML = DATA.extraworks
      .map(
        (ex, idx) => `
          <article class="extra-card" data-extra-idx="${idx}" tabindex="0" role="button" aria-label="${ex.title} 읽기">
            <div class="j-top">
              <span class="j-code">${ex.code} / ${ex.tag}</span>
              <span class="link-badge">${ex.linkTag}</span>
            </div>
            <h3>${ex.title}</h3>
            <p>${ex.excerpt}</p>
            <div class="j-keywords">
              ${ex.keywords.map((k) => `<span class="j-chip">${k}</span>`).join("")}
            </div>
            <div class="j-read">READ ARCHIVE NOTE →</div>
          </article>
        `
      )
      .join("");

    grid.querySelectorAll("[data-extra-idx]").forEach((el) => {
      const open = () => openModal("extra", Number(el.dataset.extraIdx), 0);
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderModalPlate(work, plateIndex) {
    const wrap = document.getElementById("modalPlateWrap");
    if (!wrap) return;
    const activePlate = work.plates[plateIndex] || work.plates[0];
    const containCls = activePlate.containDefault ? "is-contain" : "";
    const thumbBtns =
      work.plates.length > 1
        ? `<div class="plate-thumbs">
            ${work.plates
              .map(
                (_, i) =>
                  `<button type="button" class="plate-thumb-btn ${i === plateIndex ? "active" : ""}" data-pidx="${i}">PLATE 0${i + 1}</button>`
              )
              .join("")}
          </div>`
        : "";

    wrap.innerHTML = `
      <div class="modal-plate ${containCls}" id="modalPlateBox" title="클릭하여 도면/이미지 전체 확대 전환">
        <img src="${activePlate.src}" alt="${activePlate.caption}" />
      </div>
      <div class="modal-plate-bar">
        <span class="plate-caption">${activePlate.caption} (클릭: 확대/축소)</span>
        ${thumbBtns}
      </div>
    `;

    document.getElementById("modalPlateBox").addEventListener("click", function () {
      this.classList.toggle("is-contain");
    });

    wrap.querySelectorAll(".plate-thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        modalState.plateIndex = Number(btn.dataset.pidx);
        renderModalPlate(work, modalState.plateIndex);
      });
    });
  }

  function openModal(type, index, plateIndex) {
    modalState = { type, index, plateIndex: plateIndex || 0 };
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
        <div class="modal-plate-wrap" id="modalPlateWrap"></div>
        <div class="modal-spec-grid">
          <div class="modal-spec-cell"><span class="modal-spec-k">SITE</span>${w.site}</div>
          <div class="modal-spec-cell"><span class="modal-spec-k">PERIOD</span>${w.period}</div>
          <div class="modal-spec-cell"><span class="modal-spec-k">SCALE / TYPE</span>${w.scale}</div>
          <div class="modal-spec-cell"><span class="modal-spec-k">ROLE &amp; FOCUS</span>${w.role}</div>
        </div>
        <blockquote class="modal-quote">“${w.insight}”</blockquote>
        <div class="modal-essay">${w.paragraphs.map((p) => `<p>${p}</p>`).join("")}</div>
        <div>
          <div class="datum-label">KEY DELIVERABLES</div>
          <ul class="modal-list">${w.deliverables.map((d) => `<li>${d}</li>`).join("")}</ul>
        </div>
      `;
      renderModalPlate(w, modalState.plateIndex);
    } else if (type === "exp") {
      const ex = DATA.experiences[index];
      codeEl.textContent = `${ex.code} / ${ex.step} · ${ex.period}`;
      bodyEl.innerHTML = `
        <div>
          <h2 class="modal-title" id="modalTitle">${ex.office}</h2>
          <div class="modal-subtitle">${ex.role}</div>
        </div>
        <blockquote class="modal-quote">${ex.result}</blockquote>
        <div class="modal-essay">${ex.story.map((p) => `<p>${p}</p>`).join("")}</div>
      `;
    } else {
      const j = DATA.extraworks[index];
      codeEl.textContent = `${j.code} / ${j.tag} · ${j.date}`;
      bodyEl.innerHTML = `
        <div>
          <h2 class="modal-title" id="modalTitle">${j.title}</h2>
          <div class="j-keywords" style="margin-top:12px">
            <span class="link-badge">${j.linkTag}</span>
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
    const arr =
      modalState.type === "work"
        ? DATA.works
        : modalState.type === "exp"
          ? DATA.experiences
          : DATA.extraworks;
    const nextIdx = (modalState.index + delta + arr.length) % arr.length;
    openModal(modalState.type, nextIdx, 0);
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__studioToast);
    window.__studioToast = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function init() {
    updateClock();
    setInterval(updateClock, 1000);
    renderWorks();
    renderExperiences();
    renderExtraworks();

    const heroPlate = document.getElementById("heroFeaturePlate");
    if (heroPlate) {
      heroPlate.addEventListener("click", () => openModal("work", 0, 0));
      heroPlate.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal("work", 0, 0);
        }
      });
    }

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
