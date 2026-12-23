import React from "react"
import type { EvidenceSourceRead } from "../../services/brain/BrainEvidenceIntake"
import type { BrainEvidenceQuestionPlan } from "../../services/brain/BrainEvidenceQuestions"
import type { EvidenceAssessment } from "../../services/brain/BrainEvidenceAssessment"
import {
  assessmentVerdictLabel,
  sourceReadStatusLabel,
} from "../../services/brain/BrainTurnEvidenceReceipt"
import { StudioSplitLeftBadge } from "../../studio-ui"

export type BrainTurnEvidenceReceiptAssessment = Pick<
  EvidenceAssessment,
  "verdict" | "value" | "meaning" | "total" | "unusableCount" | "unresolvedLinkCount"
>

export const BrainTurnEvidenceReceiptSections: React.FC<{
  evidenceSourceReads?: EvidenceSourceRead[]
  evidenceAssessment?: BrainTurnEvidenceReceiptAssessment
  evidenceQuestionPlan?: BrainEvidenceQuestionPlan
  fallbackReason?: string | null
  compact?: boolean
}> = ({
  evidenceSourceReads,
  evidenceAssessment,
  evidenceQuestionPlan,
  fallbackReason = null,
  compact = false,
}) => {
  const blockedByEvidence = fallbackReason === "insufficient_evidence"

  return (
    <>
      {blockedByEvidence ? (
        <div
          data-vt-brain-part="insufficient-evidence-block"
          role="status"
          className="grid gap-0.5 border-[2px] border-black bg-[#FFDA47] p-2"
        >
          <strong className="text-[10px] font-[1000] uppercase">Answer blocked: insufficient evidence</strong>
          <p className="break-words text-xs font-bold leading-5">
            The model was not called for this turn because required evidence owners were missing or unusable. Gap
            details below come from the saved turn receipt, not a fresh source read.
          </p>
        </div>
      ) : null}

      {evidenceAssessment ? (
        <section
          data-vt-brain-part="evidence-assessment"
          aria-label="Saved evidence assessment"
          className="grid min-w-0 gap-1 border-t border-black/20 pt-1.5"
        >
          <h4 className="text-[9px] font-[1000] uppercase tracking-[0.06em]">Assessment (saved with turn)</h4>
          <div className="flex min-w-0 flex-wrap gap-1">
            <StudioSplitLeftBadge sizeVariant="micro">{assessmentVerdictLabel(evidenceAssessment.verdict)}</StudioSplitLeftBadge>
            <StudioSplitLeftBadge sizeVariant="micro">{evidenceAssessment.total} records assessed</StudioSplitLeftBadge>
            {evidenceAssessment.unusableCount ? (
              <StudioSplitLeftBadge sizeVariant="micro">{evidenceAssessment.unusableCount} unusable</StudioSplitLeftBadge>
            ) : null}
            {evidenceAssessment.unresolvedLinkCount ? (
              <StudioSplitLeftBadge sizeVariant="micro">
                {evidenceAssessment.unresolvedLinkCount} unresolved refs
              </StudioSplitLeftBadge>
            ) : null}
          </div>
          <p className="break-words text-[10px] font-bold leading-4 text-black/70">{evidenceAssessment.value}</p>
          {evidenceAssessment.meaning.length ? (
            <ul className="grid gap-0.5">
              {evidenceAssessment.meaning.slice(0, compact ? 2 : 6).map((line) => (
                <li key={line} className="break-words text-[10px] font-bold leading-4">
                  {line}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}

      {Array.isArray(evidenceSourceReads) && evidenceSourceReads.length ? (
        <details data-vt-brain-part="evidence-source-reads" className="min-w-0 border-t border-black/20 pt-1.5">
          <summary className="flex min-h-9 cursor-pointer list-none items-center justify-between gap-2 text-[10px] font-[1000] uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black">
            <span>Source reads</span>
            <span className="text-black/50">{evidenceSourceReads.length}</span>
          </summary>
          <ul className="grid min-w-0 gap-1 py-1">
            {evidenceSourceReads.map((read, index) => (
              <li
                key={`${read.owner}:${read.label || ""}:${read.status}:${index}`}
                className="grid min-w-0 gap-0.5 border border-black/25 bg-[#f8f8f4] p-1.5"
              >
                <div className="flex min-w-0 flex-wrap items-center gap-1">
                  <strong className="text-[10px] font-[1000]">{read.owner}</strong>
                  <StudioSplitLeftBadge sizeVariant="micro">{sourceReadStatusLabel(read.status)}</StudioSplitLeftBadge>
                  {read.label ? <StudioSplitLeftBadge sizeVariant="micro">{read.label}</StudioSplitLeftBadge> : null}
                  <span className="text-[10px] font-bold text-black/60">{read.recordCount} items</span>
                </div>
                {read.reason ? (
                  <p className="break-words text-[10px] font-bold leading-4 text-black/65">Reason: {read.reason}</p>
                ) : null}
              </li>
            ))}
          </ul>
          <p className="break-words text-[10px] font-bold leading-4 text-black/60">
            Empty means the source was read and had no rows. Not in scope means this turn did not query that source.
            Failed and unavailable are not the same as empty.
          </p>
        </details>
      ) : null}

      {evidenceQuestionPlan && evidenceQuestionPlan.questions.length ? (
        <details data-vt-brain-part="evidence-question-plan" className="min-w-0 border-t border-black/20 pt-1.5">
          <summary className="flex min-h-9 cursor-pointer list-none items-center justify-between gap-2 text-[10px] font-[1000] uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black">
            <span>How to close gaps</span>
            <span className="text-black/50">{evidenceQuestionPlan.questions.length}</span>
          </summary>
          <ul className="grid min-w-0 gap-1 py-1">
            {evidenceQuestionPlan.questions.slice(0, compact ? 3 : 8).map((question) => (
              <li key={question.id} className="grid min-w-0 gap-0.5 border border-black/25 bg-[#f8f8f4] p-1.5">
                <div className="flex min-w-0 flex-wrap gap-1">
                  <StudioSplitLeftBadge sizeVariant="micro">{question.owner}</StudioSplitLeftBadge>
                  <StudioSplitLeftBadge sizeVariant="micro">{question.kind.replace(/_/g, " ")}</StudioSplitLeftBadge>
                </div>
                <p className="break-words text-xs font-bold leading-5">{question.question}</p>
                <p className="break-words text-[10px] font-bold leading-4 text-black/65">Next: {question.nextStep}</p>
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </>
  )
}

export default BrainTurnEvidenceReceiptSections
