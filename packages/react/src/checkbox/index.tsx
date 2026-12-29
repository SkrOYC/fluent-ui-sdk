"use client";

import type { ComponentProps } from "react";
import { Checkbox as UiCheckbox, CheckboxGroup, CheckboxIndicator } from "@ui-sdk/react/checkbox";

export type CheckboxShape = "square" | "circular";
export type CheckboxSize = "medium" | "large";

export type CheckboxProps = ComponentProps<typeof UiCheckbox> & {
  shape?: CheckboxShape;
  size?: CheckboxSize;
  indeterminate?: boolean;
};

export function Checkbox({
  shape = "square",
  size = "medium",
  indeterminate,
  checked,
  ...rest
}: CheckboxProps) {
  const resolvedChecked = indeterminate ? "indeterminate" : checked;

  return (
    <UiCheckbox
      data-fluent="checkbox"
      data-shape={shape}
      data-size={size}
      {...(resolvedChecked !== undefined ? { checked: resolvedChecked } : {})}
      {...rest}
    />
  );
}

export { CheckboxGroup, CheckboxIndicator };
