import type { JSX } from "@solidjs/web";

export function mergeClass<S>(
  base: string,
  cls: JSX.ClassValue | ((state: S) => JSX.ClassValue) | undefined,
): JSX.ClassValue | ((state: S) => JSX.ClassValue) {
  if (typeof cls === "function") {
    return (state: S) => [base, cls(state)];
  }
  return [base, cls];
}

export function resolveStyle<S>(
  value:
    | string
    | JSX.CSSProperties
    | ((state: S) => string | JSX.CSSProperties | undefined)
    | undefined,
  state: S,
): string | JSX.CSSProperties | undefined {
  return typeof value === "function" ? value(state) : value;
}

export function pickFilteredProps(
  source: object,
  excluded: ReadonlySet<string>,
): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(source)) {
    if (!excluded.has(key) && value !== undefined) {
      result[key] = value;
    }
  }
  return result;
}
