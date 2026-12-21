/* Watch the existing renderers so clicks, swipes and deep links share the same presentation. */
(() => {
  "use strict";
  const find = selector => document.querySelector(selector);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const running = new Map();
  let keyboard = false;

  function stop() {
    for (const motion of running.values()) motion.cancel();
    running.clear();
  }
  reduce.addEventListener("change", stop);
  document.addEventListener("keydown", () => { keyboard = true; stop(); }, true);
  document.addEventListener("pointerdown", () => { keyboard = false; }, true);

  function enter(el, delay = 0, transform = "translateY(9px)", opacity = 0.2) {
    if (!el?.animate || reduce.matches || keyboard || document.hidden) return;
    running.get(el)?.cancel();
    const motion = el.animate(
      [{ transform, opacity }, { transform: "none", opacity: 1 }],
      { duration: 250, delay, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "backwards" }
    );
    running.set(el, motion);
    motion.onfinish = motion.oncancel = () => {
      if (running.get(el) === motion) running.delete(el);
    };
  }

  function bubble(el, outgoing, delay) {
    enter(el, delay, "translate(" + (outgoing ? 12 : -12) + "px, 6px) scale(.95)", 0);
  }

  function watch(selector, update) {
    const node = find(selector);
    if (!node) return;
    new MutationObserver(() => update(node)).observe(node, {
      childList: true, subtree: true, attributeFilter: ["hidden"]
    });
  }

  const stage = find("#module-stage");
  const agent = find("#agent");
  if (stage && agent) {
    const selected = () => find(".module-picks [aria-current]")?.hash;
    let project = selected();
    watch("#module-lead", lead => {
      if (project === selected()) return;
      project = selected();
      enter(lead);
      if (agent.hidden) {
        enter(stage.querySelector(".instrument b"), 0, "translateX(-10px)");
        enter(stage.querySelector("h3"), 40);
      } else {
        agent.querySelectorAll(".sample-thread span").forEach((el, i) => bubble(el, i === 1, i * 60));
        enter(find("#verdict"), 180, "scale(.91)");
      }
    });

    // showcase.js already moves the view-box. Sequence only the contents inside it.
    watch("#module-stage", panel => {
      if (panel.hidden) return;
      const messages = panel.querySelectorAll(".instrument-log div");
      bubble(messages[0], false, 30);
      bubble(messages[1], true, 110);
      enter(panel.querySelector(".instrument-note"), 180);
    });
    watch("#latest-event", last => {
      if (last.classList.contains("no-reply")) enter(last.querySelector("span"));
      else bubble(last.querySelector("span"), false, 0);
      enter(find("#verdict"), 80, "scale(.91)");
      enter(find("#explain"), 130);
    });
    watch("#test-output", output => {
      if (output.hidden) return;
      output.querySelectorAll("tbody tr").forEach((row, i) => enter(row, i * 35, "translateY(6px)"));
    });
  }

  const gauge = () => find("#demo .gauge i");
  let percentage = parseFloat(gauge()?.style.width);
  let projectId = find("#demo")?.dataset.id;
  watch("#demo", demo => {
    if (demo.dataset.id !== projectId) {
      projectId = demo.dataset.id;
      enter(find("#cases .desc:not([hidden])"));
      enter(demo.querySelector("h3"));
      enter(demo.querySelector(".window"), 40, "translateY(12px) scale(.98)", 0.6);
    }
    const bar = gauge();
    const next = parseFloat(bar?.style.width);
    if (next > 0 && percentage > 0) enter(bar, 0, "scaleX(" + percentage / next + ")", 1);
    else enter(bar, 40, "scaleX(.05)");
    percentage = next;

    demo.querySelectorAll(".progress .done").forEach((el, i) => enter(el, i * 60, "scaleX(.1)"));
    demo.querySelectorAll(".result > :is(.line, .smallnote, .metric), .timeline > *").forEach((el, i) => {
      if (el.matches(".line")) bubble(el, el.matches(".reply"), i * 50);
      else enter(el, i * 45);
    });
  });

  watch("#chart", chart => {
    chart.querySelectorAll(".barpair i").forEach((bar, i) => enter(bar, i * 30, "scaleX(.08)"));
    enter(find("#inference"), 140);
  });

  const flow = find("#flow");
  const step = find("#step");
  if (flow && step) {
    // The four distinct action labels identify the actual states, including resets.
    const actions = new Set([step.textContent]);
    const path = document.createElement("div");
    path.className = "invite-track";
    path.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 4; i++) path.append(document.createElement("i"));
    flow.before(path);
    function mark(position) {
      path.style.setProperty("--remaining", ((3 - position) * 100 / 3) + "%");
      Array.from(path.children).forEach((point, i) => {
        point.classList.toggle("passed", i < position);
        point.classList.toggle("current", i === position);
      });
      flow.classList.toggle("connected", position >= 2);
    }
    mark(0);
    watch("#flow", panel => {
      actions.add(step.textContent);
      mark(Array.from(actions).indexOf(step.textContent));
      enter(panel.querySelector(".flow-row b"), 0, "translateX(-8px)");
      enter(panel.querySelector(".flow-row span"), 70, "scale(.92)");
      enter(panel.querySelector("p"), 120);
    });
  }
})();
