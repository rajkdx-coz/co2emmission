import { createFileRoute } from "@tanstack/react-router";
import { 
  Activity, 
  Search, 
  Filter, 
  MapPin, 
  ArrowRight, 
  Package, 
  ShieldCheck, 
  Globe, 
  Truck, 
  Cloud,
  CheckCircle2,
  Clock,
  AlertTriangle
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { StatCard } from "../components/StatCard";
import { shipments, fmt } from "../lib/mock-data";

export const Route = createFileRoute("/tracking")({
  head: () => ({ meta: [{ title: "Event Transparency · Carbon.IQ" }] }),
  component: EventTransparencyPage,
});

function EventTransparencyPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader 
        title="Event Transparency" 
        subtitle="End-to-end lineage and cryptographic verification for every carbon event"
        actions={
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Track Order ID, AWB, or Node ID..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
            />
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200 rounded-md p-8 shadow-sm space-y-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded bg-primary/10 flex items-center justify-center">
                  <Package className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 leading-none mb-1">Event: SHP-2901-Verification</h3>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Type: Multi-Modal Logistics · GLEC Standard</div>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-success/10 text-success border border-success/20">
                  <ShieldCheck className="w-3.5 h-3.5" /> Immutable Verification
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-100" />
              <div className="space-y-12">
                {[
                  { title: "Data Ingestion", time: "2026-05-06 02:15 UTC", desc: "Shipment manifest received via SAP ERP Webhook. Raw weight: 14,200kg.", icon: Package, status: "completed" },
                  { title: "Transformation & Enrichment", time: "2026-05-06 02:16 UTC", desc: "Route geo-enriched (SIN -> SYD). Modality mapped to Ocean Freight (Container).", icon: Globe, status: "completed" },
                  { title: "Carbon Calculation", time: "2026-05-06 02:16 UTC", desc: "GLEC v2.0 emission factors applied. Result: 716.2 kg CO2e.", icon: Activity, status: "completed" },
                  { title: "Audit Verification", time: "2026-05-06 04:05 UTC", desc: "Cryptographic hash generated and verified against sustainability budget.", icon: ShieldCheck, status: "completed" },
                  { title: "Settlement", time: "Pending", desc: "Waiting for monthly offset reconciliation.", icon: Clock, status: "pending" },
                ].map((step, i) => (
                  <div key={i} className="relative flex gap-8">
                    <div className={`w-8 h-8 rounded-full border-2 z-10 flex items-center justify-center transition-colors ${
                      step.status === 'completed' ? 'bg-white border-success' : 'bg-white border-slate-200'
                    }`}>
                      {step.status === 'completed' ? (
                        <CheckCircle2 className="w-4 h-4 text-success" />
                      ) : (
                        <Clock className="w-4 h-4 text-slate-300" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className={`text-sm font-bold ${step.status === 'completed' ? 'text-slate-900' : 'text-slate-400'}`}>{step.title}</h4>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{step.time}</span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed font-medium">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-md p-6 shadow-sm">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-6">Lineage Statistics</h3>
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 border border-slate-100 rounded">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Average Hop Duration</div>
                <div className="text-xl font-mono font-bold text-slate-900">1.4 <span className="text-[10px] font-bold text-slate-400">ms</span></div>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-100 rounded">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Verification Confidence</div>
                <div className="text-xl font-mono font-bold text-success">100%</div>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-100 rounded">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Source System</div>
                <div className="text-[11px] font-bold text-primary uppercase">SAP S/4HANA (Germany)</div>
              </div>
            </div>
          </div>

          <div className="bg-[#1E293B] border border-slate-700 rounded-md p-8 text-white relative overflow-hidden shadow-xl">
             <div className="absolute top-0 right-0 p-4 opacity-10">
              <Activity className="w-24 h-24 text-white" />
            </div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Security Checksum</h3>
            <div className="space-y-4">
               <div className="font-mono text-[9px] text-slate-500 break-all bg-slate-900/50 p-3 rounded border border-slate-700">
                SHA-256: 8f92a1c2e3f4g5h6i7j8k9l0m1n2o3p4q5r6s7t8u9v0w1x2y3z4a5b6c7d8e9f0
               </div>
               <button className="w-full py-2.5 bg-slate-700 text-[10px] font-bold uppercase tracking-widest rounded hover:bg-slate-600 transition-colors">
                Verify Lineage Integrity
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
