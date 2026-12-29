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

function resolveStyle<S>(
  value:
    | string
    | JSX.CSSProperties
    | ((state: S) => string | JSX.CSSProperties | undefined)
    | undefined,
  state: S,
): string | JSX.CSSProperties | undefined {
  return typeof value === "function" ? value(state) : value;
}

export function Link(props: LinkProps): JSX.Element {
  const buttonRest = omit(props, "appearance", "inline", "href", "target", "rel");
  const buttonState = () => ({
    disabled: Boolean(props.disabled),
    pending: false,
    error: null,
  });
  const styleSpread = () => {
    const resolved = resolveStyle(props.style, buttonState());
    return resolved !== undefined ? { style: resolved } : {};
  };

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
        {...styleSpread()}
        id={props.id}
        title={props.title}
        dir={props.dir}
        lang={props.lang}
        aria-label={props["aria-label"]}
        aria-labelledby={props["aria-labelledby"]}
        aria-describedby={props["aria-describedby"]}
        aria-current={props["aria-current"]}
        data-fluent="link"
        data-appearance={props.appearance ?? "default"}
        data-inline={props.inline ? "true" : undefined}
        href={props.disabled ? undefined : props.href}
        role={props.disabled ? (props.role ?? "link") : props.role}
        target={props.target}
        rel={props.rel}
        aria-disabled={props.disabled ? "true" : props["aria-disabled"]}
        class={typeof props.class === "function" ? props.class(buttonState()) : props.class}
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
        {typeof props.children === "function" ? props.children(buttonState()) : props.children}
      </a>
    </Show>
  );
}
