/* ==========================================================================
   PORTFOLIO INTERACTIVITY & KINETIC ENGINE
   GPU-Composited Motion · FLIP Filter Indicator · ScrollSpy · Spotlight Lab
   ========================================================================== */

(function () {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const projectsGrid = document.getElementById("projectsGrid");
  const filterBar = document.querySelector(".filter-bar");
  const filterIndicator = document.getElementById("filterIndicator");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cicModeToggle = document.getElementById("cicModeToggle");
  const cicBannerWrap = document.getElementById("cicBannerWrap");
  const printBtn = document.getElementById("printPortfolioBtn");
  const scrollBar = document.getElementById("scrollProgressBar");
  const siteHeader = document.querySelector(".site-header");
  const navLinks = document.querySelectorAll(".nav-link");
  const marqueeTrack = document.querySelector(".marquee__track");

  const modal = document.getElementById("projectModal");
  const modalCode = document.getElementById("modalCode");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;

  let activeFilter = "all";
  let modalCloseTimer = null;

  /* --------------------------------------------------------------------------
     0. IntersectionObserver for Staggered Kinetic Scroll Reveals
     -------------------------------------------------------------------------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  function observeRevealElements(root = document) {
    const els = root.querySelectorAll(".reveal-up:not(.is-visible)");
    els.forEach((el) => {
      if (prefersReducedMotion) {
        el.classList.add("is-visible");
      } else {
        revealObserver.observe(el);
      }
    });
  }

  /* --------------------------------------------------------------------------
     1. Render Project Rows (With Staggered Reveal & Plate Parallax)
     -------------------------------------------------------------------------- */
  function renderProjects(filter, isFilterSwitch = false) {
    const filtered = projects.filter((p) => {
      if (filter === "all") return true;
      return p.filters.includes(filter);
    });

    projectsGrid.innerHTML = filtered
      .map((p, idx) => {
        const staggerDelay = isFilterSwitch ? Math.min(idx * 0.055, 0.3) : Math.min(idx * 0.05, 0.2);
        return `
      <article class="project-row reveal-up" style="--stagger-delay: ${staggerDelay.toFixed(3)}s" data-project-id="${p.id}">
        <div class="project-row__num">${p.index}</div>

        <div class="project-row__info">
          <div class="project-row__meta">
            <span>${p.region}</span>
            <span class="meta-sep">/</span>
            <span>${p.sector}</span>
            ${p.contractNo ? `<span class="meta-sep">/</span><span>${p.contractNo}</span>` : ""}
          </div>

          <h3 class="project-row__title">${p.title}</h3>
          <p class="project-row__subtitle">${p.subtitle}</p>
          <p class="project-row__summary">${p.summary}</p>

          <div class="project-specs">
            <div class="spec-item">
              <span class="mono-label">ROLE</span>
              <span class="spec-item__val">${p.role}</span>
            </div>
            <div class="spec-item">
              <span class="mono-label">DURATION</span>
              <span class="spec-item__val">${p.duration}</span>
            </div>
            <div class="spec-item">
              <span class="mono-label">EMPLOYER / TEAM</span>
              <span class="spec-item__val">${p.employer || p.authority}</span>
            </div>
            <div class="spec-item">
              <span class="mono-label">SCALE / SCOPE</span>
              <span class="spec-item__val">${p.scale}</span>
            </div>
          </div>

          <div class="cic-tags" aria-label="CIC CCBC Competencies">
            ${p.cicTags.map((tag) => `<span class="cic-chip">${tag}</span>`).join("")}
          </div>

          <button type="button" class="project-row__cta" data-open-project="${p.id}">
            <span>View Project Dossier</span>
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div>

        <div class="plate-card" data-open-project="${p.id}" role="button" tabindex="0" aria-label="Open ${p.title} dossier">
          <div class="plate-frame">
            ${
              p.coverImage
                ? `<img src="${p.coverImage}" alt="${p.title} BIM view" />
                   ${p.plates[0] && p.plates[0].isPlaceholder ? `<span class="plate-ref-badge">REF · ${p.plates[0].angle || "SWAP READY"}</span>` : ""}`
                : `
              <div class="plate-frame__top">
                <span>${p.plates[0].code}</span>
                <span>16:10 PLATE</span>
              </div>
              <div class="plate-frame__center">
                <p class="plate-frame__title">${p.plates[0].title}</p>
                <p class="plate-frame__hint">${p.plates[0].captureGuide}</p>
              </div>
              <div class="plate-frame__bottom">
                <span>+ DROP SCREENSHOT IN /assets/</span>
                <span>READY</span>
              </div>
            `
            }
          </div>
          <div class="plate-caption">
            <span>${p.plates[0].code} — ${p.plates[0].title}</span>
            <span>0${p.plates.length} PLATES</span>
          </div>
        </div>
      </article>
    `;
      })
      .join("");

    if (isFilterSwitch && !prefersReducedMotion) {
      // Trigger staggered entrance cleanly on the next frame after filter swap
      requestAnimationFrame(() => {
        observeRevealElements(projectsGrid);
      });
    } else {
      observeRevealElements(projectsGrid);
    }

    bindPlateParallax();
  }

  function bindPlateParallax() {
    if (prefersReducedMotion || !isFinePointer) return;
    projectsGrid.querySelectorAll(".plate-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--px", `${(-relX * 8).toFixed(2)}px`);
        card.style.setProperty("--py", `${(-relY * 6).toFixed(2)}px`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--px", "0px");
        card.style.setProperty("--py", "0px");
      });
    });
  }

  /* --------------------------------------------------------------------------
     2. Filter Bar FLIP Sliding Indicator
     -------------------------------------------------------------------------- */
  function updateFilterIndicator(activeBtn) {
    if (!filterBar || !filterIndicator || !activeBtn) return;
    const x = activeBtn.offsetLeft;
    const y = activeBtn.offsetTop;
    const w = activeBtn.offsetWidth;
    const h = activeBtn.offsetHeight;

    filterIndicator.style.width = `${w}px`;
    filterIndicator.style.height = `${h}px`;
    filterIndicator.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    filterBar.classList.add("has-indicator");
  }

  function initFilterIndicator() {
    const activeBtn = filterBar?.querySelector(".filter-btn.is-active");
    if (!activeBtn) return;
    updateFilterIndicator(activeBtn);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        const current = filterBar.querySelector(".filter-btn.is-active");
        if (current) updateFilterIndicator(current);
      });
    }

    window.addEventListener(
      "resize",
      () => {
        const current = filterBar.querySelector(".filter-btn.is-active");
        if (current) updateFilterIndicator(current);
      },
      { passive: true }
    );
  }

  /* --------------------------------------------------------------------------
     3. Project Dossier Modal (Bidirectional Open/Close + Staggered Pillars)
     -------------------------------------------------------------------------- */
  function openProjectModal(projectId) {
    const p = projects.find((item) => item.id === projectId);
    if (!p) return;

    if (modalCloseTimer) {
      clearTimeout(modalCloseTimer);
      modalCloseTimer = null;
    }
    modal.classList.remove("is-closing");

    modalCode.textContent = `${p.index} // ${p.region} // ${p.contractNo || p.sector}`;
    modalBody.innerHTML = `
      <div class="project-row__meta">
        <span class="mono-tag mono-tag--accent">CIC CCBC PROJECT DOSSIER</span>
        <span class="mono-tag">${p.region}</span>
        <span class="mono-tag">${p.sector}</span>
      </div>

      <h2 class="modal-title" id="modalTitle">${p.title}</h2>
      <p class="project-row__subtitle">${p.subtitle}</p>
      ${
        p.coverImage
          ? `<div class="plate-frame" style="aspect-ratio: 16/9; margin: 1.25rem 0 1.5rem;">
               <img src="${p.coverImage}" alt="${p.title}" />
               ${p.plates[0] && p.plates[0].isPlaceholder ? `<span class="plate-ref-badge">REF PREVIEW · ${p.plates[0].angle || "SWAP READY"}</span>` : ""}
             </div>`
          : ""
      }
      <p class="lead-text">${p.overview}</p>

      <div class="modal-particulars">
        <div class="modal-particulars__cell">
          <span class="mono-label">AUTHORITY / DEVELOPER</span>
          <span class="modal-particulars__val">${p.authority}</span>
        </div>
        <div class="modal-particulars__cell">
          <span class="mono-label">EMPLOYER / TEAM</span>
          <span class="modal-particulars__val">${p.employer || "—"}</span>
        </div>
        <div class="modal-particulars__cell">
          <span class="mono-label">CONTRACT / REF</span>
          <span class="modal-particulars__val">${p.contractNo || "Private Development"}</span>
        </div>
        <div class="modal-particulars__cell">
          <span class="mono-label">YOUR ROLE</span>
          <span class="modal-particulars__val">${p.role}</span>
        </div>
        <div class="modal-particulars__cell">
          <span class="mono-label">DURATION</span>
          <span class="modal-particulars__val">${p.duration}</span>
        </div>
        <div class="modal-particulars__cell">
          <span class="mono-label">SOFTWARE STACK</span>
          <span class="modal-particulars__val">${p.software.join(" · ")}</span>
        </div>
      </div>

      <span class="mono-label mono-label--accent">CIC CCBC PRACTICAL COORDINATION EVIDENCE</span>
      <div class="modal-pillars">
        <div class="pillar-box" style="--modal-delay: 0.08s">
          <span class="mono-index">01</span>
          <h4>BEP &amp; Standards Compliance</h4>
          <p>${p.cicEvidence.bep}</p>
        </div>
        <div class="pillar-box" style="--modal-delay: 0.14s">
          <span class="mono-index">02</span>
          <h4>Model Production &amp; Exchange</h4>
          <p>${p.cicEvidence.modelExchange}</p>
        </div>
        <div class="pillar-box" style="--modal-delay: 0.20s">
          <span class="mono-index">03</span>
          <h4>CDE &amp; ISO 19650 Management</h4>
          <p>${p.cicEvidence.cde}</p>
        </div>
        <div class="pillar-box" style="--modal-delay: 0.26s">
          <span class="mono-index">04</span>
          <h4>Coordination &amp; Clash QA/QC</h4>
          <p>${p.cicEvidence.clashQa}</p>
        </div>
      </div>

      <span class="mono-label">PROJECT PLATES &amp; COORDINATION VIEWS</span>
      <div class="modal-plates">
        ${p.plates
          .map((plate, i) => {
            const plateImg = plate.image || (plate.code.endsWith("-A") ? p.coverImage : "");
            const delay = (0.24 + i * 0.06).toFixed(2);
            return `
          <div class="modal-plate-item" style="--modal-delay: ${delay}s">
            <div class="plate-frame" style="aspect-ratio: 4/3;">
              ${
                plateImg
                  ? `<img src="${plateImg}" alt="${plate.title}" />
                     ${plate.isPlaceholder ? `<span class="plate-ref-badge">REF PREVIEW</span>` : ""}`
                  : `
                <div class="plate-frame__top">
                  <span>${plate.code}</span>
                </div>
                <div class="plate-frame__center">
                  <p class="plate-frame__title" style="font-size: 0.88rem;">${plate.title}</p>
                  <p class="plate-frame__hint" style="font-size: 0.74rem;">${plate.captureGuide}</p>
                </div>
                <div class="plate-frame__bottom">
                  <span>${plate.filename}</span>
                </div>
              `
              }
            </div>
            <div class="plate-caption">
              <span>${plate.code} — ${plate.title}</span>
            </div>
            ${
              plate.isPlaceholder
                ? `<div class="plate-guide-box">
                     <div class="plate-guide-box__row"><strong>ANGLE:</strong> ${plate.angle || "Clean 3D / Sheet View"}</div>
                     <div class="plate-guide-box__row">${plate.captureGuide}</div>
                     <div class="plate-guide-box__file">SWAP FILE &rarr; <code>${plate.filename}</code></div>
                   </div>`
                : ""
            }
          </div>
        `;
          })
          .join("")}
      </div>
    `;

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const sheet = modal.querySelector(".modal-sheet");
    if (sheet) sheet.scrollTop = 0;
  }

  function closeProjectModal() {
    if (modal.hidden || modal.classList.contains("is-closing")) return;

    if (prefersReducedMotion) {
      modal.hidden = true;
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      return;
    }

    modal.classList.add("is-closing");
    modal.setAttribute("aria-hidden", "true");

    modalCloseTimer = setTimeout(() => {
      modal.hidden = true;
      modal.classList.remove("is-closing");
      document.body.style.overflow = "";
      modalCloseTimer = null;
    }, 260);
  }

  /* --------------------------------------------------------------------------
     4. Scroll System: GPU Progress Bar + Header Elevation + ScrollSpy + Marquee
     -------------------------------------------------------------------------- */
  function initScrollSystem() {
    const sections = Array.from(navLinks)
      .map((link) => {
        const id = link.getAttribute("href")?.replace("#", "");
        const el = id ? document.getElementById(id) : null;
        return el ? { id, el, link } : null;
      })
      .filter(Boolean);

    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let targetRate = 1;
    let currentRate = 1;
    let decayRaf = null;
    let scrollTicking = false;

    function decayMarqueeRate() {
      if (!marqueeTrack || prefersReducedMotion) return;
      const anims = marqueeTrack.getAnimations ? marqueeTrack.getAnimations() : [];
      if (!anims.length) return;

      currentRate += (targetRate - currentRate) * 0.12;
      targetRate += (1 - targetRate) * 0.08;

      anims.forEach((anim) => {
        if (anim.playState === "running") {
          anim.playbackRate = Number(currentRate.toFixed(3));
        }
      });

      if (Math.abs(currentRate - 1) > 0.015 || Math.abs(targetRate - 1) > 0.015) {
        decayRaf = requestAnimationFrame(decayMarqueeRate);
      } else {
        anims.forEach((anim) => {
          if (anim.playState === "running") anim.playbackRate = 1;
        });
        decayRaf = null;
      }
    }

    function updateOnScroll() {
      scrollTicking = false;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

      // GPU-composited progress rail
      if (scrollBar) {
        scrollBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      // Header scroll shadow
      if (siteHeader) {
        siteHeader.classList.toggle("is-scrolled", scrollTop > 12);
      }

      // ScrollSpy active nav link
      const probeY = scrollTop + window.innerHeight * 0.3;
      let activeId = null;
      sections.forEach((sec) => {
        if (sec.el.offsetTop <= probeY) {
          activeId = sec.id;
        }
      });
      sections.forEach((sec) => {
        sec.link.classList.toggle("is-active", sec.id === activeId);
      });

      // Velocity-reactive marquee ticker (Motion+ Ticker style)
      if (marqueeTrack && !prefersReducedMotion) {
        const now = performance.now();
        const dt = Math.max(now - lastTime, 16);
        const velocity = Math.abs(scrollTop - lastScrollY) / dt; // px/ms
        lastScrollY = scrollTop;
        lastTime = now;

        const boost = Math.min(velocity * 1.15, 1.8);
        targetRate = Math.max(targetRate, 1 + boost);
        if (!decayRaf) {
          decayRaf = requestAnimationFrame(decayMarqueeRate);
        }
      }
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!scrollTicking) {
          scrollTicking = true;
          requestAnimationFrame(updateOnScroll);
        }
      },
      { passive: true }
    );

    updateOnScroll();
  }

  /* --------------------------------------------------------------------------
     5. Hero Counter Roll (AnimateNumber / StyleKit counter-roll)
     -------------------------------------------------------------------------- */
  function initHeroCounters() {
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length || prefersReducedMotion) return;

    counters.forEach((el) => {
      const raw = el.getAttribute("data-count") || "";
      const target = parseInt(raw, 10);
      if (Number.isNaN(target)) return;

      const padLen = raw.length;
      const duration = 900;
      const startTime = performance.now() + 360; // sync with hero footer fade

      el.textContent = String(0).padStart(padLen, "0");

      function step(now) {
        if (now < startTime) {
          requestAnimationFrame(step);
          return;
        }
        const elapsed = now - startTime;
        const t = Math.min(elapsed / duration, 1);
        // Ease-out quart
        const eased = 1 - Math.pow(1 - t, 4);
        const current = Math.round(eased * target);
        el.textContent = String(current).padStart(padLen, "0");

        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = raw;
        }
      }

      requestAnimationFrame(step);
    });
  }

  /* --------------------------------------------------------------------------
     6. Dark Lab Spotlight & Staggered Code Lines
     -------------------------------------------------------------------------- */
  function initDarkLabEffects() {
    // Wrap code preview lines for crisp staggered entrance
    document.querySelectorAll(".code-preview pre code").forEach((codeEl) => {
      const lines = codeEl.textContent.split("\n");
      codeEl.innerHTML = lines
        .map((line, i) => {
          const escaped = line
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
          return `<span class="code-line" style="--line-delay: ${(i * 0.06).toFixed(2)}s">${escaped || " "}</span>`;
        })
        .join("");
    });

    if (prefersReducedMotion || !isFinePointer) return;

    // Pointer-following radial spotlight on dark lab cards
    document.querySelectorAll(".lab-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
      });
    });
  }

  /* --------------------------------------------------------------------------
     7. Magnetic Primary CTA (Subtle Tactile Pull)
     -------------------------------------------------------------------------- */
  function initMagneticCTA() {
    if (prefersReducedMotion || !isFinePointer) return;

    document.querySelectorAll(".btn-primary").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
        btn.style.setProperty("--mag-x", `${dx.toFixed(2)}px`);
        btn.style.setProperty("--mag-y", `${dy.toFixed(2)}px`);
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.setProperty("--mag-x", "0px");
        btn.style.setProperty("--mag-y", "0px");
      });
    });
  }

  /* --------------------------------------------------------------------------
     8. Event Listeners
     -------------------------------------------------------------------------- */
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("is-active")) return;
      filterButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      updateFilterIndicator(btn);
      activeFilter = btn.dataset.filter;
      renderProjects(activeFilter, true);
    });
  });

  projectsGrid.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-project]");
    if (trigger) {
      openProjectModal(trigger.dataset.openProject);
    }
  });

  projectsGrid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const trigger = e.target.closest("[data-open-project]");
      if (trigger) {
        e.preventDefault();
        openProjectModal(trigger.dataset.openProject);
      }
    }
  });

  modalCloseBtn.addEventListener("click", closeProjectModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeProjectModal();
  });

  /* CIC Review Mode Toggle (Smooth Accordion Banner + Pulse Ring) */
  cicModeToggle.addEventListener("click", () => {
    const isActive = cicModeToggle.getAttribute("aria-pressed") === "true";
    const nextState = !isActive;
    cicModeToggle.setAttribute("aria-pressed", String(nextState));
    document.body.classList.toggle("cic-mode", nextState);
    if (cicBannerWrap) {
      cicBannerWrap.classList.toggle("is-open", nextState);
      cicBannerWrap.setAttribute("aria-hidden", String(!nextState));
    }
  });

  /* A3 PDF Print Trigger */
  printBtn.addEventListener("click", () => {
    window.print();
  });

  /* --------------------------------------------------------------------------
     9. Initialize All Systems
     -------------------------------------------------------------------------- */
  initDarkLabEffects();
  observeRevealElements(document);
  renderProjects(activeFilter, false);
  initFilterIndicator();
  initHeroCounters();
  initScrollSystem();
  initMagneticCTA();
})();
