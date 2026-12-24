import { describe, expect, it } from "vitest"
import fs from "node:fs"
import path from "node:path"

const read = (file: string) => fs.readFileSync(path.resolve(process.cwd(), file), "utf8")

describe("Video Publisher workspaces", () => {
  it("defaults to Write and exposes the Write/Create body mode switch", () => {
    const source = read("src/views/VideoPublisher.tsx")
    expect(source).toContain('useState<"write" | "create">("write")')
    expect(source).toContain("<ToolboxBodyModeSwitch")
    expect(source).not.toContain("ToolboxHeaderToggle")
    expect(source).not.toContain('headerActionsPlacement="header"')
    expect(source).toContain('value: "write", label: "Write"')
    expect(source).toContain('value: "create", label: "Create / Generate"')
  })

  it("keeps publishing in Write and generation in Create", () => {
    const source = read("src/views/VideoPublisher.tsx")
    expect(source).toContain('{workspaceMode === "write" ? (')
    expect(source).toContain('{workspaceMode === "create" ? (')
    expect(source).toContain('title="Publishing Control"')
    expect(source).toContain('label={loading ? "Generating..." : "Generate All Assets"}')
  })

  it("does not automatically copy generated results into Write inputs", () => {
    const source = read("src/views/VideoPublisher.tsx")
    expect(source).not.toContain('setPublishTitle(result.titleSets[0]?.title || publishTitle)')
    expect(source).not.toContain('setPublishDescription(result.description || "")')
    expect(source).not.toContain('setPublishTags(result.tags || "")')
  })

  it("does not overwrite Write inputs when generating or refining a field", () => {
    const source = read("src/views/VideoPublisher.tsx")
    expect(source).not.toContain('if (targetField === "title" && data.titleSets[0]?.title) setPublishTitle(data.titleSets[0].title)')
    expect(source).not.toContain('if (targetField === "description" && data.description) setPublishDescription(data.description)')
    expect(source).not.toContain('if (targetField === "tags" && data.tags) setPublishTags(data.tags)')
    expect(source).toContain("createPublisherMetadataCandidatesFromSeoResult")
    expect(source).toContain("recordPublisherMetadataCandidates")
    expect(source).toContain("onApply={applyFieldCandidate}")
    expect(source).toContain("applyPublisherMetadataCandidateToWorkingInput")
    expect(source).toContain('if (workingInput.field === "title") setPublishTitle(workingInput.value)')
    expect(source).toContain('if (workingInput.field === "description") setPublishDescription(workingInput.value)')
    expect(source).toContain('if (workingInput.field === "tags") setPublishTags(workingInput.value)')
    expect(source).not.toContain('if (field === "tags") void handleGenerate("tags")')
    expect(source).toContain("prepareGenerationRequest")
    expect(source).toContain("recordToolReceipt")
  })

  it("wires Write field-action visibility, candidate dropdowns, and complete-set apply", () => {
    const source = read("src/views/VideoPublisher.tsx")
    expect(source).toContain("HIDE FIELD ACTIONS")
    expect(source).toContain("SHOW FIELD ACTIONS")
    expect(source).toContain("showFieldActions={showFieldActions}")
    expect(source).toContain("fieldCandidateSlots")
    expect(source).toContain("<PublisherFieldCandidateDropdown")
    expect(source).toContain("<PublisherCompleteSetsPanel")
    expect(read("src/components/metadata/PublisherCompleteSetsPanel.tsx")).toContain("Apply All")
    expect(read("src/components/metadata/PublisherCompleteSetsPanel.tsx")).toContain("Select Fields")
    expect(source).toContain("applyPublisherMetadataCompleteSetToWorkingInputs")
    expect(source).toContain("createPublisherMetadataCompleteSetsFromSeoResult")
    expect(source).toContain("<ToolboxBodyModeSwitch")
    expect(source).toContain('useState<"write" | "create">("write")')
    expect(source).not.toContain("ToolboxHeaderToggle")
  })
})
