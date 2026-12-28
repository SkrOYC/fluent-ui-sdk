import type { ComponentProps } from "solid-js";
import { Switch as UiSwitch, SwitchThumb } from "@ui-sdk/solid/switch";

export type SwitchLabelPosition = "after" | "before" | "above";

export type SwitchProps = ComponentProps<typeof UiSwitch> & {
  labelPosition?: SwitchLabelPosition;
};

export function Switch(props: SwitchProps) {
  return (
    <UiSwitch
      {...props}
      data-fluent="switch"
      data-label-position={props.labelPosition ?? "after"}
    />
  );
}

export { SwitchThumb };
