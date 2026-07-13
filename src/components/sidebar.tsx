"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  LineChart,
  Users,
  CreditCard,
  Settings,
  Sparkles,
  LifeBuoy,
} from "lucide-react";

const nav = [
  { href: "/", label: "Visão geral", icon: LayoutDashboard },
  { href: "/analytics", label: "Analytics", icon: LineChart },
  { href: "/customers", label: "Clientes", icon: Users },
  { href: "/billing", label: "Faturamento", icon: CreditCard },
  { href: "/settings", label: "Configurações", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-line bg-surface/60 px-4 py-5 lg:flex">
      <Link href="/" className="mb-8 flex items-center gap-2.5 px-2">
        <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-accent to-cyan shadow-lg shadow-accent/25">
          <Sparkles className="size-5 text-white" />
        </span>
        <div className="leading-tight">
          <p className="font-semibold tracking-tight">Nebula</p>
          <p className="text-xs text-faint">Analytics</p>
        </div>
      </Link>

      <nav className="flex flex-1 flex-col gap-1">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                active
                  ? "bg-accent/15 text-foreground"
                  : "text-muted hover:bg-elevated hover:text-foreground"
              }`}
            >
              <Icon
                className={`size-[18px] transition-colors ${
                  active ? "text-accent-soft" : "text-faint group-hover:text-foreground"
                }`}
              />
              {label}
              {active && <span className="ml-auto size-1.5 rounded-full bg-accent" />}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto space-y-4">
        <div className="glass rounded-2xl p-4">
          <p className="text-sm font-medium">Plano Pro</p>
          <p className="mt-1 text-xs text-muted">Uso de 8.642 / 10.000 eventos</p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-elevated">
            <div className="h-full w-[86%] rounded-full bg-gradient-to-r from-accent to-cyan" />
          </div>
        </div>
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          <LifeBuoy className="size-[18px] text-faint" />
          Suporte
        </Link>
      </div>
    </aside>
  );
}
