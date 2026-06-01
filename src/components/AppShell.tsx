import { Link, Outlet, useLocation } from "@tanstack/react-router";
import { 
  LayoutDashboard, 
  Truck, 
  Cloud, 
  Sparkles, 
  FileText, 
  Settings, 
  Bell,
  Search,
  ChevronDown,
  Leaf,
  Database,
  Users,
  Lock,
  History,
  LayoutGrid,
  BookOpen,
  RefreshCw,
  AlertTriangle,
  Activity,
  Globe,
  Building2,
  Plus,
  MapPin
} from "lucide-react";
import { useState } from "react";
import { TenantSwitcher } from "./TenantSwitcher";

const monitoringNav = [
  { to: "/", label: "Operations Dashboard", icon: LayoutDashboard },
  { to: "/sources", label: "Data Ingestion", icon: Database },
  { to: "/new-shipment", label: "Manual Entry", icon: Plus },
  { to: "/logistics", label: "Logistics Manifest", icon: Truck },
  { to: "/cloud", label: "Digital Infra", icon: Cloud },
  { to: "/tracking", label: "Event Transparency", icon: Activity },
];

const intelligenceNav = [
  { to: "/optimize", label: "Optimization Lab", icon: Sparkles },
  { to: "/reports", label: "ESG Compliance", icon: FileText },
];

const masterDataNav = [
  { to: "/carriers", label: "Carriers", icon: Truck },
  { to: "/companies", label: "Companies", icon: Building2 },
  { to: "/countries", label: "Countries", icon: Globe },
  { to: "/locations", label: "Locations", icon: MapPin },
];

const adminNav = [
  { to: "/admin/organization", label: "Organization", icon: Building2 },
  { to: "/admin/workspaces", label: "Customer & Unit Workspaces", icon: LayoutGrid },
  { to: "/admin/users", label: "User Management", icon: Users },
  { to: "/admin/roles", label: "Roles & Permissions", icon: Lock },
  { to: "/admin/audit", label: "Audit Logs", icon: History },
];

const docNav = [
  { to: "/manual", label: "User Manual", icon: BookOpen },
  { to: "/settings", label: "System Config", icon: Settings },
];

export function AppShell() {
  const { pathname } = useLocation();
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'error'>('error');

  // Simulate global sync state management
  useState(() => {
    const handleReSync = () => {
      setSyncStatus('syncing');
      setTimeout(() => setSyncStatus('idle'), 2000);
    };
    window.addEventListener('ciq-re-sync', handleReSync);
    return () => window.removeEventListener('ciq-re-sync', handleReSync);
  });

  return (
    <div className="min-h-screen flex text-foreground antialiased font-sans bg-[#F8FAFC]">
      {/* Sidebar - Industrial Carbon.IQ Slate */}
      <aside className="w-64 bg-[#1E293B] text-[#F8FAFC] flex flex-col shrink-0 sticky top-0 h-screen z-20 shadow-xl">
        <div className="h-16 flex items-center px-6 border-b border-slate-700 bg-slate-900/40">
          <div className="w-8 h-8 bg-success rounded flex items-center justify-center mr-3 shadow-lg shadow-success/20">
            <Leaf className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold tracking-tight text-lg uppercase tracking-wider">Carbon.IQ</span>
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-hidden py-6 sidebar-scroll">
          <div className="px-6 mb-4 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
            Operational Monitoring
          </div>
          <nav className="space-y-1 px-3">
            {monitoringNav.map(({ to, label, icon: Icon }) => {
              const active = pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-all ${
                    active 
                      ? "bg-slate-700 text-white font-semibold border-l-4 border-success" 
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? "text-success" : "opacity-60"}`} />
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="px-6 mt-8 mb-4 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
            Intelligence & ESG
          </div>
          <nav className="space-y-1 px-3">
            {intelligenceNav.map(({ to, label, icon: Icon }) => {
              const active = pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-all ${
                    active 
                      ? "bg-slate-700 text-white font-semibold border-l-4 border-success" 
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? "text-success" : "opacity-60"}`} />
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="px-6 mt-8 mb-4 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
            Master Data
          </div>
          <nav className="space-y-1 px-3">
            {masterDataNav.map(({ to, label, icon: Icon }) => {
              const detailPrefixes: Record<string, string> = {
                "/carriers": "/carrier",
                "/companies": "/company",
                "/countries": "/country",
                "/locations": "/location",
              };
              const detailPrefix = detailPrefixes[to] ?? to;
              const active =
                pathname === to || pathname.startsWith(`${detailPrefix}/`);
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-all ${
                    active
                      ? "bg-slate-700 text-white font-semibold border-l-4 border-success"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? "text-success" : "opacity-60"}`} />
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="px-6 mt-8 mb-4 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
            Administration
          </div>
          <nav className="space-y-1 px-3">
            {adminNav.map(({ to, label, icon: Icon }) => {
              const active = pathname.startsWith(to);
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-all ${
                    active 
                      ? "bg-slate-700 text-white font-semibold border-l-4 border-success" 
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? "text-success" : "opacity-60"}`} />
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="px-6 mt-8 mb-4 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
            Documentation
          </div>
          <nav className="space-y-1 px-3">
            {docNav.map(({ to, label, icon: Icon }) => {
              const active = pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-all ${
                    active 
                      ? "bg-slate-700 text-white font-semibold border-l-4 border-success" 
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? "text-success" : "opacity-60"}`} />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-700 bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-slate-700 border border-slate-600 flex items-center justify-center text-[10px] font-bold text-slate-300">CN</div>
            <div className="min-w-0">
              <div className="text-xs font-bold truncate">Cozentus Admin</div>
              <div className="text-[9px] text-slate-400 truncate uppercase tracking-wider font-bold">Global Operator</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar - Operational Status */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 sticky top-0 z-20 shadow-sm">
          <div className="flex items-center gap-8">
            <TenantSwitcher />
            <div className="h-8 w-px bg-slate-200 hidden md:block" />
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${syncStatus === 'error' ? 'bg-destructive animate-pulse' : 'bg-success'}`} />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                TMS Sync: {syncStatus === 'error' ? 'Sync Failure' : 'Synchronized'}
                {syncStatus === 'error' && <AlertTriangle className="w-3 h-3 text-destructive" />}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={() => setSyncStatus(s => s === 'idle' ? 'syncing' : s === 'syncing' ? 'error' : 'idle')}
              className="text-slate-400 hover:text-success transition-colors flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
              Re-Sync
            </button>
            
            <button className="relative text-slate-400 hover:text-slate-600">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-white text-[9px] rounded-full flex items-center justify-center font-bold border-2 border-white">4</span>
            </button>
            <div className="h-8 w-px bg-slate-200" />
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="text-right hidden sm:block">
                <div className="text-[11px] font-bold text-slate-900">Cozentus Global</div>
                <div className="text-[9px] text-slate-500 uppercase tracking-tighter font-bold">Carbon.IQ v2.5</div>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </div>
          </div>
        </header>

        {/* Content Workspace */}
        <main className="flex-1 bg-[#F8FAFC] p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
