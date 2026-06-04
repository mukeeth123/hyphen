import React, { useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import {
  Phone, Mail, AlertTriangle, FileX, Users, Clock, DollarSign,
  Filter, Search, Mail as MailIcon, ChevronDown, ArrowUpRight, ArrowDownRight, Zap
} from 'lucide-react';

const arTrendData = Array.from({ length: 90 }, (_, i) => ({
  day: `D-${90 - i}`,
  ar: 4800 - Math.random() * 200 + (i * 4),
})).map((d, i, arr) => ({ ...d, ar: Math.round(d.ar) }));

const agingTableData = [
  { payer: 'Medicare', '0-30': 1240000, '31-60': 380000, '61-90': 120000, '90+': 45000, total: 1785000 },
  { payer: 'Medicaid', '0-30': 890000, '31-60': 420000, '61-90': 210000, '90+': 130000, total: 1650000 },
  { payer: 'BlueCross', '0-30': 780000, '31-60': 290000, '61-90': 95000, '90+': 38000, total: 1203000 },
  { payer: 'Aetna', '0-30': 560000, '31-60': 210000, '61-90': 78000, '90+': 42000, total: 890000 },
  { payer: 'UnitedHealth', '0-30': 480000, '31-60': 180000, '61-90': 65000, '90+': 28000, total: 753000 },
  { payer: 'Cigna', '0-30': 320000, '31-60': 140000, '61-90': 52000, '90+': 18000, total: 530000 },
];

type ActionType = 'Call' | 'Letter' | 'Escalate' | 'Write-Off';

interface WorklistItem {
  id: string;
  patient: string;
  payer: string;
  amount: number;
  daysInAR: number;
  lastContact: string;
  nextAction: string;
  status: string;
  priority: number;
  bucket: string;
}

const worklistData: WorklistItem[] = [
  { id: 'AR-001', patient: 'James Hartley', payer: 'Medicaid', amount: 18420, daysInAR: 92, lastContact: '2026-05-15', nextAction: 'Escalate', status: 'Critical', priority: 9, bucket: '90+' },
  { id: 'AR-002', patient: 'Susan Meyers', payer: 'BlueCross', amount: 12340, daysInAR: 78, lastContact: '2026-05-22', nextAction: 'Call Payer', status: 'High', priority: 8, bucket: '61-90' },
  { id: 'AR-003', patient: 'Robert Quinn', payer: 'Aetna', amount: 9870, daysInAR: 65, lastContact: '2026-05-28', nextAction: 'Send Letter', status: 'High', priority: 8, bucket: '61-90' },
  { id: 'AR-004', patient: 'Maria Torres', payer: 'Medicare', amount: 24500, daysInAR: 112, lastContact: '2026-05-10', nextAction: 'Escalate', status: 'Critical', priority: 10, bucket: '90+' },
  { id: 'AR-005', patient: 'David Kim', payer: 'UnitedHealth', amount: 7650, daysInAR: 44, lastContact: '2026-05-30', nextAction: 'Call Payer', status: 'Medium', priority: 5, bucket: '31-60' },
  { id: 'AR-006', patient: 'Linda Chang', payer: 'Cigna', amount: 5430, daysInAR: 38, lastContact: '2026-06-01', nextAction: 'Send Letter', status: 'Medium', priority: 4, bucket: '31-60' },
  { id: 'AR-007', patient: 'Thomas Brook', payer: 'Medicaid', amount: 31200, daysInAR: 145, lastContact: '2026-04-28', nextAction: 'Write-Off', status: 'Critical', priority: 10, bucket: '90+' },
  { id: 'AR-008', patient: 'Patricia Ford', payer: 'BlueCross', amount: 14780, daysInAR: 57, lastContact: '2026-05-25', nextAction: 'Call Payer', status: 'Medium', priority: 6, bucket: '31-60' },
  { id: 'AR-009', patient: 'Carlos Ruiz', payer: 'Aetna', amount: 8920, daysInAR: 29, lastContact: '2026-06-02', nextAction: 'Monitor', status: 'Low', priority: 3, bucket: '0-30' },
  { id: 'AR-010', patient: 'Jennifer Walsh', payer: 'Medicare', amount: 19340, daysInAR: 98, lastContact: '2026-05-12', nextAction: 'Escalate', status: 'Critical', priority: 9, bucket: '90+' },
  { id: 'AR-011', patient: 'Mark Stevens', payer: 'UnitedHealth', amount: 6720, daysInAR: 21, lastContact: '2026-06-03', nextAction: 'Monitor', status: 'Low', priority: 2, bucket: '0-30' },
  { id: 'AR-012', patient: 'Angela Price', payer: 'Cigna', amount: 11450, daysInAR: 73, lastContact: '2026-05-20', nextAction: 'Call Payer', status: 'High', priority: 7, bucket: '61-90' },
];

const fmt = (v: number) => `$${(v / 1000).toFixed(1)}K`;

const statusColors: Record<string, string> = {
  Critical: 'bg-red-900/50 text-red-400 border-red-800',
  High: 'bg-orange-900/50 text-orange-400 border-orange-800',
  Medium: 'bg-amber-900/50 text-amber-400 border-amber-800',
  Low: 'bg-slate-700 text-slate-400 border-slate-600',
};

const bucketColors: Record<string, string> = {
  '0-30': 'text-emerald-400',
  '31-60': 'text-amber-400',
  '61-90': 'text-orange-400',
  '90+': 'text-red-400',
};

export default function ARFollowUp() {
  const [search, setSearch] = useState('');
  const [payerFilter, setPayerFilter] = useState('All');
  const [bucketFilter, setBucketFilter] = useState('All');
  const [actionFeedback, setActionFeedback] = useState<Record<string, string>>({});
  const [batchRunning, setBatchRunning] = useState(false);
  const [batchDone, setBatchDone] = useState(false);

  const payers = ['All', ...Array.from(new Set(worklistData.map(w => w.payer)))];
  const buckets = ['All', '0-30', '31-60', '61-90', '90+'];

  const filtered = worklistData.filter(w => {
    const matchSearch = w.patient.toLowerCase().includes(search.toLowerCase()) || w.payer.toLowerCase().includes(search.toLowerCase());
    const matchPayer = payerFilter === 'All' || w.payer === payerFilter;
    const matchBucket = bucketFilter === 'All' || w.bucket === bucketFilter;
    return matchSearch && matchPayer && matchBucket;
  });

  const handleAction = (id: string, action: ActionType) => {
    const messages: Record<ActionType, string> = {
      Call: '📞 Call initiated',
      Letter: '📨 Letter queued',
      Escalate: '🚨 Escalated',
      'Write-Off': '✍️ Write-off flagged',
    };
    setActionFeedback(prev => ({ ...prev, [id]: messages[action] }));
    setTimeout(() => setActionFeedback(prev => { const n = { ...prev }; delete n[id]; return n; }), 3000);
  };

  const handleBatchEmails = () => {
    setBatchRunning(true);
    setTimeout(() => { setBatchRunning(false); setBatchDone(true); }, 3000);
    setTimeout(() => setBatchDone(false), 6000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">AR Follow-Up</h1>
          <p className="text-slate-400 text-sm mt-1">Account receivable management & follow-up workflow</p>
        </div>
        <button onClick={handleBatchEmails}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            batchDone ? 'bg-emerald-600 text-white' :
            batchRunning ? 'bg-slate-700 text-slate-400 cursor-wait' :
            'bg-indigo-600 hover:bg-indigo-500 text-white'
          }`}>
          <Zap className="w-4 h-4" />
          {batchDone ? 'Emails Sent ✓' : batchRunning ? 'Generating...' : 'Auto-Generate Follow-Up Emails'}
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total AR Balance', value: '$4.2M', sub: 'Across all payers', icon: DollarSign, color: 'bg-red-600', trend: 'down', tv: '-2.1%' },
          { label: 'Open Accounts', value: '847', sub: '47 critical', icon: Users, color: 'bg-amber-600', trend: 'up', tv: '+12' },
          { label: 'Avg Days in AR', value: '28.4', sub: 'Target: ≤25 days', icon: Clock, color: 'bg-orange-600', trend: 'down', tv: '-1.8 days' },
          { label: 'Critical Accounts', value: '47', sub: '$1.24M at risk', icon: AlertTriangle, color: 'bg-red-700', trend: 'up', tv: '+3 this week' },
        ].map(k => (
          <div key={k.label} className="kpi-card">
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2 rounded-lg ${k.color}`}><k.icon className="w-5 h-5 text-white" /></div>
              <span className={`flex items-center text-xs font-medium ${k.trend === 'down' ? 'text-emerald-400' : 'text-red-400'}`}>
                {k.trend === 'down' ? <ArrowDownRight className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}{k.tv}
              </span>
            </div>
            <div className="text-2xl font-bold text-white mb-1">{k.value}</div>
            <div className="text-xs text-slate-400">{k.label}</div>
            <div className="text-xs text-slate-500 mt-1">{k.sub}</div>
          </div>
        ))}
      </div>

      {/* AR Trend */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-white mb-4">AR Balance Trend (Last 90 Days)</h2>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={arTrendData.filter((_, i) => i % 3 === 0)}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 9 }} interval={4} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} />
            <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
              formatter={(v: any) => [`$${(v as number / 1000).toFixed(1)}K`, 'AR Balance']} />
            <Line type="monotone" dataKey="ar" stroke="#ef4444" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Aging Table */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-white mb-4">AR Aging by Payer</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                {['Payer', '0–30 Days', '31–60 Days', '61–90 Days', '90+ Days', 'Total'].map(h => (
                  <th key={h} className="text-left text-xs text-slate-400 font-medium pb-3 pr-6">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {agingTableData.map(row => (
                <tr key={row.payer} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 pr-6 text-white font-medium text-sm">{row.payer}</td>
                  <td className="py-3 pr-6 text-emerald-400 text-sm">{fmt(row['0-30'])}</td>
                  <td className="py-3 pr-6 text-amber-400 text-sm">{fmt(row['31-60'])}</td>
                  <td className="py-3 pr-6 text-orange-400 text-sm">{fmt(row['61-90'])}</td>
                  <td className="py-3 pr-6 text-red-400 text-sm">{fmt(row['90+'])}</td>
                  <td className="py-3 pr-6 text-white font-semibold text-sm">{fmt(row.total)}</td>
                </tr>
              ))}
              <tr className="border-t border-slate-600">
                <td className="py-3 pr-6 text-white font-bold text-sm">Total</td>
                {(['0-30', '31-60', '61-90', '90+'] as const).map(b => (
                  <td key={b} className="py-3 pr-6 text-white font-bold text-sm">
                    {fmt(agingTableData.reduce((s, r) => s + r[b], 0))}
                  </td>
                ))}
                <td className="py-3 pr-6 text-white font-bold text-sm">{fmt(agingTableData.reduce((s, r) => s + r.total, 0))}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Worklist */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Account Worklist</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-slate-400" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search patient or payer..."
                className="bg-slate-800 border border-slate-700 rounded-lg pl-8 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 w-52" />
            </div>
            <select value={payerFilter} onChange={e => setPayerFilter(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500">
              {payers.map(p => <option key={p}>{p}</option>)}
            </select>
            <select value={bucketFilter} onChange={e => setBucketFilter(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500">
              {buckets.map(b => <option key={b}>{b}</option>)}
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                {['Patient', 'Payer', 'Amount', 'Days in AR', 'Last Contact', 'Next Action', 'Priority', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left text-xs text-slate-400 font-medium pb-3 pr-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(w => (
                <tr key={w.id} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 pr-3">
                    <div className="text-xs font-medium text-white">{w.patient}</div>
                    <div className="text-xs text-slate-500">{w.id}</div>
                  </td>
                  <td className="py-3 pr-3 text-xs text-slate-300">{w.payer}</td>
                  <td className="py-3 pr-3 text-xs font-semibold text-white">${w.amount.toLocaleString()}</td>
                  <td className="py-3 pr-3">
                    <span className={`text-xs font-medium ${bucketColors[w.bucket]}`}>{w.daysInAR} days</span>
                  </td>
                  <td className="py-3 pr-3 text-xs text-slate-400">{w.lastContact}</td>
                  <td className="py-3 pr-3 text-xs text-slate-300">{w.nextAction}</td>
                  <td className="py-3 pr-3">
                    <div className="flex items-center gap-1">
                      <div className="w-10 h-1.5 bg-slate-700 rounded-full">
                        <div className="h-full rounded-full" style={{
                          width: `${w.priority * 10}%`,
                          background: w.priority >= 9 ? '#ef4444' : w.priority >= 7 ? '#f59e0b' : '#10b981'
                        }} />
                      </div>
                      <span className="text-xs font-bold" style={{
                        color: w.priority >= 9 ? '#ef4444' : w.priority >= 7 ? '#f59e0b' : '#10b981'
                      }}>{w.priority}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${statusColors[w.status]}`}>{w.status}</span>
                  </td>
                  <td className="py-3 pr-3">
                    {actionFeedback[w.id] ? (
                      <span className="text-xs text-emerald-400">{actionFeedback[w.id]}</span>
                    ) : (
                      <div className="flex items-center gap-1">
                        <button onClick={() => handleAction(w.id, 'Call')}
                          className="p-1.5 bg-indigo-900/40 hover:bg-indigo-600 text-indigo-400 hover:text-white rounded transition-all" title="Call Payer">
                          <Phone className="w-3 h-3" />
                        </button>
                        <button onClick={() => handleAction(w.id, 'Letter')}
                          className="p-1.5 bg-slate-700 hover:bg-slate-600 text-slate-400 hover:text-white rounded transition-all" title="Send Letter">
                          <MailIcon className="w-3 h-3" />
                        </button>
                        <button onClick={() => handleAction(w.id, 'Escalate')}
                          className="p-1.5 bg-amber-900/40 hover:bg-amber-600 text-amber-400 hover:text-white rounded transition-all" title="Escalate">
                          <AlertTriangle className="w-3 h-3" />
                        </button>
                        <button onClick={() => handleAction(w.id, 'Write-Off')}
                          className="p-1.5 bg-red-900/40 hover:bg-red-600 text-red-400 hover:text-white rounded transition-all" title="Write-Off">
                          <FileX className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 text-xs text-slate-500">
            Showing {filtered.length} of {worklistData.length} accounts
          </div>
        </div>
      </div>
    </div>
  );
}
