(() => {
  'use strict';
  const data = window.PORTFOLIO;
  if (!data) return;
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const storage = {
    get(key, fallback) { try { return localStorage.getItem(key) || fallback; } catch { return fallback; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch {} }
  };
  let language = storage.get('me-language', 'en');
  if (!['en', 'ar'].includes(language)) language = 'en';
  let activeFilter = 'all';
  let query = '';
  let galleryIndex = 0;
  let currentProject = null;
  let returnFocus = null;
  let copyTimer;
  const dialog = $('#detail-dialog');
  const text = value => typeof value === 'object' && value !== null ? value[language] : value;
  const choose = (en, ar) => language === 'ar' ? ar : en;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  const lineBreaks = value => escape(value).split(String.fromCharCode(10)).join('<br>');
  const tags = values => values.map(value => '<span>' + escape(value) + '</span>').join('');
  const externalLink = project => project.url ? '<a href="' + escape(project.url) + '" target="_blank" rel="noopener">' + escape(text(project.linkLabel)) + '</a>' : '';

  function localizeContent() {
    const root = document.documentElement;
    document.querySelectorAll('p').forEach(paragraph => paragraph.dir = 'auto');
    document.querySelectorAll('img').forEach(image => {
      if (image.closest('[aria-hidden="true"]')) image.alt = '';
      image.setAttribute('alt', image.getAttribute('alt') || '');
    });
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const parent = node.parentElement;
      if (!parent || parent.closest('script,style,textarea,[data-bidi],svg') || !node.textContent.trim()) return;
      const content = node.textContent.replace(/\+(\d+)/g, '$1+');
      const pattern = root.lang === 'ar' ? /[A-Za-z][A-Za-z0-9@._:/+&’'()#%–—-]*(?:[ \t]+[A-Za-z0-9][A-Za-z0-9@._:/+&’'()#%–—-]*)*|[0-9٠-٩]+(?:[ \t]*[/%+–—:-][ \t]*[0-9٠-٩]*)*/g : /[0-9٠-٩]+(?:[ \t]*[/%+–—:-][ \t]*[0-9٠-٩]*)*/g;
      const matches = [...content.matchAll(pattern)];
      if (!matches.length) return;
      const fragment = document.createDocumentFragment();
      let offset = 0;
      matches.forEach(match => {
        fragment.append(document.createTextNode(content.slice(offset, match.index)));
        const span = document.createElement('span');
        span.dir = 'ltr';
        span.dataset.bidi = 'true';
        if (/[A-Za-z]/.test(match[0])) span.lang = 'en';
        span.textContent = match[0];
        fragment.append(span);
        offset = match.index + match[0].length;
      });
      fragment.append(document.createTextNode(content.slice(offset)));
      node.replaceWith(fragment);
    });
  }
  const localizationObserver = new MutationObserver(() => {
    localizationObserver.disconnect();
    localizeContent();
    localizationObserver.observe(document.body, {childList:true, subtree:true, characterData:true});
  });
  window.localizePortfolio = () => {
    localizationObserver.disconnect();
    localizeContent();
    localizationObserver.observe(document.body, {childList:true, subtree:true, characterData:true});
  };

  function projectVisual(project) {
    const detailLabel = choose('View project: ', 'افتح المشروع: ') + text(project.title);
    let content = '<span class="project-status">' + escape(text(project.status)) + '</span>';
    if (project.image) {
      content += '<span class="browser-bar" aria-hidden="true">' + escape(project.browserLabel) + '</span><img class="project-image" src="' + escape(project.image) + '" alt="' + escape(text(project.imageLabel)) + '" width="1440" height="1000" loading="eager" decoding="async">';
    } else {
      content += '<span class="preview-watermark" aria-hidden="true">' + escape(project.preview.mark) + '</span><span class="capability-preview" aria-hidden="true"><span class="preview-meta">' + escape(project.preview.subtitle) + '</span><span class="preview-big ' + (project.id === 'aeterna' ? 'legal-wordmark' : '') + '">' + lineBreaks(project.preview.title) + '</span><span class="preview-steps">' + tags(project.preview.steps) + '</span></span><span class="capability-label">' + choose('CAPABILITY OVERVIEW / NOT A SCREENSHOT', 'ملخص إمكانيات / ليس لقطة شاشة') + '</span>';
    }
    content += '<span class="project-open" aria-hidden="true">↗</span>';
    return '<button class="project-visual visual-' + project.visual + '" type="button" data-project="' + project.id + '" aria-label="' + escape(detailLabel) + '">' + content + '</button>';
  }

  function renderProjects() {
    const normalized = query.trim().toLocaleLowerCase();
    const visible = data.projects.filter(project => (activeFilter === 'all' || project.category === activeFilter) && (!normalized || [project.title.en, project.title.ar, project.summary.en, project.summary.ar, ...project.tags].join(' ').toLocaleLowerCase().includes(normalized)));
    $('#project-grid').innerHTML = visible.map(project => !project.image ? '<article class="capability-row"><button type="button" data-project="' + project.id + '"><strong>' + escape(text(project.title)) + '</strong><span>' + escape(text(project.summary)) + '</span><span aria-hidden="true">↗</span></button></article>' : '<article class="project-card">' + projectVisual(project) + '<div class="project-info"><div class="project-meta"><span>' + escape(text(project.sector)) + '</span><span>' + project.number + ' / 08</span></div><div class="project-title-row"><h3>' + escape(text(project.title)) + '</h3><button class="card-detail-button" type="button" data-project="' + project.id + '" aria-label="' + escape(choose('View project: ', 'افتح المشروع: ') + text(project.title)) + '">↗</button></div><p>' + escape(text(project.summary)) + '</p><div class="project-tags">' + tags(project.tags) + '</div><div class="project-actions"><button type="button" data-project="' + project.id + '">' + choose('Inside the project ↗', 'تفاصيل المشروع ↗') + '</button>' + externalLink(project) + '</div></div></article>').join('');
    $('#project-count').innerHTML = '<span dir="ltr">' + String(visible.length).padStart(2, '0') + ' / ' + String(data.projects.length).padStart(2, '0') + '</span> <span>' + choose('PROJECTS', 'مشاريع') + '</span>';
    $('#empty-state').hidden = visible.length > 0;
  }

  function renderExperience() {
    $('#timeline').innerHTML = data.experience.map(item => '<article class="timeline-item"><div class="timeline-meta"><span>' + escape(text(item.period)) + '</span>' + (item.current ? '<span class="current-badge">' + choose('CURRENT', 'حالياً') + '</span>' : '') + '</div><h3>' + escape(text(item.role)) + '</h3><div class="company">' + escape(text(item.company)) + '</div><p>' + escape(text(item.description)) + '</p></article>').join('');
    $('#services-grid').innerHTML = data.services.map(service => '<article class="service-card"><div class="service-top"><span class="service-number">' + service.number + ' /</span><span class="service-icon" aria-hidden="true">' + service.icon + '</span></div><h3>' + escape(text(service.title)) + '</h3><p>' + escape(text(service.description)) + '</p><div class="service-stack">' + service.stack + '</div></article>').join('');
  }

  function setLanguage(nextLanguage) {
    language = nextLanguage;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    all('[data-en][data-ar]').forEach(element => { element.textContent = element.dataset[language]; });
    all('[data-en-placeholder]').forEach(element => { element.placeholder = element.dataset[language + 'Placeholder']; });
    $('#language-toggle').textContent = choose('عربي', 'EN');
    $('#language-toggle').setAttribute('aria-label', choose('Switch to Arabic', 'التبديل إلى الإنجليزية'));
    $('#project-search').setAttribute('aria-label', choose('Search projects', 'ابحث في المشاريع'));
    $('.filter-group').setAttribute('aria-label', choose('Filter projects', 'فلتر المشاريع'));
    $('#dialog-close').setAttribute('aria-label', choose('Close dialog', 'اقفل النافذة'));
    document.title = choose('Mohamed Elsayed — Operations × Engineering', 'محمد السيد — التشغيل × البرمجة');
    $('#menu-toggle').setAttribute('aria-label', choose('Open navigation', 'افتح القائمة'));
    renderProjects();

    renderExperience();
    all('[data-en-alt]').forEach(element => { element.alt = element.dataset[language + 'Alt']; });
    all('[data-en-label]').forEach(element => { element.setAttribute('aria-label', element.dataset[language + 'Label']); });
    $('#language-toggle').lang = choose('ar', 'en');
    if (currentProject && dialog.open) { const focus = returnFocus; openProject(currentProject.id); returnFocus = focus; }
    window.localizePortfolio?.();
    storage.set('me-language', language);
  }

  function setTheme(theme) {
    if (!['carbon', 'paper', 'blueprint'].includes(theme)) theme = 'carbon';
    document.documentElement.dataset.theme = theme;
    all('input[name="theme"]').forEach(input => { input.checked = input.value === theme; });
    $('meta[name="theme-color"]').content = { carbon: '#101211', paper: '#f2efe7', blueprint: '#0d1827' }[theme];
    storage.set('me-theme', theme);
  }

  function openDialog(kicker) {
    returnFocus = document.activeElement;
    $('#dialog-kicker').textContent = kicker;
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('dialog-open');
    dialog.scrollTop = 0;
    $('#dialog-close').focus({ preventScroll: true });
  }

  function galleryMarkup(project) {
    if (!project.gallery?.length) return '';
    const first = project.gallery[0];
    return '<div class="dialog-gallery"><img id="gallery-image" decoding="async" src="' + first.src + '" alt="' + escape(text(first.caption)) + '"><div class="gallery-controls"><span class="gallery-caption" id="gallery-caption">' + escape(text(first.caption)) + '</span><div><button type="button" id="gallery-previous" aria-label="' + choose('Previous screenshot', 'الصورة السابقة') + '"' + (project.gallery.length === 1 ? ' disabled' : '') + '>←</button><span id="gallery-count" class="mono">1 / ' + project.gallery.length + '</span><button type="button" id="gallery-next" aria-label="' + choose('Next screenshot', 'الصورة التالية') + '"' + (project.gallery.length === 1 ? ' disabled' : '') + '>→</button></div></div></div>';
  }

  function storyMarkup(project) {
    const story = data.stories[project.id];
    const localized = pair => pair[language === 'ar' ? 1 : 0];
    const chapters = [
      [choose('The problem', 'المشكلة'), text(project.challenge)],
      [choose('The idea', 'الفكرة'), localized(story[0]) + '. ' + localized(story[1])],
      [choose('The solution', 'الحل'), text(project.solution)],
      [choose('What was built', 'اللي اتبنى'), localized(story[2]) + '. ' + localized(story[3])]
    ];
    return '<section class="project-story" aria-label="' + choose('The project story', 'قصة المشروع') + '"><div class="story-heading"><span class="eyebrow">' + choose('BEHIND THE BUILD', 'ورا كل مشروع') + '</span><span>' + choose('Problem → Idea → Solution → Delivery', 'مشكلة ← فكرة ← حل ← تنفيذ') + '</span></div><ol class="story-chapters">' + chapters.map((chapter, index) => '<li><span class="story-number" aria-hidden="true">0' + (index + 1) + '</span><div><h3>' + escape(chapter[0]) + '</h3><p>' + escape(chapter[1]) + '</p></div></li>').join('') + '</ol></section>';
  }

  function openProject(id) {
    const project = data.projects.find(item => item.id === id);
    if (!project) return;
    currentProject = project;
    galleryIndex = 0;
    $('#dialog-content').innerHTML = '<div class="dialog-inner"><h2 id="dialog-title">' + escape(text(project.title)) + '</h2><p class="dialog-description">' + escape(text(project.description)) + '</p>' + galleryMarkup(project) + storyMarkup(project) + '<div class="case-grid"><div class="case-block"><h3>' + choose('What is inside', 'إمكانيات المشروع') + '</h3><ul>' + text(project.features).map(feature => '<li>' + escape(feature) + '</li>').join('') + '</ul></div><div class="case-block"><h3>' + choose('Built around', 'تقنيات ومجالات') + '</h3><div class="project-tags">' + tags(project.tags) + '</div><p style="margin-top:14px">' + escape(text(project.status)) + '</p></div></div><div class="dialog-foot">' + (project.url ? '<a class="button button-accent" href="' + project.url + '" target="_blank" rel="noopener">' + escape(text(project.linkLabel)) + '</a>' : '') + '<a class="text-link" href="mailto:mohamedzoz31@gmail.com?subject=' + encodeURIComponent('Let’s discuss ' + project.title.en) + '">' + choose('Discuss a similar project ↗', 'نتكلم عن مشروع مشابه ↗') + '</a></div><p class="dialog-note">' + escape(text(project.note)) + '</p></div>';
    openDialog(text(project.sector));
  }

  function openCertificate(id) {
    const certificate = data.certificates.find(item => item.id === id);
    if (!certificate) return;
    currentProject = null;
    $('#dialog-content').innerHTML = '<div class="dialog-inner"><h2 id="dialog-title">' + escape(text(certificate.title)) + '</h2><p class="dialog-description">' + escape(certificate.provider) + ' · ' + escape(text(certificate.date)) + '</p><img class="full-certificate" decoding="async" src="' + certificate.image + '" alt="' + escape(text(certificate.title) + ' — ' + certificate.provider) + '"><div class="dialog-foot"><a class="button button-accent" href="' + certificate.pdf + '" target="_blank" rel="noopener">' + choose('Open original PDF ↗', 'افتح ملف PDF الأصلي ↗') + '</a></div><p class="dialog-note">' + choose('A course completion certificate from the original local document.', 'شهادة إتمام تدريب من المستند الأصلي الموجود محلياً.') + '</p></div>';
    openDialog(choose('LEARNING / CERTIFICATE', 'التعلم / شهادة تدريب'));
  }

  function moveGallery(direction) {
    if (!currentProject?.gallery?.length) return;
    galleryIndex = (galleryIndex + direction + currentProject.gallery.length) % currentProject.gallery.length;
    const item = currentProject.gallery[galleryIndex];
    $('#gallery-image').src = item.src;
    $('#gallery-image').alt = text(item.caption);
    $('#gallery-caption').textContent = text(item.caption);
    $('#gallery-count').textContent = (galleryIndex + 1) + ' / ' + currentProject.gallery.length;
  }

  function closeMenu() {
    $('#mobile-nav').hidden = true;
    $('#menu-toggle').setAttribute('aria-expanded', 'false');
    $('#menu-toggle').setAttribute('aria-label', choose('Open navigation', 'افتح القائمة'));
  }

  $('#language-toggle').addEventListener('click', () => { clearTimeout(copyTimer); setLanguage(language === 'en' ? 'ar' : 'en'); });
  all('input[name="theme"]').forEach(input => input.addEventListener('change', () => setTheme(input.value)));
  $('.filter-group').addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    activeFilter = button.dataset.filter;
    all('[data-filter]').forEach(item => { const selected = item === button; item.classList.toggle('active', selected); item.setAttribute('aria-pressed', String(selected)); });
    renderProjects();
  });
  $('#project-search').addEventListener('input', event => { query = event.target.value; renderProjects(); });
  $('#reset-search').addEventListener('click', () => {
    query = '';
    activeFilter = 'all';
    $('#project-search').value = '';
    all('[data-filter]').forEach(button => { const selected = button.dataset.filter === 'all'; button.classList.toggle('active', selected); button.setAttribute('aria-pressed', String(selected)); });
    renderProjects();
    $('#project-search').focus({ preventScroll: true });
  });
  document.addEventListener('click', event => {
    const projectButton = event.target.closest('[data-project]');
    const certificateButton = event.target.closest('[data-certificate]');
    if (projectButton) openProject(projectButton.dataset.project);
    if (certificateButton) openCertificate(certificateButton.dataset.certificate);
    if (event.target.closest('#gallery-next')) moveGallery(1);
    if (event.target.closest('#gallery-previous')) moveGallery(-1);
    if (!event.target.closest('.site-header')) closeMenu();
  });
  $('#dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
  dialog.addEventListener('close', () => { document.body.classList.remove('dialog-open'); currentProject = null; if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true }); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') { closeMenu(); if (dialog.open) dialog.close(); }
    if (dialog.open && currentProject?.gallery?.length > 1) {
      if (event.key === 'ArrowRight') { event.preventDefault(); moveGallery(1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); moveGallery(-1); }
    }
  });
  $('#menu-toggle').addEventListener('click', () => {
    const isOpen = $('#menu-toggle').getAttribute('aria-expanded') === 'true';
    $('#mobile-nav').hidden = isOpen;
    $('#menu-toggle').setAttribute('aria-expanded', String(!isOpen));
    $('#menu-toggle').setAttribute('aria-label', isOpen ? choose('Open navigation', 'افتح القائمة') : choose('Close navigation', 'اقفل القائمة'));
  });
  all('#mobile-nav a').forEach(link => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => { if (window.innerWidth > 820) closeMenu(); }, { passive: true });
  $('#copy-email').addEventListener('click', async () => {
    const button = $('#copy-email');
    clearTimeout(copyTimer);
    try {
      await navigator.clipboard.writeText('mohamedzoz31@gmail.com');
      const message = choose('Copied ✓', 'اتنسخ ✓');
      button.textContent = message;
      $('#copy-status').textContent = message;
    } catch {
      button.textContent = choose('Use the email link', 'استخدم رابط الإيميل');
      $('#copy-status').textContent = choose('Clipboard unavailable. Use the email link.', 'النسخ غير متاح. استخدم رابط الإيميل.');
    }
    copyTimer = setTimeout(() => { button.textContent = choose('Copy email', 'انسخ الإيميل'); $('#copy-status').textContent = ''; }, 3500);
  });
  let scrollPending = false;
  function updateProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    $('.reading-progress').style.width = (max > 0 ? Math.min(100, window.scrollY / max * 100) : 0) + '%';
    scrollPending = false;
  }
  window.addEventListener('scroll', () => { if (!scrollPending) { scrollPending = true; requestAnimationFrame(updateProgress); } }, { passive: true });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) all('.desktop-nav a').forEach(link => { if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
    }, { rootMargin: '-10% 0px -65% 0px' });
    all('main section[id]').forEach(section => observer.observe(section));
  }
  window.addEventListener('portfolio-command', event => {
    const action = event.detail;
    if (action?.type === 'project') openProject(action.id);
    if (action?.type === 'theme') setTheme(action.id);
    if (action?.type === 'language') setLanguage(language === 'en' ? 'ar' : 'en');
  });
  setTheme(storage.get('me-theme', 'carbon'));
  setLanguage(language);
  updateProgress();
})();

