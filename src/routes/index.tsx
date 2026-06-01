import { createFileRoute, Link } from "@tanstack/react-router";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from "recharts";
import { 
  Truck, 
  Cloud, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle2, 
  Plus,
  RefreshCw,
  Activity
} from "lucide-react";
import { StatCard } from "../components/StatCard";
import { PageHeader } from "../components/PageHeader";
import { trendData, fmt, shipments } from "../lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Operations Control Dashboard · Carbon.IQ" }] }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader 
        title="Carbon Operations Control" 
        subtitle="Real-time environmental telemetry across logistics hubs and digital nodes"
        actions={
          <div className="flex gap-2">
            <Link 
              to="/new-shipment"
              className="btn-secondary h-9 text-[11px] font-bold uppercase tracking-wider flex items-center gap-2"
            >
              <Plus className="w-3.5 h-3.5" /> New Shipment
            </Link>
            <button className="btn-primary h-9 text-[11px] font-bold uppercase tracking-wider flex items-center gap-2">
              <RefreshCw className="w-3.5 h-3.5" /> Force Sync
            </button>
          </div>
        }
      />

      {/* Critical Operational Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#DC2626]/5 border border-[#DC2626]/20 rounded-md p-4 flex items-start gap-4 shadow-sm">
          <div className="p-2 bg-[#DC2626]/10 rounded-md">
            <AlertTriangle className="w-5 h-5 text-[#DC2626]" />
          </div>
          <div className="flex-1">
            <div className="text-xs font-bold text-[#DC2626] uppercase tracking-widest mb-1">Critical: TMS Sync Delay</div>
            <p className="text-[11px] text-[#DC2626]/80 font-medium leading-relaxed">
              Global Logistics endpoint <span className="font-bold underline">api.logistics-hub.net</span> is unresponsive. 
            </p>
          </div>
          <button onClick={() => window.dispatchEvent(new CustomEvent('ciq-re-sync'))} className="text-[10px] font-bold text-[#DC2626] uppercase underline">Retry</button>
        </div>

        <div className="bg-[#D97706]/5 border border-[#D97706]/20 rounded-md p-4 flex items-start gap-4 shadow-sm">
          <div className="p-2 bg-[#D97706]/10 rounded-md">
            <TrendingDown className="w-5 h-5 text-[#D97706]" />
          </div>
          <div className="flex-1">
            <div className="text-xs font-bold text-[#D97706] uppercase tracking-widest mb-1">Warning: Budget Overrun</div>
            <p className="text-[11px] text-[#D97706]/80 font-medium leading-relaxed">
              Workspace <span className="font-bold underline">APAC-Node</span> has reached 88% budget. 
            </p>
          </div>
          <button className="text-[10px] font-bold text-[#D97706] uppercase underline">Manage</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Shipments" value={shipments.length} icon={<Truck className="w-4 h-4" />} accent="primary" />
        <StatCard label="Total Emissions" value="142.8" unit="tCO₂e" accent="primary" icon={<TrendingDown className="w-4 h-4 text-success" />} />
        <StatCard label="Avg Emission / Ship" value="0.74" unit="t" accent="primary" icon={<Activity className="w-4 h-4" />} />
        <StatCard label="Live Data Streams" value="14" accent="primary" icon={<RefreshCw className="w-4 h-4" />} />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-md shadow-sm">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest">Emissions Over Time</h3>
            <div className="flex gap-2 text-[10px] font-bold text-slate-400 uppercase">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary" /> Logistics</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-success" /> Digital</span>
            </div>
          </div>
          <div className="h-[300px] p-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorLogistics" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#94A3B8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#94A3B8'}} />
                <Tooltip contentStyle={{ backgroundColor: '#1E293B', border: 'none', borderRadius: '4px', color: '#fff', fontSize: '10px' }} />
                <Area type="monotone" dataKey="logistics" stroke="#2563EB" strokeWidth={2} fillOpacity={1} fill="url(#colorLogistics)" />
                <Area type="monotone" dataKey="cloud" stroke="#16A34A" strokeWidth={2} fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-200 bg-slate-50/50">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest">Emission Breakdown</h3>
          </div>
          <div className="p-6 space-y-5">
            {[
              { mode: "Ocean Freight", value: 54, color: "bg-primary" },
              { mode: "Road Transport", value: 22, color: "bg-success" },
              { mode: "Air Logistics", value: 16, color: "bg-[#7C3AED]" },
              { mode: "Rail Logistics", value: 8, color: "bg-slate-400" },
            ].map(item => (
              <div key={item.mode} className="space-y-2">
                <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider">
                  <span className="text-slate-600">{item.mode}</span>
                  <span className="text-slate-900">{item.value}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
