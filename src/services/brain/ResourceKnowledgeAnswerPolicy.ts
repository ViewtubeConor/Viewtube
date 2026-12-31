/**
 * Answer policy for Resource Library knowledge.
 *
 * Resource Library knowledge explains how YouTube and creator work generally. It is not a
 * measurement of the creator's channel. This policy keeps the two epistemically separate in
 * every prompt that includes retrieved knowledge.
 */

import type { ResourceKnowledgeHit } from "./ResourceKnowledgeRetrieval"
import { summarizeResourceKnowledgeHits } from "./ResourceKnowledgeRetrieval"

export const RESOURCE_KNOWLEDGE_PROMPT_HEADING = "RESOURCE LIBRARY KNOWLEDGE"

export interface ResourceKnowledgeAnswerPolicy {
  useKnowledgeAs: "general_source_grounded_knowledge"
  preferCurrentEvidenceFor: "channel_specific_claims"
  preserveContextualQualifications: true
  distinguishKnowledgeFromEvidence: true
  requireProvenance: true
}

export const RESOURCE_KNOWLEDGE_ANSWER_POLICY: ResourceKnowledgeAnswerPolicy = {
  useKnowledgeAs: "general_source_grounded_knowledge",
  preferCurrentEvidenceFor: "channel_specific_claims",
  preserveContextualQualifications: true,
  distinguishKnowledgeFromEvidence: true,
  requireProvenance: true,
}

/**
 * Builds the instruction block that accompanies retrieved knowledge. Returns an empty string
 * when nothing was retrieved, so Brain never claims library grounding it does not have.
 */
export const buildResourceKnowledgeAnswerInstruction = (hits: ResourceKnowledgeHit[]): string => {
  if (!hits.length) return ""
  const summary = summarizeResourceKnowledgeHits(hits)
  const rules = [
    "RESOURCE LIBRARY ANSWER RULES (GENERAL CREATOR EDUCATION; NOT CHANNEL EVIDENCE)",
    "Use the retrieved Resource Library passages to explain principles, definitions, diagnostics and reasoning patterns.",
    "Treat them as general creator education. Never present a Resource Library statement as a measurement of this creator's channel, a platform guarantee, or live telemetry.",
    "For any channel-specific conclusion, rely on the channel evidence supplied in this context, and say plainly when that evidence is missing, thin or stale.",
    summary.contextualCount
      ? `${summary.contextualCount} retrieved passage(s) are conditional. Preserve their stated conditions and scope instead of generalizing them.`
      : "No retrieved passage required contextual qualification.",
    `Retrieved knowledge spans ${summary.resourceCount} Resource Library source(s). Prefer convergent guidance across sources over a single passage.`,
    "When a recommendation rests materially on a Resource Library passage, name the resource it came from.",
  ]
  return rules.join("\n")
}
