/* Inline detail for the graphite drawings. Both original images work without JS. */
(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');

  function computer(image) {
    const pet = document.createElement('button');
    pet.type = 'button';
    pet.className = 'desk-pet';
    pet.setAttribute('aria-label', '和小电脑打个招呼');
    // Coordinates share the printed screen's original registration and slight tilt.
    pet.innerHTML = `
      <svg aria-hidden="true" viewBox="0 0 1358 1158">
        <path fill="#171719" d="M601 333h296v189H601z"/>
        <g transform="rotate(-3 751 389)">
          <g class="pet-gaze">
            <path class="pet-eyes" fill="#fcf1e0" d="M628 369h38v40h-38zM836 369h38v40h-38z"/>
            <path class="pet-love" fill="#ffa057" d="M599 368h16v-16h24v16h16v-16h24v16h16v32h-16v16h-16v16h-32v-16h-16v-16h-16zM807 368h16v-16h24v16h16v-16h24v16h16v32h-16v16h-16v16h-32v-16h-16v-16h-16z"/>
            <path class="pet-laugh" fill="#fcf1e0" d="M599 405v-24h20v-20h56v20h20v24h-24v-20h-48v20zM807 405v-24h20v-20h56v20h20v24h-24v-20h-48v20z"/>
          </g>
          <path class="pet-smile" fill="#f49d4d" d="M691 449h20v20h20v10h45v-10h20v-20h20v20h-20v20h-20v10h-45v-10h-20v-20h-20z"/>
        </g>
      </svg>`;
    image.replaceWith(pet);
    pet.prepend(image);
    const eyes = pet.querySelector('.pet-gaze');
    const smile = pet.querySelector('.pet-smile');
    let greeting = 0, timer, frame, visible = false;

    function look(x, y) {
      eyes.style.transform = `translate(${x}px,${y}px)`;
      smile.style.transform = `translate(${x * .6}px,${y * .65}px)`;
    }
    function rest() {
      cancelAnimationFrame(frame);
      frame = 0;
      look(0, 0);
    }
    function track(event) {
      if (frame || event.pointerType === 'touch' || pet.dataset.mood ||
          document.querySelector('dialog[open]')) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = pet.getBoundingClientRect();
        const dx = event.clientX - box.left - box.width * .55;
        const dy = event.clientY - box.top - box.height * .36;
        const range = Math.hypot(dx, dy, box.width * .5);
        look(115 * dx / range, 85 * dy / range);
      });
    }
    function listen() {
      const active = visible && !document.hidden && !motion.matches;
      pet.classList.toggle('awake', active);
      if (active) {
        document.addEventListener('pointermove', track, { passive: true });
      } else {
        document.removeEventListener('pointermove', track);
        rest();
      }
    }
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      listen();
    }).observe(pet);
    document.addEventListener('visibilitychange', listen);
    motion.addEventListener('change', listen);
    document.documentElement.addEventListener('pointerleave', rest);
    window.addEventListener('blur', rest);
    pet.addEventListener('click', () => {
      rest();
      clearTimeout(timer);
      pet.dataset.mood = greeting++ % 2 ? 'laugh' : 'love';
      timer = setTimeout(() => delete pet.dataset.mood, 1700);
    });
  }

  function camera(image) {
    const frame = document.querySelector('.screening #screen');
    if (!frame) return;
    const body = document.createElement('span');
    body.className = 'pencil-cam reel-camera';
    body.setAttribute('aria-hidden', 'true');
    image.classList.remove('pencil-cam');
    image.replaceWith(body);
    body.append(image);
    // Avoid requesting the camera artwork before the lazy image enters range.
    const ready = () => body.classList.add('loaded');
    if (image.naturalWidth) ready();
    else image.addEventListener('load', ready, { once: true });

    function syncReels() {
      const film = frame.querySelector('video:not([hidden])');
      body.classList.toggle('rolling', !!film && !film.paused && !film.ended &&
        !film.seeking && film.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA);
    }
    for (const event of ['playing', 'waiting', 'ended', 'pause', 'seeking', 'seeked', 'emptied']) {
      frame.addEventListener(event, syncReels, true);
    }
    syncReels();
  }

  const crt = document.querySelector('.signature > img[src$="computer.webp"]');
  const cam = document.querySelector('.screening img.pencil-cam');
  if (crt) computer(crt);
  if (cam) camera(cam);
})();
