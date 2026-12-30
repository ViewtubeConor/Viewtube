// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest"
import { assertMetadataGenerationSelectable } from "./creatorAssets"
import { createContentBuild, resetContentBuildRepositoryForTests, setContentBuildStage } from "../asset-engine/ContentBuildRepository"

beforeEach(() => {
  localStorage.clear()
  resetContentBuildRepositoryForTests()
})

describe("assertMetadataGenerationSelectable", () => {
  it("allows outputs that passed blocking review gates", () => {
    expect(() => assertMetadataGenerationSelectable({ status: "delivered", rubricFindings: [] })).not.toThrow()
    expect(() => assertMetadataGenerationSelectable({ status: "delivered_with_warnings", rubricFindings: [{ rule: "minor", detail: "Non-blocking warning", severity: "warning" }] })).not.toThrow()
  })

  it("blocks needs_review output and exposes diagnostic reasons", () => {
    expect(() => assertMetadataGenerationSelectable({ status: "needs_review", rubricFindings: [{ rule: "claim", detail: "Unsupported claim", severity: "blocking" }] }))
      .toThrow(/cannot be selected or handed off.*Unsupported claim/)
  })

  it("blocks failed output from selection and handoff", () => {
    expect(() => assertMetadataGenerationSelectable({ status: "failed", rubricFindings: [] }))
      .toThrow(/failed and cannot be selected or handed off/)
  })

  it("blocks a delivered record when its ContentBuild revision became stale during generation", () => {
    const build = createContentBuild({ id: "cb-metadata-review-gate-stale", channelId: "channel-1" })
    const record = {
      status: "delivered" as const,
      rubricFindings: [],
      channelId: "channel-1",
      contentBuildId: build.id,
      contextRevision: build.revision,
    }
    setContentBuildStage(build.id, "edit")
    expect(() => assertMetadataGenerationSelectable(record)).toThrow(/revision is stale/i)
  })
})
