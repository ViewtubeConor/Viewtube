import React from "react"
import { useNavigate } from "react-router-dom"
import { ArrowUpRight, Compass, FileSearch, ShieldCheck } from "lucide-react"
import { useDashboardData } from "./dashboard/useDashboardData"
import { DASHBOARD_WIDGET_BY_ID } from "./dashboard/WidgetRegistry"
import { OpportunityRadarWidget } from "./dashboard/widgets/OpportunityRadarWidget"

const noop = () => undefined

const OpportunityRadarWorkspace: React.FC = () => {
  const data = useDashboardData()
  const navigate = useNavigate()
  const widget = DASHBOARD_WIDGET_BY_ID["opportunity-radar"]

  if (!widget) {
    return <main className="mx-auto w-full max-w-6xl p-6"><p role="alert">The Opportunity Radar widget is not registered.</p></main>
  }

  return (
    <main className="mx-auto flex w-full max-w-[1800px] flex-col gap-5 px-3 pb-16 pt-5 sm:px-5 lg:px-8">
      <header className="flex flex-col gap-3 border-b-[4px] border-black pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-black/50">ViewTube · Content discovery</p>
          <h1 className="mt-2 text-4xl font-black uppercase leading-[0.92] tracking-[-0.06em] text-black sm:text-5xl">
            Opportunity <span className="text-[#FA618A]">Radar</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm font-medium text-black/65">
            Explore follow-up, sequel and refresh candidates ranked from the performance evidence available in your connected video catalog.
          </p>
        </div>
        <button type="button" onClick={() => navigate("/projects")} className="inline-flex min-h-11 items-center justify-center gap-2 border-[3px] border-black bg-[#CCFF00] px-4 py-2 text-[10px] font-black uppercase tracking-wider">
          Open projects <ArrowUpRight size={15} />
        </button>
      </header>

      <section aria-label="Evidence-backed content opportunities" className="min-w-0">
        <OpportunityRadarWidget
          widget={widget}
          instance={{ collapsed: false, size: "full", height: "massive" }}
          editMode={false}
          canEdit={false}
          onToggleCollapse={noop}
          onCycleSize={noop}
          onDecSize={noop}
          onCycleHeight={noop}
          onDecHeight={noop}
          onRemove={noop}
          data={data}
          onNavigate={navigate}
        />
      </section>

      <section className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <article className="border-[3px] border-black bg-white p-4">
          <div className="flex items-center gap-2"><Compass size={18} /><h2 className="text-xs font-black uppercase tracking-wider">How candidates are ranked</h2></div>
          <p className="mt-2 text-sm font-medium text-black/65">The existing radar combines relative catalog performance, recency and available metric coverage. Its score is a prioritization heuristic, not a forecast or proof of audience demand.</p>
        </article>
        <article className="border-[3px] border-black bg-white p-4">
          <div className="flex items-center gap-2"><ShieldCheck size={18} /><h2 className="text-xs font-black uppercase tracking-wider">Evidence boundaries</h2></div>
          <p className="mt-2 text-sm font-medium text-black/65">Only connected catalog evidence is ranked here. External search demand, competitor strength and audience fit are not implied unless their own evidence sources are connected.</p>
        </article>
      </section>
    </main>
  )
}

export default OpportunityRadarWorkspace
