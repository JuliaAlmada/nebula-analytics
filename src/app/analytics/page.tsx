import { Topbar } from "@/components/topbar";
import { StatCard } from "@/components/stat-card";
import { Panel } from "@/components/panel";
import { RevenueChart, ChannelChart, TrafficDonut } from "@/components/charts";
import { kpis } from "@/lib/data";

const funnel = [
  { step: "Visitantes", value: 48200, pct: 100 },
  { step: "Cadastros", value: 9640, pct: 20 },
  { step: "Ativados", value: 5210, pct: 10.8 },
  { step: "Pagantes", value: 2264, pct: 4.7 },
];

export default function AnalyticsPage() {
  return (
    <>
      <Topbar title="Analytics" subtitle="Métricas de produto e aquisição" />

      <main className="flex-1 space-y-6 p-5 lg:p-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map((kpi, i) => (
            <StatCard key={kpi.label} kpi={kpi} index={i} />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Panel title="Crescimento de receita" className="lg:col-span-2">
            <RevenueChart />
          </Panel>
          <Panel title="Funil de conversão">
            <ul className="space-y-3">
              {funnel.map((f) => (
                <li key={f.step}>
                  <div className="mb-1.5 flex items-baseline justify-between text-sm">
                    <span className="text-muted">{f.step}</span>
                    <span className="font-medium tabular-nums">
                      {f.value.toLocaleString("pt-BR")}
                      <span className="ml-1.5 text-xs text-faint">{f.pct}%</span>
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-elevated">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-accent to-cyan"
                      style={{ width: `${f.pct}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Panel title="Sessões por canal" className="lg:col-span-2">
            <ChannelChart />
          </Panel>
          <Panel title="Fontes de tráfego">
            <TrafficDonut />
          </Panel>
        </div>
      </main>
    </>
  );
}
