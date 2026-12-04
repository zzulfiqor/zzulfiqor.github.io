import { ARCHITECTURE_PIPELINE, PROFILE, SKILL_GROUPS } from "../data.js";
import { findPipelineNodeById, formatDelimitedList } from "../utils.js";
import { bindTablistKeyboard, el, replaceContent } from "../ui/dom.js";

function renderPipeline(activeNodeId = ARCHITECTURE_PIPELINE[0]?.id) {
  const tabsEl = document.getElementById("pipeline-tabs");
  const detailEl = document.getElementById("pipeline-detail");
  if (!tabsEl || !detailEl) return;

  const activeNode = findPipelineNodeById(ARCHITECTURE_PIPELINE, activeNodeId);
  if (!activeNode) return;

  const tabNodes = ARCHITECTURE_PIPELINE.map((node) => {
    const isSelected = node.id === activeNode.id;
    return el(
      "button",
      {
        type: "button",
        className: "pipeline-step-btn",
        role: "tab",
        id: `pipeline-tab-${node.id}`,
        "aria-selected": String(isSelected),
        tabindex: isSelected ? "0" : "-1",
        dataset: { pipelineId: node.id },
      },
      el("span", { className: "pipeline-step-num", text: node.step }),
      el("span", { text: node.label })
    );
  });

  replaceContent(tabsEl, tabNodes);
  detailEl.setAttribute("aria-labelledby", `pipeline-tab-${activeNode.id}`);

  replaceContent(
    detailEl,
    el("p", {
      className: "pipeline-detail-meta",
      text: `${activeNode.step} · ${activeNode.tech}`,
    }),
    el("p", {
      className: "pipeline-detail-text",
      text: activeNode.detail,
    })
  );
}

function renderSkillGroups() {
  const skillsGrid = document.getElementById("skills-grid");
  if (!skillsGrid) return;

  const groupNodes = SKILL_GROUPS.map((group) =>
    el(
      "article",
      { className: "skill-row" },
      el("h3", { className: "skill-row-title", text: group.title }),
      el("p", {
        className: "skill-row-items",
        text: formatDelimitedList(group.items),
      })
    )
  );

  replaceContent(skillsGrid, groupNodes);
}

/**
 * Initializes the architecture overview, keyboard-navigable pipeline tabs, and skills index.
 */
export function initAboutSection() {
  const summaryEl = document.getElementById("about-summary");
  if (summaryEl) {
    summaryEl.textContent = PROFILE.summary;
  }

  renderPipeline();
  renderSkillGroups();

  const tabsEl = document.getElementById("pipeline-tabs");
  tabsEl?.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const tab = target.closest("[data-pipeline-id]");
    if (!(tab instanceof HTMLElement)) return;
    renderPipeline(tab.dataset.pipelineId);
  });

  bindTablistKeyboard(tabsEl, "[data-pipeline-id]", (tab) => {
    renderPipeline(tab.dataset.pipelineId);
  });
}
