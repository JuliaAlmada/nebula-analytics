# 🌌 Nebula Analytics

Dashboard de analytics para produtos **SaaS** — receita, conversão, churn e base de clientes em uma interface dark premium, responsiva e construída com as tecnologias mais atuais do ecossistema React.

![Next.js](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-149ECA?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38BDF8?logo=tailwindcss)
![Recharts](https://img.shields.io/badge/Recharts-3-FF6B81)

---

## ✨ Destaques

- **Design system próprio** em CSS-first (Tailwind v4 `@theme`) — paleta, tipografia e raios de borda centralizados em tokens.
- **Visão geral** com KPIs animados + _sparklines_, gráfico de receita vs. meta, donut de fontes de tráfego, barras de canais e feed de atividade.
- **Página de Clientes** com tabela rica: busca em tempo real, filtros por status, _health score_ visual e avatares gerados.
- **Analytics** com funil de conversão e séries históricas.
- **100% responsivo** — sidebar colapsável, tabelas com scroll horizontal, layout fluido de mobile a desktop.
- **Dark mode premium** com gradientes de fundo, _glassmorphism_ sutil e micro-animações.

## 🧱 Stack

| Camada       | Tecnologia                          |
| ------------ | ----------------------------------- |
| Framework    | Next.js 16 (App Router)             |
| UI           | React 19 + TypeScript               |
| Estilo       | Tailwind CSS v4 (design tokens)     |
| Gráficos     | Recharts 3                          |
| Ícones       | lucide-react                        |

## 🚀 Rodando localmente

```bash
npm install
npm run dev
# abra http://localhost:3000
```

Build de produção:

```bash
npm run build && npm start
```

## 🗂️ Estrutura

```
src/
├── app/
│   ├── layout.tsx          # shell (sidebar + área de conteúdo)
│   ├── page.tsx            # Visão geral
│   ├── analytics/          # métricas de produto e funil
│   ├── customers/          # tabela interativa de clientes
│   ├── billing/            # placeholder do roadmap
│   └── settings/           # placeholder do roadmap
├── components/
│   ├── sidebar.tsx         # navegação ativa via usePathname
│   ├── topbar.tsx          # busca, seletor de período, perfil
│   ├── stat-card.tsx       # KPI com sparkline e tendência
│   ├── charts.tsx          # Recharts (área, barras, donut, sparkline)
│   └── panel.tsx           # card e badge reutilizáveis
└── lib/
    └── data.ts             # camada de dados mock (tipada)
```

Toda a interface consome `src/lib/data.ts` — trocar os mocks por uma API real (REST, tRPC, Supabase) é direto, pois os tipos já estão definidos.

## 📌 Roadmap

- [ ] Integração com fonte de dados real
- [ ] Faturamento e gestão de assinaturas
- [ ] Autenticação e multi-tenant
- [ ] Exportação de relatórios (CSV/PDF)

---

Feito por **Juka** · parte do meu portfólio de projetos.
