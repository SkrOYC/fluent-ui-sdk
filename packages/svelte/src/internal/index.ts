const LOWERCASE_DOM_EVENT_RE = /^on[a-z]+$/;

export function isDomEventProp(key: string): boolean {
  return LOWERCASE_DOM_EVENT_RE.test(key) && key !== "onclick";
}
