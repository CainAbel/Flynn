(() => {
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

  const cam = document.querySelector('.screening img.pencil-cam');
  if (cam) camera(cam);
})();
