"use client";

import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { Button as UiButton, type ButtonProps as UiButtonProps } from "@ui-sdk/react/button";

export type LinkAppearance = "default" | "subtle";

export interface LinkProps extends UiButtonProps {
  appearance?: LinkAppearance;
  inline?: boolean;
  href?: string;
  target?: AnchorHTMLAttributes<HTMLAnchorElement>["target"];
  rel?: AnchorHTMLAttributes<HTMLAnchorElement>["rel"];
}

function omitButtonOnlyProps(source: Record<string, unknown>): Record<string, unknown> {
  const excluded = new Set<string>([
    "focusableWhenDisabled",
    "pendingAnnouncement",
    "onAction",
    "render",
    "className",
    "children",
    "disabled",
    "aria-disabled",
    "onClick",
    "role",
  ]);
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(source)) {
    if (!excluded.has(key)) {
      result[key] = value;
    }
  }
  return result;
}

export function Link({
  appearance = "default",
  inline = false,
  href,
  target,
  rel,
  ...rest
}: LinkProps) {
  if (href !== undefined) {
    const { disabled, className, children, onClick, role } = rest;
    const anchorAttrs = omitButtonOnlyProps(rest);
    const resolvedChildren: ReactNode = typeof children === "function" ? undefined : children;
    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
      if (disabled) {
        event.preventDefault();
        return;
      }
      if (typeof onClick === "function") {
        onClick(event, { source: event.detail === 0 ? "keyboard" : "mouse" });
      }
    };
    return (
      <a
        {...anchorAttrs}
        data-fluent="link"
        data-appearance={appearance}
        data-inline={inline ? "true" : undefined}
        href={disabled ? undefined : href}
        role={disabled ? (role ?? "link") : role}
        target={target}
        rel={rel}
        aria-disabled={disabled ? "true" : rest["aria-disabled"]}
        onClick={handleClick}
        className={typeof className === "function" ? undefined : className}
      >
        {resolvedChildren}
      </a>
    );
  }

  return (
    <UiButton
      {...rest}
      data-fluent="link"
      data-appearance={appearance}
      data-inline={inline ? "true" : undefined}
    />
  );
}
