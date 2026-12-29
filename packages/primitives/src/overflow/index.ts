import { createChange, definePrimitive, type ChangeDetails } from "@ui-sdk/core";

export type OverflowAxis = "horizontal" | "vertical";
export type OverflowDirection = "end" | "start";
export type OverflowChangeReason = "set-overflowing" | "hide-item" | "show-item" | "reset";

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

function parseIdListAttribute(attribute: string | null): readonly string[] | undefined {
  if (attribute === null) {
    return undefined;
  }
  return attribute
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function sanitizeNonNegative(value: number | undefined, fallback: number): number {
  if (value === undefined || !Number.isFinite(value)) {
    return fallback;
  }
  return Math.max(0, value);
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

function sameIdSet(a: readonly string[], b: readonly string[]): boolean {
  if (a.length !== b.length) {
    return false;
  }
  const setA = new Set(a);
  if (setA.size !== b.length) {
    return false;
  }
  for (const id of b) {
    if (!setA.has(id)) {
      return false;
    }
  }
  return true;
}

interface MeasuredOverflowItem {
  id: string;
  index: number;
  priority: number;
  pinned: boolean;
  groupId: string | undefined;
  size: number;
}

interface MeasuredOverflowDivider {
  el: HTMLElement;
  groupId: string | undefined;
  size: number;
}

function queryOwnedElements(root: HTMLElement, selector: string): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(selector)).filter(
    (node) => node.closest('[data-fluent="overflow"]') === root,
  );
}

const DEFAULT_TRIGGER_RESERVE_PX = 36;

export function computeOverflowingIds(
  root: HTMLElement,
  state: OverflowState,
  cachedSizes: Map<string, number>,
): readonly string[] | null {
  const isVertical = state.overflowAxis === "vertical";
  const containerSize = isVertical ? root.clientHeight : root.clientWidth;
  if (containerSize <= 0) {
    return null;
  }

  const computed = root.ownerDocument.defaultView?.getComputedStyle(root);
  const gapRaw = computed ? (isVertical ? computed.rowGap : computed.columnGap) : "0";
  const gap = Number.parseFloat(gapRaw) || 0;

  const itemEls = queryOwnedElements(root, '[data-fluent="overflow-item"]');
  if (itemEls.length === 0) {
    cachedSizes.clear();
    return [];
  }

  const activeIds = new Set<string>();
  const items: MeasuredOverflowItem[] = [];
  const groupItemCounts = new Map<string, number>();

  for (let index = 0; index < itemEls.length; index += 1) {
    const itemEl = itemEls[index];
    if (!itemEl) {
      continue;
    }
    const id = itemEl.getAttribute("data-part-key") ?? itemEl.getAttribute("data-value") ?? "";
    if (id) {
      activeIds.add(id);
    }
    const liveSize = isVertical ? itemEl.offsetHeight : itemEl.offsetWidth;
    if (liveSize > 0 && id) {
      cachedSizes.set(id, liveSize);
    }
    const size = liveSize > 0 ? liveSize : (cachedSizes.get(id) ?? 0);
    const priorityRaw = itemEl.getAttribute("data-priority");
    const priority = priorityRaw !== null ? Number.parseFloat(priorityRaw) || 0 : 0;
    const pinned = itemEl.hasAttribute("data-pinned");
    const groupId = itemEl.getAttribute("data-group-id") ?? undefined;
    if (groupId) {
      groupItemCounts.set(groupId, (groupItemCounts.get(groupId) ?? 0) + 1);
    }
    items.push({ id, index, priority, pinned, groupId, size });
  }

  // Prune stale cached sizes for items that are no longer mounted.
  for (const key of cachedSizes.keys()) {
    if (key !== "__trigger__" && !activeIds.has(key)) {
      cachedSizes.delete(key);
    }
  }

  const triggerEl = queryOwnedElements(root, '[data-fluent="overflow-menu-trigger"]')[0] ?? null;
  const triggerLiveSize = triggerEl
    ? isVertical
      ? triggerEl.offsetHeight
      : triggerEl.offsetWidth
    : 0;
  if (triggerLiveSize > 0) {
    cachedSizes.set("__trigger__", triggerLiveSize);
  }
  const triggerReserve = triggerEl
    ? (cachedSizes.get("__trigger__") ?? DEFAULT_TRIGGER_RESERVE_PX)
    : 0;

  const dividerEls = queryOwnedElements(root, '[data-fluent="overflow-divider"]');
  const dividers: MeasuredOverflowDivider[] = [];
  let dividerTotal = 0;
  for (const dividerEl of dividerEls) {
    const dSize = isVertical ? dividerEl.offsetHeight : dividerEl.offsetWidth;
    dividerTotal += dSize;
    dividers.push({
      el: dividerEl,
      groupId: dividerEl.getAttribute("data-group-id") ?? undefined,
      size: dSize,
    });
  }

  const childCount = items.length + dividers.length;
  const totalGaps = Math.max(0, childCount - 1) * gap;
  const itemsOnlySize = items.reduce((sum, item) => sum + item.size, 0);
  const totalContentSize = itemsOnlySize + dividerTotal + totalGaps;
  const padding = sanitizeNonNegative(state.padding, 10);
  const minimumVisible = sanitizeNonNegative(state.minimumVisible, 0);

  if (totalContentSize <= Math.max(0, containerSize - padding)) {
    return [];
  }

  const available = Math.max(0, containerSize - padding - triggerReserve);
  const candidates = items
    .filter((item) => !item.pinned && item.id !== "")
    .toSorted((a, b) => {
      if (a.priority !== b.priority) {
        return a.priority - b.priority;
      }
      return state.overflowDirection === "start" ? a.index - b.index : b.index - a.index;
    });

  const hiddenIds = new Set<string>();
  const hiddenByGroup = new Map<string, number>();
  let visibleCount = items.length;
  let visibleDividers = dividers.length;
  let usedSize = itemsOnlySize + dividerTotal + totalGaps;

  for (const candidate of candidates) {
    if (usedSize <= available || visibleCount <= minimumVisible) {
      break;
    }
    hiddenIds.add(candidate.id);
    visibleCount -= 1;
    usedSize -= candidate.size + (visibleCount + visibleDividers > 0 ? gap : 0);

    // If all items in candidate's group are now hidden, reclaim any divider bound to that group.
    if (candidate.groupId) {
      const nextHidden = (hiddenByGroup.get(candidate.groupId) ?? 0) + 1;
      hiddenByGroup.set(candidate.groupId, nextHidden);
      if (nextHidden === groupItemCounts.get(candidate.groupId)) {
        for (const div of dividers) {
          if (div.groupId === candidate.groupId) {
            visibleDividers = Math.max(0, visibleDividers - 1);
            usedSize -= div.size + (visibleCount + visibleDividers > 0 ? gap : 0);
          }
        }
      }
    }
  }

  return items.filter((item) => hiddenIds.has(item.id)).map((item) => item.id);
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
    minimumVisible: sanitizeNonNegative(options.minimumVisible, 0),
    padding: sanitizeNonNegative(options.padding, 10),
    overflowingIds: dedupeIds(options.overflowingIds ?? options.defaultOverflowingIds ?? []),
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
    if (options.minimumVisible !== undefined && Number.isFinite(options.minimumVisible)) {
      next.minimumVisible = Math.max(0, options.minimumVisible);
    }
    if (options.padding !== undefined && Number.isFinite(options.padding)) {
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
    let mountedRoot: HTMLElement | null = null;

    const getHideableItemIds = (): Set<string> | null => {
      if (!mountedRoot) {
        return null;
      }
      const itemEls = queryOwnedElements(mountedRoot, '[data-fluent="overflow-item"]');
      if (itemEls.length === 0) {
        return null;
      }
      const hideable = new Set<string>();
      for (const el of itemEls) {
        if (el.hasAttribute("data-pinned")) {
          continue;
        }
        const itemId = el.getAttribute("data-part-key") ?? el.getAttribute("data-value") ?? "";
        if (itemId) {
          hideable.add(itemId);
        }
      }
      return hideable;
    };

    const setOverflowing = (ids: readonly string[], event?: Event): boolean => {
      const hideable = getHideableItemIds();
      const filtered = hideable ? ids.filter((id) => hideable.has(id)) : ids;
      const normalized = dedupeIds(filtered);
      return change("overflowingIds", normalized, {
        reason: "set-overflowing",
        event,
      });
    };

    const hideItem = (id: string, event?: Event): boolean => {
      if (!id) {
        return false;
      }
      const hideable = getHideableItemIds();
      if (hideable && !hideable.has(id)) {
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
      bindRoot: (el: HTMLElement | null) => {
        mountedRoot = el;
      },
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
      bind(el, { api, store }) {
        api.bindRoot(el);
        if (typeof ResizeObserver === "undefined") {
          return () => {
            api.bindRoot(null);
          };
        }
        const cachedSizes = new Map<string, number>();
        const measure = () => {
          const state = store.get();
          const nextIds = computeOverflowingIds(el, state, cachedSizes);
          if (nextIds !== null && !sameIdSet(nextIds, state.overflowingIds)) {
            api.setOverflowing(nextIds);
          }
        };
        const resizeObserver = new ResizeObserver(measure);
        resizeObserver.observe(el);
        const mutationObserver =
          typeof MutationObserver !== "undefined" ? new MutationObserver(measure) : null;
        mutationObserver?.observe(el, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ["data-pinned", "data-priority", "data-group-id", "data-value"],
        });
        measure();
        return () => {
          resizeObserver.disconnect();
          mutationObserver?.disconnect();
          api.bindRoot(null);
        };
      },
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
          "data-value": props.value,
          "data-overflowing": isOverflowing ? "" : undefined,
          "data-pinned": props.pinned ? "" : undefined,
          "data-priority": props.priority !== undefined ? String(props.priority) : undefined,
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
        "aria-orientation": state.overflowAxis === "horizontal" ? "vertical" : "horizontal",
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
