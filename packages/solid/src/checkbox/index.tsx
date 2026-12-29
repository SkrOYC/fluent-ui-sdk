import type { ComponentProps } from "solid-js";
import { Checkbox as UiCheckbox, CheckboxGroup, CheckboxIndicator } from "@ui-sdk/solid/checkbox";

export type CheckboxShape = "square" | "circular";
export type CheckboxSize = "medium" | "large";

export type CheckboxProps = ComponentProps<typeof UiCheckbox> & {
  shape?: CheckboxShape;
  size?: CheckboxSize;
};

export function Checkbox(props: CheckboxProps) {
  return (
    <UiCheckbox
      {...props}
      data-fluent="checkbox"
      data-shape={props.shape ?? "square"}
      data-size={props.size ?? "medium"}
    />
  );
}

export { CheckboxGroup, CheckboxIndicator };
