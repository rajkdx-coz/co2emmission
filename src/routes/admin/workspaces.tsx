import { createFileRoute } from "@tanstack/react-router";
import { 
  LayoutGrid, 
  Plus, 
  Globe, 
  Activity, 
  Server, 
  MapPin, 
  MoreVertical, 
  ChevronRight,
  TrendingDown,
  Cloud,
  Truck
} from "lucide-react";
import { PageHeader } from "../../components/PageHeader";
import { StatCard } from "../../components/StatCard";
import { workspaces, fmt } from "../../lib/mock-data";

export const Route = createFileRoute("/admin/workspaces")({
  head: () => ({ meta: [{ title: "Workspace Management · Carbon.IQ Admin" }] }),
  component: WorkspaceManagementPage,
});

import { useState } from "react";

function WorkspaceManagementPage() {
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div className="space-y-8 relative">
      <PageHeader 
        title="Workspace Management" 
        subtitle="Configure business units, regions, and operational isolation layers"
        actions={
          <button 
            onClick={() => setShowCreate(true)}
            className="btn-primary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider shadow-lg shadow-primary/20"
          >
            <Plus className="w-3.5 h-3.5" /> Create Workspace
          </button>
        }
      />

      {/* Stats and Grid (unchanged) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Global Workspaces" value={workspaces.length} icon={<LayoutGrid className="w-4 h-4" />} accent="primary" />
        <StatCard label="Total Sub-Accounts" value="28" accent="primary" icon={<Globe className="w-4 h-4" />} />
        <StatCard label="Active Data Streams" value="142" accent="primary" icon={<Activity className="w-4 h-4" />} />
        <StatCard label="Region Compliance" value="100%" accent="primary" icon={<MapPin className="w-4 h-4 text-success" />} />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Workspace List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Operational Workspaces</h3>
            <div className="flex gap-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#16A34A]" /> Logistics
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#2563EB]" /> Digital
              </span>
            </div>
          </div>

          <div className="grid gap-4">
            {workspaces.map((ws) => (
              <div key={ws.id} className="bg-white border border-slate-200 rounded-md p-5 flex items-center gap-6 hover:border-primary/40 transition-all cursor-pointer group shadow-sm">
                <div className={`w-12 h-12 rounded border flex items-center justify-center shrink-0 transition-colors ${
                  ws.type === 'Logistics' ? 'bg-[#16A34A]/5 border-[#16A34A]/20 text-[#16A34A]' : 'bg-[#2563EB]/5 border-[#2563EB]/20 text-[#2563EB]'
                }`}>
                  {ws.type === 'Logistics' ? <Truck className="w-6 h-6" /> : <Cloud className="w-6 h-6" />}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className="text-sm font-bold text-slate-900 leading-none">{ws.name}</h4>
                    <span className="text-[9px] font-bold text-slate-400 uppercase bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">{ws.region}</span>
                  </div>
                  <div className="flex items-center gap-4 text-[11px] text-slate-500 font-medium">
                    <span className="flex items-center gap-1 opacity-60"><Server className="w-3 h-3" /> {ws.apps} Service Endpoints</span>
                    <span className="flex items-center gap-1 opacity-60"><MapPin className="w-3 h-3" /> {ws.businessUnit}</span>
                  </div>
                </div>

                <div className="shrink-0 text-right pr-8 border-r border-slate-100">
                  <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Emissions</div>
                  <div className="text-sm font-mono font-bold text-slate-900">{fmt(ws.emissions / 1000, 1)} <span className="text-[10px] text-slate-400">t</span></div>
                </div>

                <button className="shrink-0 text-slate-300 hover:text-slate-600 transition-colors">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Details Panel / Config */}
        <div className="bg-white border border-slate-200 rounded-md p-6 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest">Workspace Config</h3>
            <span className="text-[9px] font-bold text-success bg-success/10 px-2 py-0.5 rounded border border-success/20">Active Node</span>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Data Isolation Level</label>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded text-xs font-medium text-slate-600 leading-relaxed italic">
                Tenant-level isolation enabled. Data within this workspace is restricted to assigned members.
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-slate-100">
              <h4 className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">Global Routing Settings</h4>
              {[
                { label: "Cross-Workspace Reporting", active: true },
                { label: "Shared Logistics Telemetry", active: false },
                { label: "Regional Auto-Tagging", active: true },
              ].map(item => (
                <div key={item.label} className="flex justify-between items-center">
                  <span className="text-[11px] font-medium text-slate-600">{item.label}</span>
                  <div className={`w-8 h-4 rounded-full relative transition-colors ${item.active ? 'bg-success' : 'bg-slate-200'}`}>
                    <div className={`absolute top-1 w-2 h-2 rounded-full bg-white transition-all ${item.active ? 'right-1' : 'left-1'}`} />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-slate-100">
              <button className="w-full py-2.5 bg-[#1E293B] text-white rounded text-[11px] font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-900/10">
                Sync Workspace Telemetry <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Create Workspace Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300" 
            onClick={() => setShowCreate(false)}
          />
          <div className="bg-white rounded-lg shadow-2xl border border-slate-200 w-full max-w-md relative z-10 animate-in zoom-in-95 duration-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Initialize New Workspace</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Regional Operational Isolation</p>
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Workspace Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. EU-Logistics-Hub" 
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Primary Region</label>
                <select className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-primary font-bold">
                  <option>North America (East)</option>
                  <option>European Union (West)</option>
                  <option>Asia Pacific (Singapore)</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Operational Type</label>
                <div className="grid grid-cols-2 gap-2">
                  <button className="py-2 bg-primary/5 border border-primary/20 text-primary rounded text-[10px] font-bold uppercase">Logistics</button>
                  <button className="py-2 bg-slate-50 border border-slate-200 text-slate-400 rounded text-[10px] font-bold uppercase">Digital</button>
                </div>
              </div>
            </div>
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex gap-3">
              <button 
                onClick={() => setShowCreate(false)}
                className="flex-1 py-2 bg-white border border-slate-200 rounded text-[10px] font-bold uppercase tracking-widest hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => setShowCreate(false)}
                className="flex-1 py-2 bg-primary text-white rounded text-[10px] font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-lg shadow-primary/20"
              >
                Create Workspace
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
