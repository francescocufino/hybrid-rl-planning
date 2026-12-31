// success dots
const names = ["Cylinder", "Box"];
document.querySelectorAll("tbody tr").forEach(row =>
  row.querySelectorAll("td[data-n]").forEach((td, i) => {
    const n = +td.dataset.n;
    td.dataset.name = names[i];
    td.innerHTML = `<span role="img" aria-label="${n} of 3 runs">` +
      [0, 1, 2].map(k => `<span class="dot${k < n ? " on" : ""}"></span>`).join("") + "</span>";
  }));

// clips play in a loop while visible; if the visitor pauses one, it stays paused
const icons = {
  pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>',
  play: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg>'
};
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const seen = new IntersectionObserver(entries => entries.forEach(({ target: v, isIntersecting }) => {
  if (isIntersecting) {
    if (!v.stopped) v.play().catch(() => {});
  } else if (!v.paused) {
    v.byScroll = true;
    v.pause();
  }
}), { threshold: 0.25 });

document.querySelectorAll("video[data-loop]").forEach(v => {
  v.stopped = still;
  v.addEventListener("play", () => { v.stopped = false; v.byScroll = false; });
  v.addEventListener("pause", () => { if (!v.byScroll) v.stopped = true; v.byScroll = false; });
  // the opening film has no control bar, so it gets a small pause button
  if (!v.controls) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "toggle";
    const draw = () => {
      b.innerHTML = v.paused ? icons.play : icons.pause;
      b.setAttribute("aria-label", v.paused ? "Play clip" : "Pause clip");
    };
    b.onclick = () => v.paused ? v.play().catch(() => {}) : v.pause();
    v.addEventListener("play", draw);
    v.addEventListener("pause", draw);
    draw();
    v.parentElement.append(b);
  }
  seen.observe(v);
});
