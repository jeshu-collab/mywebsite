import { $, add } from "./dom.js";
import { loadCalendar, fetchCalendar } from "./activity.js";
export function initCalendar() {
  let calendar = loadCalendar();
  const range = $("#date"),
    map = $("#map"),
    sync = $("#sync"),
    reload = $("#reload");
  const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "UTC" });
  function inspectDay(i) {
    range.value = i;
    const cell = map.children[i];
    $("#count").textContent = cell.title;
    range.setAttribute("aria-valuetext", cell.title);
    map.querySelector("[aria-current]")?.removeAttribute("aria-current");
    cell.setAttribute("aria-current", "date");
  }
  function renderCalendar() {
    const selected = range.value === range.max ? null : map.children[range.value]?.dataset.date;
    const start = new Date(calendar[0].date).getUTCDay();
    const fragment = document.createDocumentFragment();
    calendar.forEach(({ date, count, level }, i) => {
      const cell = add(fragment, "span");
      cell.dataset.date = date;
      cell.dataset.level = level;
      cell.style.gridRow = 1 + ((start + i) % 7);
      cell.style.setProperty("--delay", `${Math.floor((start + i) / 7) * 14}ms`);
      cell.title = `${dateFormat.format(Date.parse(date))}: ${count} contribution${count === 1 ? "" : "s"}`;
      cell.onclick = () => inspectDay(i);
    });
    map.replaceChildren(fragment);
    range.max = calendar.length - 1;
    const index = calendar.findIndex((d) => d.date === selected);
    inspectDay(index < 0 ? calendar.length - 1 : index);
  }
  range.oninput = () => inspectDay(+range.value);
  renderCalendar();
  async function updateCalendar() {
    reload.disabled = true;
    sync.textContent = "Checking GitHub activity…";
    try {
      calendar = await fetchCalendar(calendar);
      renderCalendar();
      sync.textContent = `GitHub contributions through ${dateFormat.format(Date.parse(calendar.at(-1).date))}`;
    } catch {
      sync.textContent = `Refresh unavailable. Saved GitHub activity through ${dateFormat.format(Date.parse(calendar.at(-1).date))}.`;
    } finally {
      reload.disabled = false;
    }
  }
  reload.onclick = updateCalendar;
  updateCalendar();
}
