// success dots
const names = ["Cylinder", "Box"];
document.querySelectorAll("tbody tr").forEach(row =>
  row.querySelectorAll("td[data-n]").forEach((td, i) => {
    const n = +td.dataset.n;
    td.dataset.name = names[i];
    td.innerHTML = `<span role="img" aria-label="${n} of 3 runs">` +
      [0, 1, 2].map(k => `<span class="dot${k < n ? " on" : ""}"></span>`).join("") + "</span>";
  }));

// clips play only while visible, and each one can be paused
const icons = {
  pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>',
  play: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg>'
};
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const seen = new IntersectionObserver(entries => entries.forEach(({ target: v, isIntersecting }) => {
  v.visible = isIntersecting;
  if (isIntersecting && !v.stopped) v.play().catch(() => {});
  else v.pause();
}), { threshold: 0.25 });

document.querySelectorAll("video[data-loop]").forEach(v => {
  v.stopped = still;
  const b = document.createElement("button");
  b.type = "button";
  b.className = "toggle";
  const draw = () => {
    b.innerHTML = v.paused ? icons.play : icons.pause;
    b.setAttribute("aria-label", v.paused ? "Play clip" : "Pause clip");
  };
  b.onclick = () => {
    v.stopped = !v.paused;
    v.paused ? v.play().catch(() => {}) : v.pause();
  };
  v.addEventListener("play", draw);
  v.addEventListener("pause", draw);
  draw();
  v.parentElement.append(b);
  seen.observe(v);
});
