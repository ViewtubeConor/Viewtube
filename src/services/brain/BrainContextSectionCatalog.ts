/**
 * Canonical headings for the context sections the Brain context broker emits.
 *
 * Capability evidence requirements in BrainCapabilityRegistry name sections by
 * their normalized id (for example `channel_knowledge`). Keeping the headings in
 * one module lets the broker build those sections and lets contract tests prove
 * that capability requirements name sections the broker can actually emit.
 *
 * This is a vocabulary catalog only. It owns no data and creates no second
 * context store.
 */

export const BRAIN_CONTEXT_SECTION_HEADINGS = {
  channelEvidence: "CHANNEL EVIDENCE",
  channelProfileContext: "CHANNEL PROFILE CONTEXT",
  evidenceGaps: "EVIDENCE GAPS",
  evidenceQuality: "EVIDENCE QUALITY",
  promptEvidenceRecordQuality: "PROMPT EVIDENCE RECORD QUALITY",
  sharedEvidenceContract: "SHARED EVIDENCE CONTRACT",
  deterministicStatisticsIntelligence: "DETERMINISTIC STATISTICS INTELLIGENCE",
  deterministicAnalyticsFindings: "DETERMINISTIC ANALYTICS FINDINGS",
  audienceIntelligence: "AUDIENCE INTELLIGENCE",
  algorithmChannelOpportunityIntelligence: "ALGORITHM / CHANNEL / OPPORTUNITY INTELLIGENCE",
  channelKnowledge: "CHANNEL KNOWLEDGE",
  activeProjectContext: "ACTIVE PROJECT CONTEXT",
  creatorStyle: "CREATOR STYLE",
  confirmedCreatorContext: "CONFIRMED CREATOR CONTEXT",
  creatorProvidedChannelContext: "CREATOR-PROVIDED CHANNEL CONTEXT",
  creatorAnswerEvidence: "CREATOR ANSWER EVIDENCE (USER_PROVIDED; NOT INDEPENDENTLY VERIFIED)",
  recentConversation: "RECENT CONVERSATION",
  publicNicheKnowledge: "PUBLIC NICHE KNOWLEDGE",
  currentPublicResearch: "CURRENT PUBLIC RESEARCH",
} as const

export type BrainContextSectionKey = keyof typeof BRAIN_CONTEXT_SECTION_HEADINGS

/**
 * Section id derivation shared with BrainContextResolution.sectionId: the first
 * non-empty line of a section, lowercased with non-alphanumerics collapsed.
 */
export const brainContextSectionIdFromHeading = (heading: string): string =>
  heading
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "")

/** Section ids the broker can emit, derived from the catalog headings. */
export const BRAIN_CONTEXT_SECTION_IDS: readonly string[] = Array.from(
  new Set(Object.values(BRAIN_CONTEXT_SECTION_HEADINGS).map(brainContextSectionIdFromHeading)),
)

/** Build a context section in the exact shape the resolver expects. */
export const brainContextSection = (
  key: BrainContextSectionKey,
  body: string,
): string => `\n${BRAIN_CONTEXT_SECTION_HEADINGS[key]}\n${body}`
