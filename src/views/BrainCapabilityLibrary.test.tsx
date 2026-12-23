import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { MemoryRouter } from "react-router-dom"
import { describe, expect, it } from "vitest"
import { BrainCapabilityLibrary } from "./BrainCapabilityLibrary"

describe("BrainCapabilityLibrary", () => {
  it("presents capabilities as creator outcomes rather than registry internals", () => {
    const html = renderToStaticMarkup(<MemoryRouter><BrainCapabilityLibrary /></MemoryRouter>)
    expect(html).toContain("EXPLORE WHAT YOUR BRAIN CAN DO")
    expect(html).toContain("CHANNEL INSIGHTS")
    expect(html).toContain("CONTENT & PUBLISHING")
    expect(html).toContain("AUDIENCE & STRATEGY")
    expect(html).not.toContain("Evidence contract")
    expect(html).not.toContain("maximumInvocationsPerTurn")
    expect(html).not.toContain("BRAIN_CAPABILITY_REGISTRY")
  })

  it("explains that requests are checked against current context and permissions", () => {
    const html = renderToStaticMarkup(<MemoryRouter><BrainCapabilityLibrary /></MemoryRouter>)
    expect(html).toContain("Brain checks your access, project context and available information")
    expect(html).toContain("PREPARE")
    expect(html).toContain("IN CHAT")
  })

  it("exposes a search field and a safe route back to the toolbox", () => {
    const html = renderToStaticMarkup(<MemoryRouter><BrainCapabilityLibrary /></MemoryRouter>)
    expect(html).toContain("Search what you want to do")
    expect(html).toContain("/brain/toolbox")
  })
})
