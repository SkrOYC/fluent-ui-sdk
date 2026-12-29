export function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

export function asInstance<T>(value: unknown, ctor: abstract new (...args: never[]) => T): T {
  if (!(value instanceof ctor)) {
    throw new Error(`Expected instance of ${ctor.name}`);
  }
  return value;
}

export function asInstances<T>(
  values: Iterable<unknown>,
  ctor: abstract new (...args: never[]) => T,
): T[] {
  return Array.from(values, (value) => asInstance(value, ctor));
}
