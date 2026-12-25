import { $, root, jump } from "./dom.js";
export function initIdentity(refreshArtwork) {
  const format = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  function tick() {
    $("#clock").textContent = format.format(new Date());
  }
  tick();
  setInterval(tick, 1000);
  function theme() {
    const light = root.dataset.theme === "light";
    $("#theme").setAttribute("aria-label", `Switch to ${light ? "dark" : "light"} theme`);
    $("meta[name=theme-color]").content = light ? "#fafafa" : "#09090b";
  }
  theme();
  $("#theme").onclick = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    theme();
    try {
      localStorage.setItem("portfolio-theme", root.dataset.theme);
    } catch {}
    refreshArtwork();
  };
  let timer;
  async function copy(value) {
    let message;
    try {
      await navigator.clipboard.writeText(value);
      message = "Copied " + value;
    } catch {
      message = "Clipboard unavailable. Copy manually: " + value;
      window.prompt("Select and copy:", value);
    }
    clearTimeout(timer);
    $("#toast").textContent = message;
    timer = setTimeout(() => ($("#toast").textContent = ""), 3000);
  }
  $("#copy").onclick = () => copy($('a[href^="mailto:"]').href.slice(7));
  return [
    ["Toggle theme (light / dark)", () => $("#theme").click()],
    ["Copy email address", () => $("#copy").click()],
    ["Copy GitHub username", () => copy("jeshu-collab")],
    ["Open GitHub", () => $(".flip").click()],
    ["Open LinkedIn", () => $("#linkedin").click()],
    ["Return to landscape", () => jump($(".brand"))],
  ];
}
