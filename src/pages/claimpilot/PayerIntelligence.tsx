import React, { useState } from 'react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import {
  TrendingUp, TrendingDown, AlertTriangle, DollarSign, Clock,
  ChevronDown, ChevronUp, Shield, Zap, Star
} from 'lucide-react';

interface Payer {
  name: string;
  denialRate: number;
  avgPayDays: number;
  contractRate: number;
  totalPaid: number;
  firstPassRate: number;
  appealSuccessRate: number;
  score: number;
  trend: 'up' | 'down' | 'stable';
  topDenials: { code: string; desc: string; count: number }[];
  negotiationFlag: boolean;
  negotiationReason?: string;
}

const payers: Payer[] = [
  {
    name: 'Medicare', denialRate: 5.2, avgPayDays: 14, contractRate: 94.1, totalPaid: 9481000,
    firstPassRate: 94.8, appealSuccessRate: 72.3, score: 92, trend: 'stable',
    topDenials: [
      { code: 'CO-4', desc: 'Insufficient documentation', count: 48 },
      { code: 'CO-29', desc: 'Time limit expired', count: 31 },
      { code: 'CO-11', desc: 'Diagnosis inconsistent', count: 22 },
    ],
    negotiationFlag: false,
  },
  {
    name: 'BlueCross', denialRate: 8.4, avgPayDays: 22, contractRate: 91.2, totalPaid: 4067000,
    firstPassRate: 91.6, appealSuccessRate: 68.1, score: 84, trend: 'up',
    topDenials: [
      { code: 'CO-4', desc: 'Insufficient documentation', count: 64 },
      { code: 'CO-97', desc: 'Service included in global', count: 41 },
      { code: 'CO-22', desc: 'Coordination of Benefits', count: 35 },
    ],
    negotiationFlag: false,
  },
  {
    name: 'Aetna', denialRate: 11.7, avgPayDays: 28, contractRate: 87.4, totalPaid: 2507000,
    firstPassRate: 88.3, appealSuccessRate: 61.4, score: 74, trend: 'down',
    topDenials: [
      { code: 'CO-50', desc: 'Medically not necessary', count: 88 },
      { code: 'CO-4', desc: 'Insufficient documentation', count: 72 },
      { code: 'CO-15', desc: 'Invalid authorization', count: 54 },
    ],
    negotiationFlag: true, negotiationReason: 'Denial rate 41% above contract benchmark',
  },
  {
    name: 'UnitedHealth', denialRate: 9.8, avgPayDays: 25, contractRate: 89.6, totalPaid: 2060000,
    firstPassRate: 90.2, appealSuccessRate: 64.8, score: 79, trend: 'down',
    topDenials: [
      { code: 'CO-167', desc: 'Diagnosis not covered', count: 56 },
      { code: 'CO-50', desc: 'Medically not necessary', count: 48 },
      { code: 'CO-4', desc: 'Insufficient documentation', count: 39 },
    ],
    negotiationFlag: true, negotiationReason: 'Payment velocity 12 days slower than contract terms',
  },
  {
    name: 'Cigna', denialRate: 10.3, avgPayDays: 31, contractRate: 86.8, totalPaid: 1217000,
    firstPassRate: 89.7, appealSuccessRate: 59.2, score: 71, trend: 'down',
    topDenials: [
      { code: 'CO-4', desc: 'Insufficient documentation', count: 44 },
      { code: 'CO-22', desc: 'Coordination of Benefits', count: 38 },
      { code: 'CO-19', desc: 'Claim number invalid', count: 27 },
    ],
    negotiationFlag: true, negotiationReason: 'Contract rate compliance below 90% threshold',
  },
  {
    name: 'Medicaid', denialRate: 14.2, avgPayDays: 35, contractRate: 82.3, totalPaid: 4641000,
    firstPassRate: 85.8, appealSuccessRate: 52.1, score: 62, trend: 'down',
    topDenials: [
      { code: 'CO-50', desc: 'Medically not necessary', count: 112 },
      { code: 'CO-29', desc: 'Time limit expired', count: 94 },
      { code: 'CO-16', desc: 'Lacks information', count: 78 },
    ],
    negotiationFlag: false,
  },
  {
    name: 'Humana', denialRate: 7.9, avgPayDays: 21, contractRate: 90.4, totalPaid: 892000,
    firstPassRate: 92.1, appealSuccessRate: 66.4, score: 82, trend: 'up',
    topDenials: [
      { code: 'CO-4', desc: 'Insufficient documentation', count: 34 },
      { code: 'CO-11', desc: 'Diagnosis inconsistent', count: 28 },
      { code: 'CO-97', desc: 'Service included in global', count: 19 },
    ],
    negotiationFlag: false,
  },
  {
    name: 'Anthem', denialRate: 9.1, avgPayDays: 27, contractRate: 88.7, totalPaid: 724000,
    firstPassRate: 90.9, appealSuccessRate: 63.8, score: 77, trend: 'stable',
    topDenials: [
      { code: 'CO-50', desc: 'Medically not necessary', count: 42 },
      { code: 'CO-4', desc: 'Insufficient documentation', count: 36 },
      { code: 'CO-15', desc: 'Invalid authorization', count: 29 },
    ],
    negotiationFlag: false,
  },
  {
    name: 'Tricare', denialRate: 6.3, avgPayDays: 18, contractRate: 93.2, totalPaid: 412000,
    firstPassRate: 93.7, appealSuccessRate: 70.1, score: 89, trend: 'up',
    topDenials: [
      { code: 'CO-29', desc: 'Time limit expired', count: 22 },
      { code: 'CO-4', desc: 'Insufficient documentation', count: 18 },
      { code: 'CO-11', desc: 'Diagnosis inconsistent', count: 12 },
    ],
    negotiationFlag: false,
  },
  {
    name: 'BCBS Federal', denialRate: 7.1, avgPayDays: 20, contractRate: 91.8, totalPaid: 347000,
    firstPassRate: 92.9, appealSuccessRate: 67.2, score: 86, trend: 'stable',
    topDenials: [
      { code: 'CO-4', desc: 'Insufficient documentation', count: 26 },
      { code: 'CO-22', desc: 'Coordination of Benefits', count: 20 },
      { code: 'CO-97', desc: 'Service included in global', count: 14 },
    ],
    negotiationFlag: false,
  },
];

const complianceData = payers.map(p => ({
  name: p.name,
  contracted: p.contractRate,
  actual: p.contractRate - (Math.random() * 4),
  gap: +(Math.random() * 4).toFixed(1),
}));

const radarData = (payer: Payer) => [
  { metric: 'Denial Rate', value: 100 - payer.denialRate * 5 },
  { metric: 'Pay Speed', value: 100 - payer.avgPayDays * 2 },
  { metric: 'Contract Rate', value: payer.contractRate },
  { metric: 'First Pass', value: payer.firstPassRate },
  { metric: 'Appeal Win', value: payer.appealSuccessRate },
];

const scoreColor = (s: number) =>
  s >= 85 ? 'text-emerald-400' : s >= 75 ? 'text-amber-400' : 'text-red-400';

const scoreBg = (s: number) =>
  s >= 85 ? 'bg-emerald-900/30 border-emerald-800' : s >= 75 ? 'bg-amber-900/30 border-amber-800' : 'bg-red-900/30 border-red-800';

export default function PayerIntelligence() {
  const [selectedPayer, setSelectedPayer] = useState<Payer | null>(null);
  const [sortBy, setSortBy] = useState<'score' | 'denialRate' | 'avgPayDays'>('score');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const sorted = [...payers].sort((a, b) => {
    const aVal = a[sortBy];
    const bVal = b[sortBy];
    return sortDir === 'desc' ? (bVal as number) - (aVal as number) : (aVal as number) - (bVal as number);
  });

  const toggleSort = (field: typeof sortBy) => {
    if (sortBy === field) setSortDir(d => d === 'desc' ? 'asc' : 'desc');
    else { setSortBy(field); setSortDir('desc'); }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Payer Intelligence</h1>
          <p className="text-slate-400 text-sm mt-1">Payer performance scorecards, trends & negotiation intelligence</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> Performing</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" /> At Risk</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" /> Underperforming</span>
        </div>
      </div>

      {/* Negotiation Flags */}
      {payers.filter(p => p.negotiationFlag).length > 0 && (
        <div className="glass-card p-4 border border-amber-800/50 bg-amber-900/10">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-semibold text-amber-400">Negotiation Opportunities</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {payers.filter(p => p.negotiationFlag).map(p => (
              <div key={p.name} className="flex items-start gap-3 p-3 bg-amber-900/20 rounded-lg border border-amber-800/30">
                <Zap className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm font-medium text-white">{p.name}</div>
                  <div className="text-xs text-amber-300 mt-0.5">{p.negotiationReason}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Payer Scorecards */}
      <div className="grid grid-cols-5 gap-4">
        {sorted.map(p => (
          <button key={p.name} onClick={() => setSelectedPayer(selectedPayer?.name === p.name ? null : p)}
            className={`glass-card p-4 text-left transition-all cursor-pointer hover:border-indigo-500/50 ${
              selectedPayer?.name === p.name ? 'border-indigo-500 ring-1 ring-indigo-500/50' : ''
            }`}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-white truncate">{p.name}</span>
              {p.negotiationFlag && <AlertTriangle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />}
            </div>
            <div className={`text-3xl font-bold mb-2 ${scoreColor(p.score)}`}>{p.score}</div>
            <div className="text-xs text-slate-400 mb-3">Payer Score</div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Denial Rate</span>
                <span className={p.denialRate > 10 ? 'text-red-400' : p.denialRate > 7 ? 'text-amber-400' : 'text-emerald-400'}>
                  {p.denialRate}%
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Avg Pay Days</span>
                <span className={p.avgPayDays > 28 ? 'text-red-400' : p.avgPayDays > 20 ? 'text-amber-400' : 'text-emerald-400'}>
                  {p.avgPayDays}d
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Contract Rate</span>
                <span className={p.contractRate >= 90 ? 'text-emerald-400' : 'text-amber-400'}>
                  {p.contractRate}%
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Total Paid</span>
                <span className="text-white font-medium">${(p.totalPaid / 1000000).toFixed(1)}M</span>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1">
              {p.trend === 'up' ? <TrendingUp className="w-3 h-3 text-emerald-400" /> :
               p.trend === 'down' ? <TrendingDown className="w-3 h-3 text-red-400" /> :
               <span className="w-3 h-3 border border-slate-500 rounded-full" />}
              <span className={`text-xs ${p.trend === 'up' ? 'text-emerald-400' : p.trend === 'down' ? 'text-red-400' : 'text-slate-400'}`}>
                {p.trend === 'up' ? 'Improving' : p.trend === 'down' ? 'Declining' : 'Stable'}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Selected Payer Detail */}
      {selectedPayer && (
        <div className="glass-card p-6 border border-indigo-500/30">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white">{selectedPayer.name} — Detailed Analysis</h2>
            <button onClick={() => setSelectedPayer(null)} className="text-slate-400 hover:text-white text-xs">Close ✕</button>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-1">
              <h3 className="text-sm font-medium text-slate-300 mb-3">Performance Radar</h3>
              <ResponsiveContainer width="100%" height={200}>
                <RadarChart data={radarData(selectedPayer)}>
                  <PolarGrid stroke="#1e293b" />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: '#94a3b8', fontSize: 9 }} />
                  <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="col-span-1">
              <h3 className="text-sm font-medium text-slate-300 mb-3">Top Denial Codes</h3>
              <div className="space-y-3">
                {selectedPayer.topDenials.map(d => (
                  <div key={d.code} className="flex items-start justify-between p-3 bg-slate-800/40 rounded-lg">
                    <div>
                      <span className="text-xs font-mono font-bold text-red-400">{d.code}</span>
                      <div className="text-xs text-slate-300 mt-0.5">{d.desc}</div>
                    </div>
                    <span className="text-xs font-bold text-white">{d.count}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-1">
              <h3 className="text-sm font-medium text-slate-300 mb-3">Key Metrics</h3>
              <div className="space-y-3">
                {[
                  { label: 'First Pass Rate', value: `${selectedPayer.firstPassRate}%`, color: 'text-emerald-400' },
                  { label: 'Appeal Success Rate', value: `${selectedPayer.appealSuccessRate}%`, color: 'text-indigo-400' },
                  { label: 'Denial Rate', value: `${selectedPayer.denialRate}%`, color: 'text-red-400' },
                  { label: 'Avg Payment Days', value: `${selectedPayer.avgPayDays} days`, color: 'text-amber-400' },
                  { label: 'Contract Compliance', value: `${selectedPayer.contractRate}%`, color: 'text-cyan-400' },
                  { label: 'Total Paid YTD', value: `$${(selectedPayer.totalPaid / 1000000).toFixed(2)}M`, color: 'text-white' },
                ].map(m => (
                  <div key={m.label} className="flex items-center justify-between p-2 bg-slate-800/40 rounded">
                    <span className="text-xs text-slate-400">{m.label}</span>
                    <span className={`text-xs font-semibold ${m.color}`}>{m.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Denial Rate Comparison Chart */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Denial Rate Comparison by Payer</h2>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={payers} barSize={28} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
            <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 10 }} tickFormatter={v => `${v}%`} domain={[0, 18]} />
            <YAxis dataKey="name" type="category" tick={{ fill: '#94a3b8', fontSize: 10 }} width={80} />
            <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
              formatter={(v: any) => [`${v}%`, 'Denial Rate']} />
            <Bar dataKey="denialRate" radius={[0, 4, 4, 0]}
              fill="#ef4444"
              label={{ position: 'right', fill: '#94a3b8', fontSize: 10, formatter: (v: any) => `${v}%` }} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Payment Velocity & Contract Compliance */}
      <div className="grid grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Payment Velocity (Avg Days)</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={payers} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 9 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} tickFormatter={v => `${v}d`} />
              <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
                formatter={(v: any) => [`${v} days`, 'Avg Pay Days']} />
              <Bar dataKey="avgPayDays" radius={[4, 4, 0, 0]}
                fill="#6366f1" name="Avg Payment Days" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Contract Compliance Table</h2>
          <div className="overflow-y-auto max-h-56">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-slate-900">
                <tr className="border-b border-slate-700">
                  {['Payer', 'Contracted', 'Actual', 'Gap'].map(h => (
                    <th key={h} className="text-left text-xs text-slate-400 font-medium pb-2 pr-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {complianceData.map(row => (
                  <tr key={row.name} className="border-b border-slate-800 hover:bg-slate-800/30">
                    <td className="py-2 pr-4 text-xs text-white">{row.name}</td>
                    <td className="py-2 pr-4 text-xs text-slate-300">{row.contracted.toFixed(1)}%</td>
                    <td className="py-2 pr-4 text-xs text-slate-300">{row.actual.toFixed(1)}%</td>
                    <td className="py-2 pr-4">
                      <span className={`text-xs font-semibold ${row.gap > 2 ? 'text-red-400' : 'text-emerald-400'}`}>
                        -{row.gap}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
