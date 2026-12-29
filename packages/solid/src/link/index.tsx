import { Button as UiButton, type ButtonProps as UiButtonProps } from "@ui-sdk/solid/button";

export type LinkAppearance = "default" | "subtle";

export interface LinkProps extends UiButtonProps {
  appearance?: LinkAppearance;
  inline?: boolean;
}

export function Link(props: LinkProps) {
  return (
    <UiButton
      {...props}
      data-fluent="link"
      data-appearance={props.appearance ?? "default"}
      data-inline={props.inline ? "true" : undefined}
    />
  );
}
