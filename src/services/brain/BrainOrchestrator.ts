import type {
 AIBrainAnswerModule,
 AIBrainConversationTurn,
 BrainAnswerEvaluation,
 BrainFallbackReason,
 BrainGenerationPath,
 BrainOrchestratorResult,
 BrainRepairOutcome,
 BrainResponseCitation,
 CreatorBrainLearningQuestion,
 CreatorBrainResponse,
 CreatorGrowthContext,
 NicheKnowledgeProfile,
 Project,
} from "../../types"

// TEMPORARY: branch recovery in progress — do not merge
export const BRAIN_MODEL_TIMEOUT_MS = 30_000
export const BRAIN_REPAIR_TIMEOUT_MS = 20_000
export const BRAIN_PROMPT_VERSION = "brain-orchestrator-v2"
export const BRAIN_OUTPUT_SCHEMA_VERSION = "structured-brain-output-v1"

export const runBrainTurn = async (): Promise<never> => {
 throw new Error("BrainOrchestrator recovery required — full file not pushed yet")
}
