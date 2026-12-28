// Keep the visible preview aligned with the selected industry.
(() => {
  const stage = document.querySelector('#industries');
  if (!stage) return;
  const panels = new Map([...stage.querySelectorAll('[data-proof-for]')].map(p => [p.dataset.proofFor, p]));
  let active = stage.querySelector('[data-active="true"]');
  function sync() {
    const axis = stage.querySelector('.jacket.selected');
    const page = axis && panels.get(axis.hash.slice(1));
    if (!page || page === active) return;
    active.dataset.active = 'false';
    page.dataset.active = 'true';
    active = page;
  }
  stage.addEventListener('axischange', sync);
  window.addEventListener('pageshow', sync);
  sync();
})();
