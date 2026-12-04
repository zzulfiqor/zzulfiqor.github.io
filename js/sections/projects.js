import { PROJECTS } from "../data.js";
import {
  findProjectById,
  formatDelimitedList,
  getProjectExternalLink,
  sortProjectsNewestFirst,
} from "../utils.js";
import { el, replaceContent } from "../ui/dom.js";
import { openModal } from "../ui/modal.js";

function openProjectModal(projectId, triggerEl) {
  const project = findProjectById(PROJECTS, projectId);
  if (!project) return;

  const metaEl = document.getElementById("modal-project-meta");
  const titleEl = document.getElementById("modal-project-title");
  const summaryEl = document.getElementById("modal-project-summary");
  const detailsEl = document.getElementById("modal-project-details");
  const stackEl = document.getElementById("modal-project-stack");
  const linkEl = document.getElementById("modal-project-link");
  const linkLabelEl = document.getElementById("modal-project-link-label");

  if (metaEl) {
    metaEl.textContent = formatDelimitedList([
      project.category,
      project.period,
      project.role,
    ]);
  }
  if (titleEl) titleEl.textContent = project.title;
  if (summaryEl) summaryEl.textContent = project.shortDescription;

  if (detailsEl) {
    const items = (project.details || []).map((line) => el("li", { text: line }));
    replaceContent(detailsEl, items);
  }

  if (stackEl) {
    stackEl.textContent = `Stack: ${formatDelimitedList(project.stack)}`;
  }

  if (linkEl && linkLabelEl) {
    const ext = getProjectExternalLink(project);
    if (ext) {
      linkEl.hidden = false;
      linkEl.setAttribute("href", ext.href);
      linkLabelEl.textContent = ext.label;
    } else {
      linkEl.hidden = true;
    }
  }

  openModal("project-modal", triggerEl);
}

function buildProjectRow(project, index) {
  const numLabel = String(index + 1).padStart(2, "0");
  const roleLabel = project.client
    ? `${project.role} · ${project.client}`
    : project.role;
  const metaParts =
    project.category.toLowerCase() === roleLabel.toLowerCase()
      ? [project.category]
      : [project.category, roleLabel];
  const ext = getProjectExternalLink(project);

  const actions = [
    el("button", {
      type: "button",
      className: "project-detail-btn",
      text: "Project notes",
      dataset: { projectId: project.id },
    }),
  ];

  if (ext) {
    actions.push(
      el("a", {
        className: "text-link",
        href: ext.href,
        target: "_blank",
        rel: "noopener noreferrer",
        text: ext.label.includes("Google Play") ? "Google Play" : "GitHub Repo",
        "aria-label": ext.label,
      })
    );
  }

  return el(
    "li",
    { className: "project-row" },
    el(
      "div",
      { className: "project-row-meta" },
      el(
        "div",
        { className: "project-row-index" },
        el("span", { text: numLabel }),
        el("span", { className: "project-row-period", text: project.period })
      ),
      el("p", {
        className: "project-row-role",
        text: formatDelimitedList(metaParts),
      })
    ),
    el(
      "div",
      {},
      el("h3", { className: "project-row-title", text: project.title }),
      el("p", { className: "project-row-desc", text: project.shortDescription }),
      el("p", {
        className: "project-row-stack",
        text: formatDelimitedList(project.stack),
      })
    ),
    el("div", { className: "project-row-actions" }, actions)
  );
}

function renderProjects() {
  const ledger = document.getElementById("projects-grid");
  if (!ledger) return;

  const sorted = sortProjectsNewestFirst(PROJECTS);
  const rows = sorted.map((project, index) => buildProjectRow(project, index));
  replaceContent(ledger, rows);
}

/**
 * Initializes the chronological selected projects ledger and detail modal triggers.
 */
export function initProjectsSection() {
  renderProjects();

  document.getElementById("projects-grid")?.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const detailBtn = target.closest("[data-project-id]");
    if (!(detailBtn instanceof HTMLElement)) return;
    openProjectModal(detailBtn.dataset.projectId, detailBtn);
  });
}
