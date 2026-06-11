import { Link, useLocation } from "wouter";
import { Map, Building2, Users, CalendarDays, LayoutDashboard, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/sppg", label: "SPPG", icon: Building2 },
  { href: "/kdmp", label: "KDMP", icon: Users },
  { href: "/kegiatan", label: "Kegiatan", icon: CalendarDays },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-60 shrink-0 bg-sidebar border-r border-sidebar-border flex flex-col">
      <div className="px-5 py-5 border-b border-sidebar-border">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <Map className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <p className="text-sidebar-foreground font-semibold text-sm leading-tight" style={{ fontFamily: "Space Grotesk, sans-serif" }}>PetaOrg</p>
            <p className="text-muted-foreground text-xs">Sistem Pemetaan</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2">Navigasi</p>
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = href === "/" ? location === "/" : location.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              data-testid={`nav-${label.toLowerCase()}`}
              className={cn(
                "flex items-center gap-3 px-2 py-2 rounded-lg text-sm font-medium transition-all duration-150 group cursor-pointer",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="flex-1">{label}</span>
              {isActive && <ChevronRight className="w-3 h-3 opacity-60" />}
            </Link>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t border-sidebar-border">
        <p className="text-xs text-muted-foreground text-center">v1.0.0 · Organisasi Indonesia</p>
      </div>
    </aside>
  );
}
