(function () {
  const cfg = window.SITE_CONFIG || {};

  function getNested(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyConfig() {
    if (cfg.brand && cfg.brand.accentColor) {
      document.documentElement.style.setProperty("--accent-signal", cfg.brand.accentColor);
    }

    if (cfg.meta && cfg.meta.title) {
      document.title = cfg.meta.title;
    } else if (cfg.brand && cfg.brand.name) {
      document.title = `${cfg.brand.name} | Landscaping, Hardscaping & Custom Pools`;
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      const desc = (cfg.meta && cfg.meta.description) || (cfg.hero && cfg.hero.leadCopy);
      if (typeof desc === "string" && desc.length > 0) {
        metaDesc.setAttribute("content", desc);
      }
    }

    document.querySelectorAll("[data-bind]").forEach((el) => {
      const val = getNested(cfg, el.getAttribute("data-bind"));
      if (typeof val === "string" && val.length > 0) {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-bind-src]").forEach((el) => {
      const val = getNested(cfg, el.getAttribute("data-bind-src"));
      if (typeof val === "string" && val.length > 0) {
        el.setAttribute("src", val);
      }
    });

    document.querySelectorAll("[data-bind-alt]").forEach((el) => {
      const val = getNested(cfg, el.getAttribute("data-bind-alt"));
      if (typeof val === "string" && val.length > 0) {
        el.setAttribute("alt", val);
      }
    });

    if (cfg.contact) {
      const rawPhone = typeof cfg.contact.phone === "string" ? cfg.contact.phone.trim() : "";
      const cleanTel = rawPhone.replace(/[^+\d]/g, "");

      document.querySelectorAll("[data-phone-only]").forEach((el) => {
        if (!cleanTel) {
          el.hidden = true;
          el.style.display = "none";
        } else {
          el.hidden = false;
          el.style.display = "";
        }
      });

      document.querySelectorAll("[data-bind-tel]").forEach((el) => {
        if (cleanTel) {
          el.setAttribute("href", `tel:${cleanTel}`);
          el.setAttribute("aria-label", `Call ${rawPhone}`);
        }
      });

      document.querySelectorAll("[data-bind-href]").forEach((el) => {
        const key = el.getAttribute("data-bind");
        if (key === "contact.email" && cfg.contact.email) {
          el.setAttribute("href", `mailto:${cfg.contact.email}`);
        } else if (key === "contact.phone" && cleanTel) {
          el.setAttribute("href", `tel:${cleanTel}`);
        }
      });
    }

    if (cfg.form) {
      if (Array.isArray(cfg.form.scopes) && cfg.form.scopes.length > 0) {
        const pillsWrap = document.getElementById("scopePills");
        const hiddenInput = document.getElementById("leadScope");
        if (pillsWrap) {
          pillsWrap.innerHTML = cfg.form.scopes
            .map(
              (scope, idx) =>
                `<button type="button" class="scope-pill${idx === 0 ? " is-active" : ""}" data-scope="${escapeHtml(scope)}">${escapeHtml(scope)}</button>`
            )
            .join("");
          if (hiddenInput) hiddenInput.value = cfg.form.scopes[0];
        }
      }
      if (typeof cfg.form.suburbPlaceholder === "string" && cfg.form.suburbPlaceholder) {
        const suburbInput = document.getElementById("leadSuburb");
        if (suburbInput) suburbInput.setAttribute("placeholder", cfg.form.suburbPlaceholder);
      }
      if (typeof cfg.form.notesPlaceholder === "string" && cfg.form.notesPlaceholder) {
        const notesInput = document.getElementById("leadNotes");
        if (notesInput) notesInput.setAttribute("placeholder", cfg.form.notesPlaceholder);
      }
    }

    if (Array.isArray(cfg.stats) && cfg.stats.length > 0) {
      const statsGrid = document.getElementById("statsGrid");
      if (statsGrid) {
        statsGrid.innerHTML = cfg.stats
          .map(
            (item) => `
          <article class="proof-item">
            <div class="proof-value">${escapeHtml(item.value)}</div>
            <div class="proof-label">${escapeHtml(item.label)}</div>
            <div class="proof-detail">${escapeHtml(item.detail)}</div>
          </article>`
          )
          .join("");
      }
    }

    if (Array.isArray(cfg.projects) && cfg.projects.length >= 3) {
      const container = document.getElementById("projectsContainer");
      if (container) {
        const [featured, ...rest] = cfg.projects;
        const formatTag = (p) => [p.tag, p.location].filter(Boolean).map(escapeHtml).join(" · ");
        const formatMetrics = (p) => (p.metrics ? `<div class="project-metrics">${escapeHtml(p.metrics)}</div>` : "");
        const featureSpecs = (featured.specs || [])
          .slice(0, 3)
          .map((line) => `<li>${escapeHtml(line)}</li>`)
          .join("");

        container.innerHTML = `
          <article class="project-monograph">
            <div class="project-media project-media-wide">
              <img src="${escapeHtml(featured.image)}" alt="${escapeHtml(featured.title)}" />
            </div>
            <div class="project-monograph-body">
              <div>
                <div class="project-tag">${formatTag(featured)}</div>
                <h3 class="project-title">${escapeHtml(featured.title)}</h3>
                ${formatMetrics(featured)}
                <p class="project-summary">${escapeHtml(featured.summary)}</p>
              </div>
              <div class="project-monograph-specs">
                <ul class="project-specs-mini">${featureSpecs}</ul>
                <button type="button" class="btn btn-ghost btn-sm" data-project-id="${escapeHtml(featured.id)}">
                  Inspect Site Specs
                </button>
              </div>
            </div>
          </article>
          <div class="projects-asymmetric">
            ${rest
              .map(
                (proj, idx) => `
              <article class="project-card ${idx === 0 ? "project-card-primary" : "project-card-secondary"}">
                <div class="project-media">
                  <img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.title)}" />
                </div>
                <div class="project-tag">${formatTag(proj)}</div>
                <h3 class="project-title">${escapeHtml(proj.title)}</h3>
                ${formatMetrics(proj)}
                <p class="project-summary">${escapeHtml(proj.summary)}</p>
                <button type="button" class="btn btn-ghost btn-sm" data-project-id="${escapeHtml(proj.id)}">
                  Inspect Site Specs
                </button>
              </article>`
              )
              .join("")}
          </div>`;
      }
    }

    if (Array.isArray(cfg.process) && cfg.process.length > 0) {
      const processGrid = document.getElementById("processGrid");
      if (processGrid) {
        processGrid.innerHTML = cfg.process
          .map((step, idx) => {
            const rawStep = String(step.step || `0${idx + 1}`);
            const parts = rawStep.split("/").map((s) => s.trim());
            const num = parts[0] || `0${idx + 1}`;
            const tag = step.tag || parts[1] || "";
            return `
          <article class="process-step">
            <div class="process-index">
              <span class="process-num">${escapeHtml(num)}</span>
              ${tag ? `<span class="process-tag">${escapeHtml(tag)}</span>` : ""}
            </div>
            <h3 class="process-title">${escapeHtml(step.title)}</h3>
            <p class="process-body">${escapeHtml(step.body)}</p>
          </article>`;
          })
          .join("");
      }
    }

    if (Array.isArray(cfg.endorsements) && cfg.endorsements.length > 0) {
      const list = document.getElementById("endorsementList");
      if (list) {
        list.innerHTML = cfg.endorsements
          .map((item) => {
            const text = item.quote || item.body || "";
            const isPlain = Boolean(item.noQuotes || item.isStandard || (!item.quote && item.body));
            const renderedBody = isPlain ? escapeHtml(text) : `&ldquo;${escapeHtml(text)}&rdquo;`;
            const metaLine = [item.author || item.title, item.context || item.meta]
              .filter(Boolean)
              .map(escapeHtml)
              .join(" · ");
            return `
          <blockquote class="endorsement-card">
            <p class="endorsement-quote">${renderedBody}</p>
            ${metaLine ? `<footer class="endorsement-meta">${metaLine}</footer>` : ""}
          </blockquote>`;
          })
          .join("");
      }
    }

    const yearEl = document.getElementById("copyrightYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function setupMobileDrawer() {
    const toggle = document.getElementById("menuToggle");
    const drawer = document.getElementById("mobileDrawer");
    const closeBtn = document.getElementById("drawerClose");
    if (!toggle || !drawer || !closeBtn) return;

    function setDrawer(open) {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    }

    toggle.addEventListener("click", () => setDrawer(true));
    closeBtn.addEventListener("click", () => setDrawer(false));
    drawer.querySelectorAll(".drawer-link").forEach((link) => {
      link.addEventListener("click", () => setDrawer(false));
    });
  }

  function setupCompareTabs() {
    const tabsWrap = document.getElementById("compareTabs");
    const gallery = document.getElementById("compareGallery");
    if (!tabsWrap || !gallery) return;

    tabsWrap.addEventListener("click", (e) => {
      const tab = e.target.closest("[data-compare-mode]");
      if (!tab) return;
      const mode = tab.getAttribute("data-compare-mode") || "both";
      gallery.setAttribute("data-mode", mode);
      tabsWrap.querySelectorAll("[data-compare-mode]").forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
    });
  }

  function setupScopePills() {
    const wrap = document.getElementById("scopePills");
    const hiddenInput = document.getElementById("leadScope");
    if (!wrap || !hiddenInput) return;

    wrap.addEventListener("click", (e) => {
      const pill = e.target.closest(".scope-pill");
      if (!pill) return;
      wrap.querySelectorAll(".scope-pill").forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      hiddenInput.value = pill.getAttribute("data-scope") || pill.textContent.trim();
    });
  }

  function setupModal() {
    const modal = document.getElementById("specModal");
    const closeBtn = document.getElementById("modalClose");
    const modalCta = document.getElementById("modalCta");
    if (!modal || !closeBtn) return;

    function openProject(id) {
      const proj = (cfg.projects || []).find((p) => p.id === id);
      if (!proj) return;
      document.getElementById("modalTag").textContent = [proj.tag, proj.location].filter(Boolean).join(" · ");
      document.getElementById("modalTitle").textContent = proj.title;
      const metricsEl = document.getElementById("modalMetrics");
      metricsEl.textContent = proj.metrics || "";
      metricsEl.style.display = proj.metrics ? "" : "none";
      document.getElementById("modalSummary").textContent = proj.summary;
      document.getElementById("modalSpecs").innerHTML = (proj.specs || [])
        .map((spec) => `<li>${escapeHtml(spec)}</li>`)
        .join("");
      modal.classList.add("is-open");
    }

    function closeModal() {
      modal.classList.remove("is-open");
    }

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-project-id]");
      if (btn) openProject(btn.getAttribute("data-project-id"));
    });

    closeBtn.addEventListener("click", closeModal);
    modalCta?.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });
  }

  function setupForm() {
    const form = document.getElementById("consultForm");
    const status = document.getElementById("formStatus");
    if (!form || !status) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("#leadName")?.value?.trim() || "Homeowner";
      const scope = form.querySelector("#leadScope")?.value || "Outdoor Build";
      const targetEmail = (cfg.contact && cfg.contact.email) || "our studio";
      status.textContent = `Thank you, ${name}. Your ${scope} measure request is captured — when live on your domain, this form delivers straight to ${targetEmail}.`;
      status.classList.add("is-visible");
      form.reset();
    });
  }

  function setupGsapAnimations() {
    if (!window.gsap || !window.ScrollTrigger) return;
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    mm.add(
      {
        isDesktop: "(min-width: 1025px)",
        reduceMotion: "(prefers-reduced-motion: reduce)"
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions;
        if (reduceMotion) return;

        if (isDesktop) {
          gsap.fromTo(
            ".hero-panorama",
            { y: 14 },
            { y: 0, duration: 0.8, ease: "power3.out", clearProps: "y" }
          );
        }

        ScrollTrigger.batch(".process-step", {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.fromTo(
              batch,
              { y: 14 },
              { y: 0, duration: 0.55, stagger: 0.08, ease: "power2.out", clearProps: "y" }
            )
        });
      }
    );

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyConfig();
    setupMobileDrawer();
    setupCompareTabs();
    setupScopePills();
    setupModal();
    setupForm();
    setupGsapAnimations();
  });
})();
