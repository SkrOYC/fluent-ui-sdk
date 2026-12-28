import {
  createChange,
  definePrimitive,
  type ChangeDetails,
} from "@ui-sdk/core";

export type OverflowAxis = "horizontal" | "vertical";
export type OverflowDirection = "end" | "start";
export type OverflowChangeReason =
  | "set-overflowing"
  | "hide-item"
  | "show-item"
  | "reset";

export interface OverflowOptions {
  overflowAxis?: OverflowAxis | undefined;
  overflowDirection?: OverflowDirection | undefined;
  minimumVisible?: number | undefined;
  padding?: number | undefined;
  overflowingIds?: readonly string[] | undefined;
  defaultOverflowingIds?: readonly string[] | undefined;
  onOverflowingIdsChange?: (
    ids: readonly string[],
    details: ChangeDetails<OverflowChangeReason>,
  ) => void;
  label?: string | undefined;
}

export interface OverflowState {
  overflowAxis: OverflowAxis;
  overflowDirection: OverflowDirection;
  minimumVisible: number;
  padding: number;
  overflowingIds: readonly string[];
  label: string;
}

export interface OverflowItemProps {
  /** Unique item identifier (also acts as the `@ui-sdk` part key). */
  value?: string | undefined;
  priority?: number | undefined;
  groupId?: string | undefined;
  pinned?: boolean | undefined;
}

export interface OverflowDividerProps {
  /** Optional unique divider identifier when multiple dividers are rendered. */
  value?: string | undefined;
  groupId?: string | undefined;
}

function parseIdListAttribute(
  attribute: string | null,
): readonly string[] | undefined {
  if (attribute === null) {
    return undefined;
  }
  return attribute
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function dedupeIds(ids: readonly string[]): readonly string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const id of ids) {
    if (id && !seen.has(id)) {
      seen.add(id);
      result.push(id);
    }
  }
  return result;
}

export const overflow = definePrimitive({
  name: "overflow",
  options: {
    overflowAxis: "string",
    overflowDirection: "string",
    minimumVisible: "number",
    padding: "number",
    overflowingIds: parseIdListAttribute,
    defaultOverflowingIds: parseIdListAttribute,
    onOverflowingIdsChange: "callback",
    label: "string",
  },
  controlled: ["overflowingIds"],
  state: (options: OverflowOptions): OverflowState => ({
    overflowAxis: options.overflowAxis ?? "horizontal",
    overflowDirection: options.overflowDirection ?? "end",
    minimumVisible: Math.max(0, options.minimumVisible ?? 0),
    padding: Math.max(0, options.padding ?? 10),
    overflowingIds: dedupeIds(
      options.overflowingIds ?? options.defaultOverflowingIds ?? [],
    ),
    label: options.label ?? "Overflow container",
  }),
  sync: (options): Partial<OverflowState> => {
    const next: Partial<OverflowState> = {};
    if (options.overflowAxis !== undefined) {
      next.overflowAxis = options.overflowAxis;
    }
    if (options.overflowDirection !== undefined) {
      next.overflowDirection = options.overflowDirection;
    }
    if (options.minimumVisible !== undefined) {
      next.minimumVisible = Math.max(0, options.minimumVisible);
    }
    if (options.padding !== undefined) {
      next.padding = Math.max(0, options.padding);
    }
    if (options.overflowingIds !== undefined) {
      next.overflowingIds = dedupeIds(options.overflowingIds);
    }
    if (options.label !== undefined) {
      next.label = options.label;
    }
    return next;
  },
  api: (context) => {
    const change = createChange(context);

    const setOverflowing = (
      ids: readonly string[],
      event?: Event,
    ): boolean => {
      const normalized = dedupeIds(ids);
      return change("overflowingIds", normalized, {
        reason: "set-overflowing",
        event,
      });
    };

    const hideItem = (id: string, event?: Event): boolean => {
      if (!id) {
        return false;
      }
      const current = context.store.get().overflowingIds;
      if (current.includes(id)) {
        return false;
      }
      return change("overflowingIds", [...current, id], {
        reason: "hide-item",
        event,
      });
    };

    const showItem = (id: string, event?: Event): boolean => {
      if (!id) {
        return false;
      }
      const current = context.store.get().overflowingIds;
      if (!current.includes(id)) {
        return false;
      }
      return change(
        "overflowingIds",
        current.filter((item) => item !== id),
        {
          reason: "show-item",
          event,
        },
      );
    };

    const reset = (event?: Event): boolean => {
      if (context.store.get().overflowingIds.length === 0) {
        return false;
      }
      return change("overflowingIds", [], {
        reason: "reset",
        event,
      });
    };

    return {
      setOverflowing,
      hideItem,
      showItem,
      reset,
    };
  },
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({
        "aria-label": state.label,
        "data-fluent": "overflow",
        "data-overflow-axis": state.overflowAxis,
        "data-overflow-direction": state.overflowDirection,
        "data-has-overflow": state.overflowingIds.length > 0 ? "" : undefined,
        "data-overflow-count": String(state.overflowingIds.length),
      }),
    }),
    item: slot<OverflowItemProps>({
      props: {
        value: "string",
        priority: "number",
        groupId: "string",
        pinned: "boolean",
      },
      attrs: (state, { props }) => {
        const isOverflowing =
          !props.pinned &&
          props.value !== undefined &&
          props.value !== "" &&
          state.overflowingIds.includes(props.value);
        return {
          "data-fluent": "overflow-item",
          "data-overflowing": isOverflowing ? "" : undefined,
          "data-pinned": props.pinned ? "" : undefined,
          "data-priority":
            props.priority !== undefined ? String(props.priority) : undefined,
          "data-group-id": props.groupId,
          hidden: isOverflowing ? "" : undefined,
        };
      },
    }),
    divider: slot<OverflowDividerProps>({
      props: {
        value: "string",
        groupId: "string",
      },
      attrs: (state, { props }) => ({
        role: "separator",
        "aria-orientation":
          state.overflowAxis === "horizontal" ? "vertical" : "horizontal",
        "data-fluent": "overflow-divider",
        "data-group-id": props.groupId,
      }),
    }),
    "menu-trigger": slot({
      attrs: (state) => ({
        "data-fluent": "overflow-menu-trigger",
        "data-overflow-count": String(state.overflowingIds.length),
        "aria-label": `${state.overflowingIds.length} more items`,
        hidden: state.overflowingIds.length === 0 ? "" : undefined,
      }),
    }),
  }),
  agent: {
    actions: ["hideItem", "showItem", "reset"],
  },
});

export type OverflowPrimitive = typeof overflow;
