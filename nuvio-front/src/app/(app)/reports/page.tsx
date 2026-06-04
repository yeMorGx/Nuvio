"use client";

import {
  BarChart,
  PieChart,
  LineChart,
  ScatterChart,
  Gauge,
} from "@mui/x-charts";

const evolutionData = [12, 19, 15, 24, 18, 29, 34, 27, 38, 42, 35, 48];

export default function ReportsPage() {
  return (
    <div className="p-8 space-y-8">
      {/* HEADER */}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-semibold tracking-tight">
            Relatórios
          </h1>

          <p className="mt-2 text-[var(--muted-foreground)]">
            Acompanhe métricas e indicadores dos seus chamados.
          </p>
        </div>

        <select
          className="
            rounded-xl
            border
            border-[var(--border)]
            bg-[var(--card)]
            px-4
            py-2
          "
        >
          <option>Últimos 30 dias</option>
          <option>Últimos 90 dias</option>
          <option>Último ano</option>
        </select>
      </div>

      {/* KPIS */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        <KpiCard
          title="Total de Chamados"
          value="128"
          growth="+14%"
        />

        <KpiCard
          title="Em Aberto"
          value="14"
          growth="-8%"
        />

        <KpiCard
          title="Resolvidos"
          value="114"
          growth="+22%"
        />

        <KpiCard
          title="Tempo Médio"
          value="2h 14m"
          growth="-18%"
        />
      </div>

      {/* LINHA 1 */}

      <div className="grid grid-cols-12 gap-6">
        {/* EVOLUÇÃO */}

        <div className="col-span-12 xl:col-span-8 report-card">
          <Header
            title="Evolução dos Chamados"
            subtitle="Volume de chamados ao longo do período"
          />

          <LineChart
            height={350}
            xAxis={[
              {
                scaleType: "point",
                data: [
                  "Jan",
                  "Fev",
                  "Mar",
                  "Abr",
                  "Mai",
                  "Jun",
                  "Jul",
                  "Ago",
                  "Set",
                  "Out",
                  "Nov",
                  "Dez",
                ],
              },
            ]}
            series={[
              {
                data: evolutionData,
                area: true,
                color: "#0f6b2e",
                label: "Chamados",
              },
            ]}
          />
        </div>

        {/* GAUGE */}

        <div className="col-span-12 xl:col-span-4 report-card">
          <Header
            title="Taxa de Resolução"
            subtitle="Chamados resolvidos"
          />

          <div className="flex justify-center">
            <Gauge
              width={250}
              height={250}
              value={89}
            />
          </div>
        </div>
      </div>

      {/* LINHA 2 */}

      <div className="grid grid-cols-12 gap-6">
        {/* STATUS */}

        <div className="col-span-12 xl:col-span-4 report-card">
          <Header
            title="Status dos Chamados"
            subtitle="Distribuição atual"
          />

          <PieChart
            height={300}
            series={[
              {
                innerRadius: 70,
                outerRadius: 110,
                paddingAngle: 3,
                cornerRadius: 5,
                data: [
                  {
                    id: 0,
                    value: 114,
                    label: "Resolvidos",
                    color: "#0f6b2e",
                  },
                  {
                    id: 1,
                    value: 14,
                    label: "Abertos",
                    color: "#0ea5e9",
                  },
                  {
                    id: 2,
                    value: 8,
                    label: "Aguardando",
                    color: "#f59e0b",
                  },
                ],
              },
            ]}
          />
        </div>

        {/* PRIORIDADE */}

        <div className="col-span-12 xl:col-span-4 report-card">
          <Header
            title="Prioridade"
            subtitle="Chamados por prioridade"
          />

          <PieChart
            height={300}
            series={[
              {
                data: [
                  {
                    id: 0,
                    value: 18,
                    label: "Alta",
                    color: "#ef4444",
                  },
                  {
                    id: 1,
                    value: 62,
                    label: "Média",
                    color: "#f59e0b",
                  },
                  {
                    id: 2,
                    value: 48,
                    label: "Baixa",
                    color: "#22c55e",
                  },
                ],
              },
            ]}
          />
        </div>

        {/* TEMPO MÉDIO */}

        <div className="col-span-12 xl:col-span-4 report-card">
          <Header
            title="Tempo de Resolução"
            subtitle="Horas por chamado"
          />

          <ScatterChart
            height={300}
            series={[
              {
                data: [
                  { x: 1, y: 1.2 },
                  { x: 2, y: 3.4 },
                  { x: 3, y: 2.1 },
                  { x: 4, y: 5.2 },
                  { x: 5, y: 2.8 },
                  { x: 6, y: 1.7 },
                  { x: 7, y: 4.1 },
                ],
              },
            ]}
          />
        </div>
      </div>

      {/* LINHA 3 */}

      <div className="grid grid-cols-12 gap-6">
        {/* CATEGORIAS */}

        <div className="col-span-12 xl:col-span-7 report-card">
          <Header
            title="Chamados por Categoria"
            subtitle="Problemas mais frequentes"
          />

          <BarChart
            layout="horizontal"
            height={350}
            yAxis={[
              {
                scaleType: "band",
                data: [
                  "Software",
                  "Hardware",
                  "VPN",
                  "Email",
                  "Acesso",
                ],
              },
            ]}
            series={[
              {
                data: [140, 110, 90, 65, 40],
                color: "#0f6b2e",
              },
            ]}
          />
        </div>

        {/* RESUMO */}

        <div className="col-span-12 xl:col-span-5 report-card">
          <Header
            title="Resumo"
            subtitle="Informações rápidas"
          />

          <div className="space-y-5">
            <SummaryRow
              label="Chamados este mês"
              value="48"
            />

            <SummaryRow
              label="Maior categoria"
              value="Software"
            />

            <SummaryRow
              label="Tempo médio"
              value="2h 14m"
            />

            <SummaryRow
              label="Taxa resolução"
              value="89%"
            />

            <SummaryRow
              label="Satisfação"
              value="4.8/5"
            />

            <SummaryRow
              label="Último chamado"
              value="Hoje"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Header({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-semibold">
        {title}
      </h2>

      <p className="text-sm text-[var(--muted-foreground)]">
        {subtitle}
      </p>
    </div>
  );
}

function KpiCard({
  title,
  value,
  growth,
}: {
  title: string;
  value: string;
  growth: string;
}) {
  return (
    <div className="report-card">
      <p className="text-sm text-[var(--muted-foreground)]">
        {title}
      </p>

      <h2 className="mt-3 text-4xl font-bold">
        {value}
      </h2>

      <span
        className="
          mt-4
          inline-flex
          rounded-full
          bg-green-100
          px-3
          py-1
          text-sm
          font-medium
          text-green-700
        "
      >
        {growth}
      </span>
    </div>
  );
}

function SummaryRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
      <span className="text-[var(--muted-foreground)]">
        {label}
      </span>

      <span className="font-semibold">
        {value}
      </span>
    </div>
  );
}