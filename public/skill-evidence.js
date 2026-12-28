// Read the same selected link as the radar dial, including restored deep links.
(() => {
  const stage = document.querySelector('.evidence-stage');
  if (!stage) return;
  const skills = stage.querySelector('#skills');
  const panels = new Map([...stage.querySelectorAll('[data-proof-for]')].map(p => [p.dataset.proofFor, p]));
  let active = stage.querySelector('[data-active="true"]');
  function sync() {
    const axis = skills.querySelector('.optics:not([hidden]) .layers a.selected');
    const page = axis && panels.get(axis.hash.slice(1));
    if (!page || page === active) return;
    active.dataset.active = 'false';
    page.dataset.active = 'true';
    active = page;
  }
  skills.addEventListener('axischange', sync);
  skills.addEventListener('modechange', sync);
  window.addEventListener('pageshow', sync);
  sync();
})();
