import "@ui-sdk/web/button";

export type LinkAppearance = "default" | "subtle";

export interface FluentLinkOptions {
  appearance?: LinkAppearance;
  inline?: boolean;
  href?: string;
  target?: string;
  rel?: string;
  disabled?: boolean;
}

export function applyFluentLink(link: HTMLElement, options: FluentLinkOptions = {}): void {
  link.setAttribute("data-fluent", "link");
  link.setAttribute("data-appearance", options.appearance ?? "default");
  if (options.inline) {
    link.setAttribute("data-inline", "true");
  } else {
    link.removeAttribute("data-inline");
  }
  if (options.disabled === true) {
    link.removeAttribute("href");
    link.setAttribute("aria-disabled", "true");
    if (options.href !== undefined || link.tagName === "A") {
      if (!link.hasAttribute("role")) {
        link.setAttribute("role", "link");
      }
    }
  } else {
    if (options.href !== undefined) {
      link.setAttribute("href", options.href);
    }
    if (options.disabled === false && link.getAttribute("aria-disabled") === "true") {
      link.removeAttribute("aria-disabled");
    }
  }
  if (options.target !== undefined) {
    link.setAttribute("target", options.target);
  }
  if (options.rel !== undefined) {
    link.setAttribute("rel", options.rel);
  }
}
