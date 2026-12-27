// Shared context for visitors landing directly on a case or project.
(() => {
  const {base, url, view} = document.body.dataset;
  const home = view === "studio";
  const cv = document.body.classList.contains("cvpage");
  const bar = document.createElement("div");
  bar.className = "reader";
  bar.hidden = true;
  bar.innerHTML = `<div><a class="reader-brand" href="${home ? "#home" : base}"><img width="23" height="22" alt="" src="${base}mark.svg">Flynn</a>
    <a href="${base}#skills">能力</a><a href="${cv ? "#directory" : base + "resume/"}">${cv ? "履历目录" : "完整经历"}</a>
    <button type="button" aria-live="polite">复制链接 ↗</button></div>`;
  document.body.append(bar);
  const share = bar.querySelector("button");
  const sections = [...document.querySelectorAll("main section[id], main article[id],.cvmain .story[id]")];
  const locationKey = () => {
    if(home && location.hash==="#industries" && document.querySelector("#skills").getBoundingClientRect().bottom>100) return "industries";
    const target = Math.min(220, innerHeight * .3);
    const visible = sections.filter(el => {
      const r = el.getBoundingClientRect();
      return r.height && r.top <= target && r.bottom > 0;
    });
    const section = visible.at(-1);
    if (section?.dataset.skill) return section.id;
    if (section?.id === "notes") return section.querySelector("article:not([hidden])").id;
    if (section?.id === "projects" && view === "product") {
      const current = document.querySelector(".case .desc:not([hidden])");
      if (current && current.getBoundingClientRect().bottom > 0) return current.previousElementSibling.id;
    }
    if (section) return section.id;
    if (view === "product" && scrollY < document.querySelector("#projects").offsetTop)
      return location.hash === "#agent" ? "agent" : document.querySelector(".module-picks [aria-current]")?.hash.slice(1);
    return "";
  };
  let timer;
  share.onclick = async () => {
    const key = locationKey();
    const link = url + (key ? "#" + key : "");
    try {
      await navigator.clipboard.writeText(link);
      share.textContent = "已复制 ✓";
      clearTimeout(timer);
      timer = setTimeout(() => share.textContent = "复制链接 ↗", 1800);
    } catch { window.prompt("复制链接", link); }
  };
  const header = document.querySelector("header");
  function update() { bar.hidden = scrollY < header.offsetHeight + 110; }
  window.addEventListener("scroll", update, {passive:true});
  window.addEventListener("pageshow", update);
  update();
})();
