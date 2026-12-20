const share = document.getElementById("share-cv");
share.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    share.textContent = "履历链接已复制";
    setTimeout(() => share.textContent = "复制履历链接 ↗", 2200);
  } catch {
    window.prompt("复制履历链接",location.href);
  }
});
document.getElementById("print-cv").addEventListener("click",() => window.print());
const anchors = [...document.querySelectorAll(".cvindex a")];
function current() {
  const active = anchors.slice(0,-1).filter(a => document.querySelector(a.hash).getBoundingClientRect().top < innerHeight / 3).pop();
  for (const a of anchors) {
    if (a === active) a.setAttribute("aria-current","location");
    else a.removeAttribute("aria-current");
  }
}
addEventListener("scroll",current,{passive:true});
current();
