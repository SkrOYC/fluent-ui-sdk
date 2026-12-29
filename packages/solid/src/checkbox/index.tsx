import { omit, type ComponentProps } from "solid-js";
import { Checkbox as UiCheckbox, CheckboxGroup, CheckboxIndicator } from "@ui-sdk/solid/checkbox";

export type CheckboxShape = "square" | "circular";
export type CheckboxSize = "medium" | "large";

export type CheckboxProps = ComponentProps<typeof UiCheckbox> & {
  shape?: CheckboxShape;
  size?: CheckboxSize;
  indeterminate?: boolean;
};

export function Checkbox(props: CheckboxProps) {
  const rest = omit(props, "indeterminate", "shape", "size");
  return (
    <UiCheckbox
      {...rest}
      {...(props.indeterminate ? { checked: "indeterminate" as const } : {})}
      data-fluent="checkbox"
      data-shape={props.shape ?? "square"}
      data-size={props.size ?? "medium"}
    />
  );
}

export { CheckboxGroup, CheckboxIndicator };
