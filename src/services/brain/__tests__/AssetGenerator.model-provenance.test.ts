// @vitest-environment jsdom
import { describe, expect, it, beforeEach } from "vitest"
import { generateAsset, type AssetGeneratorStrategy, type AssetModelRunner } from "../AssetGenerator"
import type { Schema } from "@google/genai"

interface Output { text: string }

const strategy: AssetGeneratorStrategy<Output> = {
 assetType: "hook",
 promptVersion: "hook-v1",
 evidenceClasses: [],
 schema: {} as Schema,
 buildTaskInstruction: () => "Write one hook.",
 toGradeableText: (output) => output.text,
}

beforeEach(() => {
 localStorage.clear()
})

describe("AssetGenerator model provenance", () => {
 it("records the served model resolution on the completed BrainTrace", async () => {
  const model = {
   capability: "text" as const,
   requested: "creator-preference",
   served: "gemini-3.1-flash-lite",
   substituted: true,
   reason: "capability_policy_override" as const,
  }

  const runner: AssetModelRunner = async () => ({
   output: { text: "A grounded hook." },
   model,
  })

  const result = await generateAsset({
   request: {
    channelId: "channel-1",
    assetType: "hook",
    instruction: "Write a hook.",
   },
   strategy,
   runner,
   styleProfile: null,
  })

  expect(result.record.status).toBe("delivered")
  expect(result.trace.model).toEqual(model)
  expect(result.trace.outputRef).toBe(result.record.id)
 })
})
