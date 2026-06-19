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
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import SafeResponsiveContainer from './SafeResponsiveContainer';
import type { ContractOffer, Payment } from '../../data';
import type { Contract, Quotation } from '../../types';
import {
  getContractPortfolioData,
  getOfferStatusData,
  getOfferValueData,
  getPaymentAmountByStatus,
  getPaymentStatusData,
  getPortfolioHealth,
  getQuotationStatusData,
} from '../../utils/supplierMetrics';
import AnalyticsHeader from './AnalyticsHeader';
import ChartCard from './ChartCard';
import CurrencyTooltip from './CurrencyTooltip';

interface SupplierDashboardChartsProps {
  contracts: Contract[];
  quotations: Quotation[];
  offers: ContractOffer[];
  payments: Payment[];
  compact?: boolean;
}

const PAYMENT_COLORS: Record<string, string> = {
  paid: '#10b981',
  pending: '#f59e0b',
  processing: '#3b82f6',
  overdue: '#ef4444',
};

const OFFER_COLORS: Record<string, string> = {
  pending: '#f59e0b',
  accepted: '#10b981',
  rejected: '#ef4444',
};

export default function SupplierDashboardCharts({
  contracts,
  quotations,
  offers,
  payments,
  compact = false,
}: SupplierDashboardChartsProps) {
  const paymentStatus = getPaymentStatusData(payments);
  const paymentAmounts = getPaymentAmountByStatus(payments);
  const offerStatus = getOfferStatusData(offers);
  const quotationStatus = getQuotationStatusData(quotations);
  const portfolioData = getContractPortfolioData(contracts);
  const offerRadar = getOfferValueData(offers);
  const portfolioHealth = getPortfolioHealth(contracts, payments);

  const portfolioTrend = portfolioData.map((item) => ({
    name: item.name,
    value: item.value,
  }));

  return (
    <section className="space-y-4 sm:space-y-6">
      <AnalyticsHeader
        title="Vendor Analytics Hub"
        description="Your contracts, quotations, offers & payment pulse"
        badgeLabel="portfolio health"
        badgeValue={`${portfolioHealth}%`}
        badgeTone="sky"
      />

      <div className={`grid min-w-0 gap-4 sm:gap-6 ${compact ? 'lg:grid-cols-2' : 'xl:grid-cols-12'}`}>
        <ChartCard
          title="Payment Status Orbit"
          description="Invoice status breakdown"
          accent="teal"
          badge="Donut"
          className={compact ? '' : 'xl:col-span-5'}
        >
          <SafeResponsiveContainer>
            <PieChart>
              <Pie
                data={paymentStatus.length ? paymentStatus : [{ name: 'none', value: 1, status: 'pending' }]}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={58}
                outerRadius={92}
                paddingAngle={5}
                animationDuration={1200}
              >
                {(paymentStatus.length ? paymentStatus : [{ name: 'none', value: 1, status: 'pending' }]).map((entry) => (
                  <Cell key={entry.status} fill={PAYMENT_COLORS[entry.status] ?? '#94a3b8'} stroke="white" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" formatter={(value) => <span className="text-xs capitalize text-slate-600">{value}</span>} />
              <text x="50%" y="46%" textAnchor="middle" className="fill-slate-900 text-2xl font-bold">
                {payments.length}
              </text>
              <text x="50%" y="56%" textAnchor="middle" className="fill-slate-500 text-xs">
                invoices
              </text>
            </PieChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Payment Tsunami"
          description="Amount by payment status (₱)"
          accent="blue"
          badge="Bar"
          className={compact ? '' : 'xl:col-span-7'}
        >
          <SafeResponsiveContainer>
            <BarChart data={paymentAmounts.length ? paymentAmounts : [{ name: 'none', value: 0 }]} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="paymentGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#14b8a6" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CurrencyTooltip />} />
              <Bar dataKey="value" name="amount" fill="url(#paymentGradient)" radius={[10, 10, 0, 0]} animationDuration={1100} />
            </BarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Contract Portfolio Wave"
          description="Your active contract values"
          accent="violet"
          badge="Area"
          className={compact ? 'lg:col-span-2' : 'xl:col-span-12'}
        >
          <SafeResponsiveContainer>
            <AreaChart data={portfolioTrend.length ? portfolioTrend : [{ name: '—', value: 0 }]} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="portfolioArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f97316" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CurrencyTooltip />} />
              <Area type="monotone" dataKey="value" name="value" stroke="#f97316" strokeWidth={3} fill="url(#portfolioArea)" animationDuration={1400} />
            </AreaChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Offer Status Galaxy"
          description="Contract offers received"
          accent="amber"
          badge="Pie"
          className={compact ? '' : 'xl:col-span-4'}
        >
          <SafeResponsiveContainer>
            <PieChart>
              <Pie
                data={offerStatus.length ? offerStatus : [{ name: 'none', value: 1, status: 'pending' }]}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={95}
                animationDuration={1200}
              >
                {(offerStatus.length ? offerStatus : [{ name: 'none', value: 1, status: 'pending' }]).map((entry) => (
                  <Cell key={entry.status} fill={OFFER_COLORS[entry.status] ?? '#94a3b8'} stroke="white" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" formatter={(value) => <span className="text-xs capitalize text-slate-600">{value}</span>} />
            </PieChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Quotation Tracker"
          description="Your bid submission status"
          accent="rose"
          badge="Bar"
          className={compact ? '' : 'xl:col-span-4'}
        >
          <SafeResponsiveContainer>
            <BarChart data={quotationStatus.length ? quotationStatus : [{ name: 'submitted', status: 'submitted' as const, value: 0 }]} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="quoteGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#f43f5e" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" name="quotes" fill="url(#quoteGradient)" radius={[10, 10, 0, 0]} animationDuration={1100} />
            </BarChart>
          </SafeResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Offer Value Radar"
          description="Offer amounts in ₱K"
          accent="teal"
          badge="Radar"
          className={compact ? '' : 'xl:col-span-4'}
        >
          <SafeResponsiveContainer>
            <RadarChart data={offerRadar.length ? offerRadar : [{ name: '—', value: 0, full: 0, status: 'pending' as const }]} cx="50%" cy="50%" outerRadius="72%">
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="name" tick={{ fontSize: 9, fill: '#64748b' }} />
              <Radar name="offers" dataKey="value" stroke="#f97316" fill="#f97316" fillOpacity={0.35} strokeWidth={2} animationDuration={1300} />
              <Tooltip formatter={(_value, _name, item) => {
                const full = (item?.payload as { full?: number })?.full ?? 0;
                return [full > 0 ? `₱${full.toLocaleString('en-PH')}` : '0', 'Value'];
              }} />
            </RadarChart>
          </SafeResponsiveContainer>
        </ChartCard>
      </div>
    </section>
  );
}
