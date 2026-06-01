import { createFileRoute } from "@tanstack/react-router";
import { Building2, Globe, Users, LayoutGrid, Activity, TrendingDown, Target, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { PageHeader } from "../../components/PageHeader";
import { StatCard } from "../../components/StatCard";
import { organizations, fmt } from "../../lib/mock-data";

export const Route = createFileRoute("/admin/organization")({
  head: () => ({ meta: [{ title: "Organization Overview · Carbon.IQ Admin" }] }),
  component: OrganizationOverviewPage,
});

function OrganizationOverviewPage() {
  const currentOrg = organizations[0]; // Cozentus Global Logistics

  return (
    <div className="space-y-8">
      <PageHeader 
        title="Organization Control Center" 
        subtitle="Global governance, hierarchy management, and enterprise-wide carbon footprint consolidation"
        actions={
          <button className="btn-secondary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider">
            Edit Entity Details
          </button>
        }
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Organization Info Card */}
          <div className="bg-white border border-slate-200 rounded-md p-8 shadow-sm">
            <div className="flex items-start justify-between mb-8">
              <div className="flex gap-6">
                <div className="w-20 h-20 bg-slate-900 rounded-md flex items-center justify-center text-white shadow-lg">
                  <Building2 className="w-10 h-10" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-1">{currentOrg.name}</h2>
                  <div className="flex gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                    <span className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5" /> {currentOrg.region} HQ</span>
                    <span className="flex items-center gap-1.5"><Activity className="w-3.5 h-3.5" /> {currentOrg.industry}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-success/10 text-success border border-success/20">
                  Verified Enterprise
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-100">
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Workspace Nodes</div>
                <div className="text-2xl font-bold text-slate-900">{currentOrg.workspaces}</div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Total Managed Users</div>
                <div className="text-2xl font-bold text-slate-900">{currentOrg.users}</div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Compliance ID</div>
                <div className="text-lg font-mono font-bold text-slate-500">COZ-2026-X4</div>
              </div>
            </div>
          </div>

          {/* Hierarchy Visualization (Simplified for UI only) */}
          <div className="bg-white border border-slate-200 rounded-md p-8 shadow-sm">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-8">Entity Hierarchy</h3>
            <div className="relative">
              <div className="p-4 bg-slate-900 rounded text-white text-center font-bold text-sm mb-12 relative">
                Enterprise: {currentOrg.name}
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-0.5 h-12 bg-slate-100" />
              </div>
              <div className="grid grid-cols-3 gap-12 relative">
                <div className="absolute top-0 left-1/4 right-1/4 h-0.5 bg-slate-100" />
                {["EU Supply Chain", "APAC Logistics", "US Cloud Ops"].map((ws, i) => (
                  <div key={ws} className="relative pt-6 text-center">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-6 bg-slate-100" />
                    <div className="p-3 bg-white border border-slate-200 rounded text-[11px] font-bold text-slate-600 shadow-sm">
                      {ws}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <StatCard label="Consolidated Footprint" value={fmt(currentOrg.totalEmissions / 1000, 1)} unit="tCO₂e" accent="primary" icon={<Target className="w-4 h-4" />} />
          
          <div className="bg-white border border-slate-200 rounded-md p-6 shadow-sm">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-6">Yearly Abatement Progress</h3>
            <div className="space-y-6">
              {[
                { label: "Internal Targets", value: 64, color: "bg-success" },
                { label: "SBTi Alignment", value: 42, color: "bg-primary" },
                { label: "Offset Maturity", value: 88, color: "bg-accent" },
              ].map(target => (
                <div key={target.label}>
                  <div className="flex justify-between text-[11px] font-bold mb-2">
                    <span className="text-slate-500 uppercase">{target.label}</span>
                    <span className="text-slate-900">{target.value}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${target.color}`} style={{ width: `${target.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-primary text-white rounded-md p-6 shadow-lg shadow-primary/20 relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <TrendingDown className="w-32 h-32" />
            </div>
            <h3 className="text-[10px] font-bold uppercase tracking-widest mb-2 opacity-60">Insight</h3>
            <p className="text-sm font-medium leading-relaxed mb-4">
              Consolidation of <span className="font-bold">APAC Logistics</span> data into the global hierarchy has increased reporting accuracy by <span className="text-success font-bold">14.2%</span>.
            </p>
            <button className="flex items-center gap-2 text-[11px] font-bold uppercase hover:gap-3 transition-all">
              View Data Quality Map <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
