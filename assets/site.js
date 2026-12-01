// Progressive enhancement only: the pages read fine without this file.
(() => {
  document.documentElement.classList.add("js");
  const reveal = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { reveal.forEach((el) => el.classList.add("in")); return; }

  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
  }, { rootMargin: "0px 0px -8% 0px" });
  reveal.forEach((el) => seen.observe(el));

  // Tab bar: mark the section in view, like the selected tab in the app.
  const tabs = [...document.querySelectorAll(".tabs a[href^='#']")];
  const byId = new Map(tabs.map((a) => [a.getAttribute("href").slice(1), a]));
  if (!byId.size) return;
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      tabs.forEach((a) => a.removeAttribute("aria-current"));
      byId.get(e.target.id)?.setAttribute("aria-current", "true");
    }
  }, { rootMargin: "-40% 0px -55% 0px" });
  byId.forEach((_, id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
})();
