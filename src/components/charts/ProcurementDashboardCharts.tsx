import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import SafeResponsiveContainer from './SafeResponsiveContainer';
import type { Contract, ProcurementRequest, Supplier } from '../../types';
import { formatCurrency, formatCurrencyCompact } from '../../utils/currency';
import {
  getApprovalRate,
  getContractPipelineData,
  getContractValueByType,
  getDepartmentBudgetData,
  getRequestStatusData,
  getSpendingTrendData,
  getSupplierRatingData,
} from '../../utils/procurementMetrics';
import AnalyticsHeader from './AnalyticsHeader';
import ChartCard from './ChartCard';
import CurrencyTooltip from './CurrencyTooltip';
import { CHART_COLORS, STATUS_COLORS } from './chartTheme';

interface ProcurementDashboardChartsProps {
  requests: ProcurementRequest[];
  contracts: Contract[];
  suppliers: Supplier[];
  compact?: boolean;
}

export default function ProcurementDashboardCharts({
  requests,
  contracts,
  suppliers,
  compact = false,
}: ProcurementDashboardChartsProps) {
  const departmentData = getDepartmentBudgetData(requests);
  const statusData = getRequestStatusData(requests);
  const trendData = getSpendingTrendData(requests, contracts);
  const pipelineData = getContractPipelineData(contracts);
  const contractTypeData = getContractValueByType(contracts);
  const supplierData = getSupplierRatingData(suppliers);
  const approvalRate = getApprovalRate(requests);

  const radarData = contractTypeData.map((item) => ({
    subject: item.name,
    value: item.value / 1000,
    full: item.value,
  }));

  return (
    <section className="space-y-4 sm:space-y-6">
      <AnalyticsHeader
        title="Analytics Pulse"
        description="Live procurement intelligence — budgets, pipeline & supplier power"
        badgeLabel="approval rate"
        badgeValue={`${approvalRate}%`}
        badgeTone="emerald"
      />

      <div className={`grid min-w-0 gap-4 sm:gap-6 ${compact ? 'lg:grid-cols-2' : 'xl:grid-cols-12'}`}>
        <ChartCard
          title="Budget Blast by Department"
          description="Where the pesos are flowing"
          accent="violet"
          badge="Bar"
          className={compact ? '' : 'xl:col-span-7'}
        >
          <SafeResponsiveContainer>
            <BarChart data={departmentData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="deptGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize: 11, fill: '#64748b' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => formatCurrencyCompact(value)}
              />
              <Tooltip content={<CurrencyTooltip />} />
              <Bar dataKey="value" name="budget" fill="url(#deptGradient)" radius={[10, 10, 0, 0]} animationDuration={1200} />
            </BarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Request Status Orbit"
          description="Approval pipeline snapshot"
          accent="amber"
          badge="Donut"
          className={compact ? '' : 'xl:col-span-5'}
        >
          <SafeResponsiveContainer>
            <PieChart>
              <defs>
                {statusData.map((entry, index) => (
                  <linearGradient key={entry.status} id={`statusGrad-${index}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={STATUS_COLORS[entry.status] ?? CHART_COLORS[index]} />
                    <stop offset="100%" stopColor={CHART_COLORS[(index + 2) % CHART_COLORS.length]} />
                  </linearGradient>
                ))}
              </defs>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={62}
                outerRadius={95}
                paddingAngle={4}
                animationDuration={1400}
              >
                {statusData.map((entry, index) => (
                  <Cell key={entry.status} fill={`url(#statusGrad-${index})`} stroke="white" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip />
              <Legend
                verticalAlign="bottom"
                iconType="circle"
                formatter={(value) => <span className="text-xs capitalize text-slate-600">{value}</span>}
              />
              <text x="50%" y="46%" textAnchor="middle" className="fill-slate-900 text-2xl font-bold">
                {requests.length}
              </text>
              <text x="50%" y="56%" textAnchor="middle" className="fill-slate-500 text-xs">
                requests
              </text>
            </PieChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Spending Tsunami"
          description="Requests vs contract value over time"
          accent="blue"
          badge="Area"
          className={compact ? 'lg:col-span-2' : 'xl:col-span-12'}
        >
          <SafeResponsiveContainer>
            <AreaChart data={trendData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="requestsArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="contractsArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#14b8a6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize: 11, fill: '#64748b' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => formatCurrencyCompact(value)}
              />
              <Tooltip content={<CurrencyTooltip />} />
              <Legend iconType="circle" />
              <Area
                type="monotone"
                dataKey="requests"
                name="requests"
                stroke="#3b82f6"
                strokeWidth={3}
                fill="url(#requestsArea)"
                animationDuration={1500}
              />
              <Area
                type="monotone"
                dataKey="contracts"
                name="contracts"
                stroke="#14b8a6"
                strokeWidth={3}
                fill="url(#contractsArea)"
                animationDuration={1500}
              />
            </AreaChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Contract Pipeline Reactor"
          description="Status distribution — full spectrum"
          accent="teal"
          badge="Radial"
          className={compact ? '' : 'xl:col-span-4'}
        >
          <SafeResponsiveContainer>
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="18%"
              outerRadius="95%"
              barSize={14}
              data={pipelineData.filter((item) => item.value > 0)}
              startAngle={180}
              endAngle={0}
            >
              <RadialBar background dataKey="value" cornerRadius={8} animationDuration={1300} />
              <Legend
                iconType="circle"
                layout="horizontal"
                verticalAlign="bottom"
                formatter={(value) => <span className="text-xs capitalize text-slate-600">{value}</span>}
              />
              <Tooltip />
            </RadialBarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Contract Value Radar"
          description="Spend heatmap by contract type (₱K)"
          accent="rose"
          badge="Radar"
          className={compact ? '' : 'xl:col-span-4'}
        >
          <SafeResponsiveContainer>
            <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="72%">
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#64748b' }} />
              <Radar
                name="value"
                dataKey="value"
                stroke="#ec4899"
                fill="#ec4899"
                fillOpacity={0.35}
                strokeWidth={2}
                animationDuration={1400}
              />
              <Tooltip
                formatter={(_value, _name, item) => {
                  const full = (item?.payload as { full?: number })?.full ?? 0;
                  return [formatCurrency(full), 'Value'];
                }}
              />
            </RadarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Supplier Power Grid"
          description="Top vendor ratings"
          accent="violet"
          badge="Score"
          className={compact ? '' : 'xl:col-span-4'}
        >
          <SafeResponsiveContainer>
            <BarChart data={supplierData} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 4 }}>
              <defs>
                <linearGradient id="supplierGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
              <XAxis type="number" domain={[0, 5]} tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis
                type="category"
                dataKey="name"
                width={72}
                tick={{ fontSize: 11, fill: '#64748b' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip formatter={(value) => [`${value ?? 0}/5.0`, 'Rating']} />
              <Bar dataKey="rating" name="rating" fill="url(#supplierGradient)" radius={[0, 8, 8, 0]} animationDuration={1100} />
            </BarChart>
          </SafeResponsiveContainer>
        </ChartCard>
      </div>
    </section>
  );
}
