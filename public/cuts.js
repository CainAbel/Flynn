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
      player.currentTime = list[index][0];
      select(index);
      player.play().catch(() => { /* Native controls are still available. */ });
    });
    return button;
  });
  tray.append(legend, ...buttons);
  intro.before(tray);
  let list, summary, selected = -1;
  function select(index) {
    if (selected === index) return;
    selected = index;
    buttons.forEach((button, i) => {
      if (i === index) button.setAttribute('aria-current', 'time');
      else button.removeAttribute('aria-current');
    });
    intro.textContent = index < 0 ? summary : list[index][2];
  }
  function follow() {
    if (!list || player.seeking || !viewer.open) return;
    const time = player.currentTime;
    select(time >= list[2][0] ? 2 : time >= list[1][0] ? 1 : time >= list[0][0] ? 0 : -1);
  }
  function load() {
    const file = player.getAttribute('src')?.split('/').pop().split('.')[0];
    list = shots[file];
    summary = intro.textContent;
    selected = -1;
    tray.hidden = !list;
    viewer.classList.toggle('with-cuts', !!list);
    if (!list) return;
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
})();
