"use client";

import { useMemo, useState } from "react";
import { Topbar } from "@/components/topbar";
import { Panel, Badge } from "@/components/panel";
import { customers, type Customer } from "@/lib/data";
import { Search } from "lucide-react";

const statusTone = { Ativo: "success", Trial: "accent", Inativo: "danger" } as const;
const filters = ["Todos", "Ativo", "Trial", "Inativo"] as const;

function HealthBar({ value }: { value: number }) {
  const color =
    value >= 70 ? "var(--color-success)" : value >= 45 ? "var(--color-warning)" : "var(--color-danger)";
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-elevated">
        <div className="h-full rounded-full" style={{ width: `${value}%`, background: color }} />
      </div>
      <span className="text-xs tabular-nums text-muted">{value}</span>
    </div>
  );
}

export default function CustomersPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("Todos");

  const rows = useMemo(() => {
    return customers.filter((c: Customer) => {
      const matchesQuery =
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.email.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = filter === "Todos" || c.status === filter;
      return matchesQuery && matchesFilter;
    });
  }, [query, filter]);

  return (
    <>
      <Topbar title="Clientes" subtitle={`${customers.length} contas no total`} />

      <main className="flex-1 space-y-6 p-5 lg:p-8">
        <Panel
          title="Base de clientes"
          action={
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-faint" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar cliente…"
                  className="w-40 rounded-lg border border-line bg-surface py-1.5 pl-8 pr-3 text-sm outline-none placeholder:text-faint focus:border-accent/60 sm:w-52"
                />
              </div>
              <div className="hidden items-center rounded-lg border border-line bg-surface p-0.5 sm:flex">
                {filters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`rounded-md px-2.5 py-1 text-xs transition-colors ${
                      filter === f ? "bg-elevated text-foreground" : "text-muted hover:text-foreground"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          }
        >
          <div className="-mx-2 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-faint">
                  <th className="px-2 pb-3 font-medium">Cliente</th>
                  <th className="px-2 pb-3 font-medium">Plano</th>
                  <th className="px-2 pb-3 font-medium">MRR</th>
                  <th className="px-2 pb-3 font-medium">Status</th>
                  <th className="px-2 pb-3 font-medium">Saúde</th>
                  <th className="px-2 pb-3 text-right font-medium">Visto</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((c) => (
                  <tr
                    key={c.email}
                    className="border-t border-line/70 transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="px-2 py-3">
                      <div className="flex items-center gap-3">
                        <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-accent/70 to-cyan/70 text-xs font-semibold text-white">
                          {c.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                        </span>
                        <div>
                          <p className="font-medium">{c.name}</p>
                          <p className="text-xs text-faint">{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-2 py-3">
                      <Badge tone={c.plan === "Enterprise" ? "accent" : "neutral"}>{c.plan}</Badge>
                    </td>
                    <td className="px-2 py-3 font-medium tabular-nums">{c.mrr}</td>
                    <td className="px-2 py-3">
                      <Badge tone={statusTone[c.status]}>{c.status}</Badge>
                    </td>
                    <td className="px-2 py-3">
                      <HealthBar value={c.health} />
                    </td>
                    <td className="px-2 py-3 text-right text-muted">{c.lastSeen}</td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-2 py-10 text-center text-muted">
                      Nenhum cliente encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Panel>
      </main>
    </>
  );
}
