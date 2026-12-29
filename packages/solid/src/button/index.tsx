import { omit } from "solid-js";
import { Button as UiButton, type ButtonProps as UiButtonProps } from "@ui-sdk/solid/button";

export type ButtonAppearance = "secondary" | "primary" | "outline" | "subtle" | "transparent";
export type ButtonSize = "small" | "medium" | "large";
export type ButtonShape = "rounded" | "circular" | "square";

export interface ButtonProps extends UiButtonProps {
  appearance?: ButtonAppearance;
  size?: ButtonSize;
  shape?: ButtonShape;
  iconOnly?: boolean;
}

export function Button(props: ButtonProps) {
  const rest = omit(props, "appearance", "size", "shape", "iconOnly");
  return (
    <UiButton
      {...rest}
      data-fluent="button"
      data-appearance={props.appearance ?? "secondary"}
      data-size={props.size ?? "medium"}
      data-shape={props.shape ?? "rounded"}
      data-icon-only={props.iconOnly ? "true" : undefined}
    />
  );
}
