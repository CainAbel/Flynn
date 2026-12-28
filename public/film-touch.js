(() => {
  const shelf = document.querySelector('#films .shelf');
  const player = document.querySelector('#film-player');
  const cinema = document.querySelector('#cinema');
  if (!shelf || !player || !cinema) return;
  const cards = [...shelf.querySelectorAll('button[data-film]')];
  const frames = document.querySelectorAll('#films .mk-frame');
  const positions = new Map();
  const key = id => 'flynn:cut:v1:' + id;
  const clock = t => [Math.floor(t/60), Math.floor(t%60)].map(n => String(n).padStart(2, '0')).join(':');

  function mark(card, at, total) {
    const id = card.dataset.film;
    const title = card.querySelector('strong').textContent;
    const poster = card.querySelector('.poster');
    const frame = frames[cards.indexOf(card)];
    const continuing = at >= 2 && at < total - 1.5;
    const label = continuing ? '续看 ' + clock(at) : '已看完';
    if (continuing) positions.set(id, at);
    else positions.delete(id);
    const a11y = continuing ? '从 ' + clock(at) + ' 继续播放' : '重新播放';
    for (const button of [card, frame]) {
      button?.setAttribute('aria-label', a11y + '《' + title + '》');
    }
    for (const node of [poster, frame]) {
      if (!node) continue;
      node.dataset.watch = label;
      node.style.setProperty('--watch-frac', continuing ? at / total : 1);
    }
  }

  // Only explicit playback in the viewer counts. No autoplay preview or network call.
  function remember() {
    const name = player.getAttribute('src')?.split('/').pop();
    const card = cards.find(c => name === c.dataset.film + '.mp4');
    const at = player.currentTime, total = player.duration;
    if (!card || !Number.isFinite(total) || total <= 0 || at < 2) return;
    mark(card, at, total);
    try { sessionStorage.setItem(key(card.dataset.film), JSON.stringify([at, total])); }
    catch { /* In private browsing retain only this page's map. */ }
  }
  cinema.addEventListener('close', remember, true);
  document.querySelector('#film-next')?.addEventListener('click', remember, true);
  player.addEventListener('ended', remember);
  window.addEventListener('pagehide', remember);

  // Opening a shared URL or expanding a playing phone bypasses shelf resume.
  let expanding = false;
  document.querySelector('#channelName')?.addEventListener('click', () => {
    expanding = true;
    setTimeout(() => expanding = false, 0);
  }, true);
  for (const card of cards) {
    const id = card.dataset.film;
    try {
      const [at,total] = JSON.parse(sessionStorage.getItem(key(id)) || '[]');
      if (Number.isFinite(at) && Number.isFinite(total) && at >= 2 && total >= at) mark(card, at, total);
    } catch { /* Storage may be disabled. */ }
    card.addEventListener('click', () => {
      const at = positions.get(id);
      if (!at || expanding || !cinema.open) return;
      if (player.getAttribute('src')?.endsWith('/' + id + '.mp4')) player.currentTime = at;
    });
  }
})();
