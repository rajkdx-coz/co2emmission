import { createFileRoute } from "@tanstack/react-router";
import { Lock, ShieldCheck, ShieldAlert, Shield, Check, X, MoreVertical } from "lucide-react";
import { PageHeader } from "../../components/PageHeader";

export const Route = createFileRoute("/admin/roles")({
  head: () => ({ meta: [{ title: "Roles & Permissions · Carbon.IQ Admin" }] }),
  component: RolesPermissionsPage,
});

const permissions = [
  { id: "p1", name: "Telemetry View", desc: "View real-time carbon data" },
  { id: "p2", name: "Compliance Export", desc: "Generate and download ESG reports" },
  { id: "p3", name: "Optimization Apply", desc: "Apply AI optimization strategies" },
  { id: "p4", name: "Budget Modify", desc: "Adjust carbon budget thresholds" },
  { id: "p5", name: "User Management", desc: "Invite/Remove users and assign roles" },
];

const roles = [
  { id: "r1", name: "Admin", icon: ShieldCheck, perms: ["p1", "p2", "p3", "p4", "p5"] },
  { id: "r2", name: "Analyst", icon: Shield, perms: ["p1", "p2", "p3"] },
  { id: "r3", name: "Operator", icon: ShieldAlert, perms: ["p1", "p3"] },
];

function RolesPermissionsPage() {
  return (
    <div className="space-y-8">
      <PageHeader 
        title="Roles & Permissions" 
        subtitle="Define granular access control across operational and administrative modules"
      />

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Role Cards */}
        {roles.map((role) => (
          <div key={role.id} className="bg-white border border-slate-200 rounded-md p-6 shadow-sm hover:border-primary/30 transition-all cursor-pointer group">
            <div className="flex items-center justify-between mb-6">
              <div className="w-10 h-10 rounded bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
                <role.icon className="w-5 h-5" />
              </div>
              <MoreVertical className="w-4 h-4 text-slate-300" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 mb-1">{role.name}</h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{role.perms.length} Permissions Active</p>
          </div>
        ))}
        <button className="bg-slate-50 border border-slate-200 border-dashed rounded-md p-6 flex flex-col items-center justify-center text-slate-400 hover:bg-slate-100 transition-all gap-2">
          <div className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center">
            <Lock className="w-4 h-4" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest">Create New Role</span>
        </button>
      </div>

      {/* Permission Matrix */}
      <div className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50/50">
          <h3 className="text-sm font-bold text-slate-700">RBAC Permission Matrix</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-bold text-slate-500 uppercase tracking-[0.15em] border-b border-slate-200">
                <th className="px-6 py-4">Module Permission</th>
                {roles.map(r => (
                  <th key={r.id} className="px-6 py-4 text-center">{r.name}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {permissions.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="text-[11px] font-bold text-slate-900">{p.name}</div>
                    <div className="text-[10px] text-slate-400 font-medium">{p.desc}</div>
                  </td>
                  {roles.map(r => {
                    const hasPerm = r.perms.includes(p.id);
                    return (
                      <td key={r.id} className="px-6 py-4">
                        <div className="flex justify-center">
                          <button className={`w-8 h-8 rounded flex items-center justify-center transition-all ${
                            hasPerm ? 'bg-success/10 text-success border border-success/20' : 'bg-slate-50 text-slate-200 border border-slate-100'
                          }`}>
                            {hasPerm ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                          </button>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
