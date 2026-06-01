import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { 
  Search, 
  BookOpen, 
  ChevronRight, 
  Zap, 
  Truck, 
  Cloud, 
  ShieldCheck, 
  BarChart3, 
  Settings, 
  Database,
  ArrowRight,
  Info,
  Building2,
  Lock,
  History,
  Globe,
  AlertTriangle,
  Activity,
  FileText,
  RefreshCw,
  Sparkles,
  ExternalLink
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";

export const Route = createFileRoute("/manual")({
  head: () => ({ meta: [{ title: "User Manual · Carbon.IQ" }] }),
  component: ManualPage,
});

const chapters = [
  {
    id: "getting-started",
    title: "1. Platform Foundation",
    icon: Zap,
    to: "/",
    sections: [
      { id: "vision", title: "Operational Vision", content: "Carbon.IQ is a high-density operational control platform designed to provide cryptographic traceability for carbon emissions across global supply chains. Unlike static reporting tools, Carbon.IQ acts as a real-time 'Telemetry Firewall', intercepting logistics data from TMS/WMS systems and transforming it into auditable carbon intelligence. The platform is built on the principle of 'Audit Readiness', ensuring every gram of CO2e is backed by a verifiable system event." },
      { id: "nav", title: "Navigation & Interface", content: "The system utilizes an 8px industrial grid system for high data density. Navigation is segmented into three core domains: (1) Operational Monitoring for live telemetry and manifest management, (2) Intelligence & ESG for abatement strategies and regulatory compliance, and (3) Administration for multi-tenant governance. All critical actions—such as 'Force Sync' or 'Add Shipment'—are pinned to contextual headers to ensure zero-latency operational responses." }
    ]
  },
  {
    id: "dashboard",
    title: "2. Operations Dashboard",
    icon: BarChart3,
    to: "/",
    sections: [
      { id: "kpis", title: "Real-time Telemetry KPIs", content: "The Operations Control center surfaces four critical KPIs: (1) Total Shipments processed in the current billing cycle, (2) Total Emissions aggregated across all modalities (tCO2e), (3) Average Emission per Shipment, and (4) Live Data Stream status. Each KPI features a delta indicator comparing current performance against the 30-day moving average, allowing operators to detect sudden efficiency drops in the fleet." },
      { id: "alerts", title: "Critical Operational Alerts", content: "The alert system uses a color-coded priority ledger. Red (Critical) indicates a TMS Sync Failure or an unmapped data field that prevents emission calculation. Yellow (Warning) indicates a Budget Overrun risk or a lane exceeding its carbon capacity. Every alert includes a direct 'Action Link' (e.g., 'RETRY' or 'MANAGE') to resolve the issue without leaving the dashboard." },
      { id: "resync", title: "The Re-Sync Protocol", content: "When the 'TMS SYNC: FAILURE' status is triggered, the platform preserves all cached data but stops real-time ingestion. Operators must use the 'RE-SYNC' button in the global header to manually re-establish the EDI bridge. During the sync phase, the system performs a differential update to capture any shipments missed during the downtime." }
    ]
  },
  {
    id: "ingestion",
    title: "3. Data Ingestion & Sync",
    icon: Database,
    to: "/sources",
    sections: [
      { id: "easy-sync", title: "Connect New System Wizard", content: "Onboarding a new application (e.g., SAP, MercuryGate) follows a strict 4-step wizard: (1) Connection Setup where you define API endpoints or upload Excel/CSV templates, (2) Intelligent Mapping where the AI suggests field alignments, (3) Validation Sandbox where you preview transformations, and (4) Pipeline Activation where the frequency (Real-time vs. Batch) is defined." },
      { id: "mapper", title: "Intelligent Field Mapping", content: "The mapping engine automatically detects field types (GEOGRAPHY, ENUM, DECIMAL). If a source field like 'WT_LBS' is detected, the system automatically applies the 0.453592 multiplier to normalize it to Metric Tons. Users can set 'Mapping Confidence' thresholds; any mapping below 80% requires manual verification before the pipeline can go 'Live'." },
      { id: "manual-entry", title: "Manual Shipment Entry", content: "For shipments not captured by automated systems, use the 'Manual Entry' module. Input Origin (POL), Destination (POD), Weight, and Modality. The system calculates the GLEC-based footprint instantly. This is ideal for ad-hoc charters or emergency logistics lanes where API integration is not yet available." }
    ]
  },
  {
    id: "logistics",
    title: "4. Logistics & Manifest",
    icon: Truck,
    to: "/logistics",
    sections: [
      { id: "lifecycle", title: "Manifest Lifecycle Management", content: "Every manifest entry follows a governed state machine: 'Pending' (Awaiting full telemetry), 'Calculated' (Emission defined but not yet locked), 'Verified' (Audited by an ESG specialist), and 'Anomaly' (Flagged for weight/distance mismatch). Verification is required for data to be included in final SEC/CSRD compliance reports." },
      { id: "modality", title: "Multi-modal Emission Factors", content: "Carbon.IQ uses standardized GLEC intensity factors (kg CO2e per Ton-KM): (1) Air Freight: 0.60 (Highest intensity), (2) Road Transport: 0.08, (3) Rail Logistics: 0.03, and (4) Ocean Freight: 0.015 (Highest efficiency). Calculations account for the 'Great Circle Distance' between origin and destination points." }
    ]
  },
  {
    id: "optimization",
    title: "5. Optimization Lab",
    icon: Sparkles,
    to: "/optimize",
    sections: [
      { id: "ai-insights", title: "Carbon Abatement Strategies", content: "The Optimization Lab identifies 'Carbon Hotspots'—lanes or modalities that contribute disproportionately to the footprint. The AI Abatement Engine suggests specific actions: 'Slow Steaming' for sea freight (reducing speed by 10% can reduce emissions by 15%), 'Modal Shift' (moving cargo from Road to Rail), or 'Regional Migration' for digital workloads." },
      { id: "roi", title: "ESG vs Financial ROI Modeling", content: "Every abatement suggestion includes a dual-impact score. The 'Carbon ROI' measures the total tCO2e reduction potential, while the 'OpEx ROI' calculates the projected fuel or energy savings. This allows executives to prioritize optimizations that are both environmentally and financially sustainable." }
    ]
  },
  {
    id: "administration",
    title: "6. Governance & Admin",
    icon: ShieldCheck,
    to: "/admin/organization",
    sections: [
      { id: "multi-tenant", title: "Enterprise Hierarchy", content: "The platform supports a multi-tier hierarchy: 'Organization' (The legal entity), 'Business Unit' (Departmental layer), and 'Workspace' (Operational isolation). Data is siloed at the Workspace level, ensuring that regional operators in APAC cannot view sensitive logistics data from the EU region without explicit permission." },
      { id: "rbac", title: "Role-Based Access (RBAC)", content: "Define granular permissions using three standard templates: (1) Global Admin: Full control over system config and audit logs, (2) Operational Lead: Can manage manifests, ingestion, and optimizations, and (3) ESG Auditor: View-only access with export rights for compliance reporting." },
      { id: "audit", title: "Immutable Audit Ledger", content: "To meet regulatory standards like CSRD and SEC, every manual override or configuration change is recorded in an immutable ledger. Each entry includes the User ID, Timestamp, Original Value, and Corrected Value. This ledger is exported as a 'Verification Package' for external auditors." }
    ]
  },
  {
    id: "edge-cases",
    title: "7. Constraints & Edge Cases",
    icon: AlertTriangle,
    to: "/",
    sections: [
      { id: "overbooking", title: "Carbon Budget Breaches", content: "When a workspace or project exceeds its predefined 'Carbon Budget', the system enters a 'Breached' state. This triggers an automated alert to the ESG compliance team and requires a mandatory 'Abatement Action' to be logged before new shipments can be verified." },
      { id: "anomalies", title: "Anomaly Detection (Weight/Dist)", content: "The platform flags shipments where the reported weight or distance deviates by more than 30% from the historical average for that lane. These 'Anomaly' states require manual review by an Operator to confirm if the data ingestion was correct or if a correction is needed." }
    ]
  },
  {
    id: "onboarding",
    title: "8. Onboarding & Implementation",
    icon: Building2,
    to: "/admin/workspaces",
    sections: [
      { id: "implementation-tiers", title: "The Two-Tier Onboarding Flow", content: "Implementing Carbon.IQ follows two distinct paths: (Tier 1) Customer/Workspace Onboarding via the Admin panel to establish the isolation environment, and (Tier 2) Application/Data Onboarding via the Ingestion Wizard to connect the actual telemetry sources. Both must be completed for the platform to become operational." },
      { id: "automation", title: "REST Control Plane Automation", content: "For service providers onboarding multiple customers, Carbon.IQ provides a REST API to automate Workspace creation. This allows for 'Implementation at Scale', where new customer environments can be provisioned instantly through your existing customer-facing portals." }
    ]
  }
];

function ManualPage() {
  const [activeChapter, setActiveChapter] = useState(chapters[0].id);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredChapters = chapters.map(c => ({
    ...c,
    sections: c.sections.filter(s => 
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      s.content.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(c => c.sections.length > 0);

  const chapter = chapters.find(c => c.id === activeChapter) || chapters[0];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader 
        title="Knowledge Base & Operational Manual" 
        subtitle="Detailed functional specification and user workflows for the Carbon Intelligence Platform"
        actions={
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search features or workflows..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-success shadow-sm"
            />
          </div>
        }
      />

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <div className="space-y-1">
          <div className="px-3 mb-4 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Table of Contents</div>
          {chapters.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveChapter(c.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded text-sm transition-all ${
                activeChapter === c.id 
                  ? "bg-[#1E293B] text-white font-bold shadow-md" 
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              <div className="flex items-center gap-3">
                <c.icon className={`w-4 h-4 ${activeChapter === c.id ? "text-success" : "text-slate-400"}`} />
                {c.title}
              </div>
              <ChevronRight className={`w-3.5 h-3.5 opacity-40 ${activeChapter === c.id ? "rotate-90" : ""}`} />
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3 space-y-12 bg-white border border-slate-200 rounded-md p-10 shadow-sm min-h-[700px]">
          <div className="max-w-3xl space-y-12">
            <div className="space-y-2 pb-8 border-b border-slate-100">
              <div className="flex items-center gap-2 text-success font-bold text-[10px] uppercase tracking-[0.2em] mb-2">
                <chapter.icon className="w-4 h-4" /> Feature Chapter {chapters.indexOf(chapter) + 1}
              </div>
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">{chapter.title}</h2>
              <p className="text-sm text-slate-500 leading-relaxed italic">Operational workflows and system behavior specifications.</p>
            </div>

            <div className="space-y-16">
              {chapter.sections.map((section) => (
                <div key={section.id} className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-6 bg-success rounded-full" />
                    <h3 className="text-lg font-bold text-slate-800">{section.title}</h3>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 rounded-lg p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
                      <chapter.icon className="w-24 h-24" />
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed font-medium relative z-10">
                      {section.content}
                    </p>
                  </div>
                  <div className="flex gap-6 items-center pt-2">
                    <Link 
                      to={chapter.to}
                      className="text-[10px] font-bold text-success uppercase tracking-[0.15em] flex items-center gap-1.5 hover:gap-3 transition-all"
                    >
                      Open Operational Module <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <div className="h-4 w-px bg-slate-200" />
                    <button className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em] flex items-center gap-1.5 hover:text-slate-600">
                      Developer Protocol <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Verification Footer */}
            <div className="pt-12 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-4 text-slate-400">
                <div className="p-3 bg-slate-50 rounded-full">
                  <Info className="w-5 h-5 text-slate-400" />
                </div>
                <div className="text-[11px] font-medium leading-tight">
                  Has this operational guide resolved your query?<br />
                  <span className="text-[9px] font-bold uppercase tracking-tighter text-slate-300">System Doc Ver. 2.5.4 · Cozentus Global</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="px-5 py-2.5 bg-slate-50 border border-slate-200 rounded text-[10px] font-bold text-slate-500 uppercase tracking-widest hover:bg-slate-100 transition-colors">Not Useful</button>
                <button className="px-5 py-2.5 bg-success text-white rounded text-[10px] font-bold uppercase tracking-widest hover:bg-success/90 shadow-md shadow-success/10 transition-colors">Informative</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
