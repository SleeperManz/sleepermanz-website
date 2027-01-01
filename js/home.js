(() => {
  const config = window.SleeperManzHomeConfig || {};
  const heroConfig = config.hero || {};
  const slides = Array.isArray(heroConfig.slides) && heroConfig.slides.length ? heroConfig.slides : [{ image: "" }];
  const stage = document.getElementById('home-hero-slides');
  const dots = document.getElementById('home-hero-dots');
  const controls = document.getElementById('home-hero-controls');

  const safe = (value) => String(value ?? '').replace(/[&<>"]/g, char => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'
  }[char]));
  const imageStyle = (path) => path ? ` style="background-image:url('${safe(path).replace(/['()\\]/g, '')}')"` : '';

  // Hero slideshow
  if (stage && dots && controls) {
    let active = 0;
    let timer = null;
    const interval = Math.max(2500, Number(heroConfig.interval) || 5000);
    stage.innerHTML = slides.map((slide, index) =>
      `<div class="hero-slide${index === 0 ? ' is-active' : ''}"${imageStyle(slide.image)} role="img" aria-label="${safe(slide.alt || `Hero slide ${index+1}`)}"></div>`
    ).join('');
    dots.innerHTML = slides.map((_, index) =>
      `<button type="button" class="hero-dot${index === 0 ? ' is-active' : ''}" data-slide="${index}" aria-label="Go to slide ${index+1}" aria-pressed="${index===0}"></button>`
    ).join('');
    const slideEls = [...stage.children];
    const dotEls = [...dots.children];
    const show = (next) => {
      active = (next + slides.length) % slides.length;
      slideEls.forEach((el, i) => el.classList.toggle('is-active', i === active));
      dotEls.forEach((el, i) => {
        el.classList.toggle('is-active', i === active);
        el.setAttribute('aria-pressed', String(i === active));
      });
    };
    const stop = () => { if (timer) clearInterval(timer); timer = null; };
    const start = () => {
      stop();
      if (heroConfig.autoplay !== false && slides.length > 1) timer = setInterval(() => show(active + 1), interval);
    };
    dots.addEventListener('click', event => {
      const button = event.target.closest('[data-slide]');
      if (button) { show(Number(button.dataset.slide)); start(); }
    });
    if (slides.length <= 1) controls.hidden = true;
    start();
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop(); else start();
    });
  }

  // Our Games cards
  const games = Array.isArray(config.games) ? config.games : [];
  const gamesRoot = document.getElementById('home-games-list');
  if (gamesRoot) {
    gamesRoot.innerHTML = games.map((game, index) => `
      <article class="game" data-game-id="${safe(game.id || index)}">
        <div class="cover ${safe(game.coverClass || '')}"${imageStyle(game.cover)}>
          ${game.cover ? '' : '<span class="ph">Cover placeholder</span>'}
          ${game.cover ? `<img src="${safe(game.cover)}" alt="${safe(game.title)} cover" style="width:100%;height:100%;object-fit:cover;display:block;">` : ''}
        </div>
        <div class="game-info">
          <div class="top"><h3>${safe(game.title)}</h3><span class="status ${safe(game.statusType || '')}">${safe(game.status)}</span></div>
          <div class="game-genres">${(game.tags || []).map(tag => `<span>${safe(tag)}</span>`).join('')}</div>
          <p>${safe(game.description)}</p>
          <button class="more project-trigger" type="button" data-game-index="${index}">View project ↗</button>
        </div>
      </article>`).join('');
  }

  // Specialization focus points (separate from the Our Skills image cards)
  const specialization = Array.isArray(config.specialization) ? config.specialization : [];
  const specializationRoot = document.getElementById('home-skills-list');
  if (specializationRoot) {
    specializationRoot.innerHTML = specialization.map((item, index) => `
      <article>
        <div class="num"><img src="assets/images/home/specialization/${String(index + 1).padStart(2, '0')}.svg" alt="" aria-hidden="true"></div>
        <div><h3>${safe(item.title)}</h3><p>${safe(item.description)}</p></div>
      </article>`).join('');
  }

  // Our Skills image cards — populated from data/home-data.js
  const skills = Array.isArray(config.skills) ? config.skills : [];
  const skillsRoot = document.getElementById('home-our-skills-list');
  if (skillsRoot) {
    const defaultPlaceholder = (skill) =>
      skill.id === 'game-development' ? 'Gameplay placeholder' : 'Artwork placeholder';

    skillsRoot.innerHTML = skills.map((skill) => `
      <article class="skill">
        <div class="visual ${safe(skill.visualClass || '')}">
          ${skill.image
            ? `<img src="${safe(skill.image)}" alt="${safe(skill.title)}" loading="lazy">`
            : `<span class="ph">${safe(skill.placeholder || defaultPlaceholder(skill))}</span>`}
        </div>
        <div class="caption">
          <h3>${safe(skill.title)}</h3>
          <p>${safe(skill.description)}</p>
        </div>
      </article>`).join('');
  }

  // Team portraits
  const team = Array.isArray(config.team) ? config.team : [];
  const teamRoot = document.getElementById('home-team-list');
  if (teamRoot) {
    teamRoot.innerHTML = team.map(member => `
      <div class="member">
        <div class="avatar">${member.avatar ? `<img src="${safe(member.avatar)}" alt="${safe(member.name)}" style="width:100%;height:100%;object-fit:cover;display:block;">` : ''}</div>
        <strong>${safe(member.name)}</strong><small>${safe(member.role)}</small>
      </div>`).join('');
  }

  // Reusable Game Detail Modal
  const modal = document.getElementById('projectModal');
  const modalClose = modal?.querySelector('.modal-close');
  const modalGallery = document.getElementById('modalGallery');
  const modalLink = document.getElementById('modalProjectLink');
  let lastProjectTrigger = null;

  const setText = (id, value, fallback = '') => {
    const node = document.getElementById(id);
    if (node) node.textContent = value || fallback;
  };

  const renderProjectGallery = (project) => {
    if (!modalGallery) return;

    const items = [];
    if (project.cover) {
      items.push({ src: project.cover, alt: `${project.title || 'Project'} cover`, label: 'Project cover' });
    }

    (Array.isArray(project.gallery) ? project.gallery : []).forEach((entry, index) => {
      if (typeof entry === 'string' && entry.trim()) {
        items.push({ src: entry, alt: `${project.title || 'Project'} image ${index + 1}`, label: `Project image ${index + 1}` });
      } else if (entry && typeof entry === 'object' && (entry.src || entry.image)) {
        const src = entry.src || entry.image;
        items.push({
          src,
          alt: entry.alt || `${project.title || 'Project'} image ${index + 1}`,
          label: entry.label || `Project image ${index + 1}`
        });
      }
    });

    // Show placeholders only if the project does not have any configured artwork.
    if (!items.length) {
      items.push({ label: 'Project cover placeholder' });
      for (let i = 1; i < 8; i++) items.push({ label: 'Project image placeholder' });
    }

    modalGallery.innerHTML = items.map((item, index) => `
      <div class="modal-shot${index === 0 ? ' featured' : ''}${item.src ? '' : ' is-placeholder'}">
        ${item.src
          ? `<img src="${safe(item.src)}" alt="${safe(item.alt || '')}" loading="${index === 0 ? 'eager' : 'lazy'}">`
          : `<span>${safe(item.label || 'Project image placeholder')}</span>`}
      </div>
    `).join('');
    modalGallery.scrollTop = 0;
  };

  const openProjectModal = (project, trigger) => {
    if (!modal || !project) return;

    lastProjectTrigger = trigger || document.activeElement;

    setText('modalKicker', `${project.studio || 'Sleeper Manz'} · ${project.projectType || 'Game Project'}`);
    setText('modalTitle', project.title, 'Untitled Project');
    setText('modalDescription', project.description, 'Project details will be available soon.');
    setText('modalStatus', project.status, 'In Development');
    setText('modalStudio', project.studio, 'Sleeper Manz');

    const tagsNode = document.getElementById('modalTags');
    if (tagsNode) {
      const tags = Array.isArray(project.tags) ? project.tags : [];
      tagsNode.innerHTML = tags.map(tag => `<span>${safe(tag)}</span>`).join('');
      tagsNode.hidden = tags.length === 0;
    }

    // Optional extended metadata: platform, release window, genre, or other fields.
    const metaNode = document.getElementById('modalMeta');
    if (metaNode) {
      const meta = [
        { label: 'Development Status', value: project.status },
        { label: 'Studio', value: project.studio || 'Sleeper Manz' },
        ...(Array.isArray(project.details) ? project.details : [])
      ].filter(item => item && item.value);
      metaNode.innerHTML = meta.map(item =>
        `<div><strong>${safe(item.label || 'Details')}</strong><span>${safe(item.value)}</span></div>`
      ).join('');
      metaNode.hidden = meta.length === 0;
    }

    renderProjectGallery(project);

    if (modalLink) {
      const url = typeof project.projectUrl === 'string' ? project.projectUrl.trim() : '';
      modalLink.textContent = 'View Project →';
      modalLink.innerHTML = 'View Project <span>→</span>';
      if (url) {
        modalLink.href = url;
        modalLink.classList.remove('is-disabled');
        modalLink.removeAttribute('aria-disabled');
        modalLink.removeAttribute('title');
        if (/^https?:\/\//i.test(url)) {
          modalLink.target = '_blank';
          modalLink.rel = 'noopener noreferrer';
        } else {
          modalLink.removeAttribute('target');
          modalLink.removeAttribute('rel');
        }
      } else {
        modalLink.removeAttribute('href');
        modalLink.removeAttribute('target');
        modalLink.removeAttribute('rel');
        modalLink.classList.add('is-disabled');
        modalLink.setAttribute('aria-disabled', 'true');
        modalLink.title = 'Add projectUrl to this game in data/home-data.js';
      }
    }

    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('open');
    document.body.classList.add('modal-open');
    modalClose?.focus({ preventScroll: true });
  };

  const closeProjectModal = () => {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');

    const trigger = lastProjectTrigger;
    lastProjectTrigger = null;
    if (trigger && trigger.isConnected && typeof trigger.focus === 'function') {
      trigger.focus({ preventScroll: true });
    }
  };

  if (modal) {
    // Delegated click handling remains attached to the stable card container,
    // so cards keep working after the modal has been opened and closed repeatedly.
    if (gamesRoot) {
      gamesRoot.addEventListener('click', event => {
        const trigger = event.target.closest('.project-trigger[data-game-index]');
        if (!trigger || !gamesRoot.contains(trigger)) return;
        event.preventDefault();
        const project = games[Number(trigger.dataset.gameIndex)];
        openProjectModal(project, trigger);
      });
    }

    modalClose?.addEventListener('click', closeProjectModal);

    modal.addEventListener('click', event => {
      if (event.target === modal) closeProjectModal();
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && modal.classList.contains('open')) {
        event.preventDefault();
        closeProjectModal();
      }
    });

    // Ensure a fresh page always starts with the dialog closed and body scroll enabled.
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }
})();
