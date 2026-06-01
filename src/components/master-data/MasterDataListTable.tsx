import { Link } from "@tanstack/react-router";
import { ExternalLink, RefreshCw } from "lucide-react";

export type MasterDataListRow = {
  id: number;
  label: string;
  subtitle?: string;
};

type MasterDataListTableProps = {
  detailRoute: "/carrier/$id" | "/company/$id" | "/country/$id" | "/location/$id";
  rows: MasterDataListRow[];
  emptyMessage: string;
  loading?: boolean;
};

export function MasterDataListTable({
  detailRoute,
  rows,
  emptyMessage,
  loading = false,
}: MasterDataListTableProps) {
  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <RefreshCw className="w-8 h-8 animate-spin text-slate-300" />
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <p className="text-sm text-slate-400 py-8 text-center">{emptyMessage}</p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-slate-50 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-200">
            <th className="px-4 py-3">ID</th>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row) => (
            <tr key={row.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-mono text-[11px] font-bold text-primary">
                {row.id}
              </td>
              <td className="px-4 py-3">
                <div className="text-sm text-slate-700">{row.label}</div>
                {row.subtitle && (
                  <div className="text-[10px] text-slate-400">{row.subtitle}</div>
                )}
              </td>
              <td className="px-4 py-3 text-right">
                <Link
                  to={detailRoute}
                  params={{ id: String(row.id) }}
                  className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-primary hover:underline"
                >
                  View <ExternalLink className="w-3 h-3" />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
