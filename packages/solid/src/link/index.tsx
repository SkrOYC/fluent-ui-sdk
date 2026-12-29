import { Button as UiButton, type ButtonProps as UiButtonProps } from "@ui-sdk/solid/button";
import { Show, omit } from "solid-js";
import type { JSX } from "@solidjs/web";

export type LinkAppearance = "default" | "subtle";

export interface LinkProps extends UiButtonProps {
  appearance?: LinkAppearance;
  inline?: boolean;
  href?: string;
  target?: string;
  rel?: string;
}

function pickSafeAnchorAttrs(source: object): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(source)) {
    if (
      key.startsWith("aria-") ||
      key.startsWith("data-") ||
      key === "id" ||
      key === "title" ||
      key === "lang" ||
      key === "dir" ||
      key === "download" ||
      key === "hreflang" ||
      key === "referrerPolicy"
    ) {
      result[key] = value;
    }
  }
  return result;
}

export function Link(props: LinkProps): JSX.Element {
  const buttonRest = omit(props, "appearance", "inline", "href", "target", "rel");

  return (
    <Show
      when={props.href !== undefined}
      fallback={
        <UiButton
          {...buttonRest}
          data-fluent="link"
          data-appearance={props.appearance ?? "default"}
          data-inline={props.inline ? "true" : undefined}
        />
      }
    >
      <a
        {...pickSafeAnchorAttrs(props)}
        data-fluent="link"
        data-appearance={props.appearance ?? "default"}
        data-inline={props.inline ? "true" : undefined}
        href={props.disabled ? undefined : props.href}
        role={props.disabled ? (props.role ?? "link") : props.role}
        target={props.target}
        rel={props.rel}
        aria-disabled={props.disabled ? "true" : props["aria-disabled"]}
        class={typeof props.class === "function" ? undefined : props.class}
        onClick={(event) => {
          if (props.disabled) {
            event.preventDefault();
            return;
          }
          if (typeof props.onClick === "function") {
            props.onClick(event, { source: event.detail === 0 ? "keyboard" : "mouse" });
          }
        }}
      >
        {typeof props.children === "function" ? undefined : props.children}
      </a>
    </Show>
  );
}
