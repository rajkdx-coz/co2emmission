import { createFileRoute } from "@tanstack/react-router";
import { 
  Users as UsersIcon, 
  UserPlus, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Mail, 
  Shield, 
  Building2,
  CheckCircle2,
  XCircle,
  ChevronRight
} from "lucide-react";
import { PageHeader } from "../../components/PageHeader";
import { StatCard } from "../../components/StatCard";
import { users, fmt } from "../../lib/mock-data";

export const Route = createFileRoute("/admin/users")({
  head: () => ({ meta: [{ title: "User Management · Carbon.IQ Admin" }] }),
  component: UserManagementPage,
});

function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
      status === 'Active' ? 'text-success bg-success/10 border-success/20' : 'text-slate-400 bg-slate-100 border-slate-200'
    }`}>
      {status === 'Active' ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
      {status}
    </span>
  );
}

import { useState } from "react";

function UserManagementPage() {
  const [showInvite, setShowInvite] = useState(false);

  return (
    <div className="space-y-8 relative">
      <PageHeader 
        title="User Management" 
        subtitle="Manage global access, roles, and workspace permissions for your organization"
        actions={
          <button 
            onClick={() => setShowInvite(true)}
            className="btn-primary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider shadow-lg shadow-primary/20"
          >
            <UserPlus className="w-3.5 h-3.5" /> Invite New User
          </button>
        }
      />

      {/* Stats and Table code ... (unchanged) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard label="Total Members" value={users.length} icon={<UsersIcon className="w-4 h-4" />} accent="primary" />
        <StatCard label="Active Sessions" value={Math.floor(users.length * 0.7)} accent="primary" icon={<CheckCircle2 className="w-4 h-4" />} />
        <StatCard label="Pending Invites" value="3" accent="warning" icon={<Mail className="w-4 h-4" />} />
      </div>

      <div className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
        {/* Table structure (keep same as original) */}
        <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between">
          <div className="relative w-80">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name, email, or role..." 
              className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded text-[11px] focus:outline-none focus:ring-1 focus:ring-slate-300"
            />
          </div>
          <div className="flex gap-2">
            <button className="btn-secondary flex items-center gap-2 h-8 text-[10px] font-bold uppercase tracking-wider px-3">
              <Filter className="w-3 h-3" /> Filter
            </button>
            <button className="btn-secondary flex items-center gap-2 h-8 text-[10px] font-bold uppercase tracking-wider px-3">
              Export CSV
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse table-zebra">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-bold text-slate-500 uppercase tracking-[0.15em] border-b border-slate-200">
                <th className="px-6 py-3 w-10"><input type="checkbox" className="rounded border-slate-300" /></th>
                <th className="px-6 py-3">Member</th>
                <th className="px-6 py-3">Role</th>
                <th className="px-6 py-3">Workspaces</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4"><input type="checkbox" className="rounded border-slate-300" /></td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600 uppercase">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="text-[11px] font-bold text-slate-900">{user.name}</div>
                        <div className="text-[10px] text-slate-400 font-medium">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-slate-600 uppercase bg-slate-50 border border-slate-200 px-2 py-0.5 rounded">
                      <Shield className="w-3 h-3 opacity-60" /> {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase">
                      <Building2 className="w-3 h-3 opacity-40" /> {user.workspaces}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-slate-600">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive Modal */}
      {showInvite && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300" 
            onClick={() => setShowInvite(false)}
          />
          <div className="bg-white rounded-lg shadow-2xl border border-slate-200 w-full max-w-md relative z-10 animate-in zoom-in-95 duration-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Invite New Member</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Access Control Management</p>
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                <input 
                  type="email" 
                  placeholder="analyst@enterprise.com" 
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Access Role</label>
                <select className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-primary font-bold">
                  <option>Sustainability Analyst</option>
                  <option>Operations Manager</option>
                  <option>Compliance Officer</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Assigned Workspaces</label>
                <div className="p-3 border border-slate-200 rounded bg-slate-50 text-[10px] font-bold text-slate-400 uppercase">
                  Select Hubs...
                </div>
              </div>
            </div>
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex gap-3">
              <button 
                onClick={() => setShowInvite(false)}
                className="flex-1 py-2 bg-white border border-slate-200 rounded text-[10px] font-bold uppercase tracking-widest hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => setShowInvite(false)}
                className="flex-1 py-2 bg-primary text-white rounded text-[10px] font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-lg shadow-primary/20"
              >
                Send Invitation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
