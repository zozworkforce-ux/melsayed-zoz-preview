(() => {
  'use strict';
  const data = window.PORTFOLIO;
  const root = document.documentElement;
  const choose = (en, ar) => root.lang === 'ar' ? ar : en;
  const escape = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[character]);
  const local = value => value[root.lang === 'ar' ? 'ar' : 'en'];
  const command = detail => window.dispatchEvent(new CustomEvent('portfolio-command', {detail}));
  const trigger = document.querySelector('#command-trigger');
  const palette = document.createElement('dialog');
  palette.id = 'command-dialog';
  palette.className = 'command-dialog';
  palette.setAttribute('aria-labelledby', 'command-title');
  document.body.append(palette);
  let commands = [];
  let matches = [];
  let selectedIndex = 0;
  let previousFocus;
  let pendingAction = null;

  function buildCommands() {
    const sections = [
      ['work','Selected work','أعمال مختارة'], ['about','About me','عني'],
      ['journey','Experience','الخبرة'], ['learning','Outcomes','بالأرقام'], ['contact','Let’s talk','خلينا نتكلم']
    ];
    return [
      ...data.projects.map(project => ({title:local(project.title), search:project.title.en+' '+project.title.ar+' '+project.tags.join(' '), group:choose('PROJECT','مشروع'), icon:'↗', run:()=>command({type:'project',id:project.id})})),
      ...sections.map(([id,en,ar]) => ({title:choose(en,ar),search:en+' '+ar,group:choose('GO TO','انتقل إلى'),icon:'↓',run:()=>{
        const target = document.getElementById(id);
        target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
        const heading = target.querySelector('h2') || target;
        heading.setAttribute('tabindex','-1');
        heading.focus({preventScroll:true});
      }})),
      ...['carbon','paper','blueprint'].map(theme => ({title:choose('Theme: ','الثيم: ')+theme,search:'theme ثيم '+theme,group:choose('APPEARANCE','المظهر'),icon:'◐',run:()=>command({type:'theme',id:theme})})),
      {title:choose('Switch to Arabic','Switch to English'),search:'language english arabic عربي لغة',group:choose('LANGUAGE','اللغة'),icon:'ع',run:()=>command({type:'language'})},
      {title:choose('Open résumé (PDF)','افتح السيرة الذاتية (PDF)'),search:'resume cv سيرة ذاتية',group:'PDF',icon:'↗',run:()=>{window.location.href='assets/mohamed-elsayed-cv.pdf';}}
    ];
  }

  function renderResults() {
    const input = document.querySelector('#command-search');
    const query = input.value.trim().toLocaleLowerCase();
    matches = commands.filter(item => (item.title+' '+item.search).toLocaleLowerCase().includes(query));
    selectedIndex = 0;
    document.querySelector('#command-results').innerHTML = matches.map((item,index) => '<div class="command-option" role="option" id="command-option-'+index+'" data-command-index="'+index+'" aria-selected="'+(index===0)+'"><span class="command-icon" aria-hidden="true">'+item.icon+'</span><span>'+escape(item.title)+'</span><small>'+escape(item.group)+'</small><span class="command-enter" aria-hidden="true">↵</span></div>').join('');
    document.querySelector('#command-empty').hidden = matches.length > 0;
    document.querySelector('#command-status').textContent = matches.length+' '+choose('results','نتيجة');
    if(matches.length) input.setAttribute('aria-activedescendant','command-option-0');
    else input.removeAttribute('aria-activedescendant');
  }

  function selectResult(index) {
    if(!matches.length) return;
    selectedIndex = (index+matches.length)%matches.length;
    palette.querySelectorAll('[role="option"]').forEach((option, optionIndex) => option.setAttribute('aria-selected',String(optionIndex===selectedIndex)));
    const option = document.getElementById('command-option-'+selectedIndex);
    document.querySelector('#command-search').setAttribute('aria-activedescendant',option.id);
    option.scrollIntoView({block:'nearest'});
  }

  function runResult(index) {
    if(!matches[index]) return;
    pendingAction = matches[index].run;
    palette.close();
  }

  function openPalette() {
    if(palette.open || document.querySelector('#detail-dialog').open) return;
    previousFocus = document.activeElement;
    commands = buildCommands();
    palette.innerHTML = '<div class="command-heading"><span class="eyebrow" id="command-title">'+choose('EXPLORE THE PORTFOLIO','استكشف البورتفليو')+'</span><button type="button" id="command-close" aria-label="'+choose('Close explorer','اقفل المستكشف')+'">×</button></div><label class="sr-only" for="command-search">'+choose('Search projects, sections, and themes','ابحث في المشاريع والأقسام والثيمات')+'</label><div class="command-input-wrap"><span aria-hidden="true">⌕</span><input id="command-search" type="search" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="command-results" placeholder="'+choose('Where would you like to go?','تحب تستكشف إيه؟')+'"></div><div id="command-results" role="listbox" aria-label="'+choose('Available commands','الأوامر المتاحة')+'"></div><p class="command-empty" id="command-empty" hidden>'+choose('No matches. Try a project name or “theme”.','مفيش نتائج. جرّب اسم مشروع أو «ثيم».')+'</p><div class="command-footer"><span>'+choose('↑ ↓ navigate · Enter open · Esc close','↑ ↓ للتنقل · Enter للفتح · Esc للإغلاق')+'</span><span id="command-status" role="status"></span></div>';
    palette.showModal();
    document.body.classList.add('command-open');
    renderResults();
    document.querySelector('#command-search').focus();
  }

  trigger.addEventListener('click',openPalette);
  palette.addEventListener('input',event=>{if(event.target.id==='command-search') renderResults();});
  palette.addEventListener('keydown',event=>{
    if(event.key==='Escape') {event.preventDefault();palette.close();return;}
    if(event.key==='ArrowDown' || event.key==='ArrowUp') {event.preventDefault();selectResult(selectedIndex+(event.key==='ArrowDown'?1:-1));}
    if(event.key==='Enter' && event.target.id==='command-search') {event.preventDefault();runResult(selectedIndex);}
  });
  palette.addEventListener('click',event=>{
    const option = event.target.closest('[data-command-index]');
    if(option) runResult(Number(option.dataset.commandIndex));
    if(event.target.closest('#command-close')) palette.close();
    if(event.target===palette) {
      const bounds=palette.getBoundingClientRect();
      if(event.clientX<bounds.left || event.clientX>bounds.right || event.clientY<bounds.top || event.clientY>bounds.bottom) palette.close();
    }
  });
  palette.addEventListener('close',()=>{
    document.body.classList.remove('command-open');
    const action=pendingAction;
    pendingAction=null;
    if(previousFocus?.isConnected) previousFocus.focus({preventScroll:true});
    if(action) action();
  });
  document.addEventListener('keydown',event=>{
    if((event.ctrlKey || event.metaKey) && event.key.toLowerCase()==='k') {
      event.preventDefault();
      if(palette.open) palette.close(); else openPalette();
    }
  });

  function decorateCards() {
    document.querySelectorAll('.project-card').forEach(card=>{
      const visual=card.querySelector('[data-project]');
      const project=data.projects.find(item=>item.id===visual?.dataset.project);
      if(!project?.image || card.querySelector('.interface-preview')) return;
      const button=document.createElement('button');
      button.type='button';
      button.className='interface-preview';
      button.dataset.project=project.id;
      button.dataset.interfacePreview='true';
      button.textContent=choose('Explore interface ⤢','استكشف الواجهة ⤢');
      button.setAttribute('aria-label',choose('Explore screenshot: ','استكشف صورة واجهة: ')+local(project.title));
      card.querySelector('.project-actions').prepend(button);
      const hint=document.createElement('span');
      hint.className='screenshot-hint';
      hint.setAttribute('aria-hidden','true');
      hint.textContent=choose('REAL INTERFACE / EXPLORE ↗','واجهة فعلية / استكشف ↗');
      visual.append(hint);
    });
  }

  function enhancePreview(inspect=false) {
    const gallery=document.querySelector('.dialog-gallery');
    const image=document.querySelector('#gallery-image');
    if(!gallery || !image) return;
    let viewer=gallery.querySelector('.interface-viewer');
    if(!viewer) {
      viewer=document.createElement('div');
      viewer.className='interface-viewer';
      image.before(viewer);
      viewer.append(image);
      viewer.setAttribute('role','region');
      viewer.setAttribute('aria-label',choose('Project screenshot viewer','مستكشف صورة المشروع'));
      const toolbar=document.createElement('div');
      toolbar.className='interface-toolbar';
      const label=document.createElement('span');
      label.textContent=choose('ACTUAL PROJECT SCREENSHOT','صورة فعلية من المشروع');
      const toggle=document.createElement('button');
      toggle.type='button';
      toggle.setAttribute('aria-pressed','false');
      function update() {
        const active=viewer.classList.contains('is-inspecting');
        toggle.setAttribute('aria-pressed',String(active));
        toggle.textContent=active?choose('Fit image ↙','اعرض الصورة كاملة ↙'):choose('Inspect details ⤢','استكشف التفاصيل ⤢');
        if(active) viewer.setAttribute('tabindex','0'); else viewer.removeAttribute('tabindex');
      }
      toggle.addEventListener('click',()=>{viewer.classList.toggle('is-inspecting');update();});
      toolbar.append(label,toggle);
      gallery.prepend(toolbar);
      update();
    }
    if(inspect && !viewer.classList.contains('is-inspecting')) gallery.querySelector('.interface-toolbar button').click();
  }

  const grid=document.querySelector('#project-grid');
  new MutationObserver(decorateCards).observe(grid,{childList:true});
  new MutationObserver(()=>enhancePreview()).observe(document.querySelector('#dialog-content'),{childList:true});
  document.addEventListener('click',event=>{
    if(event.target.closest('[data-interface-preview]')) enhancePreview(true);
  });
  new MutationObserver(()=>{
    const hint=trigger.querySelector('kbd');
    if(hint) hint.textContent=navigator.platform?.includes('Mac')?'⌘ K':'Ctrl K';
    decorateCards();
  }).observe(root,{attributes:true,attributeFilter:['lang']});
  decorateCards();
})();
