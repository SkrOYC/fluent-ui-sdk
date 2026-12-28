import manifest from "../manifest.json" with { type: "json" }

export type FrameworkId = "react" | "svelte" | "vue" | "solid" | "web" | "angular"
export type ParityStatus = "planned" | "in-progress" | "implemented"
export type ComponentStrategy = "wrap" | "custom-primitive"

export interface ParityComponentSpec {
  id: string
  upstreamName: string
  tier: 1 | 2 | 3 | 4
  strategy: ComponentStrategy
  uiSdkEntry?: string
  primitiveEntry?: string
  cssFile?: string
  status: ParityStatus
  variants?: Record<string, string[]>
}

export interface ParityManifest {
  upstreamPackage: string
  upstreamVersion: string
  uiSdkVersion: string
  frameworks: FrameworkId[]
  components: ParityComponentSpec[]
}

export const parityManifest: ParityManifest = manifest as ParityManifest

export function getImplementedComponents(): ParityComponentSpec[] {
  return parityManifest.components.filter((c) => c.status === "implemented")
}
