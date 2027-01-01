/*
  SLEEPER MANZ — SERVICES PAGE RENDERER
  Shared page shell (header, hero, typography, CTA and footer) is inherited from Portfolio.
  Service-specific content remains managed by data/services-data.js.
*/
(() => {
  "use strict";
  const config = window.SleeperManzServicesConfig;
  if (!config) {
    console.error("SleeperManzServicesConfig not found. Static fallback content remains visible.");
    return;
  }

  const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));

  function renderHero() {
    const hero = config.hero || {};
    const eyebrow = document.querySelector("[data-services-hero-eyebrow]");
    const title = document.querySelector("[data-services-hero-title]");
    const lead = document.querySelector("[data-services-hero-lead]");
    const description = document.querySelector("[data-services-hero-description]");
    const art = document.querySelector(".services-hero-bg");

    if (eyebrow) eyebrow.innerHTML = `<span>//</span> ${escapeHTML(hero.eyebrow || "SERVICES")}`;
    if (title) title.innerHTML = `${escapeHTML(hero.title || "OUR")} <span>${escapeHTML(hero.highlight || "SERVICES")}</span>`;
    if (lead) lead.textContent = (typeof hero.lead === "string" && hero.lead.trim())
      ? hero.lead.trim()
      : "Make your ideas come to reality";
    if (description) description.textContent = (typeof hero.description === "string" && hero.description.trim())
      ? hero.description.trim()
      : "Creative production services for games, visual, and interactive experiences.";

    // Accept both field names for backward compatibility with existing data files.
    const heroImagePath = [hero.backgroundImage, hero.background]
      .find(value => typeof value === "string" && value.trim()) || "";

    if (art && heroImagePath) {
      const rawPath = heroImagePath.trim().replace(/["\\\n\r]/g, "");
      const resolvedPath = new URL(rawPath, document.baseURI).href;
      const imageProbe = new Image();

      art.style.setProperty("--services-hero-bg-position", hero.backgroundPosition || "center center");
      art.dataset.heroImagePath = rawPath;

      imageProbe.onload = () => {
        art.style.setProperty("--portfolio-hero-image", `url("${resolvedPath}")`);
        art.classList.add("has-custom-image");
        art.querySelector("span")?.remove();
        console.info("Services hero background loaded:", resolvedPath);
      };

      imageProbe.onerror = () => {
        art.classList.remove("has-custom-image");
        art.style.removeProperty("--portfolio-hero-image");
        console.error("Services hero background could not be loaded. Check this path:", resolvedPath);
      };

      imageProbe.src = resolvedPath;
    }
  }

  function renderServices() {
    const container = document.querySelector("[data-services-list]");
    if (!container) return;
    const items = (config.services || []).filter(item => item && item.visible !== false);
    container.innerHTML = items.map((item, index) => {
      const serviceId = String(item.id || `service-${index + 1}`);
      const panelId = `service-content-${serviceId}`;
      const isOpen = item.initiallyOpen === true;
      const includes = (item.includes || []).map(text => `<li>${escapeHTML(text)}</li>`).join("");
      const visual = item.image
        ? `<div class="service-visual-placeholder has-image"><img class="service-managed-image" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.imageAlt || item.title || "Service preview")}" loading="lazy"></div>`
        : `<div class="service-visual-placeholder"><span class="placeholder-mark">SM</span><span class="placeholder-label">ADD IMAGE IN data/services-data.js</span></div>`;

      return `
        <article class="service-item${isOpen ? " is-open" : ""}" id="${escapeHTML(serviceId)}">
          <button class="service-heading" type="button" aria-expanded="${isOpen}" aria-controls="${escapeHTML(panelId)}">
            <span class="service-number">${escapeHTML(item.number || String(index + 1).padStart(2, "0"))}</span>
            <span class="service-name">${escapeHTML(item.title || "Untitled Service")}</span>
            <span class="service-rule"></span>
            <span class="service-chevron" aria-hidden="true"></span>
          </button>
          <div class="service-content" id="${escapeHTML(panelId)}"${isOpen ? "" : " hidden"}>
            ${visual}
            <div class="service-copy">
              <p>${escapeHTML(item.description || "")}</p>
              ${includes ? `<h3>INCLUDES:</h3><ul class="service-includes">${includes}</ul>` : ""}
            </div>
          </div>
        </article>`;
    }).join("");
  }

  function renderWorkflow() {
    const workflow = config.workflow || {};
    const title = document.querySelector("[data-workflow-title]");
    const description = document.querySelector("[data-workflow-description]");
    const container = document.querySelector("[data-workflow-grid]");
    if (title) title.textContent = workflow.title || "WORKFLOW";
    if (description) description.textContent = workflow.description || "";
    if (!container) return;
    container.innerHTML = (workflow.steps || []).map(step => `
      <article class="workflow-card">
        <div class="workflow-icon">
          ${step.icon ? `<img src="${escapeHTML(step.icon)}" alt="" aria-hidden="true" loading="lazy">` : `<span aria-hidden="true">✦</span>`}
        </div>
        <h3>${escapeHTML(step.title || "")}</h3>
        <p>${escapeHTML(step.description || "")}</p>
      </article>
    `).join("");
  }

  function renderCTA() {
    const cta = config.cta || {};
    const image = document.querySelector("[data-services-cta-image]");
    const title = document.querySelector("[data-services-cta-title]");
    const description = document.querySelector("[data-services-cta-description]");
    const button = document.querySelector("[data-services-cta-button]");

    if (image) {
      image.innerHTML = cta.image
        ? `<img class="services-cta-image" src="${escapeHTML(cta.image)}" alt="${escapeHTML(cta.imageAlt || "")}" loading="lazy">`
        : `<span class="cta-placeholder-mark">SM</span>`;
    }
    if (title) title.innerHTML = `${escapeHTML(cta.title || "LET'S MAKE")}<br><span>${escapeHTML(cta.highlight || "SOMETHING FUN.")}</span>`;
    if (description) description.textContent = cta.description || "";
    if (button) {
      button.href = cta.buttonUrl || "contact.html";
      button.innerHTML = `${escapeHTML(cta.buttonText || "START A PROJECT")} <span>›</span>`;
    }
  }

  function bindAccordion() {
    const container = document.querySelector("[data-services-list]");
    if (!container) return;
    container.addEventListener("click", event => {
      const button = event.target.closest(".service-heading");
      if (!button || !container.contains(button)) return;
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      const item = button.closest(".service-item");
      if (!panel || !item) return;
      const willOpen = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(willOpen));
      panel.hidden = !willOpen;
      item.classList.toggle("is-open", willOpen);
    });
  }

  renderHero();
  renderServices();
  renderWorkflow();
  renderCTA();
  bindAccordion();
})();
