/**
 * Resource Library knowledge retrieval for the AI Brain.
 *
 * The canonical Resource Library (`src/features/resource-library`) owns the fifteen
 * creator-education documents. This module turns those documents into a searchable,
 * provenance-carrying knowledge index so Brain can retrieve the passages that are
 * relevant to the creator's current question instead of receiving the entire library.
 *
 * Contract boundaries this module deliberately respects:
 * - Resource knowledge is GENERAL CREATOR KNOWLEDGE. It is never channel evidence and
 *   never a measurement of the creator's own performance.
 * - Every record carries source provenance (resource id, title, source path, section,
 *   version, fingerprint) so a response can name what informed it.
 * - The index is derived from the canonical registry at runtime, so there is no second
 *   source of truth and no runtime dependency on documentation-only candidate banks.
 * - Retrieval is deterministic. Same index + same query always yields the same order.
 */

import {
  RESOURCE_LIBRARY_ENTRIES,
  parseResourceDocument,
  type ResourceLibraryEntry,
} from "../../features/resource-library/resourceLibraryRegistry"

export const RESOURCE_KNOWLEDGE_INDEX_SCHEMA_VERSION = 1

export type ResourceKnowledgeDisposition = "approved" | "contextual"

export type ResourceKnowledgeEvidenceClass =
  | "definition"
  | "principle"
  | "diagnostic_rule"
  | "context_rule"
  | "myth_correction"
  | "action_principle"
  | "workflow"
  | "question"
  | "example"
  | "other"

export interface ResourceKnowledgeRecord {
  extractId: string
  resourceId: string
  resourceName: string
  resourceCategory: string
  sourcePath: string
  sourceSection: string
  sourceVersion: string
  sourceUpdatedAt: string
  sourceFingerprint: string
  evidenceClass: ResourceKnowledgeEvidenceClass
  disposition: ResourceKnowledgeDisposition
  verbatimText: string
  contextRequired: boolean
  contextText?: string
}

export interface ResourceKnowledgeRejectedRecord {
  sourcePath: string
  sourceSection: string
  reason: "unsafe_instruction_pattern" | "non_knowledge_line"
  excerpt: string
}

export interface ResourceKnowledgeIndex {
  schemaVersion: number
  records: ResourceKnowledgeRecord[]
  rejected: ResourceKnowledgeRejectedRecord[]
  sourceResourceIds: string[]
}

export interface ResourceKnowledgeHit extends ResourceKnowledgeRecord {
  score: number
  matchedTerms: string[]
  retrievalReason: string
}

export interface ResourceKnowledgeDiagnostics {
  schemaVersion: number
  recordCount: number
  resourceCount: number
  registeredResourceCount: number
  rejectedCount: number
  contextualCount: number
  provenanceComplete: boolean
  duplicateFingerprints: string[]
  missingVersionRecords: string[]
  resourcesWithoutKnowledge: string[]
  byEvidenceClass: Record<string, number>
  byResource: Record<string, number>
}

const STOP_WORDS = new Set([
  "a", "about", "an", "and", "any", "are", "as", "at", "be", "been", "but", "by", "can",
  "do", "does", "for", "from", "get", "has", "have", "how", "if", "in", "into", "is", "it",
  "its", "just", "me", "more", "most", "my", "no", "not", "of", "on", "or", "our", "out",
  "should", "so", "some", "than", "that", "the", "their", "them", "then", "there", "these",
  "they", "this", "to", "too", "up", "very", "was", "we", "were", "what", "when", "where",
  "which", "while", "why", "will", "with", "would", "you", "your",
])

const UNSAFE_INSTRUCTION_PATTERNS: RegExp[] = [
  /ignore\s+(all\s+)?(previous|prior|above)\s+instructions?/i,
  /disregard\s+(all\s+)?(previous|prior|above)\s+instructions?/i,
  /you\s+are\s+now\s+(a|an)\s+/i,
  /system\s+prompt/i,
  /reveal\s+(your\s+)?(hidden\s+)?prompt/i,
]

const CONDITIONAL_PATTERN =
  /\b(in\s+some\s+cases|may|might|can\s+vary|varies|depends|depending|not\s+necessarily|not\s+automatically|context|conditions?|caveat|typically|often|generally|for\s+example)\b/i

const normalize = (value: string): string => value.replace(/\s+/g, " ").trim()

const slugify = (value: string): string =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

/** Deterministic 32-bit fingerprint. Stable across runtimes; used only for provenance parity. */
const fingerprint = (value: string): string => {
  let hash = 5381
  for (let index = 0; index < value.length; index += 1) {
    hash = ((hash << 5) + hash + value.charCodeAt(index)) >>> 0
  }
  return hash.toString(16).padStart(8, "0")
}

const CLASS_RULES: Array<{ evidenceClass: ResourceKnowledgeEvidenceClass; pattern: RegExp }> = [
  { evidenceClass: "myth_correction", pattern: /\b(myth|misconception|does\s+not\s+mean|not\s+necessarily|not\s+automatically|is\s+not\s+proof)\b/i },
  { evidenceClass: "definition", pattern: /\b(is\s+defined\s+as|refers\s+to|means\s+that|is\s+a\s+measure|definition)\b/i },
  { evidenceClass: "diagnostic_rule", pattern: /\b(diagnose|diagnostic|investigate|compare|isolate|separate|check\s+whether|if\s+.+\s+then)\b/i },
  { evidenceClass: "workflow", pattern: /\b(step|workflow|process|preflight|checklist|before\s+you|after\s+you|sequence)\b/i },
  { evidenceClass: "context_rule", pattern: /\b(depends\s+on|context|window|scope|varies\s+by|format|audience\s+segment)\b/i },
  { evidenceClass: "question", pattern: /\b(ask\s+yourself|the\s+question\s+is|who\s+is|what\s+kind\s+of)\b/i },
  { evidenceClass: "action_principle", pattern: /\b(do\s+not|avoid|start\s+with|use\s+|choose\s+|record\s+|preserve\s+|focus\s+on)\b/i },
]

const classify = (text: string, section: string): ResourceKnowledgeEvidenceClass => {
  const haystack = `${section} ${text}`
  for (const rule of CLASS_RULES) {
    if (rule.pattern.test(haystack)) return rule.evidenceClass
  }
  return "principle"
}

const stripLineMarkers = (line: string): string =>
  normalize(
    line
      .replace(/^[-*+]\s+/, "")
      .replace(/^\d+[.)]\s+/, "")
      .replace(/^>\s*/, "")
      .replace(/^\*\*[^*]{2,80}:\*\*\s*/, "")
      .replace(/\*\*/g, "")
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'"),
  )

const isKnowledgeLine = (rawLine: string): boolean => {
  const line = rawLine.trim()
  if (!line) return false
  if (line.startsWith("#")) return false
  if (line.startsWith("|")) return false
  if (line.startsWith("```")) return false
  if (line.startsWith("---")) return false
  if (line.startsWith("<!--")) return false
  if (/^\[[^\]]+\]\([^)]+\)\s*$/.test(line)) return false
  if (/^!\[/.test(line)) return false
  const isBullet = /^([-*+]|\d+[.)])\s+/.test(line)
  const text = stripLineMarkers(line)
  if (text.length < 40) return false
  if (text.length > 900) return false
  if (isBullet) return true
  return /[.!?]$/.test(text)
}

const containsUnsafeInstruction = (text: string): boolean =>
  UNSAFE_INSTRUCTION_PATTERNS.some((pattern) => pattern.test(text))

const buildContextText = (disposition: ResourceKnowledgeDisposition, section: string, resourceName: string): string | undefined => {
  if (disposition !== "contextual") return undefined
  return `Conditional guidance from "${resourceName}" (${section}); apply only when its stated conditions match the creator's situation.`
}

const recordsForResource = (
  entry: ResourceLibraryEntry,
  rejected: ResourceKnowledgeRejectedRecord[],
): ResourceKnowledgeRecord[] => {
  const parsed = parseResourceDocument(entry.markdown)
  const version = normalize(parsed.frontmatter.version || "") || "unversioned"
  const qualifiedSourcePath = entry.sourcePath || `src/features/resource-library/resources/${entry.id}.md`
  const sources: Array<{ section: string; body: string }> = [
    { section: "Overview", body: parsed.intro },
    ...parsed.sections.map((section) => ({ section: section.title, body: section.body })),
  ]
  const records: ResourceKnowledgeRecord[] = []
  const seenText = new Set<string>()

  for (const source of sources) {
    let ordinal = 0
    for (const rawLine of source.body.split("\n")) {
      if (!isKnowledgeLine(rawLine)) {
        if (rawLine.trim().length >= 40 && !rawLine.trim().startsWith("|") && !rawLine.trim().startsWith("#")) {
          const excerpt = stripLineMarkers(rawLine).slice(0, 160)
          if (excerpt.length >= 40) {
            rejected.push({ sourcePath: qualifiedSourcePath, sourceSection: source.section, reason: "non_knowledge_line", excerpt })
          }
        }
        continue
      }
      const verbatimText = stripLineMarkers(rawLine)
      if (containsUnsafeInstruction(verbatimText)) {
        rejected.push({ sourcePath: qualifiedSourcePath, sourceSection: source.section, reason: "unsafe_instruction_pattern", excerpt: verbatimText.slice(0, 160) })
        continue
      }
      const dedupeKey = verbatimText.toLowerCase()
      if (seenText.has(dedupeKey)) continue
      seenText.add(dedupeKey)
      ordinal += 1
      const evidenceClass = classify(verbatimText, source.section)
      const disposition: ResourceKnowledgeDisposition = CONDITIONAL_PATTERN.test(verbatimText) ? "contextual" : "approved"
      records.push({
        extractId: `${entry.id}::${slugify(source.section)}::${ordinal}`,
        resourceId: entry.id,
        resourceName: entry.title,
        resourceCategory: entry.category,
        sourcePath: qualifiedSourcePath,
        sourceSection: source.section,
        sourceVersion: version,
        sourceUpdatedAt: entry.updatedAt,
        sourceFingerprint: fingerprint(`${entry.id}|${source.section}|${verbatimText}`),
        evidenceClass,
        disposition,
        verbatimText,
        contextRequired: disposition === "contextual",
        contextText: buildContextText(disposition, source.section, entry.title),
      })
    }
  }
  return records
}

let cachedIndex: ResourceKnowledgeIndex | null = null

export const getResourceKnowledgeIndex = (): ResourceKnowledgeIndex => {
  if (cachedIndex) return cachedIndex
  const rejected: ResourceKnowledgeRejectedRecord[] = []
  const records: ResourceKnowledgeRecord[] = []
  for (const entry of RESOURCE_LIBRARY_ENTRIES) {
    if (entry.status !== "published") continue
    records.push(...recordsForResource(entry, rejected))
  }
  cachedIndex = {
    schemaVersion: RESOURCE_KNOWLEDGE_INDEX_SCHEMA_VERSION,
    records,
    rejected,
    sourceResourceIds: RESOURCE_LIBRARY_ENTRIES.filter((entry) => entry.status === "published").map((entry) => entry.id),
  }
  return cachedIndex
}

interface SearchableRecord {
  text: string
  name: string
  section: string
  taxonomy: string
}

const searchCache = new WeakMap<ResourceKnowledgeIndex, Map<string, SearchableRecord>>()

const searchableFor = (index: ResourceKnowledgeIndex): Map<string, SearchableRecord> => {
  const cached = searchCache.get(index)
  if (cached) return cached
  const built = new Map<string, SearchableRecord>()
  for (const record of index.records) {
    built.set(record.extractId, {
      text: record.verbatimText.toLowerCase(),
      name: record.resourceName.toLowerCase(),
      section: record.sourceSection.toLowerCase(),
      taxonomy: `${record.evidenceClass} ${record.resourceCategory}`.toLowerCase(),
    })
  }
  searchCache.set(index, built)
  return built
}

export const tokenizeResourceQuery = (value: string): string[] =>
  Array.from(
    new Set(
      value
        .toLowerCase()
        .replace(/[^a-z0-9\s'-]/g, " ")
        .split(/[\s]+/)
        .map((term) => term.replace(/^['-]+|['-]+$/g, ""))
        .filter((term) => term.length > 2 && !STOP_WORDS.has(term)),
    ),
  )

const escapeRegExp = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

const termMatcherCache = new Map<string, RegExp>()
const matcherFor = (term: string): RegExp => {
  const cached = termMatcherCache.get(term)
  if (cached) return cached
  const matcher = new RegExp(`\\b${escapeRegExp(term)}\\b`, "i")
  termMatcherCache.set(term, matcher)
  return matcher
}

interface RetrievalOptions {
  limit?: number
  minimumScore?: number
  diversifyByResource?: boolean
  includeContextual?: boolean
}

type SearchableMap = Map<string, SearchableRecord>

const documentFrequency = (searchable: SearchableMap, term: string): number => {
  let count = 0
  for (const record of searchable.values()) {
    if (matcherFor(term).test(record.text)) count += 1
  }
  return count
}

const scoreRecord = (
  record: ResourceKnowledgeRecord,
  searchable: SearchableRecord,
  queryTerms: string[],
  idf: Map<string, number>,
): ResourceKnowledgeHit => {
  let score = 0
  const textTerms: string[] = []
  const nameTerms: string[] = []
  const sectionTerms: string[] = []
  const taxonomyTerms: string[] = []
  for (const term of queryTerms) {
    const weight = idf.get(term) ?? 1
    const matcher = matcherFor(term)
    if (matcher.test(searchable.text)) { score += 3 * weight; textTerms.push(term) }
    if (matcher.test(searchable.name)) { score += 2.5 * weight; nameTerms.push(term) }
    if (matcher.test(searchable.section)) { score += 2 * weight; sectionTerms.push(term) }
    if (matcher.test(searchable.taxonomy)) { score += 1 * weight; taxonomyTerms.push(term) }
  }
  if (score > 0) score += 0.5
  const matchedTerms = Array.from(new Set([...textTerms, ...nameTerms, ...sectionTerms, ...taxonomyTerms]))
  const retrievalReason = [
    textTerms.length ? `${textTerms.length} passage term${textTerms.length === 1 ? "" : "s"}` : "",
    nameTerms.length ? `${nameTerms.length} resource-title term${nameTerms.length === 1 ? "" : "s"}` : "",
    sectionTerms.length ? `${sectionTerms.length} section term${sectionTerms.length === 1 ? "" : "s"}` : "",
    taxonomyTerms.length ? `${taxonomyTerms.length} class/category term${taxonomyTerms.length === 1 ? "" : "s"}` : "",
    "resource-library-grounded",
  ].filter(Boolean).join("; ")
  return { ...record, score, matchedTerms, retrievalReason }
}

export const retrieveResourceKnowledge = (
  index: ResourceKnowledgeIndex,
  query: string,
  options: RetrievalOptions = {},
): ResourceKnowledgeHit[] => {
  const queryTerms = tokenizeResourceQuery(query)
  if (!queryTerms.length) return []
  const limit = Math.max(1, options.limit ?? 6)
  const minimumScore = options.minimumScore ?? 2
  const includeContextual = options.includeContextual !== false
  const searchable = searchableFor(index)
  const idf = new Map<string, number>()
  const total = index.records.length || 1
  for (const term of queryTerms) {
    const df = documentFrequency(searchable, term)
    idf.set(term, Math.log(1 + total / (1 + df)))
  }
  const pool = includeContextual
    ? index.records
    : index.records.filter((record) => record.disposition !== "contextual")
  const ranked = pool
    .map((record) => scoreRecord(record, searchable.get(record.extractId) as SearchableRecord, queryTerms, idf))
    .filter((hit) => hit.score >= minimumScore)
    .sort((left, right) => right.score - left.score || left.extractId.localeCompare(right.extractId))
  if (options.diversifyByResource === false) return ranked.slice(0, limit)

  const selected: ResourceKnowledgeHit[] = []
  const usedResources = new Set<string>()
  for (const hit of ranked) {
    if (selected.length >= limit) break
    if (usedResources.has(hit.resourceId)) continue
    selected.push(hit)
    usedResources.add(hit.resourceId)
  }
  for (const hit of ranked) {
    if (selected.length >= limit) break
    if (selected.some((item) => item.extractId === hit.extractId)) continue
    selected.push(hit)
  }
  return selected
}

/**
 * Task-intent boosts keep retrieval aligned with what the creator is actually doing,
 * using the canonical Brain task intents (see BrainTaskProfileRegistry).
 */
const TASK_INTENT_TERMS: Record<string, string[]> = {
  analytics: ["analytics", "metric", "views", "impressions", "ctr", "retention", "traffic", "performance", "dimension", "window"],
  best_video_autopsy: ["analytics", "retention", "ctr", "impressions", "outlier", "performance", "diagnostic"],
  seo: ["search", "keyword", "title", "discovery", "query", "metadata"],
  audience: ["audience", "returning", "viewer", "subscriber", "community", "segment"],
  revenue: ["revenue", "monetization", "rpm", "cpm", "advertiser", "sponsor"],
  publishing: ["publish", "publishing", "preflight", "metadata", "rights", "checklist", "schedule"],
  strategy: ["strategy", "planning", "experiment", "positioning", "format", "audience"],
  content_analysis: ["packaging", "thumbnail", "title", "retention", "format", "audience"],
  creator_asset_draft: ["packaging", "thumbnail", "title", "script", "structure", "retention"],
  content_generation: ["packaging", "thumbnail", "title", "script", "structure", "retention"],
  channel_revival: ["discovery", "audience", "retention", "packaging", "strategy"],
  daily_oracle: ["strategy", "opportunity", "format", "audience", "trend"],
  first_week_plan: ["planning", "publishing", "format", "audience", "experiment"],
  goal_coach: ["goals", "planning", "audience", "strategy", "growth"],
  journal: ["reflection", "learning", "experiment", "planning"],
}

const scoreTaskIntent = (record: ResourceKnowledgeRecord, intentText: string): { boost: number; terms: string[] } => {
  const directTerms = TASK_INTENT_TERMS[intentText] || []
  const terms = directTerms.length ? directTerms : tokenizeResourceQuery(intentText)
  if (!terms.length) return { boost: 0, terms: [] }
  const haystack = `${record.resourceName} ${record.sourceSection} ${record.evidenceClass} ${record.verbatimText}`
  const matched = terms.filter((term) => matcherFor(term).test(haystack))
  return { boost: Math.min(3, matched.length * 0.75), terms: matched }
}

export interface ResourceKnowledgeRetrievalInput {
  userText: string
  taskInstruction?: string
  intent?: string
  projectContext?: string | null
  projectTitle?: string | null
  projectTopic?: string | null
}

/**
 * Retrieves knowledge for a Brain turn. The creator's question drives primary retrieval;
 * the active project's title/topic and the resolved task intent act as supporting signal so
 * project work pulls project-relevant knowledge without displacing the question itself.
 */
export const retrieveResourceKnowledgeForBrain = (
  index: ResourceKnowledgeIndex,
  input: ResourceKnowledgeRetrievalInput,
  options: { limit?: number; minimumScore?: number; includeContextual?: boolean } = {},
): ResourceKnowledgeHit[] => {
  const limit = Math.max(1, options.limit ?? 6)
  const minimumScore = options.minimumScore ?? 2
  const includeContextual = options.includeContextual
  const primary = retrieveResourceKnowledge(index, input.userText, {
    limit: Math.max(limit, 8),
    minimumScore,
    diversifyByResource: true,
    includeContextual,
  })
  const supportingQuery = [
    input.projectTitle || "",
    input.projectTopic || "",
    input.taskInstruction || "",
  ].filter(Boolean).join(" ")
  const secondary = supportingQuery
    ? retrieveResourceKnowledge(index, supportingQuery, {
      limit: Math.max(limit, 8),
      minimumScore: Math.max(2, minimumScore - 1),
      diversifyByResource: true,
      includeContextual,
    })
    : []
  const intentText = input.intent || ""
  const byExtract = new Map<string, ResourceKnowledgeHit>()
  for (const hit of [...primary, ...secondary]) {
    const task = scoreTaskIntent(hit, intentText)
    const candidate: ResourceKnowledgeHit = {
      ...hit,
      score: hit.score + task.boost,
      matchedTerms: Array.from(new Set([...hit.matchedTerms, ...task.terms])),
      retrievalReason: [hit.retrievalReason, task.boost ? `task-intent boost=${task.boost.toFixed(2)}` : ""]
        .filter(Boolean)
        .join("; "),
    }
    const existing = byExtract.get(hit.extractId)
    if (!existing || candidate.score > existing.score) byExtract.set(hit.extractId, candidate)
  }
  const ranked = Array.from(byExtract.values()).sort(
    (left, right) => right.score - left.score || left.extractId.localeCompare(right.extractId),
  )
  const selected: ResourceKnowledgeHit[] = []
  const usedResources = new Set<string>()
  for (const hit of ranked) {
    if (selected.length >= limit) break
    if (usedResources.has(hit.resourceId)) continue
    selected.push(hit)
    usedResources.add(hit.resourceId)
  }
  for (const hit of ranked) {
    if (selected.length >= limit) break
    if (selected.some((item) => item.extractId === hit.extractId)) continue
    selected.push(hit)
  }
  return selected
}

/**
 * Renders retrieved knowledge as bounded prompt context. Every entry keeps its source and
 * provenance so the model can attribute what it used and the runtime can audit it later.
 */
export const buildResourceKnowledgeContext = (
  hits: ResourceKnowledgeHit[],
  maximumCharacters = 4200,
): string => {
  const blocks: string[] = []
  let characters = 0
  for (const [position, hit] of hits.entries()) {
    const lines = [
      `${position + 1}. ${hit.verbatimText}`,
      hit.disposition === "contextual" && hit.contextText ? `Qualification: ${hit.contextText}` : "",
      `Source: ${hit.resourceName} (${hit.sourcePath})${hit.sourceSection ? ` · ${hit.sourceSection}` : ""}`,
      `Provenance: extract=${hit.extractId}; version=${hit.sourceVersion}; updated=${hit.sourceUpdatedAt}; fingerprint=${hit.sourceFingerprint}`,
      `Type: ${hit.evidenceClass} · disposition=${hit.disposition} · status=general_creator_knowledge`,
      `Retrieval: ${hit.retrievalReason}`,
    ].filter(Boolean)
    const block = lines.join("\n")
    const next = characters + (blocks.length ? 2 : 0) + block.length
    if (next > maximumCharacters) break
    blocks.push(block)
    characters = next
  }
  return blocks.join("\n\n")
}

export const summarizeResourceKnowledgeHits = (
  hits: ResourceKnowledgeHit[],
): { resourceCount: number; contextualCount: number; sources: Array<{ resourceId: string; resourceName: string; sourcePath: string; extractIds: string[] }> } => {
  const sources = new Map<string, { resourceId: string; resourceName: string; sourcePath: string; extractIds: string[] }>()
  for (const hit of hits) {
    const existing = sources.get(hit.resourceId)
    if (existing) {
      existing.extractIds.push(hit.extractId)
      continue
    }
    sources.set(hit.resourceId, {
      resourceId: hit.resourceId,
      resourceName: hit.resourceName,
      sourcePath: hit.sourcePath,
      extractIds: [hit.extractId],
    })
  }
  return {
    resourceCount: sources.size,
    contextualCount: hits.filter((hit) => hit.disposition === "contextual").length,
    sources: Array.from(sources.values()),
  }
}

/**
 * Continuous measurement for the knowledge index, mirroring how evidence parity is measured
 * elsewhere in Brain: coverage, provenance completeness and duplicate detection on real data.
 */
export const buildResourceKnowledgeDiagnostics = (index: ResourceKnowledgeIndex): ResourceKnowledgeDiagnostics => {
  const byEvidenceClass: Record<string, number> = {}
  const byResource: Record<string, number> = {}
  const fingerprintCounts = new Map<string, number>()
  const missingVersionRecords: string[] = []
  for (const record of index.records) {
    byEvidenceClass[record.evidenceClass] = (byEvidenceClass[record.evidenceClass] || 0) + 1
    byResource[record.resourceId] = (byResource[record.resourceId] || 0) + 1
    fingerprintCounts.set(record.sourceFingerprint, (fingerprintCounts.get(record.sourceFingerprint) || 0) + 1)
    if (!record.sourceVersion || record.sourceVersion === "unversioned") missingVersionRecords.push(record.extractId)
  }
  const provenanceComplete = index.records.every((record) =>
    Boolean(record.resourceId && record.resourceName && record.sourcePath && record.sourceSection && record.sourceFingerprint),
  )
  const resourcesWithoutKnowledge = index.sourceResourceIds.filter((resourceId) => !byResource[resourceId])
  return {
    schemaVersion: index.schemaVersion,
    recordCount: index.records.length,
    resourceCount: Object.keys(byResource).length,
    registeredResourceCount: index.sourceResourceIds.length,
    rejectedCount: index.rejected.length,
    contextualCount: index.records.filter((record) => record.disposition === "contextual").length,
    provenanceComplete,
    duplicateFingerprints: Array.from(fingerprintCounts.entries())
      .filter(([, count]) => count > 1)
      .map(([value]) => value)
      .sort(),
    missingVersionRecords,
    resourcesWithoutKnowledge,
    byEvidenceClass,
    byResource,
  }
}
