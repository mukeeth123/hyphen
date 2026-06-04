import React, { useState } from 'react';
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
  DollarSign, TrendingUp, TrendingDown, AlertTriangle, Download,
  ArrowUpRight, ArrowDownRight, FileText, Filter, ChevronDown
} from 'lucide-react';

const COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#14b8a6'];

const revenueTrendData = [
  { month: 'Jun 24', revenue: 1820, collections: 1590, target: 1900 },
  { month: 'Jul 24', revenue: 1950, collections: 1700, target: 1900 },
  { month: 'Aug 24', revenue: 1880, collections: 1640, target: 1950 },
  { month: 'Sep 24', revenue: 2100, collections: 1830, target: 1950 },
  { month: 'Oct 24', revenue: 2050, collections: 1790, target: 2000 },
  { month: 'Nov 24', revenue: 1960, collections: 1710, target: 2000 },
  { month: 'Dec 24', revenue: 2200, collections: 1920, target: 2050 },
  { month: 'Jan 25', revenue: 2310, collections: 2020, target: 2100 },
  { month: 'Feb 25', revenue: 2140, collections: 1870, target: 2100 },
  { month: 'Mar 25', revenue: 2450, collections: 2140, target: 2150 },
  { month: 'Apr 25', revenue: 2380, collections: 2080, target: 2200 },
  { month: 'May 25', revenue: 2520, collections: 2200, target: 2200 },
  { month: 'Jun 25', revenue: 2680, collections: 2340, target: 2250 },
  { month: 'Jul 25', revenue: 2590, collections: 2260, target: 2300 },
  { month: 'Aug 25', revenue: 2720, collections: 2380, target: 2350 },
  { month: 'Sep 25', revenue: 2840, collections: 2480, target: 2400 },
  { month: 'Oct 25', revenue: 2760, collections: 2410, target: 2450 },
  { month: 'Nov 25', revenue: 2650, collections: 2310, target: 2450 },
  { month: 'Dec 25', revenue: 2980, collections: 2600, target: 2500 },
  { month: 'Jan 26', revenue: 3100, collections: 2710, target: 2550 },
  { month: 'Feb 26', revenue: 2880, collections: 2520, target: 2600 },
  { month: 'Mar 26', revenue: 3240, collections: 2830, target: 2650 },
  { month: 'Apr 26', revenue: 3180, collections: 2780, target: 2700 },
  { month: 'May 26', revenue: 3350, collections: 2930, target: 2750 },
];

const payerMixData = [
  { name: 'Medicare', value: 38.2, amount: 9481 },
  { name: 'Medicaid', value: 18.7, amount: 4641 },
  { name: 'BlueCross', value: 16.4, amount: 4067 },
  { name: 'Aetna', value: 10.1, amount: 2507 },
  { name: 'UnitedHealth', value: 8.3, amount: 2060 },
  { name: 'Cigna', value: 4.9, amount: 1217 },
  { name: 'Self-Pay', value: 2.2, amount: 546 },
  { name: 'Other', value: 1.2, amount: 298 },
];

const collectionRateData = [
  { month: 'Jan 26', medicare: 92.1, commercial: 84.3, medicaid: 79.2, overall: 87.3 },
  { month: 'Feb 26', medicare: 91.8, commercial: 83.7, medicaid: 78.9, overall: 86.8 },
  { month: 'Mar 26', medicare: 93.2, commercial: 85.1, medicaid: 80.4, overall: 88.2 },
  { month: 'Apr 26', medicare: 92.5, commercial: 84.8, medicaid: 79.7, overall: 87.6 },
  { month: 'May 26', medicare: 93.8, commercial: 86.2, medicaid: 81.1, overall: 88.9 },
  { month: 'Jun 26', medicare: 94.1, commercial: 87.3, medicaid: 81.8, overall: 89.4 },
];

const arAgingData = [
  { payer: 'Medicare', '0-30': 1240, '31-60': 380, '61-90': 120, '90+': 45 },
  { payer: 'Medicaid', '0-30': 890, '31-60': 420, '61-90': 210, '90+': 130 },
  { payer: 'BlueCross', '0-30': 780, '31-60': 290, '61-90': 95, '90+': 38 },
  { payer: 'Aetna', '0-30': 560, '31-60': 210, '61-90': 78, '90+': 42 },
  { payer: 'UnitedHealth', '0-30': 480, '31-60': 180, '61-90': 65, '90+': 28 },
  { payer: 'Cigna', '0-30': 320, '31-60': 140, '61-90': 52, '90+': 18 },
];

const topProcedures = [
  { rank: 1, code: '99291', description: 'Critical Care First Hour', volume: 284, charges: 4820000, collections: 4208000, rate: 87.3 },
  { rank: 2, code: '27447', description: 'Total Knee Arthroplasty', volume: 142, charges: 3960000, collections: 3523000, rate: 88.9 },
  { rank: 3, code: '27130', description: 'Total Hip Arthroplasty', volume: 128, charges: 3584000, collections: 3154000, rate: 88.0 },
  { rank: 4, code: '93454', description: 'Coronary Angiography', volume: 310, charges: 2790000, collections: 2427000, rate: 87.0 },
  { rank: 5, code: '47562', description: 'Laparoscopic Cholecystectomy', volume: 189, charges: 2268000, collections: 2018000, rate: 89.0 },
  { rank: 6, code: '70553', description: 'MRI Brain w/Contrast', volume: 412, charges: 2060000, collections: 1792000, rate: 87.0 },
  { rank: 7, code: '99285', description: 'ED Visit High Complexity', volume: 847, charges: 1947000, collections: 1694000, rate: 87.0 },
  { rank: 8, code: '33533', description: 'CABG Arterial', volume: 67, charges: 1876000, collections: 1626000, rate: 86.7 },
  { rank: 9, code: '43239', description: 'Upper GI Endoscopy', volume: 523, charges: 1830000, collections: 1611000, rate: 88.0 },
  { rank: 10, code: '29881', description: 'Knee Arthroscopy', volume: 198, charges: 1584000, collections: 1394000, rate: 88.0 },
];

const leakageSummary = [
  { category: 'Missed Charges', amount: 87400, claims: 34, status: 'High' },
  { category: 'Undercoding', amount: 64200, claims: 28, status: 'High' },
  { category: 'Late Submissions', amount: 52800, claims: 19, status: 'Medium' },
  { category: 'Duplicate Denials', amount: 48900, claims: 22, status: 'Medium' },
  { category: 'Authorization Issues', amount: 41700, claims: 15, status: 'Medium' },
  { category: 'Coordination of Benefits', amount: 31200, claims: 11, status: 'Low' },
  { category: 'Write-offs Avoidable', amount: 15800, claims: 8, status: 'Low' },
];

const momComparison = [
  { metric: 'Total Revenue', current: 3350000, previous: 3180000, change: 5.3 },
  { metric: 'Net Collections', current: 2930000, previous: 2780000, change: 5.4 },
  { metric: 'Total Claims', current: 1847, previous: 1792, change: 3.1 },
  { metric: 'Denial Rate', current: 8.2, previous: 9.1, change: -9.9 },
  { metric: 'Avg Days to Pay', current: 24.3, previous: 26.8, change: -9.3 },
  { metric: 'First Pass Rate', current: 91.8, previous: 90.7, change: 1.2 },
  { metric: 'Revenue per Claim', current: 18420, previous: 17745, change: 3.8 },
  { metric: 'Write-offs', current: 42800, previous: 51200, change: -16.4 },
];

const formatCurrency = (v: number) =>
  v >= 1000000 ? `$${(v / 1000000).toFixed(2)}M` : v >= 1000 ? `$${(v / 1000).toFixed(0)}K` : `$${v}`;

const KPICard = ({ title, value, subtitle, icon: Icon, trend, trendValue, color }: any) => (
  <div className="kpi-card">
    <div className="flex items-start justify-between mb-3">
      <div className={`p-2 rounded-lg ${color}`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      {trend && (
        <span className={`flex items-center text-xs font-medium ${trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
          {trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {trendValue}
        </span>
      )}
    </div>
    <div className="text-2xl font-bold text-white mb-1">{value}</div>
    <div className="text-xs text-slate-400">{title}</div>
    {subtitle && <div className="text-xs text-slate-500 mt-1">{subtitle}</div>}
  </div>
);

export default function RevenueAnalytics() {
  const [dateRange, setDateRange] = useState('YTD');
  const [activeTab, setActiveTab] = useState('overview');

  const handleExport = () => {
    const csv = [
      ['Metric', 'Value'],
      ['Total Revenue YTD', '$24.8M'],
      ['Net Collection Rate', '87.3%'],
      ['Revenue per Claim', '$18,420'],
      ['Leakage Detected', '$342K'],
    ].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'revenue-analytics.csv';
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Revenue Analytics</h1>
          <p className="text-slate-400 text-sm mt-1">Comprehensive revenue performance & financial intelligence</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-slate-800 rounded-lg p-1">
            {['MTD', 'QTD', 'YTD', '24M'].map(r => (
              <button key={r} onClick={() => setDateRange(r)}
                className={`px-3 py-1 rounded text-xs font-medium transition-all ${dateRange === r ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}>
                {r}
              </button>
            ))}
          </div>
          <button onClick={handleExport} className="btn-primary flex items-center gap-2 text-sm">
            <Download className="w-4 h-4" /> Export All Data
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        <KPICard title="Total Revenue YTD" value="$24.8M" subtitle="Target: $26.4M" icon={DollarSign} trend="up" trendValue="+5.3% MoM" color="bg-indigo-600" />
        <KPICard title="Net Collection Rate" value="87.3%" subtitle="Industry avg: 83.2%" icon={TrendingUp} trend="up" trendValue="+1.2% MoM" color="bg-emerald-600" />
        <KPICard title="Revenue per Claim" value="$18,420" subtitle="847 claims this month" icon={FileText} trend="up" trendValue="+3.8% MoM" color="bg-cyan-600" />
        <KPICard title="Leakage Detected" value="$342K" subtitle="7 categories identified" icon={AlertTriangle} trend="down" trendValue="-12% vs last month" color="bg-amber-600" />
      </div>

      {/* Revenue Trend */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Revenue Trend (24 Months)</h2>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1"><span className="w-3 h-1 bg-indigo-500 inline-block rounded" /> Revenue</span>
            <span className="flex items-center gap-1"><span className="w-3 h-1 bg-emerald-500 inline-block rounded" /> Collections</span>
            <span className="flex items-center gap-1"><span className="w-3 h-1 bg-amber-500 inline-block rounded" style={{borderTop:'2px dashed'}} /> Target</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={revenueTrendData}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 10 }} interval={2} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} tickFormatter={v => `$${v}K`} />
            <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
              formatter={(v: any) => [`$${v}K`, '']} />
            <Area type="monotone" dataKey="revenue" stroke="#6366f1" fill="url(#revGrad)" strokeWidth={2} name="Revenue" />
            <Area type="monotone" dataKey="collections" stroke="#10b981" fill="url(#colGrad)" strokeWidth={2} name="Collections" />
            <Line type="monotone" dataKey="target" stroke="#f59e0b" strokeDasharray="4 4" strokeWidth={1.5} dot={false} name="Target" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Payer Mix & Collection Rate */}
      <div className="grid grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Revenue by Payer</h2>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie data={payerMixData} cx="50%" cy="50%" innerRadius={55} outerRadius={85}
                  dataKey="value" paddingAngle={2}>
                  {payerMixData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
                  formatter={(v: any) => [`${v}%`, '']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {payerMixData.map((p, i) => (
                <div key={p.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                    <span className="text-xs text-slate-300">{p.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-medium text-white">{p.value}%</span>
                    <span className="text-xs text-slate-500 ml-2">${(p.amount / 1000).toFixed(1)}M</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Collection Rate Trend</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={collectionRateData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 10 }} />
              <YAxis domain={[74, 98]} tick={{ fill: '#94a3b8', fontSize: 10 }} tickFormatter={v => `${v}%`} />
              <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
                formatter={(v: any) => [`${v}%`, '']} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Line type="monotone" dataKey="medicare" stroke="#6366f1" strokeWidth={2} dot={{ r: 3 }} name="Medicare" />
              <Line type="monotone" dataKey="commercial" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} name="Commercial" />
              <Line type="monotone" dataKey="medicaid" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} name="Medicaid" />
              <Line type="monotone" dataKey="overall" stroke="#06b6d4" strokeWidth={2} strokeDasharray="4 4" dot={{ r: 3 }} name="Overall" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AR Aging Stacked Bar */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-white mb-4">AR Aging by Payer ($K)</h2>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={arAgingData} barSize={36}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="payer" tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} tickFormatter={v => `$${v}K`} />
            <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
              formatter={(v: any) => [`$${v}K`, '']} />
            <Legend wrapperStyle={{ fontSize: '11px' }} />
            <Bar dataKey="0-30" stackId="a" fill="#10b981" name="0–30 Days" />
            <Bar dataKey="31-60" stackId="a" fill="#f59e0b" name="31–60 Days" />
            <Bar dataKey="61-90" stackId="a" fill="#ef4444" name="61–90 Days" />
            <Bar dataKey="90+" stackId="a" fill="#7c3aed" name="90+ Days" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Top 10 Procedures */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Top 10 Revenue Procedures</h2>
          <button className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors">
            <Filter className="w-3 h-3" /> Filter <ChevronDown className="w-3 h-3" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                {['#', 'Code', 'Description', 'Volume', 'Charges', 'Collections', 'Rate'].map(h => (
                  <th key={h} className="text-left text-xs text-slate-400 font-medium pb-3 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {topProcedures.map(p => (
                <tr key={p.rank} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 pr-4 text-slate-500 text-xs">{p.rank}</td>
                  <td className="py-3 pr-4">
                    <span className="bg-indigo-900/40 text-indigo-300 px-2 py-0.5 rounded text-xs font-mono">{p.code}</span>
                  </td>
                  <td className="py-3 pr-4 text-slate-300 text-xs">{p.description}</td>
                  <td className="py-3 pr-4 text-white text-xs font-medium">{p.volume.toLocaleString()}</td>
                  <td className="py-3 pr-4 text-white text-xs">{formatCurrency(p.charges)}</td>
                  <td className="py-3 pr-4 text-emerald-400 text-xs font-medium">{formatCurrency(p.collections)}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-700 rounded-full">
                        <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${p.rate}%` }} />
                      </div>
                      <span className={`text-xs font-medium ${p.rate >= 88 ? 'text-emerald-400' : 'text-amber-400'}`}>{p.rate}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Leakage & MoM Comparison */}
      <div className="grid grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Revenue Leakage Summary</h2>
          <div className="space-y-3">
            {leakageSummary.map(l => (
              <div key={l.category} className="flex items-center justify-between p-3 bg-slate-800/40 rounded-lg">
                <div>
                  <div className="text-sm text-white font-medium">{l.category}</div>
                  <div className="text-xs text-slate-400">{l.claims} claims affected</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-red-400">${(l.amount / 1000).toFixed(1)}K</div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    l.status === 'High' ? 'bg-red-900/40 text-red-400' :
                    l.status === 'Medium' ? 'bg-amber-900/40 text-amber-400' :
                    'bg-slate-700 text-slate-400'
                  }`}>{l.status}</span>
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between pt-3 border-t border-slate-700">
              <span className="text-sm font-semibold text-white">Total Leakage</span>
              <span className="text-lg font-bold text-red-400">$342K</span>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Month-over-Month Comparison</h2>
          <div className="space-y-2">
            {momComparison.map(m => (
              <div key={m.metric} className="flex items-center justify-between p-2.5 bg-slate-800/40 rounded-lg">
                <span className="text-xs text-slate-300">{m.metric}</span>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400">
                    {typeof m.current === 'number' && m.current > 1000 ? formatCurrency(m.current) : `${m.current}${m.metric.includes('Rate') || m.metric.includes('rate') || m.metric === 'Denial Rate' || m.metric === 'First Pass Rate' ? '%' : ''}`}
                  </span>
                  <span className={`flex items-center text-xs font-semibold ${m.change > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {m.change > 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {Math.abs(m.change)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
