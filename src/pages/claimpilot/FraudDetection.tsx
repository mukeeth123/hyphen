import React, { useState } from 'react';
import {
  AlertOctagon, DollarSign, Target, Eye, TrendingUp,
  Search, Filter, ChevronRight, X, CheckCircle, AlertTriangle,
  Activity, Zap, Clock, MoreVertical, User
} from 'lucide-react';
import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Cell, LineChart, Line, Legend
} from 'recharts';

// ─── Types ────────────────────────────────────────────────────────────────────

type FraudIndicator = 'duplicate-billing' | 'unbundling' | 'upcoding' | 'phantom-billing' | 'kickback' | 'identity-theft';
type InvestigationStatus = 'flagged' | 'review' | 'confirmed' | 'cleared';

interface FlaggedClaim {
  id: string;
  patientName: string;
  provider: string;
  payer: string;
  amount: number;
  indicators: FraudIndicator[];
  riskScore: number;
  status: InvestigationStatus;
  flaggedDate: string;
  notes: string;
  aiConfidence: number;
}

interface AnomalyFeed {
  id: string;
  time: string;
  message: string;
  severity: 'critical' | 'high' | 'medium';
  claimId: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const FLAGGED_CLAIMS: FlaggedClaim[] = [
  {
    id: 'CLM-F-0041',
    patientName: 'Margaret Collins',
    provider: 'Dr. Victor Osei',
    payer: 'Blue Cross Blue Shield',
    amount: 12400,
    indicators: ['duplicate-billing', 'upcoding'],
    riskScore: 94,
    status: 'review',
    flaggedDate: '2024-06-01',
    notes: 'Same procedure billed twice within 3 days; code escalated from 99213 to 99215',
    aiConfidence: 97,
  },
  {
    id: 'CLM-F-0055',
    patientName: 'Ronald Hayes',
    provider: 'Valley Imaging Center',
    payer: 'Medicare',
    amount: 8750,
    indicators: ['phantom-billing'],
    riskScore: 91,
    status: 'flagged',
    flaggedDate: '2024-06-02',
    notes: 'Patient was admitted to different facility on DOS; service could not have been rendered',
    aiConfidence: 89,
  },
  {
    id: 'CLM-F-0067',
    patientName: 'Dorothy Peterson',
    provider: 'Summit Surgical Group',
    payer: 'Aetna',
    amount: 34200,
    indicators: ['unbundling'],
    riskScore: 78,
    status: 'flagged',
    flaggedDate: '2024-06-02',
    notes: 'Global surgical package components billed separately; should be bundled under 27447',
    aiConfidence: 85,
  },
  {
    id: 'CLM-F-0083',
    patientName: 'Harold Johnson',
    provider: 'Dr. Lisa Nguyen',
    payer: 'United Healthcare',
    amount: 5600,
    indicators: ['upcoding'],
    riskScore: 72,
    status: 'review',
    flaggedDate: '2024-06-03',
    notes: 'Documentation does not support billed complexity level; pattern across 8 patients',
    aiConfidence: 82,
  },
  {
    id: 'CLM-F-0091',
    patientName: 'Barbara Smith',
    provider: 'Coastal Pain Mgmt',
    payer: 'Cigna',
    amount: 19800,
    indicators: ['duplicate-billing', 'phantom-billing'],
    riskScore: 96,
    status: 'confirmed',
    flaggedDate: '2024-05-28',
    notes: 'Confirmed fraud — referred to OIG. Provider license suspended.',
    aiConfidence: 99,
  },
  {
    id: 'CLM-F-0104',
    patientName: 'Charles Brown',
    provider: 'Dr. Rachel Kim',
    payer: 'Medicaid',
    amount: 3200,
    indicators: ['identity-theft'],
    riskScore: 68,
    status: 'flagged',
    flaggedDate: '2024-06-04',
    notes: 'Patient ID used in two states simultaneously. Possible identity fraud.',
    aiConfidence: 76,
  },
  {
    id: 'CLM-F-0112',
    patientName: 'Nancy Wilson',
    provider: 'Harmony Behavioral Health',
    payer: 'Blue Cross Blue Shield',
    amount: 7100,
    indicators: ['unbundling', 'upcoding'],
    riskScore: 61,
    status: 'cleared',
    flaggedDate: '2024-05-25',
    notes: 'Reviewed — documentation supports billing. Cleared.',
    aiConfidence: 71,
  },
];

const ANOMALY_FEED: AnomalyFeed[] = [
  { id: 'A1', time: '2m ago', message: 'Unusual billing spike: Valley Imaging billed 47 MRI scans in 1 day (avg: 12)', severity: 'critical', claimId: 'CLM-F-0055' },
  { id: 'A2', time: '14m ago', message: 'Duplicate NPI detected: Dr. V. Osei billed from 2 different locations simultaneously', severity: 'critical', claimId: 'CLM-F-0041' },
  { id: 'A3', time: '31m ago', message: 'Upcoding pattern: 94% of E&M claims at Level 5 (expected: 12%)', severity: 'high', claimId: 'CLM-F-0083' },
  { id: 'A4', time: '1h ago', message: 'Phantom patient: SSN linked to deceased patient (DOD: 2021-03-15)', severity: 'critical', claimId: 'CLM-F-0091' },
  { id: 'A5', time: '2h ago', message: 'Billing velocity anomaly: Coastal Pain Mgmt — 340% increase vs prior 90 days', severity: 'high', claimId: 'CLM-F-0091' },
  { id: 'A6', time: '3h ago', message: 'Procedure-diagnosis mismatch flagged for 12 claims from Harmony Behavioral', severity: 'medium', claimId: 'CLM-F-0112' },
];

const HEATMAP_DATA = [
  { provider: 'Coastal Pain', risk: 96, claims: 24, atRisk: 284000 },
  { provider: 'Valley Imaging', risk: 91, claims: 47, atRisk: 411000 },
  { provider: 'Dr. V. Osei', risk: 88, claims: 18, atRisk: 223000 },
  { provider: 'Summit Surgical', risk: 78, claims: 12, atRisk: 410400 },
  { provider: 'Dr. L. Nguyen', risk: 72, claims: 31, atRisk: 173600 },
  { provider: 'Harmony Behavioral', risk: 61, claims: 9, atRisk: 63900 },
];

const PATTERN_DATA = [
  { month: 'Jan', duplicate: 4, upcoding: 9, phantom: 2, unbundling: 5 },
  { month: 'Feb', duplicate: 6, upcoding: 11, phantom: 1, unbundling: 7 },
  { month: 'Mar', duplicate: 3, upcoding: 14, phantom: 3, unbundling: 6 },
  { month: 'Apr', duplicate: 8, upcoding: 12, phantom: 4, unbundling: 4 },
  { month: 'May', duplicate: 5, upcoding: 16, phantom: 6, unbundling: 8 },
  { month: 'Jun', duplicate: 7, upcoding: 18, phantom: 5, unbundling: 9 },
];

// ─── Helper Components ────────────────────────────────────────────────────────

const KPICard: React.FC<{ icon: React.ReactNode; label: string; value: string; sub?: string; color: string }> = ({ icon, label, value, sub, color }) => (
  <div className="kpi-card">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-slate-400 mb-1">{label}</p>
        <p className={`text-2xl font-bold ${color}`}>{value}</p>
        {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
      </div>
      <div className="p-2 rounded-lg bg-slate-800/60">{icon}</div>
    </div>
  </div>
);

const indicatorConfig: Record<FraudIndicator, { label: string; color: string }> = {
  'duplicate-billing': { label: 'Duplicate Billing', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
  'unbundling': { label: 'Unbundling', color: 'bg-orange-500/20 text-orange-400 border-orange-500/30' },
  'upcoding': { label: 'Upcoding', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
  'phantom-billing': { label: 'Phantom Billing', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
  'kickback': { label: 'Kickback', color: 'bg-pink-500/20 text-pink-400 border-pink-500/30' },
  'identity-theft': { label: 'Identity Theft', color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' },
};

const statusConfig: Record<InvestigationStatus, { label: string; color: string; next?: InvestigationStatus }> = {
  flagged: { label: 'Flagged', color: 'badge-warning', next: 'review' },
  review: { label: 'Under Review', color: 'badge-info', next: undefined },
  confirmed: { label: 'Confirmed Fraud', color: 'badge-danger' },
  cleared: { label: 'Cleared', color: 'badge-success' },
};

const RiskBar: React.FC<{ score: number }> = ({ score }) => {
  const color = score >= 90 ? 'bg-red-500' : score >= 75 ? 'bg-amber-500' : score >= 60 ? 'bg-yellow-500' : 'bg-green-500';
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${score}%` }} />
      </div>
      <span className={`text-xs font-bold ${score >= 90 ? 'text-red-400' : score >= 75 ? 'text-amber-400' : 'text-yellow-400'}`}>{score}</span>
    </div>
  );
};

// ─── Detail Modal ─────────────────────────────────────────────────────────────

const InvestigationModal: React.FC<{
  claim: FlaggedClaim;
  onClose: () => void;
  onConfirm: (id: string) => void;
  onClear: (id: string) => void;
}> = ({ claim, onClose, onConfirm, onClear }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
    <div className="glass-card w-full max-w-xl mx-4 p-6 max-h-[90vh] overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Investigation — {claim.id}</h3>
        <button onClick={onClose} className="text-slate-400 hover:text-white">
          <X size={20} />
        </button>
      </div>

      <div className="space-y-4">
        {/* Status pipeline */}
        <div className="flex items-center gap-2 text-xs">
          {(['flagged', 'review', 'confirmed'] as InvestigationStatus[]).map((s, i) => (
            <React.Fragment key={s}>
              <div className={`px-3 py-1 rounded-full border ${
                claim.status === s || (s === 'confirmed' && claim.status === 'cleared')
                  ? 'bg-blue-500/20 border-blue-500 text-blue-400'
                  : 'bg-slate-800/40 border-slate-700 text-slate-500'
              }`}>
                {statusConfig[s].label}
              </div>
              {i < 2 && <ChevronRight size={12} className="text-slate-600" />}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800/40 rounded-lg p-3">
            <p className="text-xs text-slate-400 mb-1">Patient</p>
            <p className="text-white font-medium text-sm">{claim.patientName}</p>
          </div>
          <div className="bg-slate-800/40 rounded-lg p-3">
            <p className="text-xs text-slate-400 mb-1">Provider</p>
            <p className="text-white font-medium text-sm">{claim.provider}</p>
          </div>
          <div className="bg-slate-800/40 rounded-lg p-3">
            <p className="text-xs text-slate-400 mb-1">Claim Amount</p>
            <p className="text-white font-bold text-sm">${claim.amount.toLocaleString()}</p>
          </div>
          <div className="bg-slate-800/40 rounded-lg p-3">
            <p className="text-xs text-slate-400 mb-1">AI Confidence</p>
            <p className="text-red-400 font-bold text-sm">{claim.aiConfidence}%</p>
          </div>
        </div>

        <div>
          <p className="text-xs text-slate-400 mb-2">Fraud Indicators</p>
          <div className="flex flex-wrap gap-2">
            {claim.indicators.map((ind) => (
              <span key={ind} className={`badge-base border ${indicatorConfig[ind].color}`}>
                {indicatorConfig[ind].label}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-slate-800/40 rounded-lg p-3">
          <p className="text-xs text-slate-400 mb-1">AI Analysis</p>
          <p className="text-sm text-slate-300">{claim.notes}</p>
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        {(claim.status === 'flagged' || claim.status === 'review') && (
          <>
            <button
              onClick={() => { onConfirm(claim.id); onClose(); }}
              className="flex-1 px-4 py-2 rounded-lg bg-red-500/20 border border-red-500/40 text-red-400 hover:bg-red-500/30 text-sm font-medium transition-colors"
            >
              Confirm Fraud
            </button>
            <button
              onClick={() => { onClear(claim.id); onClose(); }}
              className="flex-1 px-4 py-2 rounded-lg bg-green-500/20 border border-green-500/40 text-green-400 hover:bg-green-500/30 text-sm font-medium transition-colors"
            >
              Clear Claim
            </button>
          </>
        )}
        <button onClick={onClose} className="flex-1 px-4 py-2 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800/60 text-sm transition-colors">
          Close
        </button>
      </div>
    </div>
  </div>
);

// ─── Main Component ───────────────────────────────────────────────────────────

const FraudDetection: React.FC = () => {
  const [claims, setClaims] = useState<FlaggedClaim[]>(FLAGGED_CLAIMS);
  const [selectedClaim, setSelectedClaim] = useState<FlaggedClaim | null>(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<InvestigationStatus | 'all'>('all');

  const filtered = claims.filter((c) => {
    const matchesSearch =
      c.id.toLowerCase().includes(search.toLowerCase()) ||
      c.patientName.toLowerCase().includes(search.toLowerCase()) ||
      c.provider.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === 'all' || c.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleAdvance = (id: string) => {
    setClaims((prev) =>
      prev.map((c) =>
        c.id === id && c.status === 'flagged' ? { ...c, status: 'review' } : c
      )
    );
  };

  const handleConfirm = (id: string) => {
    setClaims((prev) => prev.map((c) => (c.id === id ? { ...c, status: 'confirmed' } : c)));
  };

  const handleClear = (id: string) => {
    setClaims((prev) => prev.map((c) => (c.id === id ? { ...c, status: 'cleared' } : c)));
  };

  const totalAtRisk = claims
    .filter((c) => c.status !== 'cleared')
    .reduce((sum, c) => sum + c.amount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <AlertOctagon className="text-red-400" size={28} />
          Fraud Detection
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          AI-powered anomaly detection and fraud investigation workflow
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard icon={<AlertOctagon size={20} className="text-red-400" />} label="Flagged Claims" value="23" sub="6 new today" color="text-red-400" />
        <KPICard icon={<DollarSign size={20} className="text-amber-400" />} label="At Risk Value" value={`$${(totalAtRisk / 1000).toFixed(0)}K`} sub="Pending resolution" color="text-amber-400" />
        <KPICard icon={<Target size={20} className="text-green-400" />} label="Detection Accuracy" value="99.2%" sub="AI model precision" color="text-green-400" />
        <KPICard icon={<Eye size={20} className="text-blue-400" />} label="Open Investigations" value="4" sub="2 escalated to OIG" color="text-blue-400" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Risk Heatmap */}
        <div className="glass-card xl:col-span-2">
          <h2 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
            <Activity size={16} className="text-red-400" />
            Provider Risk Heatmap
          </h2>
          <div className="space-y-3">
            {HEATMAP_DATA.map((row) => (
              <div key={row.provider} className="flex items-center gap-4 p-3 rounded-lg bg-slate-800/40 hover:bg-slate-800/60 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-white font-medium">{row.provider}</span>
                    <span className="text-xs text-slate-400">{row.claims} claims · ${(row.atRisk / 1000).toFixed(0)}K at risk</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        row.risk >= 90 ? 'bg-red-500' : row.risk >= 75 ? 'bg-amber-500' : row.risk >= 60 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${row.risk}%` }}
                    />
                  </div>
                </div>
                <div className={`text-lg font-bold w-10 text-right ${row.risk >= 90 ? 'text-red-400' : row.risk >= 75 ? 'text-amber-400' : 'text-yellow-400'}`}>
                  {row.risk}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Anomaly Feed */}
        <div className="glass-card">
          <h2 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
            <Zap size={16} className="text-yellow-400" />
            AI Anomaly Feed
          </h2>
          <div className="space-y-3 max-h-72 overflow-y-auto">
            {ANOMALY_FEED.map((item) => (
              <div
                key={item.id}
                className={`p-3 rounded-lg border-l-2 ${
                  item.severity === 'critical'
                    ? 'bg-red-500/10 border-red-500'
                    : item.severity === 'high'
                    ? 'bg-amber-500/10 border-amber-500'
                    : 'bg-blue-500/10 border-blue-500'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs font-semibold uppercase ${
                    item.severity === 'critical' ? 'text-red-400' :
                    item.severity === 'high' ? 'text-amber-400' : 'text-blue-400'
                  }`}>
                    {item.severity}
                  </span>
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Clock size={10} /> {item.time}
                  </span>
                </div>
                <p className="text-xs text-slate-300">{item.message}</p>
                <p className="text-xs text-slate-500 mt-1 font-mono">{item.claimId}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fraud Pattern Chart */}
      <div className="glass-card">
        <h2 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
          <TrendingUp size={16} className="text-blue-400" />
          Fraud Pattern Analysis (6 Months)
        </h2>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={PATTERN_DATA}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }} labelStyle={{ color: '#f1f5f9' }} />
            <Legend wrapperStyle={{ fontSize: 12, color: '#94a3b8' }} />
            <Bar dataKey="duplicate" name="Duplicate Billing" fill="#ef4444" radius={[2, 2, 0, 0]} />
            <Bar dataKey="upcoding" name="Upcoding" fill="#f97316" radius={[2, 2, 0, 0]} />
            <Bar dataKey="phantom" name="Phantom Billing" fill="#a855f7" radius={[2, 2, 0, 0]} />
            <Bar dataKey="unbundling" name="Unbundling" fill="#06b6d4" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Flagged Claims Table */}
      <div className="glass-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h2 className="text-base font-semibold text-white flex items-center gap-2">
            <AlertTriangle size={16} className="text-amber-400" />
            Flagged Claims — Investigation Queue
          </h2>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-slate-800/60 border border-slate-700 rounded-lg pl-8 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 w-44"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as InvestigationStatus | 'all')}
              className="bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Status</option>
              <option value="flagged">Flagged</option>
              <option value="review">Under Review</option>
              <option value="confirmed">Confirmed</option>
              <option value="cleared">Cleared</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                {['Claim ID', 'Patient', 'Provider', 'Amount', 'Indicators', 'Risk Score', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="text-left text-xs font-medium text-slate-400 pb-3 pr-4 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.map((claim) => (
                <tr key={claim.id} className="hover:bg-slate-800/30 transition-colors group">
                  <td className="py-3 pr-4 font-mono text-xs text-red-400">{claim.id}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center">
                        <User size={12} className="text-slate-400" />
                      </div>
                      <span className="text-white text-sm">{claim.patientName}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-slate-300 text-xs">{claim.provider}</td>
                  <td className="py-3 pr-4 text-white font-semibold">${claim.amount.toLocaleString()}</td>
                  <td className="py-3 pr-4">
                    <div className="flex flex-wrap gap-1">
                      {claim.indicators.map((ind) => (
                        <span key={ind} className={`text-xs px-2 py-0.5 rounded-full border ${indicatorConfig[ind].color}`}>
                          {indicatorConfig[ind].label}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <RiskBar score={claim.riskScore} />
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`badge-base ${statusConfig[claim.status].color}`}>
                      {statusConfig[claim.status].label}
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedClaim(claim)}
                        className="text-xs px-2.5 py-1 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 border border-blue-500/30 transition-colors"
                      >
                        Investigate
                      </button>
                      {claim.status === 'flagged' && (
                        <button
                          onClick={() => handleAdvance(claim.id)}
                          className="text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 border border-amber-500/30 transition-colors"
                        >
                          Start Review
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {selectedClaim && (
        <InvestigationModal
          claim={selectedClaim}
          onClose={() => setSelectedClaim(null)}
          onConfirm={handleConfirm}
          onClear={handleClear}
        />
      )}
    </div>
  );
};

export default FraudDetection;
