(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const selector = '.section-top,h2,.hero-content,.hero-visual,.project-card,.capability-row,.service-card,.timeline-item,.workflow-panel,.outcomes-strip>div';
  const seen = new WeakSet();
  let observer;
  function show(element) {
    element.classList.remove('reveal-pending');
    element.classList.add('reveal-visible');
    observer?.unobserve(element);
  }
  if ('IntersectionObserver' in window) observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) show(entry.target); });
  }, {threshold:0.06});
  function observe() {
    document.querySelectorAll(selector).forEach(element => {
      if (seen.has(element)) return;
      seen.add(element);
      if (!observer || reduced.matches || element.getBoundingClientRect().top < innerHeight) return;
      const siblings = [...element.parentElement.children].filter(child => child.matches(selector));
      element.style.setProperty('--reveal-delay', siblings.indexOf(element) * 60 + 'ms');
      element.classList.add('reveal-pending');
      observer.observe(element);
    });
  }
  const workflow = document.querySelector('#workflow');
  function showWorkflow() {
    workflow?.style.setProperty('--flow-progress', 1);
    document.querySelectorAll('.workflow-step').forEach(step => { step.classList.remove('is-active'); step.classList.add('is-complete'); });
  }
  let flowTimer;
  function playWorkflow() {
    clearTimeout(flowTimer);
    if (reduced.matches || document.hidden) { showWorkflow(); return; }
    const steps = [...document.querySelectorAll('.workflow-step')];
    let index = 0;
    function advance() {
      steps.forEach((step, position) => {
        step.classList.toggle('is-active', position === index);
        step.classList.toggle('is-complete', position < index);
      });
      workflow?.style.setProperty('--flow-progress', index / Math.max(1, steps.length - 1));
      index++;
      if (index < steps.length) flowTimer = setTimeout(advance, 700);
      else flowTimer = setTimeout(showWorkflow, 700);
    }
    advance();
  }
  document.querySelector('#workflow-replay')?.addEventListener('click', playWorkflow);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(flowTimer); showWorkflow(); } });
  document.addEventListener('focusin', event => {
    const pending = event.target.closest('.reveal-pending');
    if (pending) show(pending);
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) { clearTimeout(flowTimer); showWorkflow(); document.querySelectorAll('.reveal-pending').forEach(show); }
    else observe();
  });
  new MutationObserver(observe).observe(document.querySelector('main'), {childList:true, subtree:true});
  showWorkflow();
  observe();
})();

