(() => {
  const frame = document.querySelector('.phone');
  if (!frame) return;
  const find = selector => frame.querySelector(selector);
  const films = [...frame.querySelectorAll('video')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const press = find('#pressScreen');
  const toggle = find('#status');
  const sound = find('.sound-toggle');
  const viewer = document.querySelector('#cinema');
  const full = document.querySelector('#film-player');
  const expand = find('#channelName');
  const seek = find('input');
  const elapsed = find('.elapsed');
  const error = find('.phone-error');
  let index = 0, active = films[0], visible = false, muted = true;
  let playing = !reduce.matches && !navigator.connection?.saveData, timer, swipe, seeking = false, expanded = false;
  const clock = t => {
    const seconds = Math.floor(t || 0);
    return [Math.floor(seconds/60), seconds%60].map(n => String(n).padStart(2, '0')).join(':');
  };

  // Posters cost more than the HTML. Only fetch the selected one near the screen.
  let near = false;
  function showPoster(){
    if (active.dataset.poster && !active.poster) active.poster = active.dataset.poster;
  }
  const approach = new IntersectionObserver(([entry])=>{
    near = entry.isIntersecting;
    if (near) showPoster();
  }, {rootMargin:'240px 0px'});
  approach.observe(frame);
  function progress() {
    const ready = Number.isFinite(active.duration) && active.duration > 0;
    seek.disabled = !ready;
    if (ready) seek.max = active.duration;
    if (!seeking) seek.value = active.currentTime;
    seek.style.setProperty('--played', (ready ? 100 * seek.value / active.duration : 0) + '%');
    elapsed.textContent = clock(+seek.value);
    seek.setAttribute('aria-valuetext', elapsed.textContent + ' / ' + active.dataset.duration);
  }
  function wake() {
    frame.classList.remove('calm');
    clearTimeout(timer);
    if (!reduce.matches && !active.paused && !seeking) {
      timer = setTimeout(() => frame.classList.add('calm'), 2000);
    }
  }
  function controls() {
    const paused = active.paused;
    toggle.querySelector('use').setAttribute('href', paused ? '#play' : '#pause');
    for (const b of [toggle,press]) b.setAttribute('aria-label', paused ? '播放样片' : '暂停样片');
    frame.classList.toggle('with-audio', !muted);
    sound.setAttribute('aria-label', muted ? '打开声音' : '静音');
    wake();
  }
  const canPlay = () => playing && visible && !expanded && !document.hidden && !document.querySelector('dialog[open]');
  // app.js also calls this on opening and closing the full-film viewer.
  sync = function() {
    const video = active;
    for (const film of films) {
      if (film !== video || !canPlay()) film.pause();
    }
    video.muted = muted;
    if (canPlay() && video.paused && !video.error) {
      video.play().catch(reason => {
        if (video !== active || !canPlay() || reason.name === 'AbortError') return;
        playing = false;
        controls();
      });
    }
    controls();
  };
  function choose(delta) {
    index = (index + delta + films.length) % films.length;
    active = films[index];
    if (near || delta) showPoster();
    films.forEach(film => film.hidden = film !== active);
    expand.querySelector('span').textContent = active.dataset.title;
    expand.setAttribute('aria-label', '放大播放《' + active.dataset.title + '》');
    find('.length').textContent = active.dataset.duration;
    error.hidden = !active.error;
    if (delta && active.readyState) active.currentTime = 0;
    if (delta && !reduce.matches) {
      active.animate([{opacity:.5,transform:'translateX(' + Math.sign(delta)*14 + 'px)'},{opacity:1,transform:'none'}], {duration:230,easing:'ease-out'});
    }
    progress();
    sync();
  }
  function switchPlay() {
    playing = active.paused;
    if (playing && active.error) {
      error.hidden = true;
      active.load();
    }
    sync();
  }
  for (const video of films) {
    for (const type of ['play','pause','playing']) video.addEventListener(type, () => {
      if (video === active) controls();
    });
    for (const type of ['timeupdate','loadedmetadata']) video.addEventListener(type, () => {
      if (video === active) progress();
    });
    video.onended = () => {
      if (video !== active) return;
      playing = false;
      controls();
    };
    video.onerror = () => {
      if (video !== active) return;
      playing = false;
      error.hidden = false;
      controls();
    };
  }
  expand.onclick = () => {
    const card = document.querySelector('button[data-film="' + active.dataset.key + '"]');
    if (!card) return;
    const time = active.ended ? 0 : active.currentTime;
    card.click();
    expanded = !!viewer?.open;
    if (expanded && time > 0) full.currentTime = time;
  };
  // Return to the exact cut and position before app.js releases the modal's source.
  viewer?.addEventListener('close', () => {
    if (!expanded) return;
    expanded = false;
    const current = films.findIndex(film => film.src === full.src);
    if (current < 0) return;
    const time = full.ended ? 0 : full.currentTime;
    playing = playing && !full.paused;
    if (current !== index) choose(current - index);
    if (!active.error) active.currentTime = time;
    progress();
  }, true);
  toggle.onclick = switchPlay;
  sound.onclick = () => {
    muted = !muted;
    if (!muted) playing = true;
    sync();
  };
  frame.querySelectorAll('[data-switch]').forEach(btn => {
    btn.onclick = () => choose(Number(btn.dataset.switch));
  });
  press.onpointerdown = e => {
    if (!e.isPrimary) return;
    swipe = {x:e.clientX, y:e.clientY, moved:false};
    press.setPointerCapture(e.pointerId);
  };
  press.onpointerup = e => {
    if (!e.isPrimary || !swipe) return;
    const dx = e.clientX - swipe.x;
    const dy = e.clientY - swipe.y;
    swipe.moved = Math.hypot(dx,dy) > 14;
    if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy) * 1.4) choose(dx < 0 ? 1 : -1);
  };
  press.onpointercancel = () => {swipe = null};
  press.onclick = e => {
    if (!e.detail || !swipe?.moved) switchPlay();
    swipe = null;
  };
  frame.addEventListener('keydown', e => {
    if (e.target === seek) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      choose(e.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  frame.addEventListener('pointermove', wake);
  frame.addEventListener('focusin', wake);
  seek.oninput = () => {
    seeking = true;
    active.currentTime = +seek.value;
    progress();
    wake();
  };
  seek.onchange = seek.onpointercancel = seek.onblur = () => {
    seeking = false;
    progress();
    wake();
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= .28;
    sync();
  }, {threshold:[0,.28]}).observe(frame);
  new MutationObserver(() => sync()).observe(document.body, {
    attributes:true, subtree:true, attributeFilter:['open']
  });
  reduce.addEventListener('change', () => {
    if (reduce.matches) playing = false;
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  choose(0);
})();
