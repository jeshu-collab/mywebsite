import { $, add, root, jump } from "./dom.js";
export function initNavigation() {
  const sections = [...document.querySelectorAll("section")],
    nav = $("nav");
  const links = sections.map((section, i) => {
    section.tabIndex = -1;
    const num = add(section.firstElementChild, "span", String(i + 1).padStart(2, "0"));
    section.firstElementChild.prepend(num);
    const link = add(nav, "a", section.dataset.nav);
    link.href = "#" + section.id;
    return link;
  });
  for (const el of document.querySelectorAll(".banner,.identity,section,footer")) {
    const line = document.createElement("div");
    line.className = "rule";
    el.before(line);
  }
  for (const a of document.querySelectorAll(".pills a"))
    a.insertAdjacentHTML("beforeend", '<svg class="arrow" aria-hidden="true"><use href="#arrow"/></svg>');
  const progress = add(nav, "i");
  let scheduled = false;
  function spy() {
    scheduled = false;
    const remaining = Math.max(1, root.scrollHeight - innerHeight);
    let current = 0;
    sections.forEach((s, i) => {
      if (s.getBoundingClientRect().top <= Math.min(160, innerHeight * 0.3)) current = i;
    });
    if (scrollY >= remaining - 2) {
      const focused = sections.indexOf(document.activeElement);
      current =
        focused >= 0 && sections[focused].getBoundingClientRect().top >= 14 ? focused : sections.length - 1;
    }
    links.forEach((a, i) =>
      i === current ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current"),
    );
    progress.style.setProperty("--progress", Math.min(100, (scrollY / remaining) * 100) + "%");
  }
  function schedule() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(spy);
    }
  }
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  addEventListener("focusin", schedule);
  new ResizeObserver(schedule).observe($("main"));
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        entry.target.classList.add(entry.target.id === "map" ? "scanning" : "entered");
        reveal.unobserve(entry.target);
      }
  });
  document.querySelectorAll(".rule,#map").forEach((el) => reveal.observe(el));
  return sections.map((section) => [`Jump to ${section.dataset.nav}`, () => jump(section)]);
}
