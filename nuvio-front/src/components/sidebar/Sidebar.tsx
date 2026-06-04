"use client";

import { LogoIntro } from "@/components/logo/logo";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";
import { PanelLeftClose } from "@/components/animate-ui/icons/panel-left-close";
import { PanelLeftOpen } from "@/components/animate-ui/icons/panel-left-open";
import { Layers } from "@/components/animate-ui/icons/layers";
import { ChartSpline } from "@/components/animate-ui/icons/chart-spline";
import { MessageSquareText } from "@/components/animate-ui/icons/message-square-text";
import { Plus } from "@/components/animate-ui/icons/plus";
import { UsersRound } from "@/components/animate-ui/icons/users-round";
import { LayoutDashboard } from "@/components/animate-ui/icons/layout-dashboard";
import { Settings } from "@/components/animate-ui/icons/settings";

const navItems = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    href: "/dashboard",
  },
  {
    icon: MessageSquareText,
    label: "Chamados",
    href: "/tickets",
  },
  {
    icon: Plus,
    label: "Novo Chamado",
    href: "/tickets/new",
  },
  {
    icon: Layers,
    label: "Base de Conhecimento",
    href: "/knowledge-base",
  },
  {
    icon: UsersRound,
    label: "Usuários",
    href: "/users",
  },
  {
    icon: ChartSpline,
    label: "Relatórios",
    href: "/reports",
  },
  {
    icon: Settings,
    label: "Configurações",
    href: "/settings",
  },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onMobileClose: () => void;
}

export function Sidebar({ collapsed, onToggle, onMobileClose }: SidebarProps) {
  return (
    <aside className="w-full bg-(--sidebar) border-r border-(--sidebar-border) flex flex-col h-full">

      {/* LOGO */}
      <div className={`flex items-center gap-3 transition-all duration-300 ${collapsed ? "p-4 mb-10 mt-5 justify-center" : "p-10 justify-center"}`}>
      <LogoIntro collapsed={collapsed ? "20px" : "10px"} />
      </div>

      {/* NAV */}
      <nav className="flex-1 px-2">
        <div className="flex flex-col gap-1">
          {navItems.map(({ icon: Icon, label, href }) => (
            <AnimateIcon key={label} animateOnHover>
              <a
                href={href}
                title={collapsed ? label : undefined}
                onClick={onMobileClose}
                className={`
                  flex items-center gap-3 p-3
                  text-(--sidebar-foreground)
                  hover:bg-(--hoverbg) hover:text-(--hovertxt)
                  rounded-lg transition-all duration-200
                  ${collapsed ? "justify-center" : ""}
                `}
              >
                <Icon className="shrink-0 w-5 h-5" />
                {!collapsed && (
                  <span className="truncate">{label}</span>
                )}
              </a>
            </AnimateIcon>
          ))}
        </div>
      </nav>

      {/* FOOTER */}
      <div className={`p-4 border-t border-white/10 flex items-center transition-all duration-300 ${collapsed ? "justify-center" : "justify-between"}`}>
        {!collapsed && (
          <p className="text-xs text-zinc-500 italic truncate">Em desenvolvimento</p>
        )}
        <AnimateIcon animateOnHover>
          <button
            onClick={onToggle}
            className="p-2 rounded-full cursor-pointer transition-all duration-300 ease-in-out hover:bg-(--hoverbg) active:scale-95 hidden md:block"
            title={collapsed ? "Expandir menu" : "Recolher menu"}
          >
            {collapsed ? (
              <PanelLeftOpen className="w-5 h-5" />
            ) : (
              <PanelLeftClose className="w-5 h-5" />
            )}
          </button>
        </AnimateIcon>
      </div>
    </aside>
  );
}