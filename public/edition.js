/* Interior navigation and small data-led transitions. Content remains native HTML. */
(() => {
  const root = document.body;
  if (root.dataset.view === 'studio') return;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const animate = (node, props, options) => {
    if (!node || !node.animate || preference.matches || document.hidden) return;
    node.animate(props, { duration: 340, easing: 'cubic-bezier(.2,.75,.25,1)', ...options });
  };
  // Retire the earlier animated backdrop if this page still includes the legacy scene.
  const stop = document.querySelector('.signal #freeze[aria-label="暂停背景动画"]');
  if (stop && !stop.hidden && typeof stop.onclick === 'function') stop.click();

  const reader = document.querySelector('.reader');
  if (reader) {
    let scheduled = false;
    function paint(){
      scheduled = false;
      const extent = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      reader.style.setProperty('--read', Math.max(0,Math.min(1,scrollY / extent)).toFixed(4));
    }
    function update(){
      if (!scheduled) {
        requestAnimationFrame(paint);
        scheduled = true;
      }
    }
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update,{passive:true});
    if ('ResizeObserver' in window) new ResizeObserver(update).observe(root);
    update();
  }

  // The short lines under the observed values use the same 0–100% scale.
  // Leave ranges and imprecise figures such as "不足一成" alone.
  document.querySelectorAll('.record-detail .scope-line td').forEach(cell => {
    const matched=cell.textContent.trim().match(/(\d{1,3}(?:\.\d+)?)\s*%$/);
    if (!matched || +matched[1] > 100) return;
    cell.style.setProperty('--proportion', matched[1]+'%');
    cell.dataset.proportion='';
  });

  if (!location.hash || location.hash === '#home') {
    animate(document.querySelector('.lead h1, .cvhero h1'), [
      {clipPath:'inset(0 0 48% 0)', opacity:.72,transform:'translateY(6px)'},
      {clipPath:'inset(-12% -12% -18% -12%)',opacity:1,transform:'none'}
    ], {duration:410});
    document.querySelectorAll('.project-record>div, .cvproof>a').forEach((row,i) =>
      animate(row,[{opacity:.44,transform:'translateY(9px)'},{opacity:1,transform:'none'}],
        {delay:i*52,fill:'backwards'}));
  }
  // Follow the current cause/action interaction, without interfering with the demos.
  const changing = document.querySelector('#module-lead');
  if (changing) {
    new MutationObserver(() => {
      animate(changing,[{opacity:.3,transform:'translateY(4px)'},{opacity:1,transform:'none'}]);
    }).observe(changing,{childList:true});
  }
  root.addEventListener('click',event => {
    const control=event.target.closest('button');
    if (!control || preference.matches) return;
    if (control.matches('#run-tests,#audit')) {
      const block=document.getElementById(control.id==='audit'?'review':'test-output');
      if (block && !block.hidden) {
        const lines=block.querySelectorAll('tbody tr');
        const parts=lines.length?[...lines]:[block];
        parts.forEach((line,index) => animate(line,[{opacity:.32},{opacity:1}],
          {delay:index*45,fill:'backwards'}));
      }
    }
    if (control.matches('.filters button')) {
      document.querySelectorAll('.film:not([hidden]) .poster').forEach((poster,i) =>
        animate(poster,[{opacity:.55,transform:'translateY(9px)'},{opacity:1,transform:'none'}],
          {delay:Math.min(i,5)*35,fill:'backwards'}));
    }
  });
})();
