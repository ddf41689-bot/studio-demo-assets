(function () {
  const cfg = window.SITE_CONFIG || {};
  const LEGACY_YULUX_ACCENTS = new Set(["#e85d22", "#cf4e18", "#ff4d1c"]);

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

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  function applyConfig() {
    if (cfg.brand && typeof cfg.brand.accentColor === "string") {
      const normalized = cfg.brand.accentColor.trim().toLowerCase();
      if (normalized && !LEGACY_YULUX_ACCENTS.has(normalized)) {
        document.documentElement.style.setProperty("--accent-brand", cfg.brand.accentColor.trim());
      }
    }

    if (cfg.meta && cfg.meta.title) {
      document.title = cfg.meta.title;
    } else if (cfg.brand && cfg.brand.name) {
      document.title = `${cfg.brand.name} | Residential Construction & Remodeling`;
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

    const headlineEl = document.getElementById("heroHeadline");
    if (headlineEl) {
      const explicitHeadline = cfg.hero && typeof cfg.hero.headline === "string" ? cfg.hero.headline.trim() : "";
      const brandFallback = cfg.brand && typeof cfg.brand.name === "string" ? cfg.brand.name.trim() : "";
      if (explicitHeadline) {
        headlineEl.textContent = explicitHeadline;
      } else if (brandFallback) {
        headlineEl.textContent = brandFallback;
      }
    }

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
        const scopeSelect = document.getElementById("leadScope");
        if (scopeSelect) {
          scopeSelect.innerHTML = cfg.form.scopes
            .map((label) => `<option value="${escapeAttr(label)}">${escapeHtml(label)}</option>`)
            .join("");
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
          <article class="project-feature">
            <div class="project-media">
              <img src="${escapeAttr(featured.image)}" alt="${escapeAttr(featured.title)}" />
            </div>
            <div class="project-feature-copy">
              <div class="project-tag">${formatTag(featured)}</div>
              <h3 class="project-title">${escapeHtml(featured.title)}</h3>
              ${formatMetrics(featured)}
              <p class="project-summary">${escapeHtml(featured.summary)}</p>
              <ul class="project-specs-mini">${featureSpecs}</ul>
              <button type="button" class="btn btn-ghost btn-sm" data-project-id="${escapeAttr(featured.id)}">
                Inspect Build Specs
              </button>
            </div>
          </article>
          <div class="projects-grid">
            ${rest
              .map(
                (proj, idx) => `
              <article class="project-card ${idx === 0 ? "project-card-wide" : "project-card-narrow"}">
                <div class="project-media">
                  <img src="${escapeAttr(proj.image)}" alt="${escapeAttr(proj.title)}" />
                </div>
                <div class="project-tag">${formatTag(proj)}</div>
                <h3 class="project-title">${escapeHtml(proj.title)}</h3>
                ${formatMetrics(proj)}
                <p class="project-summary">${escapeHtml(proj.summary)}</p>
                <button type="button" class="btn btn-ghost btn-sm" data-project-id="${escapeAttr(proj.id)}">
                  Inspect Build Specs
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
            const kicker = step.kicker || parts[1] || "";
            return `
          <article class="process-step">
            <div class="process-step-head">
              <span class="process-num">${escapeHtml(num)}</span>
              ${kicker ? `<span class="process-kicker">${escapeHtml(kicker)}</span>` : ""}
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

  function setupModal() {
    const modal = document.getElementById("specModal");
    const closeBtn = document.getElementById("modalClose");
    const modalCta = document.getElementById("modalCta");
    if (!modal || !closeBtn) return;

    function openProject(id) {
      const projects = cfg.projects || [];
      const proj = projects.find((p) => p.id === id);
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
      if (btn) {
        openProject(btn.getAttribute("data-project-id"));
      }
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
      const name = form.querySelector("#leadName")?.value?.trim() || "Client";
      const targetEmail = (cfg.contact && cfg.contact.email) || "our team";
      status.textContent = `Thank you, ${name}. Inquiry details captured for walkthrough review — when published on your live domain, this form delivers straight to ${targetEmail}.`;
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
            ".hero-content",
            { y: 14 },
            { y: 0, duration: 0.75, ease: "power3.out", clearProps: "y" }
          );
        }

        ScrollTrigger.batch(".process-step", {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.fromTo(
              batch,
              { y: 14 },
              {
                y: 0,
                duration: 0.55,
                stagger: 0.08,
                ease: "power2.out",
                clearProps: "y"
              }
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
    setupModal();
    setupForm();
    setupGsapAnimations();
  });
})();
