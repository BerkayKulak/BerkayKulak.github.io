"use strict";
const nav = document.querySelector("#primary");
const menu = document.querySelector("#toggle");
function showMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => showMenu(!nav.classList.contains("open")));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) showMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    showMenu(false);
    menu.focus();
  }
});
const jobs = Array.from(document.querySelectorAll("details.job"));
const expand = document.querySelector("#expand");
function syncJobs() {
  const full = jobs.every((el) => el.open);
  expand.querySelector("span").textContent = full ? expand.dataset.less : expand.dataset.more;
  expand.classList.toggle("collapsed", full);
}
jobs.forEach((job) => job.addEventListener("toggle", syncJobs));
expand.addEventListener("click", () => {
  const next = !jobs.every((el) => el.open);
  jobs.forEach((el) => (el.open = next));
  syncJobs();
});
syncJobs();
const tabs = Array.from(document.querySelectorAll(".project-tab"));
function selectProject(tab, focus = false) {
  for (const item of tabs) {
    const sel = item === tab;
    item.setAttribute("aria-selected", String(sel));
    item.tabIndex = sel ? 0 : -1;
    document.getElementById(item.hash.slice(1)).hidden = !sel;
  }
  if (focus) tab.focus({ preventScroll: true });
}
document.querySelector(".tabs").setAttribute("role", "tablist");
tabs.forEach((tab, i) => {
  const id = tab.hash.slice(1);
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", id);
  const panel = document.getElementById(id);
  panel.setAttribute("role", "tabpanel");
  panel.tabIndex = 0;
  tab.addEventListener("click", (e) => {
    e.preventDefault();
    selectProject(tab);
    history.replaceState(null, "", tab.hash);
  });
  tab.addEventListener("keydown", (e) => {
    const offsets = {
      ArrowLeft: -1,
      ArrowUp: -1,
      ArrowRight: 1,
      ArrowDown: 1,
      Home: -i,
      End: tabs.length - i - 1,
      " ": 0,
    };
    if (!Object.hasOwn(offsets, e.key)) return;
    e.preventDefault();
    const next = tabs[(i + offsets[e.key] + tabs.length) % tabs.length];
    selectProject(next, true);
    history.replaceState(null, "", next.hash);
  });
});
function restore() {
  const match = tabs.find((t) => t.hash === location.hash);
  if (match) selectProject(match);
  else if (!tabs.some((t) => t.getAttribute("aria-selected") === "true")) selectProject(tabs[0]);
  if (match) document.querySelector("#projects").scrollIntoView({ behavior: "instant" });
}
restore();
window.addEventListener("hashchange", restore);
const switches = document.querySelectorAll(".lang a");
switches.forEach((el) =>
  el.addEventListener("click", () => {
    el.hash = location.hash;
  }),
);
const sectionLinks = Array.from(nav.querySelectorAll("a"));
function active() {
  const current = sectionLinks.find((el) => {
    let r = document.querySelector(el.hash).getBoundingClientRect();
    return r.top <= 155 && r.bottom > 155;
  });
  sectionLinks.forEach((el) => el.classList.toggle("active", el === current));
}
window.addEventListener("scroll", active, { passive: true });
active();
let old = [];
window.addEventListener("beforeprint", () => {
  old = jobs.map((x) => x.open);
  jobs.forEach((x) => (x.open = true));
});
window.addEventListener("afterprint", () => {
  jobs.forEach((x, i) => (x.open = old[i]));
  syncJobs();
});
// Keep the complete archives readable when scripts are disabled.
(() => {
  const normalize = (text) =>
    text
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ı/g, "i")
      .replace(/[^a-z0-9+#]+/g, " ")
      .trim();

  function setup(root) {
    const tr = root.dataset.bkLocale === "tr";
    const step = 6;
    let limit = step;
    const read = (selector) => root.querySelector(selector);
    const widget = read(".bk-widget");
    const search = read("input[type=search]");
    const selectors = [...root.querySelectorAll("[data-bk-filter]")];
    const status = read("[role=status]");
    const actions = read(".bk-actions");
    const clear = read('[data-bk-action="clear"]');
    const more = read('[data-bk-action="more"]');
    const all = read('[data-bk-action="all"]');
    const less = read('[data-bk-action="less"]');
    const entries = [...read(".bk-results").children].map((row) => ({
      row,
      text: normalize(
        [
          row.querySelector("strong").textContent,
          row.querySelector(".bk-detail").firstChild?.textContent || "",
          row.querySelector("time")?.dateTime || "",
          row.dataset.topic || "",
        ].join(" "),
      ),
    }));

    function update(focusNew = false) {
      const query = normalize(search.value);
      const terms = query.split(" ").filter(Boolean);
      const active = selectors.filter((select) => select.value);
      let found = 0;
      let firstNew;
      for (const { row, text } of entries) {
        const matches =
          active.every((el) => row.dataset[el.dataset.bkFilter] === el.value) &&
          terms.every((term) => text.includes(term));
        const show = matches && ++found <= limit;
        if (focusNew && show && row.hidden && !firstNew) firstNew = row;
        row.hidden = !show;
      }
      const shown = Math.min(limit, found);
      status.textContent =
        found === 0
          ? tr
            ? "Sonuç bulunamadı."
            : "No results found."
          : tr
            ? found + " sonuçtan " + shown + " tanesi gösteriliyor"
            : "Showing " + shown + " of " + found;
      clear.hidden = !search.value && !active.length;
      more.hidden = shown >= found;
      all.hidden = shown + step >= found;
      less.hidden = shown <= step;
      actions.hidden = more.hidden && less.hidden;
      if (firstNew) {
        const target = firstNew.querySelector("a") || firstNew;
        if (target === firstNew) target.tabIndex = -1;
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "nearest", behavior: "instant" });
      }
    }

    function resetLimit() {
      limit = step;
      update();
    }

    search.addEventListener("input", resetLimit);
    selectors.forEach((select) => select.addEventListener("change", resetLimit));
    clear.addEventListener("click", () => {
      search.value = "";
      selectors.forEach((select) => {
        select.value = "";
      });
      resetLimit();
      search.focus({ preventScroll: true });
    });
    more.addEventListener("click", () => {
      limit += step;
      update(true);
    });
    all.addEventListener("click", () => {
      limit = entries.length;
      update(true);
    });
    less.addEventListener("click", () => {
      resetLimit();
      search.focus({ preventScroll: true });
      root.scrollIntoView({ block: "start", behavior: "instant" });
    });
    update();
    widget.hidden = false;
  }
  document.querySelectorAll(".bk-archive").forEach(setup);
})();
