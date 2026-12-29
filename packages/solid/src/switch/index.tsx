import { omit, type ComponentProps } from "solid-js";
import { Switch as UiSwitch, SwitchThumb } from "@ui-sdk/solid/switch";

export type SwitchLabelPosition = "after" | "before" | "above";

export type SwitchProps = ComponentProps<typeof UiSwitch> & {
  labelPosition?: SwitchLabelPosition;
};

export function Switch(props: SwitchProps) {
  const rest = omit(props, "labelPosition");
  return (
    <UiSwitch {...rest} data-fluent="switch" data-label-position={props.labelPosition ?? "after"} />
  );
}

export { SwitchThumb };
