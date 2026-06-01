import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { 
  Database, 
  Plus, 
  Settings2, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  FileSpreadsheet, 
  Server, 
  Globe, 
  Link2,
  ArrowRight,
  ChevronRight,
  Activity,
  Upload,
  Search,
  Check,
  Zap,
  Clock,
  PlayCircle,
  BookOpen
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { StatCard } from "../components/StatCard";

export const Route = createFileRoute("/sources")({
  head: () => ({ meta: [{ title: "Easy Ingestion · Carbon.IQ" }] }),
  component: EasyIngestionPage,
});

const systemIcons: Record<string, any> = {
  "TMS": Server,
  "WMS": Database,
  "ERP": Globe,
  "Excel": FileSpreadsheet,
  "EDI": Link2
};

function EasyIngestionPage() {
  const [step, setStep] = useState(1); // 1: List, 2: Connect, 3: Map, 4: Preview

  return (
    <div className="space-y-8">
      <PageHeader 
        title="Data Ingestion Control" 
        subtitle="Connect your TMS, WMS, ERP or Excel files in minutes with our intelligent mapper"
        actions={
          <div className="flex gap-2">
            <Link 
              to="/manual" 
              search={{ chapter: 'onboarding' }}
              className="btn-secondary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider shadow-sm border-slate-300"
            >
              <BookOpen className="w-3.5 h-3.5" /> Onboarding Guide
            </Link>
            <button 
              onClick={() => setStep(2)}
              className="btn-primary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider"
            >
              <Plus className="w-3.5 h-3.5" /> Connect New System
            </button>
          </div>
        }
      />

      {step === 1 && <SourcesListView setStep={setStep} />}
      {step === 2 && <ConnectWizard setStep={setStep} />}
      {step === 3 && <FieldMapperWizard setStep={setStep} />}
      {step === 4 && <IngestionPreview setStep={setStep} />}
    </div>
  );
}

function SourcesListView({ setStep }: { setStep: any }) {
  const sources = [
    { id: "S-101", name: "SAP S/4HANA ERP", type: "ERP", status: "Live", lastSync: "2 mins ago", reliability: 99.8, records: "4.2M" },
    { id: "S-102", name: "MercuryGate TMS", type: "TMS", status: "Syncing", lastSync: "Now", reliability: 98.5, records: "1.8M" },
    { id: "S-103", name: "Manhattan WMS", type: "WMS", status: "Warning", lastSync: "1 hour ago", reliability: 92.1, records: "840K" },
    { id: "S-104", name: "Global Freight EDI", type: "EDI", status: "Live", lastSync: "15 mins ago", reliability: 99.9, records: "2.1M" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active Connectors" value={sources.length} icon={<Link2 className="w-4 h-4" />} accent="primary" />
        <StatCard label="Total Records" value="8.9M" accent="accent" icon={<Activity className="w-4 h-4" />} />
        <StatCard label="Sync Reliability" value="97.6%" unit="SLO" accent="primary" icon={<CheckCircle2 className="w-4 h-4 text-success" />} />
        <StatCard label="Pending Tasks" value="12" accent="warning" icon={<AlertTriangle className="w-4 h-4" />} />
      </div>

      <div className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest">Connected Ingestion Pipelines</h3>
          <button className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1.5 hover:text-primary transition-colors">
            <RefreshCw className="w-3 h-3" /> Trigger Manual Sync
          </button>
        </div>
        
        <div className="divide-y divide-slate-100">
          {sources.map((source) => {
            const Icon = systemIcons[source.type];
            return (
              <div key={source.id} className="p-5 flex items-center gap-6 hover:bg-slate-50/50 transition-colors group cursor-pointer">
                <div className="w-12 h-12 rounded bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 group-hover:border-primary/30 transition-all">
                  <Icon className="w-6 h-6 text-slate-400 group-hover:text-primary transition-colors" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className="text-sm font-bold text-slate-900 leading-none">{source.name}</h4>
                    <span className="text-[9px] font-bold text-slate-400 uppercase bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">{source.type}</span>
                  </div>
                  <div className="flex items-center gap-4 text-[11px] text-slate-500 font-medium">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3 opacity-60" /> Last sync: {source.lastSync}</span>
                    <span className="flex items-center gap-1"><Database className="w-3 h-3 opacity-60" /> {source.records} entries</span>
                  </div>
                </div>

                <div className="shrink-0 text-right pr-8">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Reliability</div>
                  <div className="text-sm font-mono font-bold text-slate-700">{source.reliability}%</div>
                </div>

                <div className="shrink-0 w-32">
                  <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider border w-full justify-center ${
                    source.status === 'Live' ? 'text-[#16A34A] bg-[#16A34A]/10 border-[#16A34A]/20' : 
                    source.status === 'Syncing' ? 'text-[#2563EB] bg-[#2563EB]/10 border-[#2563EB]/20 animate-pulse' : 
                    'text-[#DC2626] bg-[#DC2626]/10 border-[#DC2626]/20'
                  }`}>
                    {source.status}
                  </div>
                </div>

                <button className="shrink-0 text-slate-300 hover:text-slate-600 p-2">
                  <Settings2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ConnectWizard({ setStep }: { setStep: any }) {
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-8">
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">1</div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 leading-none mb-2">Step 1: Choose Data Source</h3>
            <p className="text-sm text-slate-500">Select the system or file protocol you wish to ingest from.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { id: "sap", name: "SAP ERP", desc: "S/4HANA, ECC, Business One", icon: Globe, cat: "Enterprise" },
          { id: "mg", name: "MercuryGate TMS", desc: "Logistics Telemetry API", icon: Server, cat: "Logistics" },
          { id: "xlsx", name: "Excel / CSV Upload", desc: "Drag & drop spreadsheet files", icon: FileSpreadsheet, cat: "Files" },
          { id: "api", name: "REST / Webhook", desc: "Real-time JSON telemetry", icon: Zap, cat: "Developers" },
        ].map(item => (
          <button 
            key={item.id}
            onClick={() => setStep(3)}
            className="bg-white border border-slate-200 rounded-md p-6 text-left hover:border-primary transition-all group flex gap-6 items-center"
          >
            <div className="w-16 h-16 rounded bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-primary group-hover:border-primary/20 transition-all">
              <item.icon className="w-8 h-8" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">{item.cat}</div>
              <div className="text-base font-bold text-slate-900 mb-1">{item.name}</div>
              <div className="text-xs text-slate-500">{item.desc}</div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-200 group-hover:text-primary transition-colors" />
          </button>
        ))}
      </div>

      <div className="pt-8 border-t border-slate-200 flex justify-between">
        <button onClick={() => setStep(1)} className="btn-secondary h-10 px-8 text-xs font-bold uppercase tracking-widest">Cancel</button>
      </div>
    </div>
  );
}

function FieldMapperWizard({ setStep }: { setStep: any }) {
  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-8">
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">2</div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 leading-none mb-2">Step 2: Intelligent Field Mapping</h3>
            <p className="text-sm text-slate-500">Map your source system fields to Carbon.IQ standard telemetry schema.</p>
          </div>
        </div>
        <div className="px-4 py-2 bg-success/10 border border-success/20 rounded text-[10px] font-bold text-success uppercase tracking-widest flex items-center gap-2">
          <Zap className="w-3.5 h-3.5" /> AI Suggestion Active
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              <th className="px-6 py-4">Source System Field (SAP)</th>
              <th className="px-6 py-4 text-center w-10"></th>
              <th className="px-6 py-4">Carbon.IQ Target Field</th>
              <th className="px-6 py-4 text-right">Mapping Confidence</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[
              { src: "TRANS_MODE_ID", target: "transport_modality", type: "ENUM", confidence: 100, auto: true },
              { src: "GROSS_WEIGHT", target: "metric_weight_tons", type: "DECIMAL", confidence: 98, auto: true },
              { src: "DEST_CITY_CODE", target: "destination_point", type: "GEOGRAPHY", confidence: 92, auto: true },
              { src: "SHIP_DATE_UTC", target: "event_timestamp", type: "DATETIME", confidence: 85, auto: true },
              { src: "CUSTOMER_REF", target: "attribution_tags", type: "JSON", confidence: 0, auto: false },
            ].map((m, i) => (
              <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-mono text-[11px] font-bold text-slate-600 bg-slate-50 px-2 py-1 rounded border border-slate-200 inline-block">{m.src}</div>
                </td>
                <td className="px-6 py-4 text-center">
                  <ArrowRight className="w-4 h-4 text-slate-300 mx-auto" />
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <select className="bg-white border border-slate-200 rounded text-[11px] font-bold text-primary px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary w-64">
                      <option>{m.target}</option>
                      <option>None (Skip)</option>
                      <option>Other...</option>
                    </select>
                    <span className="text-[9px] font-bold text-slate-400 uppercase">({m.type})</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  {m.confidence > 0 ? (
                    <div className="flex items-center justify-end gap-2">
                      <div className="text-[11px] font-bold text-success">{m.confidence}%</div>
                      <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                    </div>
                  ) : (
                    <button className="text-[10px] font-bold text-slate-400 uppercase underline">Manual Map</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pt-8 border-t border-slate-200 flex justify-between">
        <button onClick={() => setStep(2)} className="btn-secondary h-10 px-8 text-xs font-bold uppercase tracking-widest">Back</button>
        <button onClick={() => setStep(4)} className="btn-primary h-10 px-12 text-xs font-bold uppercase tracking-widest">Next: Preview Ingestion</button>
      </div>
    </div>
  );
}

function IngestionPreview({ setStep }: { setStep: any }) {
  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-8">
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">3</div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 leading-none mb-2">Step 3: Validation & Live Sandbox</h3>
            <p className="text-sm text-slate-500">Preview how your data is transformed into carbon intelligence before finalizing.</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
          <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
            <div className="text-xs font-bold uppercase tracking-widest">Transformation Preview (Sample 1/50)</div>
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Raw Input: SAP-XLR-2921</span>
              <button className="text-success hover:text-success/80 transition-colors"><PlayCircle className="w-5 h-5" /></button>
            </div>
          </div>
          <div className="p-6 grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Normalized Telemetry</div>
              {[
                { k: "Modality", v: "Ocean Freight", icon: Globe },
                { k: "Weight", v: "14,200 Tons", icon: Activity },
                { k: "Route", v: "SIN → SYD", icon: Globe },
                { k: "Timestamp", v: "2026-05-06 02:50 UTC", icon: Clock },
              ].map(row => (
                <div key={row.k} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded">
                  <div className="flex items-center gap-2">
                    <row.icon className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs font-medium text-slate-600">{row.k}</span>
                  </div>
                  <span className="text-xs font-bold text-slate-900">{row.v}</span>
                </div>
              ))}
            </div>
            <div className="bg-success/5 border border-success/10 rounded p-8 flex flex-col justify-center items-center text-center">
              <div className="text-[10px] font-bold text-success uppercase tracking-[0.2em] mb-4">Calculated Footprint</div>
              <div className="text-5xl font-bold text-slate-900 mb-2">716.2</div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">kg CO₂e (Estimated)</div>
              <div className="mt-6 flex items-center gap-2 text-[10px] font-bold text-success bg-white border border-success/20 px-3 py-1 rounded-full uppercase tracking-tighter shadow-sm">
                <Check className="w-3 h-3" /> Methodologically Sound
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-md p-6 shadow-sm">
          <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-6">Validation Results</h3>
          <div className="space-y-4">
            <div className="p-4 bg-success/10 border border-success/20 rounded flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
              <div>
                <div className="text-xs font-bold text-success leading-none mb-1">Mapping Validated</div>
                <div className="text-[10px] text-success/80">All mandatory fields mapped for GHG Protocol Scope 3 compliance.</div>
              </div>
            </div>
            <div className="p-4 bg-warning/10 border border-warning/20 rounded flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-warning shrink-0" />
              <div>
                <div className="text-xs font-bold text-warning leading-none mb-1">Minor Unit Conflict</div>
                <div className="text-[10px] text-warning/80">Source field 'WT' contains mixed units (Lbs, Kg). Auto-conversion applied.</div>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-4 pt-8 border-t border-slate-100">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ingestion Frequency</div>
            <select className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2 text-xs font-bold text-slate-700 focus:outline-none focus:ring-1 focus:ring-primary">
              <option>Real-time (Webhook)</option>
              <option>Every Hour</option>
              <option>Daily at 02:00 AM</option>
              <option>On File Upload</option>
            </select>
            <button 
              onClick={() => setStep(1)}
              className="w-full py-4 bg-primary text-white rounded font-bold text-sm hover:bg-slate-800 transition-all shadow-lg shadow-primary/20"
            >
              Start Ingestion Pipeline
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
