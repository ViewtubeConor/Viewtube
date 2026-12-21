// @vitest-environment jsdom
import React, { act, useState } from "react"
import { createRoot, type Root } from "react-dom/client"
import { MemoryRouter } from "react-router-dom"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { fallbackContext, GlobalDataContext } from "../context/GlobalDataContextTypes"
import { projectScriptArchitectPath } from "../features/script-architect/scriptProjectHandoff"
import type { Project } from "../types"
import { ScriptArchitectRoute } from "./ScriptArchitect"

const projects: Project[] = [
 { id: "a", name: "Another video", status: "active", script: "Do not touch" },
 { id: "b", name: "Garden tutorial", status: "active", script: "Show an empty bucket." },
]
const onUpdate = vi.fn()
function Workspace({ id }: { id: string }) {
 const [items, setItems] = useState(projects)
 return <MemoryRouter initialEntries={[projectScriptArchitectPath(id)]}>
  <GlobalDataContext.Provider value={{
   ...fallbackContext,
   brain: { ...fallbackContext.brain, activeProjectId: "a", projects: items },
   updateProject: (target, change) => {
    onUpdate(target, change)
    setItems(current => current.map(item => item.id === target ? { ...item, ...change } : item))
   },
  }}><ScriptArchitectRoute /></GlobalDataContext.Provider>
 </MemoryRouter>
}

let host: HTMLDivElement
let root: Root
const button = (label: string) => [...host.querySelectorAll("button")].find(item => item.textContent?.trim() === label)
const open = (id: string) => act(() => root.render(<Workspace id={id} />))

beforeEach(() => {
 vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
 localStorage.clear()
 onUpdate.mockClear()
 host = document.body.appendChild(document.createElement("div"))
 root = createRoot(host)
})
afterEach(() => { act(() => root.unmount()); host.remove(); vi.restoreAllMocks(); vi.unstubAllGlobals() })

it("opens and updates only the linked project after the creator confirms replacement", () => {
 const confirm = vi.spyOn(window, "confirm").mockReturnValueOnce(false).mockReturnValueOnce(true)
 open("b")
 expect(host.querySelector('[aria-label="Linked video project"] strong')?.textContent).toBe("Garden tutorial")
 const script = host.querySelector<HTMLTextAreaElement>('textarea[aria-label="Imported Script script"]')!
 expect(script.value).toBe("Show an empty bucket.")
 act(() => {
  Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!.call(script, "Start by showing the finished compost.")
  script.dispatchEvent(new Event("input", { bubbles: true }))
 })
 const save = button("Save script to project")!
 act(() => save.click())
 expect(onUpdate).not.toHaveBeenCalled()
 act(() => save.click())
 expect(confirm).toHaveBeenCalledTimes(2)
 expect(onUpdate).toHaveBeenCalledExactlyOnceWith("b", expect.objectContaining({ script: "Start by showing the finished compost." }))
 expect(host.textContent).toContain("Script attached to the project.")
})

it("does not fall back to the active project when the linked project is missing", () => {
 open("missing")
 expect(host.querySelector("h1")?.textContent).toBe("Project unavailable")
 expect(button("Save script to project")).toBeUndefined()
})
