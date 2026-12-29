import type { DrawerContentState } from "@ui-sdk/core/drawer";
import { getContext, setContext } from "svelte";
import type { ClassValue } from "svelte/elements";

export interface InlineDrawerContext {
  readonly active: boolean;
  readonly open: boolean;
  readonly side: string;
  readonly contentId: string;
  readonly titleId: string;
  readonly descriptionId: string;
  readonly hasTitle: boolean;
  readonly hasDescription: boolean;
  registerTitle: () => () => void;
  registerDescription: () => () => void;
  setOpen: (next: boolean) => void;
}

const INLINE_DRAWER_KEY = Symbol("fluent-inline-drawer");

export function setInlineDrawerContext(ctx: InlineDrawerContext): void {
  setContext(INLINE_DRAWER_KEY, ctx);
}

export function getInlineDrawerContext(): InlineDrawerContext | undefined {
  return getContext<InlineDrawerContext | undefined>(INLINE_DRAWER_KEY);
}

export function resolveSvelteClass<S>(
  value: ClassValue | ((state: S) => ClassValue | null | undefined) | null | undefined,
  state: S,
): ClassValue | null | undefined {
  if (typeof value === "function") {
    return value(state);
  }
  return value;
}

function toPhysicalSide(side: string): "top" | "right" | "bottom" | "left" {
  if (side === "top" || side === "bottom") {
    return side;
  }
  if (side === "right" || side === "end" || side === "inline-end") {
    return "right";
  }
  return "left";
}

export function createInlineContentState(open: boolean, side: string): DrawerContentState {
  return {
    open,
    modal: false,
    nested: false,
    nestedOpen: false,
    stack: 0,
    payload: undefined,
    pending: false,
    snapPoint: null,
    expanded: false,
    dragging: false,
    side: toPhysicalSide(side),
    interactive: true,
  };
}

function isDomEventProp(key: string): boolean {
  return key.startsWith("on") && key.length > 2 && key !== "onclick";
}

export function pickSafeDialogAttrs(source: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(source)) {
    if (
      key.startsWith("aria-") ||
      key.startsWith("data-") ||
      isDomEventProp(key) ||
      key === "onclick" ||
      key === "id" ||
      key === "title" ||
      key === "role" ||
      key === "lang" ||
      key === "dir" ||
      key === "style"
    ) {
      result[key] = value;
    }
  }
  return result;
}

export function pickSafeButtonAttrs(source: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(source)) {
    if (
      key.startsWith("aria-") ||
      key.startsWith("data-") ||
      isDomEventProp(key) ||
      key === "id" ||
      key === "title" ||
      key === "role" ||
      key === "lang" ||
      key === "dir" ||
      key === "disabled" ||
      key === "name" ||
      key === "value" ||
      key === "style"
    ) {
      result[key] = value;
    }
  }
  return result;
}

export function pickSafeTextAttrs(source: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(source)) {
    if (
      key.startsWith("aria-") ||
      key.startsWith("data-") ||
      isDomEventProp(key) ||
      key === "onclick" ||
      key === "id" ||
      key === "title" ||
      key === "role" ||
      key === "lang" ||
      key === "dir" ||
      key === "style"
    ) {
      result[key] = value;
    }
  }
  return result;
}
