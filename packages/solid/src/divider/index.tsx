import { Separator as UiSeparator } from "@ui-sdk/solid/separator";
import { omit, type ComponentProps } from "solid-js";

export type DividerAppearance = "default" | "strong" | "subtle" | "brand";
export type DividerAlignContent = "start" | "center" | "end";

export type DividerProps = ComponentProps<typeof UiSeparator> & {
  appearance?: DividerAppearance;
  alignContent?: DividerAlignContent;
  inset?: boolean;
  vertical?: boolean;
};

export function Divider(props: DividerProps) {
  const rest = omit(props, "orientation", "vertical", "appearance", "alignContent", "inset");
  return (
    <UiSeparator
      {...rest}
      orientation={props.orientation ?? (props.vertical ? "vertical" : "horizontal")}
      data-fluent="divider"
      data-appearance={props.appearance ?? "default"}
      data-align-content={props.alignContent ?? "center"}
      data-inset={props.inset ? "true" : undefined}
    />
  );
}

export type {
  SeparatorOptions,
  SeparatorOrientation,
  SeparatorPrimitive,
  SeparatorState,
} from "@ui-sdk/solid/separator";
