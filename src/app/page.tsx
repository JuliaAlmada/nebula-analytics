import { Topbar } from "@/components/topbar";
import { StatCard } from "@/components/stat-card";
import { Panel, Badge } from "@/components/panel";
import { RevenueChart, ChannelChart, TrafficDonut } from "@/components/charts";
import { kpis, transactions, activity } from "@/lib/data";
import { ArrowUpRight, Download, UserPlus, CreditCard, LogOut } from "lucide-react";

const statusTone = {
  Pago: "success",
  Pendente: "warning",
  Estornado: "danger",
} as const;

const activityIcon = {
  signup: UserPlus,
  upgrade: ArrowUpRight,
  payment: CreditCard,
  churn: LogOut,
} as const;

export default function OverviewPage() {
  return (
    <>
      <Topbar title="Visão geral" subtitle="Bem-vindo de volta, Juka 👋" />

      <main className="flex-1 space-y-6 p-5 lg:p-8">
        {/* KPIs */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map((kpi, i) => (
            <StatCard key={kpi.label} kpi={kpi} index={i} />
          ))}
        </div>

        {/* Revenue + traffic */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Panel
            title="Receita vs. meta"
            className="lg:col-span-2"
            action={
              <button className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-xs text-muted transition-colors hover:text-foreground">
                <Download className="size-3.5" /> Exportar
              </button>
            }
          >
            <RevenueChart />
          </Panel>

          <Panel title="Fontes de tráfego">
            <TrafficDonut />
          </Panel>
        </div>

        {/* Channels + activity */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Panel title="Sessões por canal" className="lg:col-span-2">
            <ChannelChart />
          </Panel>

          <Panel title="Atividade recente">
            <ul className="space-y-4">
              {activity.map((a, i) => {
                const Icon = activityIcon[a.kind];
                return (
                  <li key={i} className="flex gap-3">
                    <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-elevated text-accent-soft">
                      <Icon className="size-4" />
                    </span>
                    <div className="min-w-0 text-sm">
                      <p className="leading-snug">
                        <span className="font-medium">{a.who}</span>{" "}
                        <span className="text-muted">{a.action}</span>
                      </p>
                      <p className="text-xs text-faint">{a.time}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Panel>
        </div>

        {/* Transactions */}
        <Panel
          title="Transações recentes"
          action={
            <a href="/billing" className="text-xs text-accent-soft hover:underline">
              Ver todas
            </a>
          }
        >
          <div className="-mx-2 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-faint">
                  <th className="px-2 pb-3 font-medium">Fatura</th>
                  <th className="px-2 pb-3 font-medium">Cliente</th>
                  <th className="px-2 pb-3 font-medium">Plano</th>
                  <th className="px-2 pb-3 font-medium">Valor</th>
                  <th className="px-2 pb-3 font-medium">Status</th>
                  <th className="px-2 pb-3 text-right font-medium">Data</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => (
                  <tr
                    key={t.id}
                    className="border-t border-line/70 transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="px-2 py-3 font-mono text-xs text-muted">{t.id}</td>
                    <td className="px-2 py-3">
                      <p className="font-medium">{t.customer}</p>
                      <p className="text-xs text-faint">{t.email}</p>
                    </td>
                    <td className="px-2 py-3">
                      <Badge tone={t.plan === "Enterprise" ? "accent" : "neutral"}>
                        {t.plan}
                      </Badge>
                    </td>
                    <td className="px-2 py-3 font-medium tabular-nums">{t.amount}</td>
                    <td className="px-2 py-3">
                      <Badge tone={statusTone[t.status]}>{t.status}</Badge>
                    </td>
                    <td className="px-2 py-3 text-right text-muted">{t.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </main>
    </>
  );
}
