/**
 * Active-project scope after a project is removed.
 *
 * The active project id is an identity reference, not a display preference: Brain
 * snapshots, evidence scope and dashboard widgets all read it. Removing the project it
 * points at used to leave the reference dangling, so every reader then had to guess what
 * a missing project meant. Clearing the reference at removal keeps it truthful.
 */
export const activeProjectIdAfterRemoval = (input: {
 activeProjectId?: string | null
 removedProjectId: string
}): string | null => {
 const activeProjectId = input.activeProjectId || null
 if (!activeProjectId) return null
 return activeProjectId === input.removedProjectId ? null : activeProjectId
}
