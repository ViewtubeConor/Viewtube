export type ContextQuestionCategory = "identity" | "goals" | "audience" | "content" | "brand" | "intelligence"
export type ContextQuestionStage = "opening" | "progressive"

export interface ChannelContextQuestion {
  id: string
  category: ContextQuestionCategory
  title: string
  description?: string
  required: boolean
  stage: ContextQuestionStage
  contextField: string
  /** Relative relevance for context selection; never an evidence-confidence score. */
  evidenceWeight: number
  answerProvenance: "creator_provided"
}

/**
 * The single canonical creator/channel questionnaire.
 * Opening questions are intentionally short; progressive questions enrich the
 * same profile later. Every answer remains creator-provided, not independently
 * verified evidence.
 */
export const CHANNEL_CONTEXT_QUESTIONS: ChannelContextQuestion[] = [
  { id: "channel_name", category: "identity", title: "What is your channel name?", description: "Use the exact display name of the channel currently active in Brain.", required: true, stage: "opening", contextField: "identity.name", evidenceWeight: 1, answerProvenance: "creator_provided" },
  { id: "channel_description", category: "identity", title: "What does your channel make, and what is it about?", required: true, stage: "opening", contextField: "identity.description", evidenceWeight: 1, answerProvenance: "creator_provided" },
  { id: "primary_niche", category: "identity", title: "What is your channel's main topic or niche?", required: true, stage: "opening", contextField: "identity.niche", evidenceWeight: 1, answerProvenance: "creator_provided" },
  { id: "ideal_viewer", category: "audience", title: "Who is your ideal viewer?", required: true, stage: "opening", contextField: "audience.idealViewer", evidenceWeight: 1, answerProvenance: "creator_provided" },
  { id: "viewer_problem", category: "audience", title: "What does that viewer come to your channel to learn, experience, or accomplish?", required: true, stage: "opening", contextField: "audience.problem", evidenceWeight: 1, answerProvenance: "creator_provided" },
  { id: "primary_goal", category: "goals", title: "What is your main goal for the next 90 days?", required: true, stage: "opening", contextField: "goals.primaryGoal", evidenceWeight: 1, answerProvenance: "creator_provided" },
  { id: "content_types", category: "content", title: "What content do you publish, and what format should we prioritize?", required: true, stage: "opening", contextField: "content.types", evidenceWeight: 1, answerProvenance: "creator_provided" },
  { id: "brand_voice", category: "brand", title: "What should your channel's voice and presentation feel like?", required: true, stage: "opening", contextField: "brand.voice", evidenceWeight: 1, answerProvenance: "creator_provided" },

  { id: "success_definition", category: "goals", title: "What would success look like for your channel in 12 months?", required: false, stage: "progressive", contextField: "goals.successDefinition", evidenceWeight: 1, answerProvenance: "creator_provided" },
  { id: "transformation", category: "audience", title: "What transformation should viewers experience after watching?", required: false, stage: "progressive", contextField: "audience.transformation", evidenceWeight: 1, answerProvenance: "creator_provided" },
  { id: "experience_level", category: "audience", title: "What experience level best describes your core audience?", required: false, stage: "progressive", contextField: "audience.experienceLevel", evidenceWeight: 0.9, answerProvenance: "creator_provided" },
  { id: "best_formats", category: "content", title: "Which content formats have worked best, or do you want to develop?", required: false, stage: "progressive", contextField: "content.bestFormats", evidenceWeight: 0.9, answerProvenance: "creator_provided" },
  { id: "publish_frequency", category: "content", title: "How often can you realistically publish?", required: false, stage: "progressive", contextField: "content.frequency", evidenceWeight: 1, answerProvenance: "creator_provided" },
  { id: "priority_themes", category: "content", title: "Which subjects and themes should Brain prioritize?", required: false, stage: "progressive", contextField: "content.priorityThemes", evidenceWeight: 0.9, answerProvenance: "creator_provided" },
  { id: "blocked_themes", category: "content", title: "Which subjects, themes, or treatments should Brain avoid?", required: false, stage: "progressive", contextField: "content.blockedThemes", evidenceWeight: 0.9, answerProvenance: "creator_provided" },
  { id: "goal_priority_order", category: "goals", title: "Rank your priorities: views, subscribers, retention, watch time, revenue, engagement, and consistency.", required: false, stage: "progressive", contextField: "goals.priorityRanking", evidenceWeight: 0.9, answerProvenance: "creator_provided" },
  { id: "competitors", category: "identity", title: "Which channels are useful competitors, collaborators, or creative references?", required: false, stage: "progressive", contextField: "identity.competitors", evidenceWeight: 0.8, answerProvenance: "creator_provided" },
  { id: "offers", category: "goals", title: "Do you have products, services, memberships, or other offers?", required: false, stage: "progressive", contextField: "goals.offers", evidenceWeight: 0.8, answerProvenance: "creator_provided" },
  { id: "cta", category: "goals", title: "What should viewers ideally do after watching?", required: false, stage: "progressive", contextField: "goals.primaryCTA", evidenceWeight: 0.8, answerProvenance: "creator_provided" },
  { id: "creativity_scale", category: "brand", title: "How much creative freedom should AI use, from 1 to 10?", required: false, stage: "progressive", contextField: "brand.creativity", evidenceWeight: 0.7, answerProvenance: "creator_provided" },
]

export const OPENING_CHANNEL_CONTEXT_QUESTIONS = CHANNEL_CONTEXT_QUESTIONS.filter((question) => question.stage === "opening")
export const PROGRESSIVE_CHANNEL_CONTEXT_QUESTIONS = CHANNEL_CONTEXT_QUESTIONS.filter((question) => question.stage === "progressive")

export const getChannelContextQuestions = (stage?: ContextQuestionStage): ChannelContextQuestion[] =>
  stage ? CHANNEL_CONTEXT_QUESTIONS.filter((question) => question.stage === stage) : CHANNEL_CONTEXT_QUESTIONS
