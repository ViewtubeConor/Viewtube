import React from "react"
import { Link } from "react-router-dom"
import { useBetaMode } from "../config/useBetaMode"

/**
 * Wraps a `lifecycle: "beta"` route. Beta pages are the only routes that are
 * genuinely gated (see `src/config/betaMode.ts`): a viewer without an active
 * beta session gets a short explanation and a way back, not a 404 and not a
 * half-loaded page.
 */
export const BetaRouteGuard: React.FC<{ path: string; children: React.ReactNode }> = ({
  path,
  children,
}) => {
  const { betaActive, decision } = useBetaMode()
  if (betaActive) return <>{children}</>

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 className="text-xl font-semibold text-slate-100">This page is in beta</h1>
      <p className="text-sm text-slate-400">
        Beta surfaces are limited to an allowlist while they are being finished.
        {decision.reason === "environment_not_isolated"
          ? " Beta mode is disabled in production builds."
          : " Ask to be added if you are expecting access."}
      </p>
      <code className="rounded bg-slate-800 px-2 py-1 text-xs text-slate-400">{path}</code>
      <Link className="text-sm text-sky-400 underline" to="/">
        Back to the dashboard
      </Link>
    </div>
  )
}

export default BetaRouteGuard
