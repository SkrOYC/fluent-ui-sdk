import manifest from "../manifest.json" with { type: "json" };

export type FrameworkId = "react" | "svelte" | "vue" | "solid" | "web" | "angular";
export type ParityStatus = "planned" | "in-progress" | "implemented";
export type ComponentStrategy = "wrap" | "custom-primitive";
export type AgentMode = "interactive" | "read-only";

export interface AgentExpectation {
  supported: boolean;
  mode: AgentMode;
}

export interface ParityComponentSpec {
  id: string;
  upstreamName: string;
  tier: 1 | 2 | 3 | 4;
  strategy: ComponentStrategy;
  uiSdkEntry?: string;
  primitiveEntry?: string;
  cssFile?: string;
  status: ParityStatus;
  variants?: string[] | Record<string, Array<string | number>>;
  agent: AgentExpectation;
  ssr: boolean;
}

export interface ParityManifest {
  version: string;
  upstreamPackage: string;
  upstreamVersion: string;
  uiSdkVersion: string;
  frameworks: FrameworkId[];
  components: ParityComponentSpec[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function expectString(obj: Record<string, unknown>, key: string, ctx: string): string {
  const val = obj[key];
  if (typeof val !== "string") {
    throw new Error(`Invalid parity manifest: expected string at ${ctx}.${key}`);
  }
  return val;
}

function expectOptionalString(
  obj: Record<string, unknown>,
  key: string,
  ctx: string,
): string | undefined {
  const val = obj[key];
  if (val === undefined) {
    return undefined;
  }
  if (typeof val !== "string") {
    throw new Error(`Invalid parity manifest: expected optional string at ${ctx}.${key}`);
  }
  return val;
}

function expectBoolean(obj: Record<string, unknown>, key: string, ctx: string): boolean {
  const val = obj[key];
  if (typeof val !== "boolean") {
    throw new Error(`Invalid parity manifest: expected boolean at ${ctx}.${key}`);
  }
  return val;
}

function parseFrameworkId(val: unknown): FrameworkId {
  switch (val) {
    case "react":
    case "svelte":
    case "vue":
    case "solid":
    case "web":
    case "angular":
      return val;
    default:
      throw new Error(`Invalid parity manifest: unknown framework "${String(val)}"`);
  }
}

function parseTier(val: unknown, ctx: string): 1 | 2 | 3 | 4 {
  if (val === 1 || val === 2 || val === 3 || val === 4) {
    return val;
  }
  throw new Error(`Invalid parity manifest: invalid tier at ${ctx}`);
}

function parseStrategy(val: unknown, ctx: string): ComponentStrategy {
  if (val === "wrap" || val === "custom-primitive") {
    return val;
  }
  throw new Error(`Invalid parity manifest: invalid strategy at ${ctx}`);
}

function parseStatus(val: unknown, ctx: string): ParityStatus {
  if (val === "planned" || val === "in-progress" || val === "implemented") {
    return val;
  }
  throw new Error(`Invalid parity manifest: invalid status at ${ctx}`);
}

function parseAgentMode(val: unknown, ctx: string): AgentMode {
  if (val === "interactive" || val === "read-only") {
    return val;
  }
  throw new Error(`Invalid parity manifest: invalid agent mode at ${ctx}`);
}

function parseVariants(
  val: unknown,
  ctx: string,
): string[] | Record<string, Array<string | number>> | undefined {
  if (val === undefined) {
    return undefined;
  }
  if (Array.isArray(val)) {
    if (!val.every((item): item is string => typeof item === "string")) {
      throw new Error(`Invalid parity manifest: expected string[] at ${ctx}.variants`);
    }
    return val;
  }
  if (!isRecord(val)) {
    throw new Error(`Invalid parity manifest: expected variants array or object at ${ctx}`);
  }
  const result: Record<string, Array<string | number>> = {};
  for (const [k, v] of Object.entries(val)) {
    if (
      !Array.isArray(v) ||
      !v.every(
        (item): item is string | number => typeof item === "string" || typeof item === "number",
      )
    ) {
      throw new Error(
        `Invalid parity manifest: expected (string | number)[] at ${ctx}.variants.${k}`,
      );
    }
    result[k] = v;
  }
  return result;
}

function parseComponentSpec(raw: unknown, index: number): ParityComponentSpec {
  const ctx = `components[${index}]`;
  if (!isRecord(raw)) {
    throw new Error(`Invalid parity manifest: expected object at ${ctx}`);
  }
  const agentRaw = raw["agent"];
  if (!isRecord(agentRaw)) {
    throw new Error(`Invalid parity manifest: expected object at ${ctx}.agent`);
  }

  const spec: ParityComponentSpec = {
    id: expectString(raw, "id", ctx),
    upstreamName: expectString(raw, "upstreamName", ctx),
    tier: parseTier(raw["tier"], ctx),
    strategy: parseStrategy(raw["strategy"], ctx),
    status: parseStatus(raw["status"], ctx),
    agent: {
      supported: expectBoolean(agentRaw, "supported", `${ctx}.agent`),
      mode: parseAgentMode(agentRaw["mode"], `${ctx}.agent`),
    },
    ssr: expectBoolean(raw, "ssr", ctx),
  };

  const uiSdkEntry = expectOptionalString(raw, "uiSdkEntry", ctx);
  if (uiSdkEntry !== undefined) {
    spec.uiSdkEntry = uiSdkEntry;
  }
  const primitiveEntry = expectOptionalString(raw, "primitiveEntry", ctx);
  if (primitiveEntry !== undefined) {
    spec.primitiveEntry = primitiveEntry;
  }
  const cssFile = expectOptionalString(raw, "cssFile", ctx);
  if (cssFile !== undefined) {
    spec.cssFile = cssFile;
  }
  const variants = parseVariants(raw["variants"], ctx);
  if (variants !== undefined) {
    spec.variants = variants;
  }

  return spec;
}

export function parseParityManifest(raw: unknown): ParityManifest {
  if (!isRecord(raw)) {
    throw new Error("Invalid parity manifest: expected root object");
  }
  const frameworksRaw = raw["frameworks"];
  if (!Array.isArray(frameworksRaw)) {
    throw new Error("Invalid parity manifest: expected frameworks array");
  }
  const componentsRaw = raw["components"];
  if (!Array.isArray(componentsRaw)) {
    throw new Error("Invalid parity manifest: expected components array");
  }
  return {
    version: expectString(raw, "version", "root"),
    upstreamPackage: expectString(raw, "upstreamPackage", "root"),
    upstreamVersion: expectString(raw, "upstreamVersion", "root"),
    uiSdkVersion: expectString(raw, "uiSdkVersion", "root"),
    frameworks: frameworksRaw.map(parseFrameworkId),
    components: componentsRaw.map(parseComponentSpec),
  };
}

export const parityManifest: ParityManifest = parseParityManifest(manifest);

export function getImplementedComponents(): ParityComponentSpec[] {
  return parityManifest.components.filter((c) => c.status === "implemented");
}
