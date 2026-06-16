import { useState } from "react";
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
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "shrink-0 bg-sidebar border-r border-sidebar-border flex flex-col transition-all duration-200",
        collapsed ? "w-14" : "w-60"
      )}
    >
      {/* Logo + toggle */}
      <div
        className={cn(
          "flex items-center border-b border-sidebar-border cursor-pointer select-none",
          collapsed ? "px-3 py-4 justify-center" : "px-5 py-5 gap-2.5 justify-between"
        )}
        onClick={() => setCollapsed((c) => !c)}
        title={collapsed ? "Buka sidebar" : "Tutup sidebar"}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <Map className="w-4 h-4 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div>
              <p className="text-sidebar-foreground font-semibold text-sm leading-tight" style={{ fontFamily: "Space Grotesk, sans-serif" }}>PetaOrg</p>
              <p className="text-muted-foreground text-xs">Sistem Pemetaan</p>
            </div>
          )}
        </div>
        {!collapsed && (
          <ChevronRight className="w-4 h-4 text-muted-foreground rotate-180 shrink-0" />
        )}
      </div>

      {/* Nav */}
      <nav className={cn("flex-1 py-4 space-y-0.5", collapsed ? "px-1.5" : "px-3")}>
        {!collapsed && (
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2">Navigasi</p>
        )}
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = href === "/" ? location === "/" : location.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              data-testid={`nav-${label.toLowerCase()}`}
              title={collapsed ? label : undefined}
              className={cn(
                "flex items-center rounded-lg text-sm font-medium transition-all duration-150 group cursor-pointer",
                collapsed ? "w-10 h-10 justify-center mx-auto" : "gap-3 px-2 py-2",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {!collapsed && <span className="flex-1">{label}</span>}
              {!collapsed && isActive && <ChevronRight className="w-3 h-3 opacity-60" />}
            </Link>
          );
        })}
      </nav>

      {!collapsed && (
        <div className="px-4 py-4 border-t border-sidebar-border">
          <p className="text-xs text-muted-foreground text-center">v1.0.0 · Organisasi Indonesia</p>
        </div>
      )}
    </aside>
  );
}
