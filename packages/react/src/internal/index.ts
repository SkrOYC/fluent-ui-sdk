"use client";

export function mergeClass<S>(
  base: string,
  cls: string | ((state: S) => string | undefined) | undefined,
): string | ((state: S) => string) {
  if (typeof cls === "function") {
    return (state: S) => {
      const extra = cls(state);
      return extra ? `${base} ${extra}` : base;
    };
  }
  return cls ? `${base} ${cls}` : base;
}
