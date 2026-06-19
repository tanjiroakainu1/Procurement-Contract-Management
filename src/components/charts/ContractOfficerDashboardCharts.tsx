import {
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
import type { Amendment, ComplianceItem, ReviewItem } from '../../data';
import type { Contract } from '../../types';
import { getContractPipelineData, getContractValueByType } from '../../utils/procurementMetrics';
import {
  getAmendmentStatusData,
  getComplianceRate,
  getComplianceStatusData,
  getContractValueBySupplier,
  getExpiryHorizonData,
  getReviewStatusData,
} from '../../utils/contractOfficerMetrics';
import AnalyticsHeader from './AnalyticsHeader';
import ChartCard from './ChartCard';
import CurrencyTooltip from './CurrencyTooltip';
import { CHART_COLORS } from './chartTheme';

interface ContractOfficerDashboardChartsProps {
  contracts: Contract[];
  complianceItems: ComplianceItem[];
  amendments: Amendment[];
  reviewTerms: ReviewItem[];
  compact?: boolean;
}

const COMPLIANCE_COLORS: Record<string, string> = {
  compliant: '#10b981',
  'at-risk': '#f59e0b',
  'non-compliant': '#ef4444',
};

const AMENDMENT_COLORS: Record<string, string> = {
  pending: '#f59e0b',
  approved: '#10b981',
  rejected: '#ef4444',
};

export default function ContractOfficerDashboardCharts({
  contracts,
  complianceItems,
  amendments,
  reviewTerms,
  compact = false,
}: ContractOfficerDashboardChartsProps) {
  const complianceData = getComplianceStatusData(complianceItems);
  const amendmentData = getAmendmentStatusData(amendments);
  const reviewData = getReviewStatusData(reviewTerms);
  const pipelineData = getContractPipelineData(contracts);
  const supplierValues = getContractValueBySupplier(contracts);
  const expiryHorizon = getExpiryHorizonData(contracts);
  const complianceRate = getComplianceRate(complianceItems);
  const contractTypeData = getContractValueByType(contracts);

  return (
    <section className="space-y-4 sm:space-y-6">
      <AnalyticsHeader
        title="Compliance Command Deck"
        description="Contract lifecycle, obligations, amendments & renewal horizon"
        badgeLabel="compliance rate"
        badgeValue={`${complianceRate}%`}
        badgeTone="emerald"
      />

      <div className={`grid min-w-0 gap-4 sm:gap-6 ${compact ? 'lg:grid-cols-2' : 'xl:grid-cols-12'}`}>
        <ChartCard
          title="Compliance Status Reactor"
          description="Obligation health across contracts"
          accent="teal"
          badge="Radial"
          className={compact ? '' : 'xl:col-span-5'}
        >
          <SafeResponsiveContainer>
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="18%"
              outerRadius="95%"
              barSize={16}
              data={complianceData.map((item, index) => ({
                ...item,
                fill: COMPLIANCE_COLORS[item.status] ?? CHART_COLORS[index],
              }))}
              startAngle={180}
              endAngle={0}
            >
              <RadialBar background dataKey="value" cornerRadius={8} animationDuration={1300} />
              <Legend iconType="circle" layout="horizontal" verticalAlign="bottom" formatter={(value) => <span className="text-xs capitalize text-slate-600">{value}</span>} />
              <Tooltip />
            </RadialBarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Amendment Status Orbit"
          description="Pending, approved & rejected changes"
          accent="amber"
          badge="Donut"
          className={compact ? '' : 'xl:col-span-7'}
        >
          <SafeResponsiveContainer>
            <PieChart>
              <Pie
                data={amendmentData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={58}
                outerRadius={92}
                paddingAngle={5}
                animationDuration={1200}
              >
                {amendmentData.map((entry) => (
                  <Cell key={entry.status} fill={AMENDMENT_COLORS[entry.status] ?? '#94a3b8'} stroke="white" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" formatter={(value) => <span className="text-xs capitalize text-slate-600">{value}</span>} />
              <text x="50%" y="46%" textAnchor="middle" className="fill-slate-900 text-2xl font-bold">
                {amendments.length}
              </text>
              <text x="50%" y="56%" textAnchor="middle" className="fill-slate-500 text-xs">
                amendments
              </text>
            </PieChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Renewal Horizon Blast"
          description="Active contracts by expiry window"
          accent="rose"
          badge="Bar"
          className={compact ? '' : 'xl:col-span-7'}
        >
          <SafeResponsiveContainer>
            <BarChart data={expiryHorizon} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="expiryGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f43f5e" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" name="contracts" fill="url(#expiryGradient)" radius={[10, 10, 0, 0]} animationDuration={1100} />
            </BarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Contract Pipeline Matrix"
          description="Status distribution across portfolio"
          accent="violet"
          badge="Radial"
          className={compact ? '' : 'xl:col-span-5'}
        >
          <SafeResponsiveContainer>
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="22%"
              outerRadius="90%"
              barSize={12}
              data={pipelineData.filter((item) => item.value > 0)}
              startAngle={90}
              endAngle={-270}
            >
              <RadialBar background dataKey="value" cornerRadius={6} animationDuration={1400} />
              <Legend iconType="circle" formatter={(value) => <span className="text-xs capitalize text-slate-600">{value}</span>} />
              <Tooltip />
            </RadialBarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Supplier Value Grid"
          description="Contract value by vendor"
          accent="blue"
          badge="Bar"
          className={compact ? '' : 'xl:col-span-6'}
        >
          <SafeResponsiveContainer>
            <BarChart data={supplierValues} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 4 }}>
              <defs>
                <linearGradient id="officerSupplierGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#14b8a6" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" width={72} tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CurrencyTooltip />} />
              <Bar dataKey="value" name="value" fill="url(#officerSupplierGradient)" radius={[0, 8, 8, 0]} animationDuration={1100} />
            </BarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Terms Review Radar"
          description="Clause review status heatmap"
          accent="teal"
          badge="Radar"
          className={compact ? '' : 'xl:col-span-6'}
        >
          <SafeResponsiveContainer>
            <RadarChart data={reviewData.length ? reviewData : [{ name: 'pending', status: 'pending' as const, value: 0 }]} cx="50%" cy="50%" outerRadius="72%">
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} />
              <Radar name="reviews" dataKey="value" stroke="#14b8a6" fill="#14b8a6" fillOpacity={0.4} strokeWidth={2} animationDuration={1300} />
              <Tooltip />
            </RadarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Contract Type Spectrum"
          description="Value spread by contract category"
          accent="rose"
          badge="Pie"
          className={compact ? 'lg:col-span-2' : 'xl:col-span-12'}
        >
          <SafeResponsiveContainer>
            <PieChart>
              <Pie
                data={contractTypeData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                animationDuration={1200}
              >
                {contractTypeData.map((_, index) => (
                  <Cell key={index} fill={CHART_COLORS[index % CHART_COLORS.length]} stroke="white" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip content={<CurrencyTooltip />} />
              <Legend iconType="circle" formatter={(value) => <span className="text-xs text-slate-600">{value}</span>} />
            </PieChart>
          </SafeResponsiveContainer>
        </ChartCard>
      </div>
    </section>
  );
}
