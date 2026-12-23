import type { EvidenceAssessment } from "./BrainEvidenceAssessment"
import type { EvidenceSourceRead } from "./BrainEvidenceIntake"
import type { BrainEvidenceQuestionPlan } from "./BrainEvidenceQuestions"
import type { EvidenceOwner } from "./EvidenceRecord"

const SOURCE_READ_STATUSES = new Set([
  "not_scoped",
  "unavailable",
  "failed",
  "empty",
  "available",
])

const ASSESSMENT_VERDICTS = new Set(["complete", "partial", "insufficient", "contradictory"])

/**
 * Read source-read rows saved on a completed turn.
 * These describe intake attempts for the turn; they are not re-read from live stores.
 */
export const readTurnEvidenceSourceReads = (
  metadata: Record<string, unknown> | undefined,
): EvidenceSourceRead[] | undefined => {
  if (!metadata || !Object.prototype.hasOwnProperty.call(metadata, "evidenceSourceReads")) return undefined
  const raw = metadata.evidenceSourceReads
  if (!Array.isArray(raw)) return undefined
  const reads: EvidenceSourceRead[] = []
  for (const entry of raw) {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) return undefined
    const row = entry as Record<string, unknown>
    if (typeof row.owner !== "string" || typeof row.status !== "string") return undefined
    if (!SOURCE_READ_STATUSES.has(row.status)) return undefined
    if (typeof row.recordCount !== "number" || !Number.isFinite(row.recordCount)) return undefined
    const read: EvidenceSourceRead = {
      owner: row.owner as EvidenceOwner,
      status: row.status as EvidenceSourceRead["status"],
      recordCount: row.recordCount,
    }
    if (typeof row.reason === "string" && row.reason) read.reason = row.reason
    if (typeof row.label === "string" && row.label) read.label = row.label
    reads.push(read)
  }
  return reads
}

/**
 * Read the saved assessment snapshot for a turn.
 * Does not re-run assessBrainEvidence; returns undefined if the shape is incomplete.
 */
export const readTurnEvidenceAssessment = (
  metadata: Record<string, unknown> | undefined,
): Pick<EvidenceAssessment, "verdict" | "value" | "meaning" | "total" | "unusableCount" | "unresolvedLinkCount"> | undefined => {
  if (!metadata || !Object.prototype.hasOwnProperty.call(metadata, "evidenceAssessment")) return undefined
  const raw = metadata.evidenceAssessment
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined
  const assessment = raw as Record<string, unknown>
  if (typeof assessment.verdict !== "string" || !ASSESSMENT_VERDICTS.has(assessment.verdict)) return undefined
  if (typeof assessment.value !== "string") return undefined
  if (!Array.isArray(assessment.meaning) || !assessment.meaning.every((line) => typeof line === "string")) return undefined
  if (typeof assessment.total !== "number" || !Number.isFinite(assessment.total)) return undefined
  if (typeof assessment.unusableCount !== "number" || !Number.isFinite(assessment.unusableCount)) return undefined
  if (typeof assessment.unresolvedLinkCount !== "number" || !Number.isFinite(assessment.unresolvedLinkCount)) return undefined
  return {
    verdict: assessment.verdict as EvidenceAssessment["verdict"],
    value: assessment.value,
    meaning: assessment.meaning as string[],
    total: assessment.total,
    unusableCount: assessment.unusableCount,
    unresolvedLinkCount: assessment.unresolvedLinkCount,
  }
}

/**
 * Read the saved evidence question plan for a turn (gap-closing questions).
 */
export const readTurnEvidenceQuestionPlan = (
  metadata: Record<string, unknown> | undefined,
): BrainEvidenceQuestionPlan | undefined => {
  if (!metadata || !Object.prototype.hasOwnProperty.call(metadata, "evidenceQuestionPlan")) return undefined
  const raw = metadata.evidenceQuestionPlan
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined
  const plan = raw as Record<string, unknown>
  if (typeof plan.channelId !== "string") return undefined
  if (!Array.isArray(plan.questions) || !Array.isArray(plan.blockedOwners) || !Array.isArray(plan.degradedOwners)) {
    return undefined
  }
  if (!plan.blockedOwners.every((owner) => typeof owner === "string")) return undefined
  if (!plan.degradedOwners.every((owner) => typeof owner === "string")) return undefined
  const questions = []
  for (const entry of plan.questions) {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) return undefined
    const question = entry as Record<string, unknown>
    if (typeof question.id !== "string" || typeof question.owner !== "string") return undefined
    if (typeof question.kind !== "string" || typeof question.question !== "string") return undefined
    if (typeof question.rationale !== "string" || typeof question.nextStep !== "string") return undefined
    if (typeof question.priority !== "number" || !Number.isFinite(question.priority)) return undefined
    questions.push({
      id: question.id,
      owner: question.owner as EvidenceOwner,
      kind: question.kind as BrainEvidenceQuestionPlan["questions"][number]["kind"],
      question: question.question,
      rationale: question.rationale,
      nextStep: question.nextStep,
      priority: question.priority,
      ...(typeof question.intakeField === "string" ? { intakeField: question.intakeField as never } : {}),
    })
  }
  return {
    channelId: plan.channelId,
    questions,
    blockedOwners: plan.blockedOwners as EvidenceOwner[],
    degradedOwners: plan.degradedOwners as EvidenceOwner[],
  }
}

export const sourceReadStatusLabel = (status: EvidenceSourceRead["status"]): string => {
  if (status === "available") return "Read"
  if (status === "empty") return "Empty"
  if (status === "not_scoped") return "Not in scope"
  if (status === "unavailable") return "Unavailable"
  return "Failed"
}

export const assessmentVerdictLabel = (verdict: EvidenceAssessment["verdict"]): string => {
  if (verdict === "complete") return "Complete"
  if (verdict === "partial") return "Partial"
  if (verdict === "insufficient") return "Insufficient"
  return "Contradictory"
}
