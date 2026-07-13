"use client";

import { Search, Bell, Calendar, ChevronDown } from "lucide-react";
import { useState } from "react";

const ranges = ["7 dias", "30 dias", "90 dias", "12 meses"];

export function Topbar({ title, subtitle }: { title: string; subtitle?: string }) {
  const [range, setRange] = useState("30 dias");

  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-line bg-bg/80 px-5 py-4 backdrop-blur-md lg:px-8">
      <div className="min-w-0">
        <h1 className="truncate text-lg font-semibold tracking-tight">{title}</h1>
        {subtitle && <p className="truncate text-sm text-muted">{subtitle}</p>}
      </div>

      <div className="ml-auto flex items-center gap-2.5">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-faint" />
          <input
            placeholder="Buscar…"
            className="w-44 rounded-xl border border-line bg-surface py-2 pl-9 pr-3 text-sm outline-none transition-colors placeholder:text-faint focus:border-accent/60 focus:w-56"
          />
        </div>

        <div className="hidden items-center rounded-xl border border-line bg-surface p-0.5 sm:flex">
          <Calendar className="ml-2 size-4 text-faint" />
          {ranges.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
                range === r ? "bg-elevated text-foreground" : "text-muted hover:text-foreground"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <button className="relative grid size-9 place-items-center rounded-xl border border-line bg-surface text-muted transition-colors hover:text-foreground">
          <Bell className="size-[18px]" />
          <span className="absolute right-2.5 top-2.5 size-1.5 rounded-full bg-danger ring-2 ring-bg" />
        </button>

        <button className="flex items-center gap-2 rounded-xl border border-line bg-surface py-1.5 pl-1.5 pr-2.5 transition-colors hover:bg-elevated">
          <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-pink to-accent text-xs font-semibold text-white">
            JA
          </span>
          <span className="hidden text-sm sm:block">Juka</span>
          <ChevronDown className="size-4 text-faint" />
        </button>
      </div>
    </header>
  );
}
