import { describe, expect, it } from "vitest"
import { createPublisherMetadataFieldStrategy } from "./publisherMetadataField"

describe("publisher metadata field strategy", () => {
  it.each(["title", "description", "tags"] as const)("targets only the %s field", field => {
    const strategy = createPublisherMetadataFieldStrategy(field)
    expect(strategy.assetType).toBe(field)
    expect(strategy.tools).toBeUndefined()
    expect(strategy.outputSchemaVersion).toContain(field)
    expect(strategy.buildTaskInstruction({
      channelId: "channel-1",
      assetType: field,
      scope: "field",
      operationType: "refine",
      targetField: field,
      instruction: "Improve this field",
      inputs: { currentValue: "Existing manual value" },
    }, { requested: [], refs: [], missing: [], payload: {}, summary: "" }))
      .toContain("Existing manual value")
  })

  it("blocks fewer than three distinct candidates", () => {
    const strategy = createPublisherMetadataFieldStrategy("title")
    const findings = strategy.rubric?.({ values: ["One", "One"] }, {
      channelId: "channel-1",
      assetType: "title",
      scope: "field",
      operationType: "generate",
      targetField: "title",
      instruction: "Generate titles",
    }) || []
    expect(findings.some(finding => finding.severity === "blocking")).toBe(true)
  })

  it("accepts three distinct non-empty candidates", () => {
    const strategy = createPublisherMetadataFieldStrategy("description")
    const findings = strategy.rubric?.({ values: ["First description", "Second description", "Third description"] }, {
      channelId: "channel-1",
      assetType: "description",
      scope: "field",
      operationType: "generate",
      targetField: "description",
      instruction: "Generate descriptions",
    }) || []
    expect(findings.filter(finding => finding.severity === "blocking")).toHaveLength(0)
  })
})
