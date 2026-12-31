/**
 * Brain project scope, resolved by exactly one implementation.
 *
 * Sends, interrupted-turn retries, review handoff and dashboard widgets must all agree on
 * which project a Brain turn is scoped to. Carrying a local copy here allowed that rule to
 * drift, so this module re-exports the service resolver instead of re-implementing it.
 */
export {
 resolveActiveBrainProject,
 type BrainProjectContextCandidate,
} from "../services/brain/resolveActiveBrainProject"
