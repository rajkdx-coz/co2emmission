import { createFileRoute } from "@tanstack/react-router";
import { History, Search, Filter, Download, User, Info, Terminal, Calendar } from "lucide-react";
import { PageHeader } from "../../components/PageHeader";
import { auditLogs } from "../../lib/mock-data";

export const Route = createFileRoute("/admin/audit")({
  head: () => ({ meta: [{ title: "Audit Logs · Carbon.IQ Admin" }] }),
  component: AuditLogsPage,
  
});

function ActionBadge({ action }: { action: string }) {
  const configs: Record<string, { label: string; color: string }> = {
    "ORG_UPDATE": { label: "Config Update", color: "text-[#2563EB] bg-[#2563EB]/10 border-[#2563EB]/20" },
    "REPORT_GEN": { label: "Data Export", color: "text-[#16A34A] bg-[#16A34A]/10 border-[#16A34A]/20" },
    "USER_INVITE": { label: "Access Control", color: "text-[#D97706] bg-[#D97706]/10 border-[#D97706]/20" },
    "BUDGET_ALERT": { label: "System Alert", color: "text-[#DC2626] bg-[#DC2626]/10 border-[#DC2626]/20" },
  };

  const config = configs[action] || { label: action, color: "text-slate-400 bg-slate-100 border-slate-200" };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider border ${config.color}`}>
      {config.label}
    </span>
  );
}

function AuditLogsPage() {
  return (
    <div className="space-y-8">
      <PageHeader 
        title="Audit & Compliance Logs" 
        subtitle="Track configuration changes, user activities, and automated system alerts for regulatory compliance"
        actions={
          <button className="btn-secondary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider">
            <Download className="w-3.5 h-3.5" /> Export Audit Pack
          </button>
        }
      />

      <div className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between">
          <div className="flex gap-4">
            <div className="relative w-64">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search logs..." 
                className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded text-[11px] focus:outline-none focus:ring-1 focus:ring-slate-300"
              />
            </div>
            <button className="btn-secondary flex items-center gap-2 h-8 text-[10px] font-bold uppercase tracking-wider px-3">
              <Calendar className="w-3 h-3" /> May 01 - May 06
            </button>
          </div>
          <button className="btn-secondary flex items-center gap-2 h-8 text-[10px] font-bold uppercase tracking-wider px-3">
            <Filter className="w-3 h-3" /> Filter Actions
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse table-zebra">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-bold text-slate-500 uppercase tracking-[0.15em] border-b border-slate-200">
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4">Security Principal</th>
                <th className="px-6 py-4">Action Event</th>
                <th className="px-6 py-4">Event Detail</th>
                <th className="px-6 py-4">Origin IP</th>
                <th className="px-6 py-4 text-right">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4 font-mono text-[10px] text-slate-500">{log.timestamp}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-slate-100 flex items-center justify-center text-slate-400">
                        <User className="w-3 h-3" />
                      </div>
                      <span className="text-[11px] font-bold text-slate-700">{log.user}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <ActionBadge action={log.action} />
                  </td>
                  <td className="px-6 py-4 text-[11px] text-slate-600 font-medium">{log.detail}</td>
                  <td className="px-6 py-4 font-mono text-[10px] text-slate-400">{log.ip}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-300 hover:text-primary transition-colors">
                      <Terminal className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200 text-center">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2">
            <Info className="w-3.5 h-3.5" /> Showing immutable audit records stored in encrypted ledger
          </div>
        </div>
      </div>

      <div className="p-6 bg-warning/5 border border-warning/10 rounded-md">
        <div className="flex gap-4">
          <div className="p-2 bg-warning/10 rounded-md shrink-0">
            <History className="w-5 h-5 text-warning" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800 mb-1">Retention Policy Applied</h4>
            <p className="text-xs text-slate-500 leading-relaxed max-w-2xl">
              Audit logs are retained for 365 days by default for ESG compliance requirements. Configuration changes and access events are cryptographically signed and stored in our secure logging infrastructure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
