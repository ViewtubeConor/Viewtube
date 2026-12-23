import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { MemoryRouter } from "react-router-dom"
import { describe, expect, it } from "vitest"
import BrainKnowledgeWorkspace from "./BrainKnowledgeWorkspace"

describe("BrainKnowledgeWorkspace", () => {
  it("explains creator knowledge in plain language", () => {
    const html = renderToStaticMarkup(<MemoryRouter><BrainKnowledgeWorkspace /></MemoryRouter>)
    expect(html).toContain("KNOWLEDGE & MEMORY")
    expect(html).toContain("Tell Brain what matters about your channel")
    expect(html).toContain("YOUR AUDIENCE")
    expect(html).toContain("YOUR GOALS")
    expect(html).toContain("YOUR CREATIVE DIRECTION")
    expect(html).not.toContain("localStorage")
    expect(html).not.toContain("ChannelContextProfile")
  })

  it("makes channel scope and saving behavior explicit", () => {
    const html = renderToStaticMarkup(<MemoryRouter><BrainKnowledgeWorkspace /></MemoryRouter>)
    expect(html).toContain("SAVED CONTEXT SCOPE")
    expect(html).toContain("Connect or select a channel")
  })

  it("keeps users in control of changing stored context", () => {
    const html = renderToStaticMarkup(<MemoryRouter><BrainKnowledgeWorkspace /></MemoryRouter>)
    expect(html).toContain("SAVE BRAIN CONTEXT")
    expect(html).toContain("Changes are saved only when you choose Save")
  })
})
