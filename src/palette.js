import { $, add } from "./dom.js";
// Native modal with a single active descendant in the search field.
export function initPalette(commands) {
  const dialog = $("dialog"),
    input = $("dialog input"),
    options = $("#options");
  let matches, index, previous;
  function select(i) {
    input.removeAttribute("aria-activedescendant");
    if (!matches.length) return;
    index = (i + matches.length) % matches.length;
    [...options.children].forEach((el, j) => el.setAttribute("aria-selected", j === index));
    const active = options.children[index];
    input.setAttribute("aria-activedescendant", active.id);
    active.scrollIntoView({ block: "nearest", behavior: "instant" });
  }
  function execute(i) {
    if (matches[i]) {
      dialog.close();
      matches[i][1]();
    }
  }
  function search() {
    matches = commands.filter(([name]) =>
      input.value
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .every((t) => name.toLowerCase().includes(t)),
    );
    options.replaceChildren();
    matches.forEach(([name], i) => {
      const option = add(options, "div", name);
      option.id = "cmd-" + i;
      option.role = "option";
      option.onclick = () => execute(i);
    });
    if (!matches.length) add(options, "p", "No matches. Try “SixPad” or “theme”.").role = "status";
    select(0);
  }
  input.oninput = search;
  function togglePalette() {
    if (dialog.open) return dialog.close();
    previous = document.activeElement;
    input.value = "";
    dialog.showModal();
    search();
    input.focus();
  }
  $("#open").onclick = togglePalette;
  $("dialog button").onclick = () => dialog.close();
  dialog.onclose = () => {
    if (document.activeElement === document.body) previous?.focus({ preventScroll: true });
  };
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (!e.repeat) togglePalette();
      return;
    }
    if (!dialog.open || e.isComposing) return;
    if (e.key === "Tab") {
      e.preventDefault();
      (document.activeElement === input ? $("dialog button") : input).focus();
    }
    if (e.target !== input) return;
    if (["ArrowUp", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      select(index + (e.key === "ArrowUp" ? -1 : 1));
    }
    if (e.key === "Enter") {
      e.preventDefault();
      execute(index);
    }
  });
}
