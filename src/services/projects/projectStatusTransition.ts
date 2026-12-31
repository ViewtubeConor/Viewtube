import type { Project } from "../../types"
import { syncProjectToContentBuild } from "../asset-engine/ProjectContentBuildBridge"
import type { ContentBuildStage } from "../asset-engine/contracts"

export interface ProjectStatusTransitionInput {
 project: Project
 status: string
 channelId?: string | null
 sourceToolId?: string
}

export interface ProjectStatusTransition {
 status: string
 contentBuildId: string | null
 contentBuildIdChanged: boolean
 stage: ContentBuildStage | null
 synced: boolean
}

/**
 * Canonical Project status change.
 *
 * A Project and its durable ContentBuild are two views of one content identity, so a
 * status change is not a Project-only write. It has to move the ContentBuild lifecycle
 * stage with it, or the Board, the Asset Engine and publishing readiness keep reporting
 * the stage the project used to be in.
 *
 * Every surface that lets a creator change project status routes through here, so the
 * lifecycle mapping has one implementation instead of one per component.
 *
 * A status change must still land on the Project when the ContentBuild repository cannot
 * be written. In that case the result reports `synced: false` instead of pretending the
 * stage moved, so callers can keep the project truth and surface the miss.
 */
export const planProjectStatusTransition = (
 input: ProjectStatusTransitionInput,
): ProjectStatusTransition => {
 const nextProject: Project = { ...input.project, status: input.status }
 try {
  const build = syncProjectToContentBuild(nextProject, {
   channelId: input.channelId || null,
   sourceToolId: input.sourceToolId || "project-status",
  })
  return {
   status: input.status,
   contentBuildId: build.id,
   contentBuildIdChanged: input.project.contentBuildId !== build.id,
   stage: build.stage,
   synced: true,
  }
 } catch {
  return {
   status: input.status,
   contentBuildId: input.project.contentBuildId || null,
   contentBuildIdChanged: false,
   stage: null,
   synced: false,
  }
 }
}
