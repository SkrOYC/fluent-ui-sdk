"use client";

import {
  Radio as UiRadio,
  RadioGroup as UiRadioGroup,
  RadioIndicator,
  createRadioGroupController,
} from "@ui-sdk/react/radio";
import type { ComponentProps } from "react";

export type RadioGroupLayout = "vertical" | "horizontal" | "horizontal-stacked";

export type RadioGroupProps = ComponentProps<typeof UiRadioGroup> & {
  layout?: RadioGroupLayout;
};

export type RadioProps = ComponentProps<typeof UiRadio>;

export function RadioGroup({ layout = "vertical", ...props }: RadioGroupProps) {
  return <UiRadioGroup data-fluent="radio-group" data-layout={layout} {...props} />;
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
} from "@ui-sdk/react/radio";
