(() => {
  'use strict';

  const root = document.documentElement;
  const VOICE_CONFIG = Object.assign(
    {
      characterName: 'Mohamed Elsayed',
      characterNameAr: 'محمد السيد',
      forceArabicAudio: true,
      allowEnglishAudio: false,
      autoplayDefault: true,
      showCaption: false,
      playbackRate: 1.16
    },
    window.ZOZ_VOICE_CONFIG || {}
  );

  const lines = Object.fromEntries((window.COMPANION_LINES || []).map((line) => [line.id, line]));
  const choose = (en, ar) => (root.lang === 'ar' ? ar : en);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 600px)');
  const mobileQ = matchMedia('(max-width: 1023px)');
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const now = () => performance.now();

  /* Preserve subtle hero footer status bar + replay trigger */
  const said = document.createElement('p');
  said.className = 'companion-said';
  said.hidden = true;
  said.setAttribute('dir', 'auto');

  const invite = document.createElement('div');
  invite.className = 'companion-invite';
  invite.innerHTML =
    '<span class="companion-invite-note"></span>' +
    '<div>' +
    '<button id="companion-start" type="button" hidden aria-hidden="true" tabindex="-1"><span></span><b aria-hidden="true">✳</b></button>' +
    '<button id="companion-listen" type="button"><span aria-hidden="true">♪</span><span></span></button>' +
    '</div>';

  const heroFooter = document.querySelector('.hero-footer');
  if (heroFooter) {
    heroFooter.before(invite);
    invite.append(said);
  }

  /* Primary floating companion stage */
  const world = document.createElement('aside');
  world.id = 'pocket-companion';
  world.className = 'pocket-companion';
  world.hidden = true;
  world.innerHTML =
    '<div class="companion-stage">' +
      '<div class="companion-caption" hidden>' +
        '<p dir="auto" aria-live="polite" aria-atomic="true"></p>' +
        '<button type="button" id="companion-action" hidden></button>' +
      '</div>' +
      '<button class="companion-person" type="button">' +
        '<canvas aria-hidden="true"></canvas>' +
        '<img width="374" height="841" alt="" hidden loading="eager">' +
      '</button>' +
      '<button id="zoz-unmute" class="zoz-unmute-pill" type="button" hidden></button>' +
      '<div class="companion-controls">' +
        '<button id="companion-sound" type="button" aria-pressed="true">♪<span class="companion-mute-mark" aria-hidden="true">/</span></button>' +
        '<button id="companion-pause" type="button" aria-pressed="false">Ⅱ</button>' +
        '<button id="companion-close" type="button">×</button>' +
      '</div>' +
    '</div>';
  document.body.append(world);

  const stage = world.querySelector('.companion-stage');
  const person = world.querySelector('.companion-person');
  const canvas = world.querySelector('canvas');
  const fallback = world.querySelector('img');
  const caption = world.querySelector('.companion-caption');
  const speech = caption.querySelector('p');
  const action = world.querySelector('#companion-action');
  const unmutePill = world.querySelector('#zoz-unmute');
  const sound = world.querySelector('#companion-sound');
  const pause = world.querySelector('#companion-pause');
  const closeButton = world.querySelector('#companion-close');
  const start = invite.querySelector('#companion-start');
  const listen = invite.querySelector('#companion-listen');

  const reopen = document.createElement('button');
  reopen.id = 'companion-reopen';
  reopen.className = 'companion-reopen';
  reopen.type = 'button';
  const siteFooter = document.querySelector('.site-footer');
  if (siteFooter) siteFooter.append(reopen);

  const originalStar = document.querySelector('.hero-star');
  const star = document.createElement('button');
  star.type = 'button';
  star.id = 'companion-star';
  if (originalStar) {
    star.className = originalStar.className;
    star.textContent = originalStar.textContent;
    originalStar.replaceWith(star);
  } else {
    star.className = 'hero-star';
    star.textContent = '✳';
  }

  /* Audio setup: always Egyptian Arabic while allowEnglishAudio === false */
  const audio = new Audio();
  audio.preload = 'auto';
  const audioType = audio.canPlayType('audio/ogg; codecs="opus"') ? 'ogg' : 'mp3';

  let voice = (() => {
    try {
      const saved = localStorage.getItem('zoz-voice');
      if (saved === '0') return false;
      if (saved === '1') return true;
      return VOICE_CONFIG.autoplayDefault !== false;
    } catch (e) {
      return VOICE_CONFIG.autoplayDefault !== false;
    }
  })();

  let active = false;
  let paused = false;
  let puppet = null;
  let puppetLoading = null;
  let portalNode = null;
  let portalTimer = null;
  let introFollowTimer = null;

  /* Character motion & scene state */
  const RUN = { src: 'zoz-run-11.webp?v=20261208c', frames: 11, fw: 132, fh: 262, stride: 61.6, cycle: 0.458, idle: 8 };
  const runSpeed = RUN.stride / RUN.cycle;
  const sheet = new Image();
  sheet.decoding = 'async';
  let sheetReady = false;
  sheet.addEventListener('load', () => {
    sheetReady = true;
    if (mode === 'run') draw();
  });
  sheet.src = RUN.src;

  let mode = 'idle';
  let phase = 'boot';
  let currentLine = 'hello';
  let pose = 'hello';
  let runDir = 1;
  let facing = 1;
  let seated = 0;
  let depthScale = 1;
  let runStartScale = 1;
  let gait = 0;
  let runTarget = 0;
  let runTargetY = 0;
  let runFromX = 0;
  let runFromY = 0;
  let runDistance = 0;
  let runStartTime = 0;
  let runDurationMs = 600;
  let lastLoop = 0;
  let frame = 0;

  let position = { x: 24, y: 180 };
  let lastActivity = 0;
  let lastQuip = -Infinity;
  let lastScrollCheckY = window.scrollY || 0;
  let lastScrollCheckT = now();
  let previousFocus = null;
  let actionTarget = null;
  let blink = false;
  let pokeIndex = 0;
  let lookValue = 0;
  let lookTarget = 0;
  let lookHoldUntil = 0;
  let strideValue = 0;
  let tiltValue = 0;
  let hopUntil = 0;
  let squashUntil = 0;
  let textTalkUntil = 0;

  let autoplayBlocked = false;
  let pendingVoiceId = null;
  let unlockArmed = false;

  let captionTimer = null;
  let idleTimer = null;
  let blinkTimer = null;
  let blinkOpenTimer = null;
  let resizeTimer = null;
  let controlsTimer = null;
  let followTimer = null;
  let idleTimers = [];
  let seenSections = new Set(['home']);
  const seenCameos = new Set();

  function viewWidth() {
    const client = document.documentElement.clientWidth || 0;
    const inner = window.innerWidth || 0;
    return client && inner ? Math.min(client, inner) : client || inner || 375;
  }

  function viewHeight() {
    return window.innerHeight || document.documentElement.clientHeight || 720;
  }

  function headerBottom() {
    const header = document.querySelector('.site-header');
    if (!header) return 72;
    const rect = header.getBoundingClientRect();
    return Math.max(64, Math.round(rect.bottom + 6));
  }

  function size() {
    const vw = viewWidth();
    if (compact.matches) return { width: 50, height: Math.round((50 * 841) / 374) };
    if (mobileQ.matches) return { width: 58, height: Math.round((58 * 841) / 374) };
    const w = vw >= 1320 ? 70 : 62;
    return { width: w, height: Math.round((w * 841) / 374) };
  }

  function isMenuOrDialogOpen() {
    const mobileNav = document.getElementById('mobile-nav');
    const navOpen = Boolean(mobileNav && !mobileNav.hidden);
    return Boolean(document.querySelector('dialog[open]')) || navOpen;
  }

  function blocked() {
    return document.hidden || isMenuOrDialogOpen();
  }

  function getAudioUrl(line) {
    if (!line || line.audioReady !== true) return null;
    const lang = VOICE_CONFIG.allowEnglishAudio ? (root.lang === 'ar' ? 'ar' : 'en') : 'ar';
    return 'assets/companion-20261206t015215z/' + line.id + '-' + lang + '.' + audioType + '?v=20261208c';
  }

  function updateUnmutePill() {
    const shouldShow = active && voice && autoplayBlocked && Boolean(pendingVoiceId);
    unmutePill.hidden = !shouldShow;
    unmutePill.textContent = choose('Hear Mohamed (AR) 🔊', 'اسمع محمد 🔊');
    if (active) syncBubbleGeometry();
  }

  function disarmAutoplayUnlock() {
    if (!unlockArmed) return;
    unlockArmed = false;
    document.removeEventListener('click', onFirstGesture, true);
    document.removeEventListener('touchend', onFirstGesture, true);
    document.removeEventListener('mouseup', onFirstGesture, true);
    document.removeEventListener('keydown', onFirstGesture, true);
  }

  function onFirstGesture(event) {
    if (!active || !voice || !autoplayBlocked || !pendingVoiceId) {
      disarmAutoplayUnlock();
      return;
    }
    if (event.target instanceof Element) {
      if (event.target.closest('#companion-sound') || event.target.closest('#companion-close')) {
        disarmAutoplayUnlock();
        return;
      }
    }
    const idToPlay = pendingVoiceId;
    /* Keep listeners armed until play() resolves inside user activation */
    tryPlayAudio(idToPlay, true);
  }

  function armAutoplayUnlock() {
    if (unlockArmed) return;
    unlockArmed = true;
    document.addEventListener('click', onFirstGesture, { capture: true, passive: true });
    document.addEventListener('touchend', onFirstGesture, { capture: true, passive: true });
    document.addEventListener('mouseup', onFirstGesture, { capture: true, passive: true });
    document.addEventListener('keydown', onFirstGesture, { capture: true, passive: true });
  }

  function stopAudio() {
    try {
      audio.pause();
    } catch (e) {}
    textTalkUntil = 0;
    world.classList.remove('is-talking');
  }

  function tryPlayAudio(lineId, isUserGesture = false) {
    const line = lines[lineId];
    const url = getAudioUrl(line);
    if (!voice || !url || blocked()) {
      stopAudio();
      return false;
    }
    try {
      audio.pause();
      audio.currentTime = 0;
    } catch (e) {}
    if (!audio.src || !audio.src.endsWith(url)) {
      audio.src = url;
    }
    audio.playbackRate = clamp(Number(VOICE_CONFIG.playbackRate) || 1.16, 0.8, 1.8);
    if ('preservesPitch' in audio) audio.preservesPitch = true;
    const p = audio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        if (!active || !voice) {
          audio.pause();
          return;
        }
        autoplayBlocked = false;
        pendingVoiceId = null;
        disarmAutoplayUnlock();
        updateUnmutePill();
        world.classList.add('is-talking');
      }).catch((err) => {
        world.classList.remove('is-talking');
        if (!active || !voice) return;
        const name = err && err.name;
        if (name === 'NotAllowedError' || name === 'AbortError' || !name) {
          autoplayBlocked = true;
          pendingVoiceId = lineId;
          updateUnmutePill();
          armAutoplayUnlock();
        } else if (!isUserGesture) {
          autoplayBlocked = false;
        }
      });
    } else {
      autoplayBlocked = false;
      pendingVoiceId = null;
      disarmAutoplayUnlock();
      updateUnmutePill();
      world.classList.add('is-talking');
    }
    return true;
  }

  function labels() {
    const noteEl = invite.querySelector('.companion-invite-note');
    if (noteEl) {
      noteEl.textContent = choose(
        'Mohamed Elsayed — pocket edition (Egyptian Arabic voice)',
        'محمد السيد… نسخة الجيب الفكاهية من صاحب الموقع.'
      );
    }
    start.querySelector('span').textContent = choose('Meet Mohamed', 'قابل محمد');
    listen.lastElementChild.textContent = choose('Hear voice tour', 'اسمع صوت محمد');
    start.setAttribute('aria-expanded', String(active));
    start.setAttribute('aria-controls', world.id);
    invite.classList.toggle('has-active-companion', active);
    world.dataset.captions = VOICE_CONFIG.showCaption === false ? 'off' : 'on';
    world.setAttribute('aria-label', choose('Mohamed Elsayed, interactive portfolio guide', 'محمد السيد، الدليل التفاعلي للموقع'));
    person.setAttribute('aria-label', choose('Mohamed Elsayed. Tap for a quick reaction.', 'محمد السيد. اضغط للتفاعل.'));
    sound.setAttribute('aria-label', voice ? choose('Mute character voice', 'اكتم صوت محمد') : choose('Unmute character voice', 'شغّل صوت محمد'));
    sound.setAttribute('aria-pressed', String(voice));
    sound.classList.toggle('is-on', voice);
    pause.setAttribute('aria-label', paused ? choose('Resume motion', 'شغّل الحركة') : choose('Pause in place', 'ثبّت مكانه'));
    pause.setAttribute('aria-pressed', String(paused));
    pause.textContent = paused ? '▶' : 'Ⅱ';
    closeButton.setAttribute('aria-label', choose('Hide character', 'اخفي الشخصية'));
    reopen.textContent = choose('Bring companion back ✳', 'رجّع الشخصية ✳');
    star.setAttribute('aria-label', choose('Wake companion', 'صحّي الشخصية'));
    fallback.alt = choose('Mohamed Elsayed, interactive portfolio companion', 'محمد السيد، مرافق الموقع التفاعلي');
    fallback.decoding = 'async';
    updateUnmutePill();

    if (VOICE_CONFIG.showCaption !== false && !caption.hidden && lines[currentLine]) {
      const line = lines[currentLine];
      speech.textContent = line[root.lang === 'ar' ? 'ar' : 'en'];
      action.textContent = actionLabelFor(line.action);
    }
  }

  function actionLabelFor(kind) {
    if (kind === 'project') return choose('Open PS Cafe ↗', 'افتح مشروع PS Cafe ↗');
    if (kind === 'contact') return choose('Reach out ↗', 'ابعت رسالة ↗');
    return choose('Next highlight ↗', 'كمل الجولة ↗');
  }

  function syncBubbleGeometry() {
    const vw = viewWidth();
    const vh = viewHeight();
    const dims = size();
    const minY = headerBottom();

    const capW = Math.min(compact.matches ? 236 : 272, vw - 20);
    caption.style.width = capW + 'px';

    const absCapLeft = clamp(position.x + dims.width / 2 - capW / 2, 10, vw - capW - 10);
    const relCapLeft = Math.round(absCapLeft - position.x);
    caption.style.left = relCapLeft + 'px';
    caption.style.right = 'auto';

    const tailX = clamp(Math.round(position.x + dims.width / 2 - absCapLeft), 18, capW - 18);
    caption.style.setProperty('--zoz-tail-x', tailX + 'px');

    const estH = caption.offsetHeight || 84;
    const roomAbove = position.y - minY;
    const placeAbove = roomAbove >= estH + 10 || position.y > vh * 0.42;

    caption.classList.remove('is-above', 'is-below', 'is-side');
    stage.classList.remove('has-caption-below');

    if (placeAbove) {
      caption.classList.add('is-above');
      caption.style.bottom = dims.height + 10 + 'px';
      caption.style.top = 'auto';
    } else if (vw >= 760) {
      caption.classList.add('is-side');
      const placeOnLeft = position.x > vw * 0.5;
      const sideX = placeOnLeft
        ? clamp(position.x - capW - 14, 10, vw - capW - 10)
        : clamp(position.x + dims.width + 14, 10, vw - capW - 10);
      caption.style.left = Math.round(sideX - position.x) + 'px';
      caption.style.top = '10px';
      caption.style.bottom = 'auto';
    } else {
      caption.classList.add('is-below');
      stage.classList.add('has-caption-below');
      caption.style.top = dims.height + 54 + 'px';
      caption.style.bottom = 'auto';
    }

    /* Controls always clamp cleanly under feet */
    const ctrlW = compact.matches ? 122 : 126;
    const absCtrlLeft = clamp(position.x + dims.width / 2 - ctrlW / 2, 8, vw - ctrlW - 8);
    const controls = world.querySelector('.companion-controls');
    if (controls) {
      controls.style.width = ctrlW + 'px';
      controls.style.left = Math.round(absCtrlLeft - position.x) + 'px';
      controls.style.right = 'auto';
      controls.style.transform = 'none';
    }

    if (!unmutePill.hidden) {
      const pillW = clamp(unmutePill.offsetWidth || 124, 108, vw - 16);
      const absPillLeft = clamp(position.x + dims.width / 2 - pillW / 2, 8, vw - pillW - 8);
      unmutePill.style.left = Math.round(absPillLeft - position.x) + 'px';
      unmutePill.style.right = 'auto';
      const capBelowOffset =
        !caption.hidden && caption.classList.contains('is-below') ? (caption.offsetHeight || 68) + 62 : 50;
      const roomBelowControls = vh - (position.y + dims.height + capBelowOffset);
      if (roomBelowControls >= 42) {
        unmutePill.style.top = dims.height + capBelowOffset + 'px';
        unmutePill.style.bottom = 'auto';
      } else {
        /* Place beside Zoz toward screen center when docked near viewport bottom */
        const sidePillX =
          position.x > vw / 2
            ? clamp(position.x - pillW - 10, 8, vw - pillW - 8)
            : clamp(position.x + dims.width + 10, 8, vw - pillW - 8);
        unmutePill.style.left = Math.round(sidePillX - position.x) + 'px';
        unmutePill.style.top = Math.round(dims.height * 0.45) + 'px';
        unmutePill.style.bottom = 'auto';
      }
    }
  }

  function updatePosition() {
    const dims = size();
    const vw = viewWidth();
    const vh = viewHeight();
    const minY = headerBottom();
    const maxY = Math.max(minY, vh - dims.height - 54);

    position.x = clamp(position.x, 8, Math.max(8, vw - dims.width - 8));
    position.y = clamp(position.y, minY, maxY);

    stage.style.width = dims.width + 'px';
    stage.style.height = dims.height + 'px';
    stage.style.transform =
      'translate3d(' + position.x.toFixed(2) + 'px,' + position.y.toFixed(2) + 'px,0)';

    syncBubbleGeometry();
  }

  function occupiedRects(ignoreSelector = '') {
    const out = [];
    const sel =
      'p,h1,h2,h3,h4,a,li,button,img,svg,video,input,textarea,fieldset,.education-card,.browser-bar';
    for (const el of document.querySelectorAll(sel)) {
      if (el.closest('#pocket-companion') || el.closest('.zoz-portal')) continue;
      if (ignoreSelector && el.matches(ignoreSelector)) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) continue;
      if (r.bottom < 0 || r.top > viewHeight()) continue;
      const tag = el.tagName;
      if (
        tag === 'IMG' ||
        tag === 'VIDEO' ||
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'FIELDSET' ||
        tag === 'SVG' ||
        tag === 'svg' ||
        tag === 'BUTTON' ||
        tag === 'A' ||
        el.classList.contains('browser-bar') ||
        el.classList.contains('education-card')
      ) {
        out.push(r);
        continue;
      }
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (!node.textContent || !node.textContent.trim()) continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        if (typeof range.getClientRects === 'function') {
          for (const box of range.getClientRects()) {
            if (box.width > 1 && box.height > 1) out.push(box);
          }
        } else {
          out.push(r);
          break;
        }
      }
    }
    return out;
  }

  function overlapsAny(x, y, w, h, rects, pad = 4) {
    for (const r of rects) {
      if (!(r.right + pad < x || r.left - pad > x + w || r.bottom + pad < y || r.top - pad > y + h)) {
        return true;
      }
    }
    return false;
  }

  function visibleSectionId() {
    const center = viewHeight() * 0.44;
    const workflow = document.getElementById('workflow');
    if (workflow) {
      const wr = workflow.getBoundingClientRect();
      if (wr.top <= center && wr.bottom >= center) return 'workflow';
    }
    for (const sec of document.querySelectorAll('main > section[id]')) {
      const r = sec.getBoundingClientRect();
      if (r.top <= center && r.bottom > center) return sec.id;
    }
    return 'home';
  }

  const ANCHOR_MAP = {
    home: '#hero-title',
    work: '#work .section-heading h2',
    workflow: '#workflow-title',
    about: '#about-title',
    expertise: '#services-title',
    journey: '#journey-title',
    learning: '#learning-title',
    contact: '.contact-orb'
  };

  function anchorList() {
    return Object.entries(ANCHOR_MAP)
      .map(([secId, selector]) => {
        const element = document.querySelector(selector);
        if (!element) return null;
        const bounds = element.getBoundingClientRect();
        if (bounds.width < 1 || bounds.height < 1) return null;
        return { secId, selector, element, bounds };
      })
      .filter(Boolean);
  }

  function currentAnchor() {
    const secId = visibleSectionId();
    const list = anchorList();
    const exact = list.find((a) => a.secId === secId);
    if (exact && exact.bounds.bottom > 20 && exact.bounds.top < viewHeight() - 20) return exact;
    const mid = viewHeight() * 0.45;
    let best = null;
    let bestDist = Infinity;
    for (const item of list) {
      const dist =
        item.bounds.top <= mid && item.bounds.bottom >= mid
          ? 0
          : item.bounds.bottom < mid
            ? mid - item.bounds.bottom
            : item.bounds.top - mid;
      if (dist < bestDist) {
        bestDist = dist;
        best = item;
      }
    }
    return best;
  }

  /* Smart layout spot finder: supports card-edge perching on desktop and clean margins on mobile */
  function targetSpot(anchor) {
    const dims = size();
    const vw = viewWidth();
    const vh = viewHeight();
    const footClear = 46;
    const totalH = dims.height + footClear;
    const minY = Math.min(headerBottom() + 94, Math.max(headerBottom() + 12, vh - totalH - 12));
    const maxY = Math.max(headerBottom(), vh - totalH - 8);

    /* Desktop perch cleanly in open center-side card header gap away from tags/open button */
    if (!mobileQ.matches && anchor && anchor.secId === 'work') {
      const bars = document.querySelectorAll('.project-card .browser-bar');
      for (const bar of bars) {
        const card = bar.closest('.project-card');
        if (card && card.hidden) continue;
        const br = bar.getBoundingClientRect();
        if (br.width < 180) continue;
        if (br.top < headerBottom() + dims.height + 24 || br.top > vh - 110) continue;
        const perchX = clamp(Math.round(br.left + br.width * 0.5 - dims.width / 2), 16, vw - dims.width - 16);
        const perchY = clamp(Math.round(br.top - dims.height + 8), headerBottom() + 16, maxY);
        const rects = occupiedRects('.project-card .browser-bar');
        if (!overlapsAny(perchX, perchY, dims.width, dims.height - 6, rects, 6)) {
          return {
            x: perchX,
            y: perchY,
            seated: 1,
            facing: root.lang === 'ar' ? 1 : -1,
            pose: 'sit'
          };
        }
      }
    }

    const rects = occupiedRects();
    const bounds = anchor
      ? anchor.bounds
      : { left: vw * 0.4, right: vw * 0.6, top: vh * 0.3, bottom: vh * 0.45, height: 80 };

    const basePrefY =
      anchor && anchor.secId === 'home' && !mobileQ.matches
        ? bounds.bottom - dims.height + 40
        : bounds.top + bounds.height * 0.5 - totalH * 0.5;
    const prefY = clamp(basePrefY, minY, maxY);
    const candidates = [];

    if (!mobileQ.matches && anchor) {
      const outerRight = Math.round(vw - dims.width - 16);
      const outerLeft = 16;
      const rightEdge = Math.round(bounds.right + 22);
      const leftEdge = Math.round(bounds.left - dims.width - 22);
      const portrait = document.querySelector('.portrait-frame');
      const heroGap =
        anchor.secId === 'home' && portrait
          ? Math.round(
              root.lang === 'ar'
                ? portrait.getBoundingClientRect().right + 22
                : portrait.getBoundingClientRect().left - dims.width - 18
            )
          : null;

      const xs =
        anchor.secId === 'home' && heroGap !== null
          ? [heroGap, outerRight, outerLeft, rightEdge, leftEdge]
          : anchor.secId === 'contact'
            ? [leftEdge, rightEdge, outerRight, outerLeft]
            : root.lang === 'ar'
              ? [outerLeft, leftEdge, rightEdge, outerRight]
              : [outerRight, rightEdge, leftEdge, outerLeft];

      for (const dy of [0, 48, -48, 96, -96, 150]) {
        const cy = Math.round(clamp(prefY + dy, minY, maxY));
        for (const cx of xs) {
          if (cx < 8 || cx > vw - dims.width - 8) continue;
          candidates.push({
            x: cx,
            y: cy,
            facing: cx + dims.width / 2 > bounds.left + (bounds.right - bounds.left) / 2 ? -1 : 1
          });
        }
      }
    } else {
      /* Mobile: prefer room-above band (so bubble sits above head) on the opposite edge of text */
      const leftCorner = 10;
      const rightCorner = Math.round(vw - dims.width - 10);
      const xs = root.lang === 'ar' ? [leftCorner, Math.round(vw * 0.25), rightCorner] : [rightCorner, Math.round(vw * 0.6), leftCorner];
      const yBands = [
        Math.round(clamp(headerBottom() + 92, headerBottom() + 14, maxY)),
        Math.round(clamp(prefY, headerBottom() + 14, maxY)),
        Math.round(clamp(vh - totalH - 12, headerBottom() + 14, maxY)),
        Math.round(clamp(headerBottom() + 14, headerBottom() + 14, maxY))
      ];
      for (const yBase of yBands) {
        for (const d of [0, -24, 24, -48, 48]) {
          const cy = Math.round(clamp(yBase + d, headerBottom() + 14, maxY));
          for (const cx of xs) {
            candidates.push({
              x: cx,
              y: cy,
              facing: cx + dims.width / 2 > vw / 2 ? -1 : 1
            });
          }
        }
      }
    }

    /* Pass 1: Zoz + controls + overhead speech bubble zone all completely clear */
    const bubbleW = Math.min(compact.matches ? 236 : 272, vw - 20);
    for (const c of candidates) {
      if (overlapsAny(c.x, c.y, dims.width, totalH, rects, 6)) continue;
      const bLeft = clamp(c.x + dims.width / 2 - bubbleW / 2, 10, vw - bubbleW - 10);
      if (c.y - 94 >= headerBottom() && !overlapsAny(bLeft, c.y - 90, bubbleW, 82, rects, 2)) {
        return { x: c.x, y: c.y, seated: 0, facing: c.facing, pose: 'waiting' };
      }
    }

    /* Pass 2: Zoz + controls completely clear */
    for (const c of candidates) {
      if (!overlapsAny(c.x, c.y, dims.width, totalH, rects, 6)) {
        return { x: c.x, y: c.y, seated: 0, facing: c.facing, pose: 'waiting' };
      }
    }

    /* Try body box clear of text before falling back to bottom opposite corner */
    for (const c of candidates) {
      if (!overlapsAny(c.x, c.y, dims.width, dims.height, rects, 4)) {
        return { x: c.x, y: c.y, seated: 0, facing: c.facing, pose: 'waiting' };
      }
    }

    const cornerX = mobileQ.matches ? (root.lang === 'ar' ? 10 : vw - dims.width - 10) : root.lang === 'ar' ? 16 : vw - dims.width - 16;
    return {
      x: Math.round(clamp(cornerX, 8, vw - dims.width - 8)),
      y: Math.round(clamp(vh - totalH - 14, headerBottom() + 14, maxY)),
      seated: 0,
      facing: root.lang === 'ar' ? 1 : -1,
      pose: 'waiting'
    };
  }

  /* Draw engine: sprite sheet during runs (with perspective scale), puppet rig when docked */
  function drawSprite() {
    const context = canvas.getContext('2d');
    if (!context) return;
    const dims = size();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const wantW = Math.max(48, Math.round((canvas.clientWidth || dims.width) * dpr));
    const wantH = Math.max(48, Math.round((canvas.clientHeight || dims.height) * dpr));
    if (canvas.width !== wantW || canvas.height !== wantH) {
      canvas.width = wantW;
      canvas.height = wantH;
    }

    context.clearRect(0, 0, wantW, wantH);
    const baseScale = Math.min(wantW / RUN.fw, wantH / RUN.fh);
    const effScale = baseScale * clamp(depthScale, 0.35, 1.05);
    const drawW = RUN.fw * effScale;
    const drawH = RUN.fh * effScale;
    const index = mode === 'run' ? ((Math.floor(gait) % RUN.frames) + RUN.frames) % RUN.frames : RUN.idle;

    context.save();
    /* Ground shadow shrinking/growing with depth */
    const shadowAlpha = (0.18 + 0.14 * depthScale).toFixed(2);
    context.fillStyle = 'rgba(0,0,0,' + shadowAlpha + ')';
    context.beginPath();
    context.ellipse(wantW / 2, wantH - 3, drawW * 0.28, Math.max(2, 5 * effScale * 0.4), 0, 0, Math.PI * 2);
    context.fill();

    if (facing < 0) {
      context.translate(wantW, 0);
      context.scale(-1, 1);
    }
    context.drawImage(
      sheet,
      index * RUN.fw,
      0,
      RUN.fw,
      RUN.fh,
      (wantW - drawW) / 2,
      wantH - drawH,
      drawW,
      drawH
    );
    context.restore();

    if (!fallback.hidden) {
      fallback.hidden = true;
      canvas.hidden = false;
    }
  }

  function draw() {
    if (!active) return;
    if (mode === 'run' && sheetReady) {
      drawSprite();
      return;
    }
    const t = now() / 1000;
    const still = reduced.matches || paused;
    const talking = !still && (world.classList.contains('is-talking') || now() < textTalkUntil);
    if (puppet) {
      puppet.render({
        time: still ? 0 : t,
        stride: still ? 0 : strideValue,
        look: still ? 0 : lookValue,
        pose: pose || 'hello',
        talk: talking,
        blink: !still && blink,
        facing,
        depthScale: clamp(depthScale, 0.35, 1.05),
        seated
      });
      if (!fallback.hidden) {
        fallback.hidden = true;
        canvas.hidden = false;
      }
    } else if (sheetReady) {
      drawSprite();
    } else {
      fallback.hidden = false;
      canvas.hidden = true;
    }
  }

  async function ensurePuppet() {
    if (puppet) return puppet;
    if (!puppetLoading) {
      puppetLoading = import('./assets/companion-20261206t015215z/puppet.js?v=20261208c')
        .then((mod) => mod.createPuppet(canvas))
        .then((rig) => {
          puppet = rig;
          fallback.hidden = true;
          canvas.hidden = false;
          if (active) draw();
          return rig;
        })
        .catch(() => null);
    }
    return puppetLoading;
  }

  function silenceCaption() {
    clearTimeout(captionTimer);
    caption.hidden = true;
    action.hidden = true;
    said.hidden = true;
    stopAudio();
  }

  function say(id, requested = false, options = {}) {
    const line = lines[id];
    if (!line || !active || blocked()) return false;
    const cooldown = options.isSectionChange ? 1200 : 7500;
    if (!requested && now() - lastQuip < cooldown) return false;

    if (VOICE_CONFIG.showCaption !== false || line.audioReady === true) {
      lastQuip = now();
    }
    currentLine = id;
    pose = options.pose || line.pose || 'hello';
    world.dataset.pose = pose;
    world.dataset.scene = line.scene || '';

    clearTimeout(captionTimer);
    stopAudio();

    const text = line[root.lang === 'ar' ? 'ar' : 'en'];
    const showBubble = VOICE_CONFIG.showCaption !== false;
    world.dataset.captions = showBubble ? 'on' : 'off';
    speech.textContent = showBubble ? text : '';
    caption.hidden = !showBubble;
    said.textContent = '';
    said.hidden = true;

    if (showBubble && line.action) {
      action.hidden = false;
      action.textContent = actionLabelFor(line.action);
    } else {
      action.hidden = true;
    }

    world.classList.add('show-controls');
    clearTimeout(controlsTimer);
    controlsTimer = setTimeout(() => world.classList.remove('show-controls'), 9500);

    if (voice && line.audioReady === true) {
      tryPlayAudio(line.id, Boolean(options.isUserGesture));
    } else {
      autoplayBlocked = false;
      pendingVoiceId = null;
      updateUnmutePill();
      textTalkUntil = now() + Math.min(2800, Math.max(1400, text.length * 38));
      world.classList.add('is-talking');
    }

    syncBubbleGeometry();
    draw();

    const displayMs = options.durationMs || (line.audioReady ? 9500 : Math.min(9200, Math.max(5800, text.length * 72)));
    captionTimer = setTimeout(silenceCaption, displayMs);
    return true;
  }

  function startRun(spot, options = {}) {
    if (!active || paused || reduced.matches || blocked()) return false;
    const fromX = position.x;
    const fromY = position.y;
    const dist = Math.hypot(spot.x - fromX, spot.y - fromY);
    if (dist < 10 && !options.forceRun) {
      position.x = spot.x;
      position.y = spot.y;
      seated = spot.seated || 0;
      facing = spot.facing || facing;
      if (spot.pose) pose = spot.pose;
      updatePosition();
      draw();
      if (options.onArrive) options.onArrive();
      return false;
    }

    seated = 0;
    runFromX = fromX;
    runFromY = fromY;
    runTarget = spot.x;
    runTargetY = spot.y;
    runDistance = Math.max(12, dist);
    runStartTime = now();
    runDurationMs = clamp(Math.round(dist * 1.15), 320, 560);
    runDir = spot.x >= fromX ? 1 : -1;
    facing = runDir;
    runStartScale = typeof options.startScale === 'number' ? options.startScale : 1;
    depthScale = runStartScale;

    mode = 'run';
    world.dataset.mode = 'run';
    person.classList.add('is-running');
    person.classList.toggle('is-flip', runDir < 0);
    window.__zozOnArrive = () => {
      seated = spot.seated || 0;
      if (typeof spot.facing === 'number') facing = spot.facing;
      if (spot.pose) pose = spot.pose;
      if (seated) world.dataset.pose = 'sit';
      depthScale = 1;
      person.classList.toggle('is-seated', Boolean(seated));
      person.classList.toggle('is-flip', facing < 0);
      if (options.onArrive) options.onArrive();
    };
    startLoop();
    return true;
  }

  function endRun() {
    mode = 'idle';
    world.dataset.mode = 'idle';
    person.classList.remove('is-running');
    person.classList.remove('is-crossing');
    depthScale = 1;
    gait = 0;
    const cb = window.__zozOnArrive;
    window.__zozOnArrive = null;
    if (typeof cb === 'function') cb();
    draw();
  }

  function bodyTransform(t) {
    const breath = Math.sin((t * 2 * Math.PI) / 4.2);
    let ty = -1.8 * Math.max(0, breath);
    let sy = 1 + 0.024 * Math.max(0, breath);
    const hopLeft = hopUntil - now();
    if (hopLeft > 0) {
      const p = clamp(1 - hopLeft / 420, 0, 1);
      const lift = Math.sin(Math.PI * p);
      ty -= 11 * lift;
      sy += 0.04 * lift;
    }
    const squashLeft = squashUntil - now();
    if (squashLeft > 0) {
      const p = clamp(1 - squashLeft / 380, 0, 1);
      const k = Math.sin(Math.PI * p);
      sy -= 0.055 * k;
    }
    return { ty, sy };
  }

  function loop(stamp) {
    frame = 0;
    if (!active || blocked()) return;
    const time = typeof stamp === 'number' ? stamp : performance.now();
    const delta = lastLoop ? Math.min(0.05, (time - lastLoop) / 1000) : 0.016;
    lastLoop = time;

    if (textTalkUntil && now() >= textTalkUntil && audio.paused) {
      textTalkUntil = 0;
      world.classList.remove('is-talking');
    }

    if (paused || reduced.matches) {
      person.style.setProperty('--zoz-tilt', '0deg');
      person.style.setProperty('--zoz-ty', '0px');
      person.style.setProperty('--zoz-sy', '1');
    } else if (mode === 'run') {
      const elapsed = Math.max(0, time - runStartTime);
      const ratio = runDurationMs > 0 ? clamp(elapsed / runDurationMs, 0, 1) : 1;
      const eased = 1 - Math.pow(1 - ratio, 2);
      const prevX = position.x;
      const prevY = position.y;
      position.x = runFromX + (runTarget - runFromX) * eased;
      position.y = runFromY + (runTargetY - runFromY) * eased;
      depthScale = runStartScale + (1 - runStartScale) * eased;
      const stepPx = Math.hypot(position.x - prevX, position.y - prevY);
      gait += Math.max(0.28, (stepPx / RUN.stride) * RUN.frames);
      person.style.setProperty('--zoz-tilt', '0deg');
      person.style.setProperty('--zoz-ty', '0px');
      person.style.setProperty('--zoz-sy', '1');
      updatePosition();
      if (ratio >= 1) {
        position.x = runTarget;
        position.y = runTargetY;
        updatePosition();
        endRun();
      }
    } else {
      const t = time / 1000;
      lookValue += (lookTarget - lookValue) * 0.14;
      tiltValue += (lookTarget * 1.5 - tiltValue) * 0.12;
      strideValue *= 0.9;
      if (strideValue < 0.02) strideValue = 0;
      const bt = bodyTransform(t);
      person.style.setProperty('--zoz-tilt', tiltValue.toFixed(2) + 'deg');
      person.style.setProperty('--zoz-ty', bt.ty.toFixed(2) + 'px');
      person.style.setProperty('--zoz-sy', bt.sy.toFixed(3));
    }

    draw();
    frame = requestAnimationFrame(loop);
  }

  function startLoop() {
    if (!frame && active && !blocked()) {
      frame = requestAnimationFrame(loop);
    }
  }

  function stopFrames() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function later(fn, minMs, maxMs) {
    const id = setTimeout(() => {
      if (active) fn();
    }, minMs + Math.random() * (maxMs - minMs));
    idleTimers.push(id);
    return id;
  }

  function clearIdleTimers() {
    for (const id of idleTimers) clearTimeout(id);
    idleTimers = [];
  }

  function startIdle() {
    clearIdleTimers();
    if (!active) return;
    later(function glance() {
      if (!active || paused || reduced.matches || mode === 'run') return;
      lookTarget = (Math.random() < 0.5 ? -1 : 1) * 0.7;
      lookHoldUntil = now() + 1400;
      setTimeout(() => {
        if (active && now() >= lookHoldUntil - 40) lookTarget = 0;
      }, 1450);
      later(glance, 6500, 11000);
    }, 2200, 3800);

    later(function breathePose() {
      if (!active || paused || reduced.matches || mode === 'run' || seated) return;
      const poses = ['waiting', 'cheeky', 'point', 'rest', 'hello'];
      pose = poses[Math.floor(Math.random() * poses.length)];
      world.dataset.pose = pose;
      later(breathePose, 7000, 12000);
    }, 5000, 8000);
  }

  function scheduleBlink() {
    clearTimeout(blinkTimer);
    clearTimeout(blinkOpenTimer);
    if (!active || reduced.matches) return;
    blinkTimer = setTimeout(() => {
      if (blocked()) {
        scheduleBlink();
        return;
      }
      blink = true;
      draw();
      blinkOpenTimer = setTimeout(() => {
        blink = false;
        draw();
        scheduleBlink();
      }, 150);
    }, 3800 + Math.random() * 1800);
  }

  function cleanupPortal() {
    clearTimeout(portalTimer);
    portalTimer = null;
    if (portalNode && portalNode.parentNode) {
      portalNode.remove();
    }
    portalNode = null;
    person.style.opacity = '';
  }

  /* Smart intro: emerges from BEHIND .portrait-frame in .hero-visual and walks forward */
  function playOpeningChoreography(withVoice = true) {
    cleanupPortal();
    clearTimeout(introFollowTimer);

    const anchor = currentAnchor();
    const landing = targetSpot(anchor);
    const portrait = document.querySelector('.portrait-frame');
    const heroVisual = document.querySelector('.hero-visual');
    const dims = size();

    const canPortal =
      !reduced.matches &&
      !paused &&
      !blocked() &&
      portrait &&
      heroVisual &&
      (() => {
        const pr = portrait.getBoundingClientRect();
        return pr.width > 80 && pr.bottom > 80 && pr.top < viewHeight() - 60;
      })();

    if (!canPortal) {
      phase = 'active';
      position.x = landing.x;
      position.y = landing.y;
      facing = landing.facing || (root.lang === 'ar' ? 1 : -1);
      seated = landing.seated || 0;
      pose = 'hello';
      depthScale = 1;
      updatePosition();
      draw();
      say('hello', true);
      scheduleIntroQuip();
      return;
    }

    const pr = portrait.getBoundingClientRect();
    const hv = heroVisual.getBoundingClientRect();
    const side = root.lang === 'ar' ? (pr.right + dims.width < viewWidth() - 16 ? 'right' : 'left') : pr.left > dims.width + 20 ? 'left' : 'right';

    phase = 'peek';
    world.dataset.phase = 'peek';
    person.style.opacity = '0';

    portalNode = document.createElement('div');
    portalNode.className = 'zoz-portal';
    portalNode.dataset.side = side;
    portalNode.setAttribute('aria-hidden', 'true');
    const pImg = document.createElement('img');
    pImg.src = 'assets/companion-20261206t015215z/body.webp';
    pImg.alt = '';
    pImg.width = 374;
    pImg.height = 841;
    portalNode.append(pImg);

    const startRelTop = Math.round(pr.top - hv.top + pr.height * 0.42);
    portalNode.style.top = startRelTop + 'px';
    if (side === 'left') {
      portalNode.style.left = Math.round(pr.left - hv.left + 8) + 'px';
    } else {
      portalNode.style.left = Math.round(pr.right - hv.left - dims.width - 6) + 'px';
    }
    heroVisual.prepend(portalNode);

    /* Trigger peek transition from behind portrait out past frame edge */
    requestAnimationFrame(() => {
      if (portalNode) portalNode.classList.add('is-peeking');
    });

    portalTimer = setTimeout(() => {
      if (!active || blocked()) {
        cleanupPortal();
        phase = 'active';
        return;
      }
      const pRect = portalNode ? portalNode.getBoundingClientRect() : pr;
      cleanupPortal();

      phase = 'emerge';
      world.dataset.phase = 'emerge';
      position.x = clamp(pRect.left, 8, viewWidth() - dims.width - 8);
      position.y = clamp(pRect.top, headerBottom(), viewHeight() - dims.height - 54);
      updatePosition();

      startRun(landing, {
        forceRun: true,
        startScale: 0.56,
        onArrive: () => {
          phase = 'active';
          world.dataset.phase = 'active';
          pose = 'hello';
          person.classList.toggle('is-flip', facing < 0);
          say('hello', true);
          scheduleIntroQuip();
        }
      });
    }, 380);
  }

  function scheduleIntroQuip() {
    clearTimeout(introFollowTimer);
    introFollowTimer = setTimeout(() => {
      if (!active || blocked() || paused) return;
      if (visibleSectionId() === 'home' && !seenCameos.has('intro_quip')) {
        seenCameos.add('intro_quip');
        hopUntil = now() + 420;
        squashUntil = now() + 340;
        say('intro_quip', true);
      }
    }, 8200);
  }

  function reactToSection(secId) {
    if (!active || paused || blocked() || phase === 'peek' || phase === 'emerge') return;
    const anchor = currentAnchor();
    const spot = targetSpot(anchor);

    const sectionLines = {
      work: () => (seenSections.has('work_second') ? 'work_quip' : (seenSections.add('work_second'), 'project')),
      workflow: () => 'workflow_quip',
      journey: () => (seenSections.has('journey_second') ? 'journey_quip' : (seenSections.add('journey_second'), 'idle')),
      learning: () => 'rest',
      contact: () => 'contact_orb',
      about: () => 'idle'
    };

    const pickLine = sectionLines[secId];
    const onArrive = () => {
      if (!seenSections.has(secId) && pickLine) {
        seenSections.add(secId);
        const lineId = pickLine();
        if (lineId) say(lineId, false, { isSectionChange: true });
      }
    };

    if (!reduced.matches) {
      startRun(spot, { onArrive });
    } else {
      position.x = spot.x;
      position.y = spot.y;
      facing = spot.facing || facing;
      seated = spot.seated || 0;
      updatePosition();
      draw();
      onArrive();
    }
  }

  function activity() {
    lastActivity = now();
    clearTimeout(idleTimer);
    if (active) {
      idleTimer = setTimeout(() => {
        if (!active || blocked() || now() - lastActivity < 14000) return;
        if (document.activeElement?.matches('input,textarea,[contenteditable="true"]')) return;
        if (!seenCameos.has('idle_coffee')) {
          seenCameos.add('idle_coffee');
          say('idle_coffee', false);
        }
      }, 15000);
    }
  }

  function open(withVoice = false, quiet = false) {
    previousFocus = document.activeElement;
    active = true;
    paused = false;
    if (withVoice) voice = true;
    world.hidden = isMenuOrDialogOpen();
    world.classList.remove('is-paused');
    person.classList.remove('is-paused');
    fallback.src = 'assets/companion-20261206t015215z/body.webp';

    labels();
    ensurePuppet();
    activity();
    scheduleBlink();
    startIdle();
    startLoop();

    if (quiet) {
      phase = 'active';
      const spot = targetSpot(currentAnchor());
      position.x = spot.x;
      position.y = spot.y;
      facing = spot.facing || 1;
      updatePosition();
      draw();
    } else {
      playOpeningChoreography(withVoice);
    }
  }

  function close() {
    const restore = world.contains(document.activeElement);
    active = false;
    world.hidden = true;
    cleanupPortal();
    clearTimeout(introFollowTimer);
    silenceCaption();
    disarmAutoplayUnlock();
    autoplayBlocked = false;
    pendingVoiceId = null;
    stopFrames();
    clearIdleTimers();
    for (const t of [idleTimer, blinkTimer, blinkOpenTimer, resizeTimer, controlsTimer, followTimer]) {
      clearTimeout(t);
    }
    labels();
    if (restore && previousFocus && previousFocus.isConnected) {
      previousFocus.focus({ preventScroll: true });
    }
  }

  function toggleVoice() {
    voice = !voice;
    try {
      localStorage.setItem('zoz-voice', voice ? '1' : '0');
    } catch (e) {}
    if (!voice) {
      autoplayBlocked = false;
      pendingVoiceId = null;
      disarmAutoplayUnlock();
      stopAudio();
    } else {
      if (!active) {
        open(true, false);
        return;
      }
      const lineToSpeak = lines[currentLine]?.audioReady ? currentLine : 'hello';
      autoplayBlocked = false;
      tryPlayAudio(lineToSpeak, true);
    }
    labels();
  }

  /* Event bindings */
  start.addEventListener('click', () => open(true, false));
  listen.addEventListener('click', () => {
    voice = true;
    try {
      localStorage.setItem('zoz-voice', '1');
    } catch (e) {}
    if (!active) open(true, false);
    else {
      hopUntil = now() + 420;
      say('hello', true, { isUserGesture: true });
    }
    labels();
  });
  reopen.addEventListener('click', () => open(voice, false));
  unmutePill.addEventListener('click', (e) => {
    e.stopPropagation();
    const lineToPlay = pendingVoiceId || 'hello';
    autoplayBlocked = false;
    pendingVoiceId = null;
    disarmAutoplayUnlock();
    updateUnmutePill();
    tryPlayAudio(lineToPlay, true);
  });

  star.addEventListener('click', () => {
    if (!active) {
      open(voice, false);
      return;
    }
    activity();
    hopUntil = now() + 420;
    squashUntil = now() + 340;
    say('poke', true, { isUserGesture: true });
  });

  person.addEventListener('click', () => {
    activity();
    hopUntil = now() + 420;
    squashUntil = now() + 380;
    const cycle = ['poke', 'poke_fun', 'poke_dizzy', 'project', 'rest'];
    const nextId = cycle[pokeIndex++ % cycle.length];
    say(nextId, true, { isUserGesture: true });
  });

  sound.addEventListener('click', toggleVoice);
  pause.addEventListener('click', () => {
    paused = !paused;
    world.classList.toggle('is-paused', paused);
    person.classList.toggle('is-paused', paused);
    if (paused) {
      if (mode === 'run') endRun();
      draw();
    } else {
      activity();
      startLoop();
    }
    labels();
  });
  closeButton.addEventListener('click', close);

  action.addEventListener('click', () => {
    activity();
    const kind = lines[currentLine]?.action;
    if (kind === 'project') {
      silenceCaption();
      window.dispatchEvent(new CustomEvent('portfolio-command', { detail: { type: 'project', id: 'ps-cafe' } }));
    } else if (kind === 'contact') {
      silenceCaption();
      document.getElementById('contact')?.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth' });
    } else {
      const current = visibleSectionId();
      const nextMap = {
        home: 'work',
        work: 'workflow',
        workflow: 'journey',
        about: 'journey',
        expertise: 'journey',
        journey: 'learning',
        learning: 'contact',
        contact: 'work'
      };
      actionTarget = document.getElementById(nextMap[current] || 'work');
      actionTarget?.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth', block: 'start' });
    }
  });

  document.addEventListener(
    'pointermove',
    (event) => {
      if (!active || paused || reduced.matches || event.pointerType === 'touch') return;
      activity();
      const b = person.getBoundingClientRect();
      const dx = event.clientX - (b.left + b.width / 2);
      const dy = event.clientY - (b.top + b.height / 2);
      if (Math.hypot(dx, dy) < 320) {
        lookTarget = clamp(dx / 150, -1, 1);
        lookHoldUntil = now() + 1600;
      } else if (now() > lookHoldUntil) {
        lookTarget = 0;
      }
    },
    { passive: true }
  );

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && active && !document.querySelector('dialog[open]')) {
      close();
      return;
    }
    if (active) activity();
  });

  /* Fast scroll & section-follow reactions */
  window.addEventListener(
    'scroll',
    () => {
      if (!active) return;
      activity();
      const curY = window.scrollY || 0;
      const curT = now();
      const dt = Math.max(16, curT - lastScrollCheckT);
      const dy = Math.abs(curY - lastScrollCheckY);
      const velocity = (dy / dt) * 1000;
      lastScrollCheckY = curY;
      lastScrollCheckT = curT;

      if (velocity > 1950 && dy > 260 && !paused && !blocked() && now() - lastQuip > 18000) {
        pose = 'slip';
        say('scroll_fast', false, { pose: 'slip' });
      }

      clearTimeout(followTimer);
      followTimer = setTimeout(() => {
        if (!active || paused || blocked()) return;
        const secId = visibleSectionId();
        if (phase === 'peek' || phase === 'emerge') {
          if (secId === 'home') return;
          cleanupPortal();
          clearTimeout(introFollowTimer);
          phase = 'active';
          world.dataset.phase = 'active';
        }
        reactToSection(secId);
      }, 220);
    },
    { passive: true }
  );

  window.addEventListener(
    'resize',
    () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!active) return;
        const spot = targetSpot(currentAnchor());
        position.x = spot.x;
        position.y = spot.y;
        facing = spot.facing || facing;
        seated = spot.seated || 0;
        updatePosition();
        draw();
      }, 110);
    },
    { passive: true }
  );

  /* Filter clicks in portfolio trigger work banter */
  document.querySelectorAll('.filter-group button[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (active && !seenCameos.has('filter_' + btn.dataset.filter)) {
        seenCameos.add('filter_' + btn.dataset.filter);
        setTimeout(() => {
          if (active && !blocked() && emptyState?.hidden) say('work_quip', true, { isUserGesture: true });
        }, 180);
      }
    });
  });

  /* Context observers: empty search, email copy, theme switch, language switch, modals */
  const emptyState = document.querySelector('#empty-state');
  if (emptyState) {
    new MutationObserver(() => {
      if (active && !emptyState.hidden) say('empty', true);
    }).observe(emptyState, { attributes: true, attributeFilter: ['hidden'] });
  }

  const copyStatus = document.querySelector('#copy-status');
  if (copyStatus) {
    new MutationObserver(() => {
      if (active && copyStatus.textContent.includes('✓')) say('copy', true);
    }).observe(copyStatus, { childList: true, subtree: true, characterData: true });
  }

  let prevTheme = root.dataset.theme || 'carbon';
  new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.attributeName === 'lang') {
        labels();
        if (active) {
          const spot = targetSpot(currentAnchor());
          facing = spot.facing || (root.lang === 'ar' ? 1 : -1);
          updatePosition();
          draw();
        }
      } else if (m.attributeName === 'data-theme') {
        const nextTheme = root.dataset.theme || 'carbon';
        if (active && nextTheme !== prevTheme) {
          prevTheme = nextTheme;
          const themeMap = { paper: 'theme_paper', blueprint: 'theme_blueprint', carbon: 'theme_carbon' };
          if (themeMap[nextTheme]) say(themeMap[nextTheme], true);
        }
      }
    }
  }).observe(root, { attributes: true, attributeFilter: ['lang', 'data-theme'] });

  function syncOverlayVisibility() {
    if (!active) return;
    const hiddenNow = isMenuOrDialogOpen();
    world.hidden = hiddenNow;
    if (hiddenNow) {
      stopAudio();
      stopFrames();
    } else {
      updatePosition();
      draw();
      scheduleBlink();
      startLoop();
    }
  }

  for (const elId of ['detail-dialog', 'command-dialog', 'mobile-nav']) {
    const el = document.getElementById(elId);
    if (el) {
      new MutationObserver(syncOverlayVisibility).observe(el, {
        attributes: true,
        attributeFilter: ['open', 'hidden']
      });
    }
  }

  reduced.addEventListener('change', () => {
    if (active) {
      draw();
      scheduleBlink();
      startLoop();
    }
  });

  audio.addEventListener('ended', () => {
    world.classList.remove('is-talking');
    draw();
  });

  audio.addEventListener('error', () => {
    world.classList.remove('is-talking');
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAudio();
      stopFrames();
      clearTimeout(blinkTimer);
      clearTimeout(blinkOpenTimer);
      blink = false;
    } else if (active) {
      if (mode === 'run') endRun();
      activity();
      updatePosition();
      draw();
      scheduleBlink();
      startLoop();
    }
  });

  window.addEventListener('pagehide', (event) => {
    stopAudio();
    stopFrames();
    if (!event.persisted) puppet?.dispose?.();
  });

  mobileQ.addEventListener('change', () => {
    if (active) {
      const spot = targetSpot(currentAnchor());
      position.x = spot.x;
      position.y = spot.y;
      updatePosition();
      draw();
    }
  });

  /* Public API for inspection & tests */
  window.__zoz = {
    state: () => ({
      active,
      paused,
      voice,
      allowEnglishAudio: VOICE_CONFIG.allowEnglishAudio,
      forceArabicAudio: VOICE_CONFIG.forceArabicAudio,
      showCaption: VOICE_CONFIG.showCaption !== false,
      playbackRate: Number(VOICE_CONFIG.playbackRate || 1.16),
      mode,
      phase,
      line: currentLine,
      audioReady: Boolean(lines[currentLine]?.audioReady),
      scene: lines[currentLine]?.scene || null,
      pose,
      seated,
      facing,
      depthScale: Number(depthScale.toFixed(2)),
      sheetReady,
      puppetReady: Boolean(puppet),
      autoplayBlocked,
      audioSrc: audio.src || null,
      section: visibleSectionId(),
      x: Math.round(position.x),
      y: Math.round(position.y)
    }),
    say: (id, req = true) => say(id, req),
    playOpening: () => playOpeningChoreography(voice),
    anchorList: () => anchorList().map((a) => a.selector)
  };

  labels();
  if (voice && lines.hello?.audioReady) {
    const helloUrl = getAudioUrl(lines.hello);
    if (helloUrl) {
      audio.src = helloUrl;
      try {
        audio.load();
      } catch (e) {}
    }
  }
  /* Always start immediately with greeting role on load for desktop & mobile */
  open(VOICE_CONFIG.autoplayDefault !== false, false);
})();
