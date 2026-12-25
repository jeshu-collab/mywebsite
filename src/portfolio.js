import { $, add, jump } from "./dom.js";
import { categories, projects } from "./data/projects.js";
import { experiences, skills, logs } from "./data/profile.js";
import { demos } from "./instruments.js";

function tags(parent, items) {
  const list = add(parent, "div", "", "tags");
  items.forEach((item) => add(list, "span", item, "tag"));
}

function disclosure(parent, id, item, open = false) {
  const article = add(parent, "article");
  const button = add(add(article, "h3"), "button", "", "trigger");
  const label = add(button, "span", item.title);
  const subtitle = item.subtitle || item.role;
  if (subtitle) add(label, "small", subtitle);
  const readingTime = () => Math.ceil((`${item.text} ${item.note}`.trim().split(/\s+/).length * 60) / 200);
  add(button, "small", item.date || `~${readingTime()} sec read`);
  button.insertAdjacentHTML("beforeend", '<svg aria-hidden="true"><use href="#plus"/></svg>');
  const panel = add(article, "div", "", "panel");
  panel.id = `${parent.id}-${id}`;
  button.setAttribute("aria-controls", panel.id);
  const body = add(add(panel, "div", "", "clip"), "div", "", "content");
  function expand(value) {
    button.setAttribute("aria-expanded", value);
    panel.inert = !value;
  }
  button.onclick = () => expand(panel.inert);
  expand(open);
  return { article, button, body, expand };
}

function addSummary(body, item, heading) {
  add(body, "p", item.text);
  const note = add(body, "p");
  add(note, "strong", heading);
  note.append(item.note);
}

function renderProjects() {
  const cards = projects.map((project, index) => {
    const card = disclosure($("#projects"), project.id, project, index === 0);
    const labels = project.categories.map((key) => categories[key]);
    add(card.body, "small", labels.join(" / "), "project-categories");
    addSummary(card.body, project, "Engineering notes: ");
    tags(card.body, project.stack);
    if (project.demo) demos[project.demo](add(card.body, "div", "", "demo"));
    return { ...card, project };
  });
  const filters = Object.entries({ all: "All", ...categories }).map(([key, name]) => {
    const button = add($(".filters"), "button", name, "pill");
    button.onclick = () => filter(key, true);
    return { key, button };
  });

  function filter(category, animate = false) {
    filters.forEach(({ key, button }) => button.setAttribute("aria-pressed", key === category));
    let order = 0;
    for (const { article, project } of cards) {
      article.hidden = category !== "all" && !project.categories.includes(category);
      article.classList.remove("filtered");
      if (!article.hidden && animate) {
        article.style.animationDelay = `${order++ * 45}ms`;
        requestAnimationFrame(() => article.classList.add("filtered"));
      }
    }
  }
  filter("all");
  return cards.map(({ project, button, expand }) => [
    `Expand ${[project.title, project.subtitle].filter(Boolean).join(" — ")}`,
    () => {
      filter("all");
      expand(true);
      jump(button);
    },
  ]);
}

export function initPortfolio() {
  experiences.forEach((item, i) => {
    const { body } = disclosure($("#experience"), i, item, i === 0);
    const strip = add(body, "div", "", "stats");
    for (const [key, value] of item.stats) {
      const stat = add(strip, "div");
      add(stat, "small", key);
      stat.append(value);
    }
    add(body, "p", item.text);
  });
  skills.forEach(([name, items]) => {
    const row = add($("#skills"), "div", "", "group");
    add(row, "h3", name);
    tags(row, items);
  });
  logs.forEach((item, i) => {
    const { body } = disclosure($("#devlogs"), i, item);
    addSummary(body, item, "Takeaway: ");
  });
  return renderProjects();
}
