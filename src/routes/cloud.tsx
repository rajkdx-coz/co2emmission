import { createFileRoute } from "@tanstack/react-router";
import { 
  Cloud, 
  Server, 
  Database, 
  Zap, 
  Globe, 
  Activity, 
  Cpu, 
  HardDrive,
  BarChart3,
  Search,
  Filter
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { StatCard } from "../components/StatCard";
import { cloudServices, fmt } from "../lib/mock-data";

export const Route = createFileRoute("/cloud")({
  head: () => ({ meta: [{ title: "Digital Infrastructure · Carbon.IQ" }] }),
  component: DigitalInfraPage,
});

function DigitalInfraPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader 
        title="Digital Infrastructure Hub" 
        subtitle="Real-time Scope 2 monitoring for cloud regions, data centers, and digital services"
        actions={
          <button className="btn-primary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" /> Optimize Cluster
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Active Nodes" value={cloudServices.length} icon={<Server className="w-4 h-4" />} accent="primary" />
        <StatCard label="Grid Intensity" value="0.42" unit="kg/kWh" accent="accent" icon={<Zap className="w-4 h-4" />} />
        <StatCard label="Total PUE" value="1.12" accent="primary" icon={<Activity className="w-4 h-4 text-success" />} />
        <StatCard label="Calculated tCO2e" value="42.8" accent="primary" icon={<BarChart3 className="w-4 h-4" />} />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest">Regional Node Performance</h3>
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search Region..." 
                className="pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded text-[10px] w-48 focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
              />
            </div>
          </div>
          
          <div className="divide-y divide-slate-100">
            {cloudServices.map((service) => (
              <div key={service.id} className="p-5 hover:bg-slate-50 transition-colors cursor-pointer group">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 leading-none mb-1">{service.region}</h4>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{service.provider} · Node {service.id}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Carbon Gen</div>
                    <div className="text-sm font-mono font-bold text-slate-900">{fmt(service.co2Kg, 1)} kg</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[9px] font-bold text-slate-400 uppercase">
                      <span>Compute</span>
                      <span>{service.utilization}%</span>
                    </div>
                    <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${service.utilization}%` }} />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[9px] font-bold text-slate-400 uppercase">
                      <span>Memory</span>
                      <span>72%</span>
                    </div>
                    <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-success rounded-full" style={{ width: `72%` }} />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[9px] font-bold text-slate-400 uppercase">
                      <span>Network</span>
                      <span>14%</span>
                    </div>
                    <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-slate-300 rounded-full" style={{ width: `14%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#1E293B] border border-slate-700 rounded-md p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Zap className="w-32 h-32 text-white" />
            </div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-6">Smart Migration Insights</h3>
            <div className="space-y-6">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 rounded bg-success/20 border border-success/30 flex items-center justify-center shrink-0">
                  <TrendingDown className="w-6 h-6 text-success" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-2 underline decoration-success/40">Migrate Node-US-East to EU-West</h4>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">The Irish grid is currently 42% cleaner than the PJM grid. Projected annual CO2 reduction: 14.2 tons with zero latency impact.</p>
                  <button className="px-4 py-1.5 bg-success text-white rounded text-[10px] font-bold uppercase tracking-widest hover:bg-success/90 transition-all">Execute Shift</button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-md p-6 shadow-sm">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-6">Resource Allocation (vCPU)</h3>
            <div className="h-48 flex items-end gap-3 px-4">
              {[60, 80, 45, 90, 70, 55, 85].map((h, i) => (
                <div key={i} className="flex-1 bg-slate-100 rounded-t relative group">
                  <div 
                    className="absolute bottom-0 left-0 right-0 bg-primary/40 rounded-t transition-all group-hover:bg-primary" 
                    style={{ height: `${h}%` }}
                  />
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {h}% LOAD
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrendingDown(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><path d="M17 18h6v-6"/></svg>
  )
}
