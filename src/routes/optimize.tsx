import { createFileRoute } from "@tanstack/react-router";
import { 
  Sparkles, 
  Zap, 
  TrendingDown, 
  BarChart3, 
  ArrowRight, 
  ShieldCheck, 
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  Activity,
  Globe
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { StatCard } from "../components/StatCard";
import { fmt } from "../lib/mock-data";

export const Route = createFileRoute("/optimize")({
  head: () => ({ meta: [{ title: "Optimization Lab · Carbon.IQ" }] }),
  component: OptimizationLabPage,
});

function OptimizationLabPage() {
  const strategies = [
    { 
      id: "OPT-001", 
      title: "Logistics: Sea Modal Shift", 
      impact: "High", 
      saving: "14.2 tCO2e", 
      financial: "$12,400", 
      desc: "Convert urgent air cargo on SIN-FRA route to LCL ocean freight. Lead time increases by 18 days, but carbon footprint drops by 94%.",
      status: "Ready",
      icon: Globe
    },
    { 
      id: "OPT-002", 
      title: "Cloud: Spot Instance Migration", 
      impact: "Medium", 
      saving: "4.8 tCO2e", 
      financial: "$6,200", 
      desc: "Move non-critical batch processing nodes to carbon-aware spot instances in EU-West-1 (Wind-heavy grid).",
      status: "In Progress",
      icon: Zap
    },
    { 
      id: "OPT-003", 
      title: "Fleet: Router Optimization v2", 
      impact: "High", 
      saving: "28.5 tCO2e", 
      financial: "$44,000", 
      desc: "Apply AI-driven route density to last-mile delivery fleet in US-Northeast. Reduces empty miles by 22%.",
      status: "Analyzing",
      icon: TrendingDown
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader 
        title="Optimization Lab" 
        subtitle="AI-driven abatement strategies and carbon-aware operational insights"
        actions={
          <button className="btn-primary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Generate New Report
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard label="Total Potential Saving" value="47.5" unit="tCO2e" accent="primary" icon={<TrendingDown className="w-4 h-4" />} delta={12} />
        <StatCard label="Abatement Confidence" value="94%" accent="primary" icon={<ShieldCheck className="w-4 h-4 text-success" />} />
        <StatCard label="Cost Avoidance" value="$62.6k" unit="USD" accent="primary" icon={<BarChart3 className="w-4 h-4" />} />
      </div>

      <div className="space-y-6">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Strategic Abatement Queue</h3>
        
        <div className="grid grid-cols-1 gap-4">
          {strategies.map((opt) => (
            <div key={opt.id} className="bg-white border border-slate-200 rounded-md p-6 flex items-start gap-8 hover:border-primary transition-all shadow-sm group">
              <div className="w-16 h-16 rounded bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 group-hover:bg-primary/5 transition-colors">
                <opt.icon className="w-8 h-8 text-slate-400 group-hover:text-primary transition-colors" />
              </div>
              
              <div className="flex-1 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{opt.id} · {opt.impact} Impact</div>
                    <h4 className="text-base font-bold text-slate-900">{opt.title}</h4>
                  </div>
                  <div className={`px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider border ${
                    opt.status === 'Ready' ? 'text-success bg-success/10 border-success/20' : 
                    opt.status === 'In Progress' ? 'text-primary bg-primary/10 border-primary/20 animate-pulse' : 
                    'text-slate-400 bg-slate-50 border-slate-200'
                  }`}>
                    {opt.status}
                  </div>
                </div>
                
                <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">{opt.desc}</p>
                
                <div className="flex items-center gap-8 pt-2">
                  <div className="flex items-center gap-2">
                    <TrendingDown className="w-4 h-4 text-success" />
                    <span className="text-xs font-bold text-slate-900">{opt.saving}</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Emission Reduction</span>
                  </div>
                  <div className="h-4 w-px bg-slate-200" />
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-primary" />
                    <span className="text-xs font-bold text-slate-900">{opt.financial}</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Cost Saving</span>
                  </div>
                </div>
              </div>
              
              <div className="shrink-0 pt-2">
                <button className="px-6 py-2.5 bg-[#1E293B] text-white rounded text-xs font-bold hover:bg-slate-800 transition-all flex items-center gap-2">
                  Apply Strategy <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-success/5 border border-success/10 rounded-md p-8 flex items-center gap-8 shadow-sm">
        <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shrink-0 shadow-lg shadow-success/10 border border-success/20">
          <Lightbulb className="w-8 h-8 text-success" />
        </div>
        <div className="flex-1">
          <h4 className="text-sm font-bold text-slate-900 mb-2">Proactive Insight: Seasonal Grid Shift</h4>
          <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">Our AI predicts a 15% increase in solar availability for your US-West nodes over the next 48 hours. Consider scheduling non-urgent batch jobs during daylight hours to capitalize on low-carbon intensity periods.</p>
        </div>
        <button className="px-6 py-2.5 bg-white border border-success/30 text-success rounded text-xs font-bold hover:bg-success/5 transition-all uppercase tracking-widest">Acknowledge</button>
      </div>
    </div>
  );
}
