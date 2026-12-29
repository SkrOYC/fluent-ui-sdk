import {
  Radio as UiRadio,
  RadioGroup as UiRadioGroup,
  RadioIndicator,
  createRadioGroupController,
} from "@ui-sdk/solid/radio";
import { omit, type ComponentProps } from "solid-js";

export type RadioGroupLayout = "vertical" | "horizontal" | "horizontal-stacked";

export type RadioGroupProps = ComponentProps<typeof UiRadioGroup> & {
  layout?: RadioGroupLayout;
};

export type RadioProps = ComponentProps<typeof UiRadio>;

export function RadioGroup(props: RadioGroupProps) {
  const rest = omit(props, "layout");
  return (
    <UiRadioGroup {...rest} data-fluent="radio-group" data-layout={props.layout ?? "vertical"} />
  );
}

export function Radio(props: RadioProps) {
  return <UiRadio {...props} data-fluent="radio" />;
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
