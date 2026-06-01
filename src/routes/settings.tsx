import { createFileRoute } from "@tanstack/react-router";
import { 
  Settings, 
  Database, 
  Globe, 
  Shield, 
  Bell, 
  Users, 
  Activity, 
  Save, 
  RefreshCw,
  Search,
  Lock,
  Leaf
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "System Configuration · Carbon.IQ" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader 
        title="System Configuration" 
        subtitle="Manage global environmental policies, unit conversions, and operational parameters"
        actions={
          <button className="btn-primary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider">
            <Save className="w-3.5 h-3.5" /> Save Changes
          </button>
        }
      />

      <div className="grid lg:grid-cols-4 gap-8">
        <div className="space-y-1">
          <div className="px-3 mb-4 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Settings Groups</div>
          {[
            { id: "general", title: "General Ops", icon: Settings, active: true },
            { id: "policies", title: "ESG Policies", icon: Leaf },
            { id: "security", title: "Identity & Security", icon: Shield },
            { id: "integration", title: "Data Connections", icon: RefreshCw },
            { id: "notifications", title: "Alert Rules", icon: Bell },
          ].map(item => (
            <button
              key={item.id}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-all ${
                item.active 
                  ? "bg-[#1E293B] text-white font-bold shadow-md" 
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              <item.icon className={`w-4 h-4 ${item.active ? "text-success" : "text-slate-400"}`} />
              {item.title}
            </button>
          ))}
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white border border-slate-200 rounded-md p-8 shadow-sm space-y-8">
            <div className="pb-6 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-1">Global Operational Policies</h3>
              <p className="text-[11px] text-slate-500 font-medium">Define how the system calculates and verifies carbon telemetry.</p>
            </div>

            <div className="space-y-6 max-w-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-900 mb-1">Calculation Methodology</div>
                  <div className="text-[11px] text-slate-500 font-medium">Primary standard used for logistics and digital footprints.</div>
                </div>
                <select className="bg-slate-50 border border-slate-200 rounded px-3 py-2 text-xs font-bold text-slate-700 w-48">
                  <option>GHG Protocol / GLEC</option>
                  <option>ISO 14064-1</option>
                  <option>DEFRA (UK)</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-900 mb-1">Auto-Verification Threshold</div>
                  <div className="text-[11px] text-slate-500 font-medium">Minimum confidence score required for automatic ledger entry.</div>
                </div>
                <div className="flex items-center gap-3">
                   <input type="range" className="w-32 accent-primary" defaultValue="95" />
                   <span className="text-xs font-bold text-primary">95%</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-900 mb-1">Data Retention Period</div>
                  <div className="text-[11px] text-slate-500 font-medium">Operational data storage duration before archival.</div>
                </div>
                <select className="bg-slate-50 border border-slate-200 rounded px-3 py-2 text-xs font-bold text-slate-700 w-48">
                  <option>7 Years (Audit Ready)</option>
                  <option>3 Years</option>
                  <option>1 Year</option>
                </select>
              </div>

              <div className="pt-6 border-t border-slate-100 space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded border border-slate-100">
                  <div className="flex items-center gap-3">
                    <RefreshCw className="w-5 h-5 text-primary" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">Synchronized Reporting</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Real-time sync active</div>
                    </div>
                  </div>
                  <div className="w-12 h-6 bg-primary rounded-full relative p-1 cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full absolute right-1" />
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded border border-slate-100 opacity-60">
                   <div className="flex items-center gap-3">
                    <Lock className="w-5 h-5 text-slate-400" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">SSO Enforcement</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Enterprise Feature Only</div>
                    </div>
                  </div>
                  <div className="w-12 h-6 bg-slate-200 rounded-full relative p-1">
                    <div className="w-4 h-4 bg-white rounded-full absolute left-1" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#1E293B] border border-slate-700 rounded-md p-8 text-white relative overflow-hidden shadow-xl">
             <div className="absolute top-0 right-0 p-4 opacity-5">
              <Globe className="w-32 h-32 text-white" />
            </div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">System Metadata</h3>
            <div className="grid grid-cols-2 gap-8 relative z-10">
              <div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">API Status</div>
                <div className="text-sm font-bold text-success flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-success animate-pulse" /> All Systems Online
                </div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Environment</div>
                <div className="text-sm font-bold text-white uppercase tracking-wider">Production Cluster (AWS-IR)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
