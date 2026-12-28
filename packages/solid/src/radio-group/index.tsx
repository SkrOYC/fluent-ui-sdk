import {
  Radio as UiRadio,
  RadioGroup as UiRadioGroup,
  RadioIndicator,
  createRadioGroupController,
} from "@ui-sdk/solid/radio";
import type { ComponentProps } from "solid-js";

export type RadioGroupLayout = "vertical" | "horizontal" | "horizontal-stacked";

export type RadioGroupProps = ComponentProps<typeof UiRadioGroup> & {
  layout?: RadioGroupLayout;
};

export type RadioProps = ComponentProps<typeof UiRadio>;

export function RadioGroup(props: RadioGroupProps) {
  return (
    <UiRadioGroup
      data-fluent="radio-group"
      data-layout={props.layout ?? "vertical"}
      {...props}
    />
  );
}

export function Radio(props: RadioProps) {
  return <UiRadio data-fluent="radio" {...props} />;
}

export { RadioIndicator, createRadioGroupController };
export type {
  RadioGroupApi,
  RadioGroupChangeOptions,
  RadioGroupController,
  RadioGroupOptions,
  RadioGroupPrimitive,
  RadioGroupState,
  RadioGroupValueChangeReason,
  RadioIndicatorProps,
  RadioIndicatorState,
  RadioState,
} from "@ui-sdk/solid/radio";
