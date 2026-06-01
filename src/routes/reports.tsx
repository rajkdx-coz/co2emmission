import { createFileRoute } from "@tanstack/react-router";
import { 
  FileText, 
  Download, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Search, 
  Filter, 
  BarChart3, 
  MoreHorizontal,
  ChevronRight,
  Globe,
  Truck,
  Cloud
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { StatCard } from "../components/StatCard";
import { fmt } from "../lib/mock-data";

export const Route = createFileRoute("/reports")({
  head: () => ({ meta: [{ title: "ESG Compliance · Carbon.IQ" }] }),
  component: ESGReportsPage,
});

function ESGReportsPage() {
  const reports = [
    { id: "R-2026-04", title: "Monthly Operational Disclosure", period: "April 2026", scope: "Scope 1, 2, 3", status: "Verified", type: "Standard" },
    { id: "R-2026-Q1", title: "Quarterly ESG Performance", period: "Q1 2026", scope: "Full Enterprise", status: "Pending Audit", type: "Executive" },
    { id: "R-GLEC-26", title: "GLEC Framework Alignment", period: "Annual 2026", scope: "Logistics Only", status: "Verified", type: "Regulatory" },
    { id: "R-SEC-26", title: "SEC Climate Disclosure Draft", period: "Draft", scope: "Global", status: "Draft", type: "Legal" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader 
        title="ESG Compliance Reporting" 
        subtitle="Audit-ready environmental disclosures and regulatory compliance tracking"
        actions={
          <button className="btn-primary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5" /> Generate New Report
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard label="Audit Readiness" value="98%" accent="primary" icon={<ShieldCheck className="w-4 h-4 text-success" />} />
        <StatCard label="Pending Disclosures" value="2" accent="warning" icon={<Clock className="w-4 h-4" />} />
        <StatCard label="Verified Data Points" value="1.4M" accent="primary" icon={<CheckCircle2 className="w-4 h-4" />} />
      </div>

      <div className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between">
          <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search Reports..." 
                className="pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded text-[11px] w-64 focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
              />
            </div>
            <button className="btn-secondary flex items-center gap-2 h-8 text-[10px] font-bold uppercase tracking-wider px-3">
              <Filter className="w-3 h-3" /> Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse table-zebra">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-200">
                <th className="px-6 py-3">Report Title & ID</th>
                <th className="px-6 py-3">Reporting Period</th>
                <th className="px-6 py-3">Scope Coverage</th>
                <th className="px-6 py-3">Classification</th>
                <th className="px-6 py-3">Audit Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reports.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50 transition-colors group cursor-pointer">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4 text-slate-400" />
                      </div>
                      <div>
                        <div className="text-[11px] font-bold text-slate-900">{r.title}</div>
                        <div className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{r.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[11px] font-medium text-slate-600">{r.period}</td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">{r.scope}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[9px] font-bold text-slate-600 uppercase bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">{r.type}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                      r.status === 'Verified' ? 'text-success bg-success/10 border-success/20' : 
                      r.status === 'Pending Audit' ? 'text-warning bg-warning/10 border-warning/20' : 
                      'text-slate-400 bg-slate-50 border-slate-200'
                    }`}>
                      {r.status === 'Verified' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      {r.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="btn-secondary h-8 w-8 p-0 flex items-center justify-center rounded">
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-[#1E293B] text-white p-8 rounded-md shadow-xl border border-slate-700">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-6">Scope Distribution</h3>
          <div className="space-y-6">
            {[
              { label: "Scope 1 (Direct)", value: 12, icon: Truck, color: "bg-success" },
              { label: "Scope 2 (Energy)", value: 28, icon: Cloud, color: "bg-primary" },
              { label: "Scope 3 (Supply Chain)", value: 60, icon: Globe, color: "bg-slate-400" },
            ].map(row => (
              <div key={row.label} className="space-y-2">
                <div className="flex justify-between items-center text-[11px] font-bold uppercase tracking-wider">
                  <div className="flex items-center gap-2"><row.icon className="w-3.5 h-3.5 text-slate-400" /> {row.label}</div>
                  <span>{row.value}%</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${row.color} rounded-full`} style={{ width: `${row.value}%` }} />
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 bg-slate-800 border border-slate-700 rounded text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-slate-700 transition-colors">
            View Methodology Details
          </button>
        </div>

        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-md p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest">Regulatory Alignment Tracker</h3>
            <div className="flex gap-2">
               <button className="btn-secondary h-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest px-3 border-slate-300">
                <Download className="w-3.5 h-3.5" /> Export Audit Report
               </button>
               <span className="text-[10px] font-bold text-success uppercase tracking-widest bg-success/10 px-2 py-1 rounded border border-success/20">2026 Compliant</span>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-8 mb-8 pb-8 border-b border-slate-100">
            {[
              { title: "CSRD Compliance", status: "Active", progress: 100, desc: "European sustainability reporting standards alignment confirmed." },
              { title: "SEC Disclosure", status: "In Review", progress: 85, desc: "Drafting climate-related disclosures for US regulatory submission." },
              { title: "GLEC Framework", status: "Active", progress: 100, desc: "Logistics calculation verified against global emission council rules." },
              { title: "SBTi Targets", status: "Updating", progress: 62, desc: "Refreshing science-based targets for 2030 net-zero goals." },
            ].map((item, i) => (
              <div key={i} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                  <span className="text-[9px] font-bold text-slate-400 uppercase">{item.progress}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${item.progress}%` }} />
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
             <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Audit Performance (v2.4)</h4>
             <div className="grid grid-cols-4 gap-4">
                {[
                  { label: "Data Lineage", value: "Verified", color: "text-success" },
                  { label: "Factor Accuracy", value: "99.9%", color: "text-success" },
                  { label: "Oversight Gap", value: "None", color: "text-success" },
                  { label: "Audit Confidence", value: "High", color: "text-success" },
                ].map(stat => (
                  <div key={stat.label} className="p-3 bg-slate-50 rounded border border-slate-100">
                    <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</div>
                    <div className={`text-xs font-bold ${stat.color}`}>{stat.value}</div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
