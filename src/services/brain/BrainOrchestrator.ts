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
// RESTORED STUB - full file push follows
export const BRAIN_MODEL_TIMEOUT_MS = 30_000
export const BRAIN_REPAIR_TIMEOUT_MS = 20_000
export const BRAIN_PROMPT_VERSION = "brain-orchestrator-v2"
export const BRAIN_OUTPUT_SCHEMA_VERSION = "structured-brain-output-v1"
