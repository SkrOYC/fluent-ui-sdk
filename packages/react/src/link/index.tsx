"use client";

import type { AnchorHTMLAttributes } from "react";
import { Button as UiButton, type ButtonProps as UiButtonProps } from "@ui-sdk/react/button";

export type LinkAppearance = "default" | "subtle";

export interface LinkProps extends UiButtonProps {
  appearance?: LinkAppearance;
  inline?: boolean;
  href?: string;
  target?: AnchorHTMLAttributes<HTMLAnchorElement>["target"];
  rel?: AnchorHTMLAttributes<HTMLAnchorElement>["rel"];
}

function extractDataAttrs(source: Record<string, unknown>): Record<`data-${string}`, unknown> {
  const result: Record<`data-${string}`, unknown> = {};
  for (const [key, value] of Object.entries(source)) {
    if (key.startsWith("data-")) {
      result[`data-${key.slice(5)}`] = value;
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
    const { disabled, className, children, id, title } = rest;
    const ariaLabel = rest["aria-label"];
    const ariaDescribedBy = rest["aria-describedby"];
    const ariaCurrent = rest["aria-current"];
    const dataAttrs = extractDataAttrs(rest);
    return (
      <a
        {...dataAttrs}
        data-fluent="link"
        data-appearance={appearance}
        data-inline={inline ? "true" : undefined}
        href={disabled ? undefined : href}
        target={target}
        rel={rel}
        id={id}
        title={title}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        aria-current={ariaCurrent}
        aria-disabled={disabled ? "true" : undefined}
        className={typeof className === "function" ? undefined : className}
      >
        {typeof children === "function" ? undefined : children}
      </a>
    );
  }

  return (
    <UiButton
      data-fluent="link"
      data-appearance={appearance}
      data-inline={inline ? "true" : undefined}
      {...rest}
    />
  );
}
