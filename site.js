const filters = document.querySelector(".filters");
const projectCards = Array.from(document.querySelectorAll("[data-categories]"));
const projectCount = document.getElementById("project-count");

filters.hidden = false;

filters.addEventListener("click", (event) => {
  const selected = event.target.closest("[data-filter]");
  if (!selected || selected.getAttribute("aria-pressed") === "true") return;

  for (const button of filters.querySelectorAll("[data-filter]")) {
    button.setAttribute("aria-pressed", String(button === selected));
  }

  const category = selected.dataset.filter;
  let visibleCount = 0;
  for (const card of projectCards) {
    const matches = category === "all" || card.dataset.categories.split(" ").includes(category);
    card.hidden = !matches;
    visibleCount += Number(matches);
  }

  const label = visibleCount === 1 ? "project" : "projects";
  projectCount.textContent = `Showing ${visibleCount} ${label}.`;
});

const dialog = document.getElementById("case-dialog");
const caseContent = document.getElementById("case-content");

if (typeof dialog.showModal === "function") {
  let opener;

  for (const link of document.querySelectorAll("[data-case]")) {
    const template = document.getElementById(link.dataset.case);

    link.addEventListener("click", (event) => {
      if (!template || event.defaultPrevented || event.button !== 0 ||
          event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

      event.preventDefault();
      opener = link;
      caseContent.replaceChildren(template.content.cloneNode(true));
      dialog.showModal();
    });
  }

  dialog.addEventListener("close", () => {
    opener?.focus();
    caseContent.replaceChildren();
  });
}
