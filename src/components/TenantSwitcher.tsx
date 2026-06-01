import { useState } from "react";
import { ChevronDown, Search, Building2, Check } from "lucide-react";
import { organizations } from "../lib/mock-data";

export function TenantSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(organizations[0]);
  const [query, setQuery] = useState("");

  const filtered = organizations.filter(org => 
    org.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-3 py-1.5 rounded hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-200"
      >
        <div className="w-8 h-8 rounded bg-slate-900 flex items-center justify-center text-white">
          <Building2 className="w-4 h-4" />
        </div>
        <div className="text-left hidden sm:block">
          <div className="text-xs font-bold text-slate-900 leading-none mb-1">{selected.name}</div>
          <div className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">{selected.region} Tenant</div>
        </div>
        <ChevronDown className="w-4 h-4 text-slate-400 ml-2" />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 mt-2 w-72 bg-white border border-slate-200 rounded-md shadow-xl z-40 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="p-3 border-b border-slate-100">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search organizations..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded text-[11px] focus:outline-none focus:ring-1 focus:ring-slate-300"
                />
              </div>
            </div>
            <div className="max-h-64 overflow-y-auto py-1">
              {filtered.map((org) => (
                <button
                  key={org.id}
                  onClick={() => {
                    setSelected(org);
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-slate-50 text-left transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded bg-slate-100 flex items-center justify-center text-slate-500 text-[10px] font-bold">
                      {org.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-slate-700">{org.name}</div>
                      <div className="text-[9px] text-slate-400 uppercase font-bold">{org.industry}</div>
                    </div>
                  </div>
                  {selected.id === org.id && <Check className="w-3.5 h-3.5 text-success" />}
                </button>
              ))}
            </div>
            <div className="p-3 bg-slate-50 border-t border-slate-100">
              <button className="w-full py-2 bg-white border border-slate-200 rounded text-[10px] font-bold text-slate-500 uppercase tracking-widest hover:bg-slate-100 transition-colors">
                Manage Organizations
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
