/**
 * Pure readers for turn-scoped evidence receipt fields.
 * Reads only what was saved on the turn metadata — never re-queries sources.
 */

import type { EvidenceSourceRead, EvidenceSourceReadStatus } from "./BrainEvidenceIntake"
import type { EvidenceAssessment } from "./BrainEvidenceAssessment"
import type { BrainEvidenceQuestionPlan } from "./BrainEvidenceQuestions"
import type { EvidenceOwner } from "./EvidenceRecord"

export type TurnEvidenceReceiptAssessment = Pick<
  EvidenceAssessment,
  "verdict" | "value" | "meaning" | "total" | "unusableCount" | "unresolvedLinkCount"
>

const SOURCE_READ_STATUSES: readonly EvidenceSourceReadStatus[] = [
  "not_scoped",
  "unavailable",
  "failed",
  "empty",
  "available",
]

const ASSESSMENT_VERDICTS: readonly EvidenceAssessment["verdict"][] = [
  "complete",
  "partial",
  "insufficient",
  "contradictory",
]

export const sourceReadStatusLabel = (status: EvidenceSourceReadStatus): string => {
  switch (status) {
    case "available":
      return "Available"
    case "empty":
      return "Empty"
    case "not_scoped":
      return "Not in scope"
    case "unavailable":
      return "Unavailable"
    case "failed":
      return "Failed"
    default:
      return "Unknown"
  }
}

export const assessmentVerdictLabel = (verdict: EvidenceAssessment["verdict"]): string => {
  switch (verdict) {
    case "complete":
      return "Complete"
    case "partial":
      return "Partial"
    case "insufficient":
      return "Insufficient"
    case "contradictory":
      return "Contradictory"
    default:
      return "Unknown"
  }
}

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === "object" && !Array.isArray(value)

const isEvidenceOwner = (value: unknown): value is EvidenceOwner =>
  typeof value === "string" && value.length > 0

const isSourceReadStatus = (value: unknown): value is EvidenceSourceReadStatus =>
  typeof value === "string" && (SOURCE_READ_STATUSES as readonly string[]).includes(value)

/**
 * Read intake source-read rows from turn metadata.
 * Rejects malformed rows rather than inventing missing fields.
 */
export const readTurnEvidenceSourceReads = (
  metadata: unknown,
): EvidenceSourceRead[] | undefined => {
  if (!isPlainObject(metadata)) return undefined
  const raw = metadata.evidenceSourceReads
  if (!Array.isArray(raw) || raw.length === 0) return undefined

  const reads: EvidenceSourceRead[] = []
  for (const entry of raw) {
    if (!isPlainObject(entry)) return undefined
    if (!isEvidenceOwner(entry.owner)) return undefined
    if (!isSourceReadStatus(entry.status)) return undefined
    if (typeof entry.recordCount !== "number" || !Number.isFinite(entry.recordCount)) return undefined

    const read: EvidenceSourceRead = {
      owner: entry.owner,
      status: entry.status,
      recordCount: entry.recordCount,
    }
    if (typeof entry.reason === "string" && entry.reason) read.reason = entry.reason
    if (typeof entry.label === "string" && entry.label) read.label = entry.label
    reads.push(read)
  }
  return reads
}

/**
 * Read a compact assessment snapshot from turn metadata.
 * Only the fields the ribbon needs are required.
 */
export const readTurnEvidenceAssessment = (
  metadata: unknown,
): TurnEvidenceReceiptAssessment | undefined => {
  if (!isPlainObject(metadata)) return undefined
  const raw = metadata.evidenceAssessment
  if (!isPlainObject(raw)) return undefined
  if (typeof raw.verdict !== "string" || !(ASSESSMENT_VERDICTS as readonly string[]).includes(raw.verdict)) {
    return undefined
  }
  if (typeof raw.value !== "string") return undefined
  if (!Array.isArray(raw.meaning) || !raw.meaning.every((line) => typeof line === "string")) {
    return undefined
  }
  if (typeof raw.total !== "number" || !Number.isFinite(raw.total)) return undefined
  if (typeof raw.unusableCount !== "number" || !Number.isFinite(raw.unusableCount)) return undefined
  if (typeof raw.unresolvedLinkCount !== "number" || !Number.isFinite(raw.unresolvedLinkCount)) {
    return undefined
  }

  return {
    verdict: raw.verdict as EvidenceAssessment["verdict"],
    value: raw.value,
    meaning: raw.meaning as string[],
    total: raw.total,
    unusableCount: raw.unusableCount,
    unresolvedLinkCount: raw.unresolvedLinkCount,
  }
}

/**
 * Read the gap-closing question plan from turn metadata.
 */
export const readTurnEvidenceQuestionPlan = (
  metadata: unknown,
): BrainEvidenceQuestionPlan | undefined => {
  if (!isPlainObject(metadata)) return undefined
  const raw = metadata.evidenceQuestionPlan
  if (!isPlainObject(raw)) return undefined
  if (typeof raw.channelId !== "string") return undefined
  if (!Array.isArray(raw.blockedOwners) || !raw.blockedOwners.every(isEvidenceOwner)) return undefined
  if (!Array.isArray(raw.degradedOwners) || !raw.degradedOwners.every(isEvidenceOwner)) return undefined
  if (!Array.isArray(raw.questions)) return undefined

  for (const question of raw.questions) {
    if (!isPlainObject(question)) return undefined
    if (typeof question.id !== "string" || !question.id) return undefined
    if (!isEvidenceOwner(question.owner)) return undefined
    if (typeof question.kind !== "string") return undefined
    if (typeof question.question !== "string") return undefined
    if (typeof question.rationale !== "string") return undefined
    if (typeof question.nextStep !== "string") return undefined
    if (typeof question.priority !== "number") return undefined
  }

  return {
    channelId: raw.channelId,
    blockedOwners: raw.blockedOwners as EvidenceOwner[],
    degradedOwners: raw.degradedOwners as EvidenceOwner[],
    questions: raw.questions as BrainEvidenceQuestionPlan["questions"],
  }
}

/**
 * Read orchestrator fallback reason when the model was skipped.
 */
export const readTurnFallbackReason = (metadata: unknown): string | null => {
  if (!isPlainObject(metadata)) return null
  const value = metadata.fallbackReason
  return typeof value === "string" && value ? value : null
}
