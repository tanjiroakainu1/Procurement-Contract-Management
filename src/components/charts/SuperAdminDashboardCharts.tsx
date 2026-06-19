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
import type { AuditLog, Contract, ProcurementRequest, Supplier, User } from '../../types';
import {
  getContractPipelineData,
  getContractValueByType,
  getDepartmentBudgetData,
  getSpendingTrendData,
} from '../../utils/procurementMetrics';
import {
  getAuditActivityData,
  getSupplierStatusData,
  getSystemHealthScore,
  getUsersByRoleData,
} from '../../utils/superAdminMetrics';
import AnalyticsHeader from './AnalyticsHeader';
import ChartCard from './ChartCard';
import CurrencyTooltip from './CurrencyTooltip';
import { CHART_COLORS } from './chartTheme';

interface SuperAdminDashboardChartsProps {
  users: User[];
  contracts: Contract[];
  suppliers: Supplier[];
  requests: ProcurementRequest[];
  auditLogs: AuditLog[];
  compact?: boolean;
}

const SUPPLIER_STATUS_COLORS: Record<string, string> = {
  active: '#10b981',
  pending: '#f59e0b',
  suspended: '#ef4444',
};

export default function SuperAdminDashboardCharts({
  users,
  contracts,
  suppliers,
  requests,
  auditLogs,
  compact = false,
}: SuperAdminDashboardChartsProps) {
  const usersByRole = getUsersByRoleData(users);
  const auditActivity = getAuditActivityData(auditLogs);
  const supplierStatus = getSupplierStatusData(suppliers);
  const pipelineData = getContractPipelineData(contracts);
  const contractTypes = getContractValueByType(contracts);
  const departmentBudget = getDepartmentBudgetData(requests);
  const spendingTrend = getSpendingTrendData(requests, contracts);

  const healthScore = getSystemHealthScore(
    contracts.filter((c) => c.status === 'active').length,
    contracts.length,
    suppliers.filter((s) => s.status === 'active').length,
    suppliers.length,
  );

  const radarData = contractTypes.map((item) => ({
    subject: item.name,
    value: item.value / 1000,
    full: item.value,
  }));

  return (
    <section className="space-y-4 sm:space-y-6">
      <AnalyticsHeader
        title="System Command Center"
        description="Enterprise-wide intelligence — users, contracts, suppliers & audit trail"
        badgeLabel="system health"
        badgeValue={`${healthScore}%`}
        badgeTone="teal"
      />

      <div className={`grid min-w-0 gap-4 sm:gap-6 ${compact ? 'lg:grid-cols-2' : 'xl:grid-cols-12'}`}>
        <ChartCard
          title="User Galaxy by Role"
          description="Registered accounts across all portals"
          accent="violet"
          badge="Donut"
          className={compact ? '' : 'xl:col-span-5'}
        >
          <SafeResponsiveContainer>
            <PieChart>
              <defs>
                {usersByRole.map((_, index) => (
                  <linearGradient key={index} id={`roleGrad-${index}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={CHART_COLORS[index % CHART_COLORS.length]} />
                    <stop offset="100%" stopColor={CHART_COLORS[(index + 3) % CHART_COLORS.length]} />
                  </linearGradient>
                ))}
              </defs>
              <Pie
                data={usersByRole}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={58}
                outerRadius={92}
                paddingAngle={5}
                animationDuration={1300}
              >
                {usersByRole.map((_, index) => (
                  <Cell key={index} fill={`url(#roleGrad-${index})`} stroke="white" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" formatter={(value) => <span className="text-xs text-slate-600">{value}</span>} />
              <text x="50%" y="46%" textAnchor="middle" className="fill-slate-900 text-2xl font-bold">
                {users.length}
              </text>
              <text x="50%" y="56%" textAnchor="middle" className="fill-slate-500 text-xs">
                users
              </text>
            </PieChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Audit Activity Storm"
          description="Top system events logged"
          accent="rose"
          badge="Bar"
          className={compact ? '' : 'xl:col-span-7'}
        >
          <SafeResponsiveContainer>
            <BarChart data={auditActivity} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="auditGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#f43f5e" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" name="events" fill="url(#auditGradient)" radius={[0, 8, 8, 0]} animationDuration={1200} />
            </BarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Global Spending Wave"
          description="Procurement requests vs contract value"
          accent="blue"
          badge="Area"
          className={compact ? 'lg:col-span-2' : 'xl:col-span-12'}
        >
          <SafeResponsiveContainer>
            <AreaChart data={spendingTrend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="adminRequestsArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="adminContractsArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CurrencyTooltip />} />
              <Legend iconType="circle" />
              <Area type="monotone" dataKey="requests" name="requests" stroke="#8b5cf6" strokeWidth={3} fill="url(#adminRequestsArea)" animationDuration={1400} />
              <Area type="monotone" dataKey="contracts" name="contracts" stroke="#3b82f6" strokeWidth={3} fill="url(#adminContractsArea)" animationDuration={1400} />
            </AreaChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Contract Empire Pipeline"
          description="Full contract lifecycle spectrum"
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
              <Legend iconType="circle" layout="horizontal" verticalAlign="bottom" formatter={(value) => <span className="text-xs capitalize text-slate-600">{value}</span>} />
              <Tooltip />
            </RadialBarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Department Budget Matrix"
          description="Procurement spend by department"
          accent="amber"
          badge="Bar"
          className={compact ? '' : 'xl:col-span-4'}
        >
          <SafeResponsiveContainer>
            <BarChart data={departmentBudget} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="adminDeptGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#f43f5e" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CurrencyTooltip />} />
              <Bar dataKey="value" name="budget" fill="url(#adminDeptGradient)" radius={[10, 10, 0, 0]} animationDuration={1100} />
            </BarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Supplier Status Radar"
          description="Vendor ecosystem health map"
          accent="rose"
          badge="Radar"
          className={compact ? '' : 'xl:col-span-4'}
        >
          <SafeResponsiveContainer>
            <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="72%">
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#64748b' }} />
              <Radar name="value" dataKey="value" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.35} strokeWidth={2} animationDuration={1400} />
              <Tooltip formatter={(_value, _name, item) => {
                const full = (item?.payload as { full?: number })?.full ?? 0;
                return [full > 0 ? `₱${full.toLocaleString('en-PH')}` : '0', 'Value'];
              }} />
            </RadarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Vendor Approval Orbit"
          description="Supplier registration status"
          accent="violet"
          badge="Pie"
          className={compact ? 'lg:col-span-2' : 'xl:col-span-12'}
        >
          <SafeResponsiveContainer>
            <PieChart>
              <Pie
                data={supplierStatus}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={({ name, value }) => `${name}: ${value}`}
                animationDuration={1200}
              >
                {supplierStatus.map((entry) => (
                  <Cell key={entry.status} fill={SUPPLIER_STATUS_COLORS[entry.status] ?? '#94a3b8'} stroke="white" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" formatter={(value) => <span className="text-xs capitalize text-slate-600">{value}</span>} />
            </PieChart>
          </SafeResponsiveContainer>
        </ChartCard>
      </div>
    </section>
  );
}
