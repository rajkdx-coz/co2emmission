import { ArrowDown, ArrowUp } from "lucide-react";
import { type ReactNode } from "react";

export function StatCard({
  label, value, unit, delta, icon, accent = "primary",
}: {
  label: string;
  value: string | number;
  unit?: string;
  delta?: number;
  icon?: ReactNode;
  accent?: "primary" | "accent" | "warning" | "destructive";
}) {
  const accentBorder = {
    primary: "border-l-[#1E293B]",
    accent: "border-l-[#2563EB]",
    warning: "border-l-[#D97706]",
    destructive: "border-l-[#DC2626]",
  } as const;

  return (
    <div className={`bg-white border border-slate-200 border-l-4 ${accentBorder[accent]} p-4 flex items-center gap-4`}>
      <div className="p-2 bg-slate-50 text-slate-500 rounded border border-slate-100 shrink-0">
        {icon}
      </div>
      <div className="min-w-0">
        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-widest leading-none mb-1.5">{label}</div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-slate-900 leading-none">{value}</span>
          {unit && <span className="text-xs font-medium text-slate-400">{unit}</span>}
          {delta !== undefined && (
            <span className={`flex items-center text-[11px] font-bold ml-1 ${delta < 0 ? "text-success" : "text-destructive"}`}>
              {delta < 0 ? <ArrowDown className="w-3 h-3" /> : <ArrowUp className="w-3 h-3" />}
              {Math.abs(delta)}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
