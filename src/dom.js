export const $ = (selector) => document.querySelector(selector);
export const root = document.documentElement;
export const reduced = matchMedia("(prefers-reduced-motion: reduce)");
export function add(parent, tag, text, cls) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (cls) el.className = cls;
  parent.append(el);
  return el;
}

export function jump(el) {
  el.focus({ preventScroll: true });
  el.scrollIntoView({ block: "start" });
}
