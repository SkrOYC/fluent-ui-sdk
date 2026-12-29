export interface PartRule {
  selector: string;
  fluent: string;
  className?: string;
}

const activeObservers = new WeakMap<HTMLElement, MutationObserver>();

export function tagFluentParts(root: HTMLElement, rules: readonly PartRule[]): () => void {
  const applyAll = () => {
    for (const rule of rules) {
      for (const node of root.querySelectorAll(rule.selector)) {
        if (node.getAttribute("data-fluent") !== rule.fluent) {
          node.setAttribute("data-fluent", rule.fluent);
        }
        if (rule.className && !node.classList.contains(rule.className)) {
          node.classList.add(rule.className);
        }
      }
    }
  };

  applyAll();

  const existing = activeObservers.get(root);
  if (existing) {
    existing.disconnect();
  }

  if (typeof MutationObserver === "undefined") {
    return () => {};
  }

  const observer = new MutationObserver(() => {
    applyAll();
  });
  observer.observe(root, { childList: true, subtree: true });
  activeObservers.set(root, observer);

  return () => {
    observer.disconnect();
    if (activeObservers.get(root) === observer) {
      activeObservers.delete(root);
    }
  };
}
