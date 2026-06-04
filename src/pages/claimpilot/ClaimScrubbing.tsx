import React, { useState, useEffect } from 'react';
import {
  CheckCircle, XCircle, AlertTriangle, Zap, DollarSign,
  FileText, Play, ChevronDown, ChevronUp, Edit3, X, Check,
  RefreshCw, Shield, TrendingUp, Search, Filter
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell
} from 'recharts';

// ─── Types ───────────────────────────────────────────────────────────────────

interface ScrubbingRule {
  id: string;
  name: string;
  category: string;
  enabled: boolean;
  triggeredCount: number;
}

interface ClaimError {
  type: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  autoFixable: boolean;
}

interface ScrubClaim {
  id: string;
  patientName: string;
  dob: string;
  payer: string;
  amount: number;
  errors: ClaimError[];
  severity: 'high' | 'medium' | 'low' | 'clean';
  autoFixAvailable: boolean;
  status: 'pending' | 'scrubbed' | 'fixed' | 'manual-review';
  submittedDate: string;
  cpt: string;
  icd10: string;
  provider: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const RULES: ScrubbingRule[] = [
  { id: 'R01', name: 'Missing Modifier', category: 'Coding', enabled: true, triggeredCount: 34 },
  { id: 'R02', name: 'Invalid Diagnosis Code', category: 'Diagnosis', enabled: true, triggeredCount: 28 },
  { id: 'R03', name: 'Date of Service Inconsistency', category: 'Dates', enabled: true, triggeredCount: 19 },
  { id: 'R04', name: 'Duplicate Claim Submission', category: 'Billing', enabled: true, triggeredCount: 12 },
  { id: 'R05', name: 'Missing NPI', category: 'Provider', enabled: true, triggeredCount: 9 },
  { id: 'R06', name: 'Unbundling Detected', category: 'Coding', enabled: true, triggeredCount: 7 },
  { id: 'R07', name: 'Invalid Place of Service', category: 'Facility', enabled: true, triggeredCount: 6 },
  { id: 'R08', name: 'Timely Filing Limit Risk', category: 'Compliance', enabled: true, triggeredCount: 5 },
  { id: 'R09', name: 'Missing Prior Authorization', category: 'Authorization', enabled: true, triggeredCount: 4 },
  { id: 'R10', name: 'Gender/Diagnosis Mismatch', category: 'Clinical', enabled: true, triggeredCount: 3 },
  { id: 'R11', name: 'Age/Procedure Mismatch', category: 'Clinical', enabled: false, triggeredCount: 2 },
  { id: 'R12', name: 'Invalid Referring Provider', category: 'Provider', enabled: true, triggeredCount: 2 },
  { id: 'R13', name: 'Coordination of Benefits Missing', category: 'Billing', enabled: true, triggeredCount: 1 },
  { id: 'R14', name: 'Diagnosis Pointer Mismatch', category: 'Coding', enabled: true, triggeredCount: 1 },
  { id: 'R15', name: 'Revenue Code Conflict', category: 'Billing', enabled: false, triggeredCount: 0 },
];

const INITIAL_CLAIMS: ScrubClaim[] = [
  {
    id: 'CLM-2024-0012',
    patientName: 'Robert Martinez',
    dob: '1958-03-12',
    payer: 'Blue Cross Blue Shield',
    amount: 4200,
    errors: [
      { type: 'Missing Modifier', description: 'CPT 27447 missing modifier -RT or -LT', severity: 'high', autoFixable: true },
      { type: 'Invalid Diagnosis Code', description: 'ICD-10 M17.1 requires 5th character', severity: 'medium', autoFixable: true },
    ],
    severity: 'high',
    autoFixAvailable: true,
    status: 'pending',
    submittedDate: '2024-06-01',
    cpt: '27447',
    icd10: 'M17.1',
    provider: 'Dr. Sarah Chen',
  },
  {
    id: 'CLM-2024-0019',
    patientName: 'Linda Thompson',
    dob: '1945-11-28',
    payer: 'Medicare',
    amount: 1890,
    errors: [
      { type: 'Date Inconsistency', description: 'DOS precedes referral date by 3 days', severity: 'high', autoFixable: false },
    ],
    severity: 'high',
    autoFixAvailable: false,
    status: 'pending',
    submittedDate: '2024-06-02',
    cpt: '99213',
    icd10: 'E11.65',
    provider: 'Dr. James Park',
  },
  {
    id: 'CLM-2024-0031',
    patientName: 'David Kim',
    dob: '1972-07-04',
    payer: 'Aetna',
    amount: 3150,
    errors: [
      { type: 'Missing NPI', description: 'Referring provider NPI not populated', severity: 'medium', autoFixable: true },
      { type: 'Diagnosis Pointer Mismatch', description: 'CPT 93000 not linked to correct DX pointer', severity: 'low', autoFixable: true },
    ],
    severity: 'medium',
    autoFixAvailable: true,
    status: 'pending',
    submittedDate: '2024-06-02',
    cpt: '93000',
    icd10: 'I10',
    provider: 'Dr. Maria Rodriguez',
  },
  {
    id: 'CLM-2024-0044',
    patientName: 'Susan White',
    dob: '1963-02-19',
    payer: 'United Healthcare',
    amount: 720,
    errors: [
      { type: 'Unbundling', description: 'CPT 99213 + 36415 can be billed as 99213 only', severity: 'medium', autoFixable: false },
    ],
    severity: 'medium',
    autoFixAvailable: false,
    status: 'pending',
    submittedDate: '2024-06-03',
    cpt: '99213',
    icd10: 'Z00.00',
    provider: 'Dr. James Park',
  },
  {
    id: 'CLM-2024-0057',
    patientName: 'George Brown',
    dob: '1980-09-11',
    payer: 'Cigna',
    amount: 5600,
    errors: [],
    severity: 'clean',
    autoFixAvailable: false,
    status: 'scrubbed',
    submittedDate: '2024-06-03',
    cpt: '27130',
    icd10: 'M16.11',
    provider: 'Dr. Sarah Chen',
  },
  {
    id: 'CLM-2024-0063',
    patientName: 'Patricia Davis',
    dob: '1955-06-30',
    payer: 'Medicaid',
    amount: 430,
    errors: [
      { type: 'Invalid Place of Service', description: 'POS 11 (Office) mismatch with facility billing', severity: 'low', autoFixable: true },
    ],
    severity: 'low',
    autoFixAvailable: true,
    status: 'pending',
    submittedDate: '2024-06-04',
    cpt: '99202',
    icd10: 'J06.9',
    provider: 'Dr. Maria Rodriguez',
  },
  {
    id: 'CLM-2024-0078',
    patientName: 'James Wilson',
    dob: '1990-12-05',
    payer: 'Blue Cross Blue Shield',
    amount: 2100,
    errors: [],
    severity: 'clean',
    autoFixAvailable: false,
    status: 'fixed',
    submittedDate: '2024-06-04',
    cpt: '29881',
    icd10: 'S83.201A',
    provider: 'Dr. Sarah Chen',
  },
];

const ERROR_BREAKDOWN = [
  { name: 'Missing Modifier', count: 34, color: '#ef4444' },
  { name: 'Invalid DX Code', count: 28, color: '#f97316' },
  { name: 'Date Inconsistency', count: 19, color: '#eab308' },
  { name: 'Duplicate Claim', count: 12, color: '#a855f7' },
  { name: 'Missing NPI', count: 9, color: '#06b6d4' },
  { name: 'Unbundling', count: 7, color: '#3b82f6' },
  { name: 'Other', count: 18, color: '#6b7280' },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

const StatCard: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
  color: string;
}> = ({ icon, label, value, sub, color }) => (
  <div className="kpi-card">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-slate-400 mb-1">{label}</p>
        <p className={`text-2xl font-bold ${color}`}>{value}</p>
        {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
      </div>
      <div className={`p-2 rounded-lg bg-slate-800/60`}>{icon}</div>
    </div>
  </div>
);

const SeverityBadge: React.FC<{ severity: ScrubClaim['severity'] }> = ({ severity }) => {
  const map = {
    high: 'badge-danger',
    medium: 'badge-warning',
    low: 'badge-info',
    clean: 'badge-success',
  };
  return <span className={`badge-base ${map[severity]} capitalize`}>{severity === 'clean' ? '✓ Clean' : severity}</span>;
};

const StatusBadge: React.FC<{ status: ScrubClaim['status'] }> = ({ status }) => {
  const map: Record<string, string> = {
    pending: 'badge-warning',
    scrubbed: 'badge-info',
    fixed: 'badge-success',
    'manual-review': 'badge-danger',
  };
  const label: Record<string, string> = {
    pending: 'Pending',
    scrubbed: 'Scrubbed',
    fixed: 'Fixed',
    'manual-review': 'Manual Review',
  };
  return <span className={`badge-base ${map[status]}`}>{label[status]}</span>;
};

// ─── Edit Modal ───────────────────────────────────────────────────────────────

const EditClaimModal: React.FC<{
  claim: ScrubClaim;
  onClose: () => void;
  onSave: (updated: ScrubClaim) => void;
}> = ({ claim, onClose, onSave }) => {
  const [cpt, setCpt] = useState(claim.cpt);
  const [icd10, setIcd10] = useState(claim.icd10);
  const [notes, setNotes] = useState('');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="glass-card w-full max-w-lg mx-4 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white">Manual Fix — {claim.id}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-xs text-slate-400 mb-1">Patient</p>
            <p className="text-white font-medium">{claim.patientName}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1">CPT Code</label>
              <input
                type="text"
                value={cpt}
                onChange={(e) => setCpt(e.target.value)}
                className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">ICD-10 Code</label>
              <input
                type="text"
                value={icd10}
                onChange={(e) => setIcd10(e.target.value)}
                className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <p className="text-xs text-slate-400 mb-2">Errors to Resolve</p>
            <div className="space-y-2">
              {claim.errors.map((err, i) => (
                <div key={i} className="bg-slate-800/40 rounded-lg p-3 border border-slate-700">
                  <div className="flex items-center gap-2 mb-1">
                    <AlertTriangle size={12} className="text-amber-400" />
                    <span className="text-xs font-medium text-amber-400">{err.type}</span>
                  </div>
                  <p className="text-xs text-slate-300">{err.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-400 block mb-1">Notes / Justification</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="Document reason for manual edit..."
              className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500 resize-none"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={() => onSave({ ...claim, cpt, icd10, status: 'fixed', errors: [], severity: 'clean' })}
            className="btn-primary flex-1 flex items-center justify-center gap-2"
          >
            <Check size={16} />
            Save & Mark Fixed
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800/60 transition-colors text-sm"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────

const ClaimScrubbing: React.FC = () => {
  const [claims, setClaims] = useState<ScrubClaim[]>(INITIAL_CLAIMS);
  const [rules, setRules] = useState<ScrubbingRule[]>(RULES);
  const [editClaim, setEditClaim] = useState<ScrubClaim | null>(null);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [scrubProgress, setScrubProgress] = useState(0);
  const [search, setSearch] = useState('');
  const [rulesOpen, setRulesOpen] = useState(true);
  const [fixingId, setFixingId] = useState<string | null>(null);

  const filtered = claims.filter(
    (c) =>
      c.id.toLowerCase().includes(search.toLowerCase()) ||
      c.patientName.toLowerCase().includes(search.toLowerCase())
  );

  const handleScrubAll = () => {
    setIsScrubbing(true);
    setScrubProgress(0);
    const interval = setInterval(() => {
      setScrubProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setIsScrubbing(false);
          setClaims((prev) =>
            prev.map((c) =>
              c.status === 'pending' && c.errors.length === 0
                ? { ...c, status: 'scrubbed' }
                : c
            )
          );
          return 100;
        }
        return p + 4;
      });
    }, 80);
  };

  const handleAutoFix = (id: string) => {
    setFixingId(id);
    setTimeout(() => {
      setClaims((prev) =>
        prev.map((c) =>
          c.id === id
            ? {
                ...c,
                errors: c.errors.filter((e) => !e.autoFixable),
                status:
                  c.errors.filter((e) => !e.autoFixable).length === 0
                    ? 'fixed'
                    : 'manual-review',
                severity:
                  c.errors.filter((e) => !e.autoFixable).length === 0
                    ? 'clean'
                    : c.severity,
                autoFixAvailable: c.errors.some((e) => !e.autoFixable),
              }
            : c
        )
      );
      setFixingId(null);
    }, 1200);
  };

  const handleSaveFix = (updated: ScrubClaim) => {
    setClaims((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    setEditClaim(null);
  };

  const toggleRule = (id: string) => {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Shield className="text-blue-400" size={28} />
            Claim Scrubbing
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Automated pre-submission error detection and correction
          </p>
        </div>
        <button
          onClick={handleScrubAll}
          disabled={isScrubbing}
          className="btn-primary flex items-center gap-2 disabled:opacity-60"
        >
          {isScrubbing ? (
            <RefreshCw size={16} className="animate-spin" />
          ) : (
            <Play size={16} />
          )}
          Scrub All Claims
        </button>
      </div>

      {/* Scrub Progress */}
      {isScrubbing && (
        <div className="glass-card p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-300">Scrubbing claims batch...</span>
            <span className="text-sm font-semibold text-blue-400">{scrubProgress}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-100"
              style={{ width: `${scrubProgress}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 mt-2">
            Processing {claims.length} claims against {rules.filter((r) => r.enabled).length} active rules...
          </p>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<FileText size={20} className="text-blue-400" />}
          label="Claims Scrubbed"
          value="1,247"
          sub="This month"
          color="text-blue-400"
        />
        <StatCard
          icon={<XCircle size={20} className="text-red-400" />}
          label="Errors Found"
          value="127"
          sub="Across all claims"
          color="text-red-400"
        />
        <StatCard
          icon={<CheckCircle size={20} className="text-green-400" />}
          label="Clean Rate"
          value="98.7%"
          sub="+0.3% vs last month"
          color="text-green-400"
        />
        <StatCard
          icon={<DollarSign size={20} className="text-emerald-400" />}
          label="Value Saved"
          value="$342K"
          sub="Denial prevention"
          color="text-emerald-400"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Scrubbing Rules Panel */}
        <div className="glass-card">
          <button
            onClick={() => setRulesOpen((o) => !o)}
            className="w-full flex items-center justify-between p-1 mb-2"
          >
            <h2 className="text-base font-semibold text-white flex items-center gap-2">
              <Shield size={16} className="text-blue-400" />
              Scrubbing Rules ({rules.filter((r) => r.enabled).length}/{rules.length} active)
            </h2>
            {rulesOpen ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
          </button>

          {rulesOpen && (
            <div className="space-y-1.5 mt-3 max-h-96 overflow-y-auto pr-1">
              {rules.map((rule) => (
                <div
                  key={rule.id}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-slate-800/40 hover:bg-slate-800/60 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => toggleRule(rule.id)}
                      className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                        rule.enabled
                          ? 'bg-blue-500 border-blue-500'
                          : 'bg-transparent border-slate-600'
                      }`}
                    >
                      {rule.enabled && <Check size={10} className="text-white" />}
                    </button>
                    <div>
                      <p className="text-xs font-medium text-white">{rule.name}</p>
                      <p className="text-xs text-slate-500">{rule.category}</p>
                    </div>
                  </div>
                  {rule.triggeredCount > 0 && (
                    <span className="text-xs font-semibold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full">
                      {rule.triggeredCount}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Error Breakdown Chart */}
        <div className="glass-card xl:col-span-2">
          <h2 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
            <TrendingUp size={16} className="text-amber-400" />
            Error Breakdown by Type
          </h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={ERROR_BREAKDOWN} layout="vertical" margin={{ left: 20, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
              <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <YAxis
                type="category"
                dataKey="name"
                width={130}
                tick={{ fill: '#94a3b8', fontSize: 11 }}
              />
              <Tooltip
                contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
                labelStyle={{ color: '#f1f5f9' }}
                itemStyle={{ color: '#94a3b8' }}
              />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {ERROR_BREAKDOWN.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Claims Table */}
      <div className="glass-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h2 className="text-base font-semibold text-white flex items-center gap-2">
            <FileText size={16} className="text-blue-400" />
            Claims Scrubbing Queue
          </h2>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search claims..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-slate-800/60 border border-slate-700 rounded-lg pl-8 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 w-48"
              />
            </div>
            <button className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors">
              <Filter size={14} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                {['Claim ID', 'Patient', 'Payer', 'Amount', 'Errors', 'Severity', 'Auto-Fix', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="text-left text-xs font-medium text-slate-400 pb-3 pr-4 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.map((claim) => (
                <tr key={claim.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 pr-4 font-mono text-xs text-blue-400">{claim.id}</td>
                  <td className="py-3 pr-4">
                    <p className="text-white font-medium">{claim.patientName}</p>
                    <p className="text-xs text-slate-500">{claim.provider}</p>
                  </td>
                  <td className="py-3 pr-4 text-slate-300 text-xs">{claim.payer}</td>
                  <td className="py-3 pr-4 text-white font-semibold">${claim.amount.toLocaleString()}</td>
                  <td className="py-3 pr-4">
                    {claim.errors.length === 0 ? (
                      <span className="text-green-400 text-xs">None</span>
                    ) : (
                      <div className="space-y-1">
                        {claim.errors.map((e, i) => (
                          <div key={i} className="flex items-center gap-1">
                            <AlertTriangle size={10} className={
                              e.severity === 'high' ? 'text-red-400' :
                              e.severity === 'medium' ? 'text-amber-400' : 'text-blue-400'
                            } />
                            <span className="text-xs text-slate-300">{e.type}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </td>
                  <td className="py-3 pr-4">
                    <SeverityBadge severity={claim.severity} />
                  </td>
                  <td className="py-3 pr-4">
                    {claim.autoFixAvailable ? (
                      <span className="flex items-center gap-1 text-xs text-green-400">
                        <CheckCircle size={12} /> Yes
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs text-slate-500">
                        <XCircle size={12} /> No
                      </span>
                    )}
                  </td>
                  <td className="py-3 pr-4">
                    <StatusBadge status={claim.status} />
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      {claim.autoFixAvailable && claim.status === 'pending' && (
                        <button
                          onClick={() => handleAutoFix(claim.id)}
                          disabled={fixingId === claim.id}
                          className="text-xs px-2.5 py-1 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30 transition-colors flex items-center gap-1 disabled:opacity-60"
                        >
                          {fixingId === claim.id ? (
                            <RefreshCw size={10} className="animate-spin" />
                          ) : (
                            <Zap size={10} />
                          )}
                          Auto-Fix
                        </button>
                      )}
                      {claim.status === 'pending' && (
                        <button
                          onClick={() => setEditClaim(claim)}
                          className="text-xs px-2.5 py-1 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 border border-blue-500/30 transition-colors flex items-center gap-1"
                        >
                          <Edit3 size={10} />
                          Fix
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

      {/* Edit Modal */}
      {editClaim && (
        <EditClaimModal
          claim={editClaim}
          onClose={() => setEditClaim(null)}
          onSave={handleSaveFix}
        />
      )}
    </div>
  );
};

export default ClaimScrubbing;
