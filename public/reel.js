(() => {
  const shelf = document.querySelector('#films .shelf');
  if (!shelf || document.querySelector('.mk-reel')) return;
  const films = [...shelf.querySelectorAll('button[data-film]')];
  if (films.length < 2) return;

  const reel = document.createElement('div');
  reel.className = 'mk-reel';
  reel.innerHTML = `
    <div class="mk-controls">
      <button type="button" class="mk-preview" aria-haspopup="dialog">
        <i><svg aria-hidden="true"><use href="#play"/></svg></i>
        <span><small></small><strong></strong></span>
      </button>
      <span class="mk-hint" aria-hidden="true">↔ 拖动选片</span>
    </div>
    <span class="mk-note" aria-hidden="true"></span>
    <div class="mk-track" role="group" aria-label="样片胶片，左右键选片，回车播放"></div>`;
  const preview = reel.querySelector('.mk-preview');
  const track = reel.querySelector('.mk-track');
  const note = reel.querySelector('.mk-note');
  const frames = films.map((film, i) => {
    const frame = document.createElement('button');
    frame.type = 'button';
    frame.className = 'mk-frame';
    frame.dataset.number = String(i + 1).padStart(2, '0');
    frame.setAttribute('aria-haspopup', 'dialog');
    frame.setAttribute('aria-label', film.getAttribute('aria-label'));
    const image = film.querySelector('.poster img').cloneNode();
    image.draggable = false;
    frame.append(image);
    track.append(frame);
    frame.addEventListener('focus', () => select(film));
    frame.addEventListener('click', event => {
      if (dragged && event.detail) return;
      select(film);
      film.click();
    });
    film.addEventListener('focus', () => select(film));
    film.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') select(film);
    });
    return frame;
  });

  let visible, current, press, dragged;
  function select(film) {
    if (!film || film === current || film.hidden) return;
    current?.classList.remove('mk-selected');
    current = film;
    film.classList.add('mk-selected');
    track.style.setProperty('--mk-index', visible.indexOf(film));
    frames.forEach((frame, i) => {
      frame.tabIndex = films[i] === film ? 0 : -1;
      frame.toggleAttribute('data-selected', films[i] === film);
    });
    const number = frames[films.indexOf(film)].dataset.number;
    preview.querySelector('small').textContent = 'CUT ' + number + '  /  ' + film.querySelector('time').textContent;
    preview.querySelector('strong').textContent = film.querySelector('strong').textContent;
    preview.setAttribute('aria-label', film.getAttribute('aria-label'));
    note.textContent = film.dataset.info;
  }
  function refresh() {
    visible = films.filter(film => !film.hidden);
    frames.forEach((frame, i) => { frame.hidden = films[i].hidden; });
    reel.hidden = visible.length < 2;
    reel.toggleAttribute('data-short', visible.length < 5);
    reel.style.setProperty('--mk-count', visible.length);
    select(visible[0]);
    track.style.setProperty('--mk-index', 0);
  }
  preview.addEventListener('click', () => current.click());
  track.addEventListener('keydown', event => {
    const index = frames.indexOf(event.target);
    if (index < 0) return;
    const pos = visible.indexOf(current);
    const next = { ArrowLeft: pos - 1, ArrowRight: pos + 1, Home: 0, End: visible.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const film = visible[(next + visible.length) % visible.length];
    select(film);
    frames[films.indexOf(film)].focus({ preventScroll: true });
  });

  // Keep taps native. Only capture after horizontal movement so vertical swipes scroll the page.
  track.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    press = { id: event.pointerId, x: event.clientX, y: event.clientY };
    dragged = false;
  });
  track.addEventListener('pointermove', event => {
    if (!event.isPrimary) return;
    if (press?.id === event.pointerId) {
      if (!dragged) {
        const dx = Math.abs(event.clientX - press.x);
        if (dx < 6 || dx < Math.abs(event.clientY - press.y)) return;
        dragged = true;
        track.setPointerCapture(event.pointerId);
      }
    } else if (event.pointerType !== 'mouse' || event.buttons) return;
    const { left, width } = track.getBoundingClientRect();
    const index = Math.floor((event.clientX - left) / width * visible.length);
    select(visible[Math.max(0, Math.min(index, visible.length - 1))]);
  });
  const release = event => {
    if (press?.id !== event.pointerId) return;
    press = null;
    if (dragged && track.contains(document.activeElement)) {
      frames[films.indexOf(current)].focus({ preventScroll: true });
    }
  };
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  shelf.before(reel);
  refresh();
  // The existing filter owns visibility and the existing film buttons own playback.
  new MutationObserver(refresh).observe(shelf, { subtree: true, attributeFilter: ['hidden'] });
})();
