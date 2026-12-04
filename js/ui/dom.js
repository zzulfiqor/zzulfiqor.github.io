/**
 * Safe DOM builder helpers that avoid innerHTML/outerHTML string injection.
 */

/**
 * Creates a DOM element with safe properties and children.
 * @param {string} tag
 * @param {object} [props]
 * @param {Array<Node|string|null|undefined|false>} [children]
 * @returns {HTMLElement}
 */
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);

  for (const [key, value] of Object.entries(props)) {
    if (value === null || value === undefined || value === false) continue;

    if (key === "className") {
      node.className = String(value);
    } else if (key === "text") {
      node.textContent = String(value);
    } else if (key === "dataset" && typeof value === "object") {
      for (const [dataKey, dataVal] of Object.entries(value)) {
        if (dataVal !== undefined && dataVal !== null) {
          node.dataset[dataKey] = String(dataVal);
        }
      }
    } else if (key === "attrs" && typeof value === "object") {
      for (const [attrName, attrVal] of Object.entries(value)) {
        if (attrVal !== undefined && attrVal !== null && attrVal !== false) {
          node.setAttribute(attrName, attrVal === true ? "" : String(attrVal));
        }
      }
    } else {
      node.setAttribute(key, value === true ? "" : String(value));
    }
  }

  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) continue;
    node.appendChild(
      child instanceof Node ? child : document.createTextNode(String(child))
    );
  }

  return node;
}

/**
 * Replaces all children of a container safely without innerHTML.
 * @param {Element|null} container
 * @param {Array<Node|string>} nodes
 */
export function replaceContent(container, ...nodes) {
  if (!container) return;
  const flat = nodes
    .flat()
    .filter((item) => item !== null && item !== undefined && item !== false)
    .map((item) =>
      item instanceof Node ? item : document.createTextNode(String(item))
    );
  container.replaceChildren(...flat);
}

/**
 * Wires WAI-ARIA horizontal arrow-key navigation across a tablist container.
 * @param {HTMLElement|null} tablist
 * @param {string} selector
 * @param {(tab: HTMLElement) => void} onActivate
 */
export function bindTablistKeyboard(tablist, selector, onActivate) {
  if (!tablist) return;
  tablist.addEventListener("keydown", (event) => {
    const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
    if (!keys.includes(event.key)) return;

    const tabs = Array.from(tablist.querySelectorAll(selector));
    if (tabs.length === 0) return;

    const currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex === -1) return;

    event.preventDefault();
    let nextIndex = currentIndex;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === "ArrowLeft")
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;

    const nextTab = tabs[nextIndex];
    if (nextTab instanceof HTMLElement) {
      onActivate(nextTab);
      const updated = tablist.querySelectorAll(selector)[nextIndex];
      if (updated instanceof HTMLElement) updated.focus();
    }
  });
}
