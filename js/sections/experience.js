import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  WRITING,
} from "../data.js";
import {
  filterExperienceHighlights,
  formatDelimitedList,
  getProjectExternalLink,
} from "../utils.js";
import { bindTablistKeyboard, el, replaceContent } from "../ui/dom.js";
import { openModal } from "../ui/modal.js";

const LAYER_LABELS = {
  frontend: "Flutter Web & UI/UX",
  backend: "Spring Boot & SQL",
  infra: "Docker & Nginx",
};

function renderExperience(activeLayer = "all") {
  const tabsContainer = document.getElementById("exp-layer-tabs");
  const listContainer = document.getElementById("exp-highlights-list");
  const statusEl = document.getElementById("exp-filter-status");
  if (!tabsContainer || !listContainer) return;

  const tabNodes = EXPERIENCE.layers.map((layer) => {
    const isSelected = layer.id === activeLayer;
    return el("button", {
      type: "button",
      className: "layer-tab",
      role: "tab",
      text: layer.label,
      "aria-selected": String(isSelected),
      tabindex: isSelected ? "0" : "-1",
      dataset: { layer: layer.id },
    });
  });

  replaceContent(tabsContainer, tabNodes);

  const items = filterExperienceHighlights(EXPERIENCE.highlights, activeLayer);
  const activeMeta = EXPERIENCE.layers.find((layer) => layer.id === activeLayer);

  if (statusEl) {
    statusEl.textContent =
      activeLayer === "all"
        ? `Showing all ${items.length} engineering highlights`
        : `Showing ${items.length} of ${EXPERIENCE.highlights.length} highlights in ${
            activeMeta?.label || activeLayer
          }`;
  }

  const listNodes = items.map((item, index) =>
    el(
      "li",
      { className: "timeline-item" },
      el("span", {
        className: "timeline-num",
        "aria-hidden": "true",
        text: String(index + 1).padStart(2, "0"),
      }),
      el(
        "div",
        {},
        el("span", {
          className: "timeline-layer-label",
          text: LAYER_LABELS[item.layer] || "Engineering",
        }),
        el("p", { className: "timeline-text", text: item.text })
      )
    )
  );

  replaceContent(listContainer, listNodes);
}

function renderEducationAndCredentials() {
  const courseworkEl = document.getElementById("coursework-list");
  if (courseworkEl) {
    courseworkEl.textContent = formatDelimitedList(EDUCATION.coursework);
  }

  const earlierEl = document.getElementById("edu-earlier-list");
  if (earlierEl) {
    const earlierNodes = EDUCATION.earlier.map((item) =>
      el(
        "li",
        {},
        el("strong", { text: item.school }),
        el("span", { text: `${item.track} · ${item.period}` })
      )
    );
    replaceContent(earlierEl, earlierNodes);
  }

  const certListEl = document.getElementById("cert-list");
  if (certListEl) {
    const certNodes = CERTIFICATIONS.map((cert) => {
      const safeHref = getProjectExternalLink({ link: { href: cert.url, label: cert.title } })?.href;
      const titleNode = safeHref
        ? el("a", {
            href: safeHref,
            target: "_blank",
            rel: "noopener noreferrer",
            text: cert.title,
          })
        : document.createTextNode(cert.title);

      return el(
        "li",
        { className: "cert-row" },
        el("p", { className: "cert-title" }, titleNode),
        el("p", {
          className: "cert-issuer",
          text: `${cert.issuer} · ${cert.year}`,
        })
      );
    });
    replaceContent(certListEl, certNodes);
  }

  const writingEl = document.getElementById("writing-list");
  if (writingEl) {
    const writingNodes = WRITING.map((post, index) =>
      el(
        "li",
        { className: "writing-item" },
        el("span", {
          className: "writing-index",
          "aria-hidden": "true",
          text: String(index + 1).padStart(2, "0"),
        }),
        el(
          "div",
          {},
          el("h3", { className: "writing-title", text: post.title }),
          el("p", { className: "writing-summary", text: post.summary })
        )
      )
    );
    replaceContent(writingEl, writingNodes);
  }
}

function renderCvSheet() {
  const cvSheet = document.getElementById("cv-sheet-content");
  if (!cvSheet) return;

  const contactLine = formatDelimitedList(
    [
      PROFILE.location,
      PROFILE.phoneDisplay,
      PROFILE.email,
      PROFILE.githubDisplay,
      PROFILE.linkedinDisplay,
    ],
    " | "
  );

  const skillNodes = SKILL_GROUPS.map((group) =>
    el(
      "li",
      {},
      el("strong", { text: `${group.title}: ` }),
      document.createTextNode(group.items.join(", "))
    )
  );

  const expNodes = EXPERIENCE.highlights.map((h) => el("li", { text: h.text }));

  const projectNodes = PROJECTS.map((p) =>
    el(
      "li",
      {},
      el("strong", { text: `${p.role} | ${p.title}` }),
      document.createTextNode(` (${p.period}): ${p.details.join(" ")}`)
    )
  );

  const earlierNodes = EDUCATION.earlier.map((e) =>
    el("li", { text: `${e.school}, ${e.track} (${e.period})` })
  );

  const certNodes = CERTIFICATIONS.map((c) =>
    el("li", { text: `${c.issuer}: ${c.title} (${c.year})` })
  );

  replaceContent(
    cvSheet,
    el(
      "div",
      { className: "cv-sheet-header" },
      el("p", { className: "cv-sheet-name", text: PROFILE.fullName }),
      el("p", { className: "cv-sheet-role", text: PROFILE.role }),
      el("p", { className: "cv-sheet-contact", text: contactLine })
    ),
    el("h3", { text: "Professional Summary" }),
    el("p", { text: PROFILE.summary }),
    el("h3", { text: "Technical Skills" }),
    el("ul", {}, skillNodes),
    el("h3", { text: "Professional Experience" }),
    el(
      "p",
      {},
      el("strong", { text: `${EXPERIENCE.role} | ${EXPERIENCE.company}` }),
      document.createTextNode(` (${EXPERIENCE.period})`)
    ),
    el("ul", {}, expNodes),
    el("h3", { text: "Selected Projects" }),
    el("ul", {}, projectNodes),
    el("h3", { text: "Education" }),
    el(
      "p",
      {},
      el("strong", { text: `${EDUCATION.degree} | ${EDUCATION.institution}` }),
      document.createTextNode(` (${EDUCATION.period} | ${EDUCATION.location})`),
      el("br"),
      document.createTextNode(`GPA: ${EDUCATION.gpa}`),
      el("br"),
      document.createTextNode(`Relevant coursework: ${EDUCATION.coursework.join(", ")}.`)
    ),
    el("ul", {}, earlierNodes),
    el("h3", { text: "Certifications & Assessments" }),
    el("ul", {}, certNodes)
  );
}

/**
 * Initializes the experience timeline, education/credentials blocks, writing list, and CV sheet.
 */
export function initExperienceSection() {
  renderExperience("all");
  renderEducationAndCredentials();
  renderCvSheet();

  const tabsContainer = document.getElementById("exp-layer-tabs");
  tabsContainer?.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const tab = target.closest("[data-layer]");
    if (!(tab instanceof HTMLElement)) return;
    renderExperience(tab.dataset.layer);
  });

  bindTablistKeyboard(tabsContainer, "[data-layer]", (tab) => {
    renderExperience(tab.dataset.layer);
  });

  ["open-cv-btn", "mobile-open-cv-btn"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", (event) => {
      openModal("cv-modal", event.currentTarget);
    });
  });

  document.getElementById("print-cv-btn")?.addEventListener("click", () => {
    window.print();
  });
}
