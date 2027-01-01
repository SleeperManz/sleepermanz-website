(() => {
  "use strict";

  const config = window.SleeperManzPortfolioConfig || {};
  const sourceProjects = Array.isArray(config.projects) ? config.projects : [];
  const grid = document.getElementById("portfolio-grid");
  const loadMore = document.getElementById("load-more");
  const loadMoreWrap = document.getElementById("load-more-wrap") || document.querySelector(".load-more-wrap");
  const modal = document.getElementById("project-modal");
  const gallery = document.getElementById("modal-gallery-view");
  const modalTitle = document.getElementById("modal-title");
  const modalCategory = document.getElementById("modal-category");
  let filterButtons = [...document.querySelectorAll(".filter-button[data-filter]")];
  const filterContainer = document.getElementById("portfolio-filters") || document.querySelector(".filter-buttons");
  const sortSelect = document.getElementById("portfolio-sort");

  if (!grid) return;

  const PAGE_SIZE = Math.max(1, Number(config.pageSize) || 30);
  let activeFilter = document.querySelector(".filter-button.active")?.dataset.filter || "all";
  let activeSort = sortSelect?.value || "latest";
  let visibleCount = PAGE_SIZE;
  let lastFocused = null;

  // Portfolio hero artwork: use the data config when provided; otherwise use this fallback.
  // Preload first so a missing file never hides the original gradient and label.
  const heroArt = document.querySelector(".portfolio-hero .hero-art");
  const configuredHeroImage = typeof config.heroImage === "string" ? config.heroImage.trim() : "";
  const heroImage = configuredHeroImage || "assets/images/portfolio/steampunk_banner1.png";

  if (heroArt && heroImage) {
    const safeHeroPath = heroImage.replace(/[\"\\\n\r]/g, "").trim();

    try {
      // Resolve relative paths from the current page URL, then use the same absolute URL
      // for both the preload check and the CSS background.
      const heroImageUrl = new URL(safeHeroPath, document.baseURI).href;
      const heroPreload = new Image();

      heroPreload.onload = () => {
        heroArt.style.setProperty("--portfolio-hero-image", `url("${heroImageUrl}")`);
        heroArt.classList.add("has-custom-image");
        heroArt.querySelector("span")?.remove();
      };

      heroPreload.onerror = () => {
        // Keep the original gradient and its label visible when the path is incorrect.
        heroArt.classList.remove("has-custom-image");
        heroArt.style.removeProperty("--portfolio-hero-image");
        console.warn("Portfolio hero image could not be loaded:", heroImageUrl);
      };

      heroPreload.src = heroImageUrl;
    } catch (error) {
      console.warn("Portfolio hero image path is invalid:", safeHeroPath, error);
    }
  }

  function getYouTubeId(url) {
    if (typeof url !== "string") return "";
    try {
      const parsed = new URL(url.trim());
      const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
      if (host === "youtu.be") return parsed.pathname.split("/").filter(Boolean)[0] || "";
      if (host === "youtube.com" || host.endsWith(".youtube.com") || host === "youtube-nocookie.com") {
        if (parsed.pathname === "/watch") return parsed.searchParams.get("v") || "";
        const segments = parsed.pathname.split("/").filter(Boolean);
        const marker = segments.findIndex(part => ["embed", "shorts", "live", "v"].includes(part));
        if (marker >= 0) return segments[marker + 1] || "";
      }
    } catch (_) {
      // Local asset paths are expected and are not valid URLs.
    }
    return "";
  }

  function resolveMedia(entry) {
    let value = "";
    let declaredType = "";
    let alt = "Portfolio artwork";

    if (typeof entry === "string") {
      value = entry.trim();
    } else if (entry && typeof entry === "object") {
      value = String(entry.media || entry.image || entry.src || entry.cover || "").trim();
      declaredType = String(entry.mediaType || "").toLowerCase();
      alt = String(entry.alt || entry.title || "Portfolio artwork");
      if (!value && Array.isArray(entry.images) && entry.images.length) {
        value = String(entry.images[0] || "").trim();
      }
    }

    if (!value) return { type: "empty", value: "", alt };
    const youtubeId = getYouTubeId(value);
    if (declaredType === "youtube" || youtubeId) {
      return youtubeId ? { type: "youtube", value, youtubeId, alt } : { type: "empty", value: "", alt };
    }
    if (declaredType === "image" || !declaredType) return { type: "image", value, alt };
    return { type: "empty", value: "", alt };
  }

  function entryTags(entry) {
    if (!entry || typeof entry !== "object") return [];
    const values = [];
    if (typeof entry.category === "string") values.push(entry.category);
    else if (Array.isArray(entry.category)) values.push(...entry.category);
    if (Array.isArray(entry.tags)) values.push(...entry.tags);
    else if (typeof entry.tags === "string") values.push(...entry.tags.split(/[;,]/));
    return [...new Set(values.map(value => String(value).trim().toLowerCase()).filter(Boolean))];
  }

  // Hidden category/tag metadata controls the tile outline color.
  // YouTube media and animation projects always use the video red.
  function borderCategoryClass(item) {
    const tags = entryTags(item.entry);
    if (item.media.type === "youtube" || tags.includes("animation") || tags.includes("video")) {
      return "border-video";
    }
    if (tags.includes("experiments") || tags.includes("experiment")) return "border-experiments";
    if (tags.includes("game-art") || tags.includes("game art") || tags.includes("gameart")) return "border-game-art";
    if (tags.includes("illustration")) return "border-illustration";
    return "border-uncategorized";
  }

  function entryTitle(entry, index) {
    if (entry && typeof entry === "object" && entry.title) return String(entry.title);
    return `Portfolio item ${index + 1}`;
  }

  function entryDate(entry) {
    return entry && typeof entry === "object" ? String(entry.date || "") : "";
  }

  const validProjects = sourceProjects
    .map((entry, sourceIndex) => ({ entry, sourceIndex, media: resolveMedia(entry) }))
    .filter(item => item.media.type !== "empty");

  // Build filter chips from project categories and hidden tags. This keeps the
  // toolbar useful even when portfolio.html contains an empty filter container.
  function buildFilterButtons() {
    if (!filterContainer) return;

    const categories = new Set();
    const tags = new Set();
    validProjects.forEach(({ entry }) => {
      if (!entry || typeof entry !== "object") return;
      const categoryValues = Array.isArray(entry.category) ? entry.category : [entry.category];
      categoryValues.forEach(value => {
        const normalized = String(value || "").trim().toLowerCase();
        if (normalized) categories.add(normalized);
      });
      const tagValues = Array.isArray(entry.tags)
        ? entry.tags
        : (typeof entry.tags === "string" ? entry.tags.split(/[;,]/) : []);
      tagValues.forEach(value => {
        const normalized = String(value || "").trim().toLowerCase();
        if (normalized) tags.add(normalized);
      });
    });

    // Categories appear first (in a predictable order), followed by custom tags.
    const preferredCategories = ["game-art", "illustration", "animation", "experiments"];
    const categoryList = [
      ...preferredCategories.filter(value => categories.has(value)),
      ...[...categories].filter(value => !preferredCategories.includes(value)).sort()
    ];
    const tagList = [...tags].filter(value => !categories.has(value)).sort();
    const options = ["all", ...categoryList, ...tagList];
    const labelFor = value => value === "all"
      ? "ALL WORKS"
      : value.replace(/[-_]+/g, " ").replace(/\b\w/g, char => char.toUpperCase()).toUpperCase();

    filterContainer.innerHTML = options.map(value => `
      <button class="filter-button${value === activeFilter ? " active" : ""}"
              type="button" data-filter="${escapeHTML(value)}"
              aria-pressed="${String(value === activeFilter)}">${escapeHTML(labelFor(value))}</button>
    `).join("");

    filterButtons = [...filterContainer.querySelectorAll(".filter-button[data-filter]")];
  }

  function filteredAndSortedProjects() {
    const filtered = validProjects.filter(item => {
      if (activeFilter === "all") return true;
      return entryTags(item.entry).includes(activeFilter.toLowerCase());
    });

    filtered.sort((a, b) => {
      if (activeSort === "az") {
        return entryTitle(a.entry, a.sourceIndex).localeCompare(entryTitle(b.entry, b.sourceIndex));
      }
      const dateA = entryDate(a.entry);
      const dateB = entryDate(b.entry);
      if (activeSort === "oldest") return dateA.localeCompare(dateB);
      return dateB.localeCompare(dateA);
    });
    return filtered;
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>\"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '\"': "&quot;", "'": "&#39;"
    }[char]));
  }

  function youtubeThumbnail(id) {
    return `https://i.ytimg.com/vi/${encodeURIComponent(id)}/maxresdefault.jpg`;
  }

  function mediaMarkup(item) {
    const media = item.media;
    const alt = escapeHTML(media.alt || entryTitle(item.entry, item.sourceIndex));
    if (media.type === "youtube") {
      const id = encodeURIComponent(media.youtubeId);
      return `
        <img class="project-cover-image project-video-thumbnail"
             src="${youtubeThumbnail(media.youtubeId)}"
             data-fallbacks="https://i.ytimg.com/vi/${id}/sddefault.jpg|https://i.ytimg.com/vi/${id}/mqdefault.jpg|https://i.ytimg.com/vi/${id}/hqdefault.jpg"
             alt="${alt} video" loading="lazy" decoding="async">
        <span class="project-video-play" aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false"><path d="M8 5.5v13l10-6.5z"></path></svg>
        </span>`;
    }
    return `<img class="project-cover-image" src="${escapeHTML(media.value)}" alt="${alt}" loading="lazy" decoding="async">`;
  }

  function attachThumbnailFallbacks() {
    grid.querySelectorAll("img[data-fallbacks]").forEach(image => {
      if (image.dataset.fallbackHandlerAttached === "true") return;
      image.dataset.fallbackHandlerAttached = "true";
      image.addEventListener("error", () => {
        const fallbacks = (image.dataset.fallbacks || "").split("|").filter(Boolean);
        const next = fallbacks.shift();
        image.dataset.fallbacks = fallbacks.join("|");
        if (next) image.src = next;
      });
    });
  }

  let currentItems = [];

  function renderCards() {
    currentItems = filteredAndSortedProjects();
    const pageItems = currentItems.slice(0, visibleCount);

    grid.innerHTML = pageItems.map((item, index) => {
      const title = escapeHTML(entryTitle(item.entry, item.sourceIndex));
      const tags = entryTags(item.entry).join(" ");
      const borderClass = borderCategoryClass(item);
      return `
        <article class="project-card${item.media.type === "youtube" ? " has-video" : ""} ${borderClass}"
                 data-index="${index}" data-category="${escapeHTML(tags)}">
          <button class="project-link" type="button" aria-label="Open ${title}">
            <div class="project-image">${mediaMarkup(item)}</div>
          </button>
        </article>`;
    }).join("");

    attachThumbnailFallbacks();
    updateLoadMore();
  }

  function updateLoadMore() {
    const hasMore = visibleCount < currentItems.length;
    if (loadMoreWrap) loadMoreWrap.hidden = !hasMore;
    if (loadMore) loadMore.disabled = !hasMore;
  }

  function setFilter(filter) {
    activeFilter = filter || "all";
    visibleCount = PAGE_SIZE;
    filterButtons.forEach(button => {
      const active = (button.dataset.filter || "all") === activeFilter;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    renderCards();
  }

  buildFilterButtons();
  filterButtons.forEach(button => {
    button.addEventListener("click", () => setFilter(button.dataset.filter || "all"));
  });

  sortSelect?.addEventListener("change", () => {
    activeSort = sortSelect.value || "latest";
    visibleCount = PAGE_SIZE;
    renderCards();
  });

  function renderModalMedia(item) {
    const media = item.media;
    const title = escapeHTML(entryTitle(item.entry, item.sourceIndex));
    if (!gallery || !modal) return;

    if (media.type === "youtube") {
      const embedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(media.youtubeId)}?autoplay=1&rel=0&modestbranding=1`;
      gallery.innerHTML = `
        <div class="portfolio-gallery-item featured is-video">
          <iframe src="${embedUrl}" title="${title}" loading="eager"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>`;
    } else {
      gallery.innerHTML = `
        <figure class="portfolio-gallery-item featured">
          <img src="${escapeHTML(media.value)}" alt="${title}" loading="eager">
        </figure>`;
    }
  }

  function openModal(item, trigger) {
    if (!modal || !gallery) return;
    lastFocused = trigger || document.activeElement;
    if (modalTitle) modalTitle.textContent = "";
    if (modalCategory) modalCategory.textContent = "";
    renderModalMedia(item);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-close")?.focus();
  }

  grid.addEventListener("click", event => {
    const trigger = event.target.closest(".project-link");
    if (!trigger) return;
    const card = trigger.closest(".project-card");
    const index = Number(card?.dataset.index);
    if (Number.isInteger(index) && currentItems[index]) openModal(currentItems[index], trigger);
  });

  function closeModal() {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    gallery?.replaceChildren(); // Stop YouTube playback when closing.
    if (lastFocused && lastFocused.isConnected) lastFocused.focus();
  }

  // Close from the close button, backdrop, or any empty area around the media.
  // The visual panel is fullscreen, so checking only the backdrop is not enough:
  // blank space inside the panel must also behave as an outside click.
  modal?.addEventListener("click", event => {
    const target = event.target;
    const closeControl = target.closest?.("[data-close-modal]");
    if (closeControl) {
      closeModal();
      return;
    }

    // Clicking the actual artwork or video player must not close the preview.
    const mediaContent = target.closest?.(
      ".portfolio-gallery-item img, .portfolio-gallery-item iframe"
    );
    if (mediaContent) return;

    // Includes the dim backdrop and all empty space surrounding the media.
    closeModal();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal?.classList.contains("is-open")) closeModal();
  });

  loadMore?.addEventListener("click", () => {
    visibleCount = Math.min(currentItems.length, visibleCount + PAGE_SIZE);
    renderCards();
  });

  renderCards();
})();
