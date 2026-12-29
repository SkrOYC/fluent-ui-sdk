"use client";

import { Separator as UiSeparator } from "@ui-sdk/react/separator";
import type { ComponentProps } from "react";

export type DividerAppearance = "default" | "strong" | "subtle" | "brand";
export type DividerAlignContent = "start" | "center" | "end";

export type DividerProps = ComponentProps<typeof UiSeparator> & {
  appearance?: DividerAppearance;
  alignContent?: DividerAlignContent;
  inset?: boolean;
  vertical?: boolean;
};

export function Divider({
  appearance = "default",
  alignContent = "center",
  inset = false,
  vertical = false,
  orientation,
  ...props
}: DividerProps) {
  const resolvedOrientation = orientation ?? (vertical ? "vertical" : "horizontal");
  return (
    <UiSeparator
      orientation={resolvedOrientation}
      data-fluent="divider"
      data-appearance={appearance}
      data-align-content={alignContent}
      data-inset={inset ? "true" : undefined}
      {...props}
    />
  );
}

export type {
  SeparatorOptions,
  SeparatorOrientation,
  SeparatorPrimitive,
  SeparatorState,
} from "@ui-sdk/react/separator";
