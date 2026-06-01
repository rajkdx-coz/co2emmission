import { Link, useLocation } from "@tanstack/react-router";
import { Building2, Globe, MapPin, Truck } from "lucide-react";

const links = [
  { to: "/carriers", detailPrefix: "/carrier", label: "Carriers", icon: Truck },
  { to: "/companies", detailPrefix: "/company", label: "Companies", icon: Building2 },
  { to: "/countries", detailPrefix: "/country", label: "Countries", icon: Globe },
  { to: "/locations", detailPrefix: "/location", label: "Locations", icon: MapPin },
] as const;

export function MasterDataNav() {
  const { pathname } = useLocation();

  return (
    <nav className="flex flex-wrap gap-2 mb-6">
      {links.map(({ to, detailPrefix, label, icon: Icon }) => {
        const active =
          pathname === to ||
          pathname.startsWith(`${detailPrefix}/`);
        return (
          <Link
            key={to}
            to={to}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-[11px] font-bold uppercase tracking-wider border transition-all ${
              active
                ? "bg-primary text-white border-primary shadow-sm"
                : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
