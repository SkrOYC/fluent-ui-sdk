import "@ui-sdk/web/button";

export type LinkAppearance = "default" | "subtle";

export interface FluentLinkOptions {
  appearance?: LinkAppearance;
  inline?: boolean;
}

export function applyFluentLink(link: HTMLElement, options: FluentLinkOptions = {}): void {
  link.setAttribute("data-fluent", "link");
  link.setAttribute("data-appearance", options.appearance ?? "default");
  if (options.inline) {
    link.setAttribute("data-inline", "true");
  } else {
    link.removeAttribute("data-inline");
  }
}
