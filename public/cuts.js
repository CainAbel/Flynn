// Cue times are seconds in the final cuts, not a generated timeline.
(() => {
  const player = document.querySelector('[data-view="video"] #film-player');
  if (!player) return;
  const viewer = player.closest('#cinema');
  const intro = viewer.querySelector('#film-desc');
  const shots = {
    key: [
      [0, '悬念', '我让帽檐的影子先落在门上。观众能看见男孩在怕什么，却看不见来人的脸。'],
      [24, '特写', '我把三把锁推到画面最前。箱子打开前，先让观众猜里面藏着什么。'],
      [68, '闪回', '我在交出钥匙前切回两人吃面的暖光。这个选择牵动的是一段友情。']
    ],
    wave: [
      [4, '车阵', '先看坝脚的车阵。车身大小给了观众一把尺，能看清水墙有多高。'],
      [28, '屋顶', '我把机位抬到楼顶，用屋顶的人群和救援直升机交代水已经涨到哪里。'],
      [52, '灯塔', '红白灯塔留在前景，海浪从后方盖过塔顶。第二次冲击有了直观的尺度。']
    ],
    buttons: [
      [0, '设问', '我把红蓝按钮放在桌沿，让观众坐到做选择的那个人面前。'],
      [7, '全景', '切到百人方阵，让红蓝色块沿座位铺开。个人选择变成了全场的结果。'],
      [16, '留白', '镜头回到桌前。手在两个按钮之间犹豫，把最后的选择留给观众。']
    ]
  };
  const tray = document.createElement('div');
  tray.className = 'cut-index';
  tray.setAttribute('role', 'group');
  tray.setAttribute('aria-label', '镜头拆解，选取时间点播放');
  tray.hidden = true;
  const legend = document.createElement('span');
  legend.textContent = '镜头拆解';
  const buttons = [0, 1, 2].map(index => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-controls','film-player film-desc');
    button.addEventListener('click', () => {
      if (!viewer.open || !list) return;
      pending = -1;
      if (Math.abs(player.currentTime - list[index][0]) > .03) player.currentTime = list[index][0];
      select(index);
      player.play().catch(() => { /* Native controls are still available. */ });
    });
    return button;
  });
  tray.append(legend, ...buttons);
  intro.before(tray);
  const share = document.createElement('button');
  share.type = 'button';
  share.id = 'copy-cut';
  share.hidden = true;
  share.title = '复制当前镜头的起始时间链接';
  share.innerHTML = '<svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M7 7 11 3a4.25 4.25 0 0 1 6 6l-4 4M13 13l-4 4a4.25 4.25 0 0 1-6-6l4-4M7 13l6-6"/></svg><span></span><time></time>';
  const label = share.querySelector('span');
  const clock = share.querySelector('time');
  viewer.querySelector('#film-close').after(share);
  let list, file, summary, selected = -1, pending = -1, timer;
  function updateShare() {
    clearTimeout(timer);
    share.hidden = selected < 0;
    if (share.hidden) return;
    label.textContent = '复制镜头';
    const time = buttons[selected].querySelector('time');
    clock.textContent = time.textContent;
    clock.dateTime = time.dateTime;
    share.setAttribute('aria-label', '复制镜头链接，' + time.textContent + ' ' + list[selected][1]);
  }
  share.addEventListener('click', async () => {
    if (!viewer.open || !list || selected < 0) return;
    const snapshot = list;
    const stamp = snapshot[selected][0];
    // Send only a curated cue and a known film. Never copy an arbitrary query.
    const link = new URL(document.body.dataset.url);
    link.search = '?shot=' + stamp;
    link.hash = 'film-' + file;
    try {
      await navigator.clipboard.writeText(link.href);
      if (list !== snapshot || list[selected]?.[0] !== stamp) return;
      clearTimeout(timer);
      label.textContent = '已复制';
      share.setAttribute('aria-label', '已复制 ' + clock.textContent + ' 的镜头链接');
      timer = setTimeout(updateShare, 1700);
    } catch {
      window.prompt('复制镜头链接', link.href);
    }
  });
  function select(index) {
    if (selected === index) return;
    selected = index;
    updateShare();
    buttons.forEach((button, i) => {
      if (i === index) button.setAttribute('aria-current', 'time');
      else button.removeAttribute('aria-current');
    });
    intro.textContent = index < 0 ? summary : list[index][2];
  }
  function follow() {
    if (!list || player.seeking || !viewer.open || pending >= 0) return;
    const time = player.currentTime;
    select(time >= list[2][0] ? 2 : time >= list[1][0] ? 1 : time >= list[0][0] ? 0 : -1);
  }
  function load() {
    file = player.getAttribute('src')?.split('/').pop().split('.')[0];
    pending = -1;
    list = shots[file];
    summary = intro.textContent;
    selected = -1;
    updateShare();
    tray.hidden = !list;
    viewer.classList.toggle('with-cuts', !!list);
    if (!list) return;
    const meta = viewer.querySelector('#film-number');
    meta.textContent = meta.textContent.replace('　/　', ' / ');
    buttons.forEach((button, i) => {
      const [at, title, detail] = list[i];
      const stamp = [Math.floor(at/60), at%60].map(n=>String(n).padStart(2,'0')).join(':');
      const clock = document.createElement('time');
      clock.dateTime = 'PT' + at + 'S';
      clock.textContent = stamp;
      button.replaceChildren(clock, title);
      button.setAttribute('aria-label', '从 ' + stamp + ' 播放，' + title + '。' + detail);
    });
    follow();
  }
  // The existing player also changes its source on Next, deep links, and resume.
  new MutationObserver(load).observe(player, {attributes: true, attributeFilter: ['src']});
  ['timeupdate','loadedmetadata','seeked'].forEach(event=>player.addEventListener(event, follow));
  load();

  // app.js opens direct single-film links paused. Apply a named cue once,
  // before regular shelf resume takes over on subsequent openings.
  const inbound = new URL(location.href);
  if (inbound.searchParams.has('shot')) {
    const values = inbound.searchParams.getAll('shot');
    const start = values.length === 1 && location.hash === '#film-' + file
      ? list?.findIndex(([at]) => String(at) === values[0]) ?? -1 : -1;
    const preload = player.preload;
    let retry;
    function clearShot() {
      clearTimeout(retry);
      player.preload = preload;
      const here = new URL(location.href);
      here.searchParams.delete('shot');
      history.replaceState(history.state, '', here.href);
    }
    if (!viewer.open || start < 0) {
      clearShot();
      return;
    }
    viewer.addEventListener('close', clearShot, {once:true});
    viewer.querySelector('#film-next').addEventListener('click', clearShot, {once:true});
    pending = start;
    select(start);
    const at = list[start][0];
    const media = player.src;
    // WebKit can report metadata before it can honor a seek. Check the
    // decoded position and retry on a slow source until the viewer interacts.
    let attempts=0;
    function settle(){
      clearTimeout(retry);
      if(pending===start)pending=-1;
      follow();
    }
    function seek(){
      if(pending!==start || !viewer.open || player.src!==media) return;
      if(!player.paused || player.error || attempts++>=200) return settle();
      if(!player.seeking && player.readyState>=2 && Math.abs(player.currentTime-at)<.15) return settle();
      if(!player.seeking && player.readyState>=1 && (player.seekable.length || player.readyState>=3)) {
        player.currentTime=at;
      }
      retry=setTimeout(seek,250);
    }
    player.addEventListener('pointerdown',settle,{once:true});
    player.addEventListener('keydown',settle,{once:true});
    player.addEventListener('play',settle,{once:true});
    player.preload='auto';
    if(player.readyState<1) player.load();
    seek();
  }
})();
