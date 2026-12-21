import type { Project } from "../../types"
import { buildImportedScript } from "./scriptImport"
import { emptyScriptProject } from "./scriptProjectStore"

export const projectScriptArchitectPath = (id: string) =>
 `/script-architect?${new URLSearchParams({ projectId: id })}`

export const resolveScriptArchitectProject = (projects: readonly Project[], id: string) =>
 projects.find((project) => project.id === id) ?? null

const firstText = (...values: unknown[]) =>
 values.find((value): value is string => typeof value === "string" && Boolean(value.trim()))?.trim() ?? ""

export const seedProjectScript = (source: Project) => ({
 project: {
  ...emptyScriptProject(),
  topic: firstText(source.videoTitle, source.plan?.concept, source.concept, source.name),
  angle: firstText(source.plan?.angle, source.plan?.hook),
  audience: firstText(source.plan?.audience),
  niche: firstText(source.plan?.niche, source.niche),
 },
 result: buildImportedScript(source.script ?? "", "Project Script", "Loaded from the video project; no timestamp inference was performed."),
})
