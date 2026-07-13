// Mock analytics data for Nebula Analytics.
// In a real app this would come from an API / database.

export type Trend = "up" | "down";

export interface Kpi {
  label: string;
  value: string;
  delta: number; // percentage change vs previous period
  trend: Trend;
  spark: number[]; // mini sparkline series
  accent: "accent" | "cyan" | "success" | "warning";
}

export const kpis: Kpi[] = [
  {
    label: "Receita total",
    value: "R$ 482.910",
    delta: 12.5,
    trend: "up",
    accent: "accent",
    spark: [22, 28, 25, 33, 31, 40, 38, 47, 52, 49, 58, 64],
  },
  {
    label: "Assinantes ativos",
    value: "8.642",
    delta: 8.2,
    trend: "up",
    accent: "cyan",
    spark: [40, 41, 44, 43, 48, 52, 51, 55, 60, 63, 67, 72],
  },
  {
    label: "Taxa de conversão",
    value: "4,7%",
    delta: 1.8,
    trend: "up",
    accent: "success",
    spark: [12, 14, 13, 17, 16, 18, 22, 21, 24, 23, 27, 29],
  },
  {
    label: "Churn mensal",
    value: "1,9%",
    delta: -0.6,
    trend: "down",
    accent: "warning",
    spark: [30, 28, 29, 26, 27, 24, 25, 22, 23, 21, 20, 19],
  },
];

export interface RevenuePoint {
  month: string;
  receita: number;
  meta: number;
}

export const revenueSeries: RevenuePoint[] = [
  { month: "Jan", receita: 28000, meta: 30000 },
  { month: "Fev", receita: 32000, meta: 31000 },
  { month: "Mar", receita: 30500, meta: 33000 },
  { month: "Abr", receita: 39000, meta: 35000 },
  { month: "Mai", receita: 42000, meta: 38000 },
  { month: "Jun", receita: 47500, meta: 41000 },
  { month: "Jul", receita: 45000, meta: 44000 },
  { month: "Ago", receita: 53000, meta: 47000 },
  { month: "Set", receita: 58500, meta: 50000 },
  { month: "Out", receita: 55000, meta: 53000 },
  { month: "Nov", receita: 64000, meta: 57000 },
  { month: "Dez", receita: 72000, meta: 62000 },
];

export interface ChannelPoint {
  day: string;
  organico: number;
  pago: number;
  social: number;
}

export const channelSeries: ChannelPoint[] = [
  { day: "Seg", organico: 1200, pago: 800, social: 540 },
  { day: "Ter", organico: 1400, pago: 720, social: 610 },
  { day: "Qua", organico: 1100, pago: 950, social: 480 },
  { day: "Qui", organico: 1650, pago: 880, social: 720 },
  { day: "Sex", organico: 1900, pago: 1100, social: 860 },
  { day: "Sáb", organico: 1500, pago: 640, social: 980 },
  { day: "Dom", organico: 1300, pago: 520, social: 900 },
];

export interface TrafficSlice {
  name: string;
  value: number;
  color: string;
}

export const trafficSources: TrafficSlice[] = [
  { name: "Busca orgânica", value: 42, color: "var(--color-accent)" },
  { name: "Direto", value: 24, color: "var(--color-cyan)" },
  { name: "Social", value: 19, color: "var(--color-pink)" },
  { name: "Referência", value: 15, color: "var(--color-success)" },
];

export interface Transaction {
  id: string;
  customer: string;
  email: string;
  plan: "Starter" | "Pro" | "Enterprise";
  amount: string;
  status: "Pago" | "Pendente" | "Estornado";
  date: string;
}

export const transactions: Transaction[] = [
  { id: "INV-2041", customer: "Marina Costa", email: "marina@orbita.io", plan: "Enterprise", amount: "R$ 4.990", status: "Pago", date: "18 Jun" },
  { id: "INV-2040", customer: "Lucas Ferreira", email: "lucas@brightlab.co", plan: "Pro", amount: "R$ 990", status: "Pago", date: "18 Jun" },
  { id: "INV-2039", customer: "Aisha Khan", email: "aisha@nimbus.dev", plan: "Pro", amount: "R$ 990", status: "Pendente", date: "17 Jun" },
  { id: "INV-2038", customer: "Diego Ramos", email: "diego@flow.app", plan: "Starter", amount: "R$ 290", status: "Pago", date: "17 Jun" },
  { id: "INV-2037", customer: "Sofia Almeida", email: "sofia@kuma.io", plan: "Enterprise", amount: "R$ 4.990", status: "Pago", date: "16 Jun" },
  { id: "INV-2036", customer: "Noah Williams", email: "noah@vela.studio", plan: "Pro", amount: "R$ 990", status: "Estornado", date: "16 Jun" },
  { id: "INV-2035", customer: "Camila Souza", email: "camila@drift.co", plan: "Starter", amount: "R$ 290", status: "Pago", date: "15 Jun" },
];

export interface Customer {
  name: string;
  email: string;
  plan: "Starter" | "Pro" | "Enterprise";
  mrr: string;
  status: "Ativo" | "Trial" | "Inativo";
  lastSeen: string;
  health: number; // 0-100
}

export const customers: Customer[] = [
  { name: "Marina Costa", email: "marina@orbita.io", plan: "Enterprise", mrr: "R$ 4.990", status: "Ativo", lastSeen: "há 2h", health: 94 },
  { name: "Lucas Ferreira", email: "lucas@brightlab.co", plan: "Pro", mrr: "R$ 990", status: "Ativo", lastSeen: "há 5h", health: 81 },
  { name: "Aisha Khan", email: "aisha@nimbus.dev", plan: "Pro", mrr: "R$ 990", status: "Trial", lastSeen: "há 1d", health: 67 },
  { name: "Diego Ramos", email: "diego@flow.app", plan: "Starter", mrr: "R$ 290", status: "Ativo", lastSeen: "há 3h", health: 72 },
  { name: "Sofia Almeida", email: "sofia@kuma.io", plan: "Enterprise", mrr: "R$ 4.990", status: "Ativo", lastSeen: "há 30min", health: 98 },
  { name: "Noah Williams", email: "noah@vela.studio", plan: "Pro", mrr: "R$ 990", status: "Inativo", lastSeen: "há 12d", health: 28 },
  { name: "Camila Souza", email: "camila@drift.co", plan: "Starter", mrr: "R$ 290", status: "Ativo", lastSeen: "há 1h", health: 76 },
  { name: "Ravi Patel", email: "ravi@stacked.io", plan: "Pro", mrr: "R$ 990", status: "Trial", lastSeen: "há 6h", health: 58 },
  { name: "Elena Petrova", email: "elena@northwind.eu", plan: "Enterprise", mrr: "R$ 4.990", status: "Ativo", lastSeen: "há 4h", health: 89 },
  { name: "João Mendes", email: "joao@pixel.com.br", plan: "Starter", mrr: "R$ 290", status: "Inativo", lastSeen: "há 20d", health: 19 },
];

export interface ActivityItem {
  who: string;
  action: string;
  time: string;
  kind: "signup" | "upgrade" | "payment" | "churn";
}

export const activity: ActivityItem[] = [
  { who: "Sofia Almeida", action: "fez upgrade para Enterprise", time: "há 30min", kind: "upgrade" },
  { who: "Ravi Patel", action: "iniciou um trial do plano Pro", time: "há 6h", kind: "signup" },
  { who: "Marina Costa", action: "pagou a fatura INV-2041", time: "há 2h", kind: "payment" },
  { who: "Noah Williams", action: "cancelou a assinatura", time: "há 12d", kind: "churn" },
  { who: "Diego Ramos", action: "renovou o plano Starter", time: "há 3h", kind: "payment" },
];
