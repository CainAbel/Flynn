(() => {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const clock = new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  });
  function tick() { $("#local-time").textContent = clock.format(new Date()); }
  tick();
  setInterval(tick, 15000);

  function enter(node) {
    if (!reduceMotion.matches) node.animate(
      [{ opacity: 0.4, transform: "translateY(9px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 320, easing: "ease-out" }
    );
  }

  // Distinct, hand-written treatments of a single fictional premise.
  const drafts = [
    [$(".draft h3").textContent, $(".draft p").textContent],
    ["邮戳上只有日期，没有地名", "把信封翻过来。其他信件的邮戳上都有寄件城市，唯独这封信，城市的位置留了一小圈空白。"],
    ["拆开，还是等到明天？", "如果信里写着你明天会做的决定，先看了它，你还会作出同样的选择吗？"]
  ];
  const angles = $$(".angle button");
  angles.forEach((button, i) => button.onclick = () => {
    for (const item of angles) item.setAttribute("aria-pressed", String(item === button));
    $(".draft h3").textContent = drafts[i][0];
    $(".draft p").textContent = drafts[i][1];
    enter($(".draft"));
  });

  $("#copy-name").onclick = async () => {
    const name = "梦梦茶话会";
    try {
      await navigator.clipboard.writeText(name);
      announce("已复制「梦梦茶话会」，可在微信视频号内搜索");
    } catch { window.prompt("复制视频号名称", name); }
  };
  $$("[data-share]").forEach(button => button.onclick = () => copy(url + "#" + button.dataset.share));
  document.addEventListener("scenechange", event => {
    $$("[data-note]").forEach(node => {
      node.hidden = node.dataset.note !== event.detail;
      if (!node.hidden) enter(node);
    });
  });
  const machine = $(".machine"), device = $("#deck");
  machine.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" || reduceMotion.matches) return;
    const rect = machine.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - .5;
    const y = (e.clientY - rect.top) / rect.height - .5;
    device.style.transform = "perspective(1000px) rotateX(" + (-y*10) + "deg) rotateY(" + (x*12) + "deg) rotate(-1deg)";
  });
  machine.addEventListener("pointerleave", () => device.style.transform = "");
})();
