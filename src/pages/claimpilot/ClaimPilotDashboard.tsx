import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, Legend,
} from 'recharts';
import {
  FileText, CheckCircle, XCircle, DollarSign, Clock,
  AlertCircle, Plus, Mail, RefreshCw, ShieldCheck,
  TrendingUp, TrendingDown, Sparkles, ArrowRight,
  Filter, Search, ChevronDown, Eye, X,
} from 'lucide-react';
import KPICard from '../../components/shared/KPICard';
import ChartCard from '../../components/shared/ChartCard';

// ─── Types ────────────────────────────────────────────────────────────────────
type ClaimStatus = 'approved' | 'pending' | 'denied' | 'in_review' | 'appealed';

interface Claim {
  id: string;
  patient: string;
  payer: string;
  amount: number;
  status: ClaimStatus;
  serviceDate: string;
  submittedDate: string;
  icdCode: string;
  facility: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const revenueByStatusData = [
  { month: 'Jan', approved: 18200, pending: 4800, denied: 2400 },
  { month: 'Feb', approved: 19100, pending: 5100, denied: 2600 },
  { month: 'Mar', approved: 20400, pending: 4600, denied: 2700 },
  { month: 'Apr', approved: 21200, pending: 5300, denied: 2900 },
  { month: 'May', approved: 22800, pending: 4900, denied: 3100 },
  { month: 'Jun', approved: 21400, pending: 5600, denied: 2800 },
];

const denialReasonsData = [
  { reason: 'Missing Prior Auth', count: 342, amount: 287400 },
  { reason: 'Coding Error', count: 218, amount: 182600 },
  { reason: 'Duplicate Claim', count: 156, amount: 94200 },
  { reason: 'Timely Filing', count: 134, amount: 112800 },
  { reason: 'Eligibility Issue', count: 119, amount: 87400 },
  { reason: 'Medical Necessity', count: 98, amount: 76100 },
  { reason: 'Bundling Issue', count: 76, amount: 58900 },
];

const payerPerformance = [
  { payer: 'Medicare', claims: 412, approvalRate: 89.2, avgPayDays: 22, denialRate: 10.8 },
  { payer: 'Medicaid', claims: 287, approvalRate: 74.6, avgPayDays: 35, denialRate: 25.4 },
  { payer: 'Blue Cross', claims: 224, approvalRate: 82.1, avgPayDays: 18, denialRate: 17.9 },
  { payer: 'Aetna', claims: 198, approvalRate: 77.3, avgPayDays: 21, denialRate: 22.7 },
  { payer: 'Cigna', claims: 142, approvalRate: 80.4, avgPayDays: 19, denialRate: 19.6 },
  { payer: 'UnitedHealth', claims: 89, approvalRate: 71.9, avgPayDays: 28, denialRate: 28.1 },
  { payer: 'Self-Pay', claims: 47, approvalRate: 48.9, avgPayDays: 90, denialRate: 51.1 },
];

const recentClaims: (Claim & { denialReason?: string })[] = [
  { id: 'CLM-08831', patient: 'Robert Harrington', payer: 'Medicare', amount: 4280, status: 'approved', serviceDate: '2026-05-28', submittedDate: '2026-05-30', icdCode: 'E11.9', facility: 'Meridian General' },
  { id: 'CLM-08832', patient: 'Diana Flores', payer: 'Blue Cross', amount: 18750, status: 'pending', serviceDate: '2026-05-29', submittedDate: '2026-05-31', icdCode: 'I25.10', facility: 'Heart Center' },
  { id: 'CLM-08833', patient: 'Samuel Okonkwo', payer: 'Medicare', amount: 32400, status: 'denied', serviceDate: '2026-05-25', submittedDate: '2026-05-27', icdCode: 'M17.11', facility: 'Meridian Ortho', denialReason: 'Missing Prior Auth' },
  { id: 'CLM-08834', patient: 'Maria Gutierrez', payer: 'Medicaid', amount: 2850, status: 'approved', serviceDate: '2026-05-30', submittedDate: '2026-06-01', icdCode: 'Z34.32', facility: 'OB/GYN' },
  { id: 'CLM-08835', patient: 'David Kim', payer: 'Aetna', amount: 1920, status: 'in_review', serviceDate: '2026-05-26', submittedDate: '2026-05-28', icdCode: 'G43.909', facility: 'Meridian Neuro' },
  { id: 'CLM-08836', patient: 'Angela Torres', payer: 'Cigna', amount: 7640, status: 'approved', serviceDate: '2026-06-01', submittedDate: '2026-06-02', icdCode: 'J18.9', facility: 'Meridian General' },
  { id: 'CLM-08837', patient: 'Mark Patterson', payer: 'Medicare', amount: 11200, status: 'appealed', serviceDate: '2026-05-20', submittedDate: '2026-05-22', icdCode: 'N18.5', facility: 'Dialysis Center', denialReason: 'Medical Necessity' },
  { id: 'CLM-08838', patient: 'Linda Chen', payer: 'UnitedHealth', amount: 5480, status: 'denied', serviceDate: '2026-05-27', submittedDate: '2026-05-29', icdCode: 'F32.9', facility: 'Behavioral Health', denialReason: 'Eligibility Issue' },
  { id: 'CLM-08839', patient: 'James Mitchell', payer: 'Blue Cross', amount: 3920, status: 'pending', serviceDate: '2026-06-02', submittedDate: '2026-06-03', icdCode: 'K57.30', facility: 'Meridian General' },
  { id: 'CLM-08840', patient: 'Sarah Williams', payer: 'Aetna', amount: 24600, status: 'approved', serviceDate: '2026-05-31', submittedDate: '2026-06-02', icdCode: 'C34.10', facility: 'Oncology Center' },
];

const aiInsights = [
  {
    id: 1,
    icon: TrendingDown,
    color: '#EF4444',
    title: 'Denial Spike — Medicare',
    desc: 'Medicare denials increased 18% this week. Primary driver: missing prior authorization on orthopedic procedures. Recommend proactive auth workflows.',
    action: 'View Denials',
  },
  {
    id: 2,
    icon: DollarSign,
    color: '#22C55E',
    title: '$127K Recoverable in Appeals',
    desc: '23 denied claims totaling $127,400 have >80% appeal success probability. Auto-generating appeal letters now.',
    action: 'Start Appeals',
  },
  {
    id: 3,
    icon: Sparkles,
    color: '#3B9ED4',
    title: 'Coding Optimization Opportunity',
    desc: 'AI detected 14 undercoded claims this month. Recoding to more specific ICD-10 codes could recover an estimated $48,200.',
    action: 'Review Codes',
  },
];

// ─── Status Badge ─────────────────────────────────────────────────────────────
const StatusBadge: React.FC<{ status: ClaimStatus }> = ({ status }) => {
  const map: Record<ClaimStatus, { label: string; cls: string }> = {
    approved: { label: 'Approved', cls: 'badge-success' },
    pending: { label: 'Pending', cls: 'badge-warning' },
    denied: { label: 'Denied', cls: 'badge-danger' },
    in_review: { label: 'In Review', cls: 'badge-info' },
    appealed: { label: 'Appealed', cls: 'badge-purple' },
  };
  const { label, cls } = map[status];
  return <span className={`badge ${cls}`}>{label}</span>;
};

// ─── Sort helper ──────────────────────────────────────────────────────────────
type SortKey = 'payer' | 'claims' | 'approvalRate' | 'avgPayDays' | 'denialRate';

// ─── Component ────────────────────────────────────────────────────────────────
const ClaimPilotDashboard: React.FC = () => {
  const navigate = useNavigate();
  
  // State variables for claims and syncing
  const [claims, setClaims] = useState<(Claim & { denialReason?: string })[]>(recentClaims);
  const [syncing, setSyncing] = useState(false);

  // Modal form states
  const [isNewClaimModalOpen, setIsNewClaimModalOpen] = useState(false);
  const [newClaimPatient, setNewClaimPatient] = useState('');
  const [newClaimPayer, setNewClaimPayer] = useState('Medicare');
  const [newClaimAmount, setNewClaimAmount] = useState('');
  const [newClaimIcd, setNewClaimIcd] = useState('');
  const [newClaimCpt, setNewClaimCpt] = useState('');
  const [newClaimFacility, setNewClaimFacility] = useState('');

  const [sortKey, setSortKey] = useState<SortKey>('claims');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [searchClaim, setSearchClaim] = useState('');
  const [statusFilter, setStatusFilter] = useState<ClaimStatus | 'all'>('all');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortKey(key); setSortDir('desc'); }
  };

  const sortedPayers = useMemo(() => {
    return [...payerPerformance].sort((a, b) => {
      const va = a[sortKey] as number | string;
      const vb = b[sortKey] as number | string;
      return sortDir === 'asc'
        ? (va > vb ? 1 : -1)
        : (va < vb ? 1 : -1);
    });
  }, [sortKey, sortDir]);

  const filteredClaims = useMemo(() => {
    return claims.filter((c) => {
      const matchSearch = searchClaim === '' ||
        c.patient.toLowerCase().includes(searchClaim.toLowerCase()) ||
        c.id.toLowerCase().includes(searchClaim.toLowerCase());
      const matchStatus = statusFilter === 'all' || c.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [claims, searchClaim, statusFilter]);

  // Dynamic KPIs calculation based on claims state
  const kpis = useMemo(() => {
    const addedClaims = claims.filter(c => !recentClaims.some(rc => rc.id === c.id));
    const baseCount = 1247;
    const totalCount = baseCount + addedClaims.length;
    
    const approvedBase = 953;
    const approvedCount = approvedBase + addedClaims.filter(c => c.status === 'approved').length;
    const approvalRate = (approvedCount / totalCount) * 100;

    const deniedBase = 155;
    const deniedCount = deniedBase + addedClaims.filter(c => c.status === 'denied').length;
    const denialRate = (deniedCount / totalCount) * 100;

    const totalValueBase = 1247 * 18420;
    const totalValue = totalValueBase + addedClaims.reduce((sum, c) => sum + c.amount, 0);
    const avgValue = totalValue / totalCount;

    const appealsBase = 47;
    const appealsCount = appealsBase + addedClaims.filter(c => c.status === 'appealed').length;

    return {
      totalClaims: totalCount,
      approvalRate: parseFloat(approvalRate.toFixed(1)),
      denialRate: parseFloat(denialRate.toFixed(1)),
      avgValue: Math.round(avgValue),
      arAging: 28,
      appealsPending: appealsCount
    };
  }, [claims]);

  const handleCreateClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClaimPatient || !newClaimAmount || !newClaimIcd || !newClaimCpt || !newClaimFacility) {
      toast.error('Please fill in all fields.');
      return;
    }

    const amountNum = parseFloat(newClaimAmount);
    if (isNaN(amountNum) || amountNum <= 0) {
      toast.error('Please enter a valid amount.');
      return;
    }

    const newClaimId = `CLM-${Math.floor(8840 + Math.random() * 10000)}`;
    const newClaim: Claim = {
      id: newClaimId,
      patient: newClaimPatient,
      payer: newClaimPayer,
      amount: amountNum,
      status: 'pending',
      serviceDate: new Date().toISOString().split('T')[0],
      submittedDate: new Date().toISOString().split('T')[0],
      icdCode: newClaimIcd,
      facility: newClaimFacility
    };

    setClaims(prev => [newClaim, ...prev]);
    setIsNewClaimModalOpen(false);
    
    setNewClaimPatient('');
    setNewClaimPayer('Medicare');
    setNewClaimAmount('');
    setNewClaimIcd('');
    setNewClaimCpt('');
    setNewClaimFacility('');

    toast.success(`Claim ${newClaimId} created successfully for ${newClaimPatient}!`);
  };

  const handleSync = () => {
    if (syncing) return;
    setSyncing(true);
    const toastId = toast.loading('Syncing EHR claims database...');
    
    setTimeout(() => {
      const newClaim1: Claim = {
        id: `CLM-${Math.floor(8840 + Math.random() * 1000)}`,
        patient: 'Elena Rostova',
        payer: 'Blue Cross',
        amount: 8750,
        status: 'approved',
        serviceDate: new Date().toISOString().split('T')[0],
        submittedDate: new Date().toISOString().split('T')[0],
        icdCode: 'I10',
        facility: 'Cardiology Center'
      };
      
      const newClaim2: Claim = {
        id: `CLM-${Math.floor(8840 + Math.random() * 1000)}`,
        patient: 'Julian Vance',
        payer: 'Medicare',
        amount: 14200,
        status: 'pending',
        serviceDate: new Date().toISOString().split('T')[0],
        submittedDate: new Date().toISOString().split('T')[0],
        icdCode: 'M17.12',
        facility: 'Ortho Pavilion'
      };

      setClaims(prev => [newClaim1, newClaim2, ...prev]);
      setSyncing(false);
      toast.dismiss(toastId);
      toast.success('Successfully synced 2 new claims from EHR!');
    }, 1200);
  };

  const SortIcon = ({ k }: { k: SortKey }) =>
    sortKey === k ? (
      sortDir === 'asc' ? <TrendingUp size={11} /> : <TrendingDown size={11} />
    ) : <ChevronDown size={11} style={{ opacity: 0.4 }} />;

  return (
    <div className="p-6 space-y-6 animate-slide-up">

      {/* ── Page Header ───────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-xl font-bold" style={{ color: 'var(--hyphene-blue)' }}>
              ClaimPilot
            </h1>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              AI-Powered Revenue Cycle Management — Meridian Health System
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => toast.info('Filter functionality applied to recent claims table.')}
            className="btn-secondary text-xs gap-1.5"
          >
            <Filter size={13} /> Filter
          </button>
          <button 
            onClick={handleSync}
            disabled={syncing}
            className="btn-secondary text-xs gap-1.5"
          >
            <RefreshCw size={13} className={syncing ? 'animate-spin' : ''} /> {syncing ? 'Syncing...' : 'Sync'}
          </button>
          <button 
            onClick={() => setIsNewClaimModalOpen(true)}
            className="btn-primary text-xs gap-1.5"
          >
            <Plus size={13} /> New Claim
          </button>
        </div>
      </div>

      {/* ── KPI Row ───────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <KPICard title="Total Claims" value={kpis.totalClaims} trend={8.7} trendLabel="vs last month" icon={FileText} color="blue" />
        <KPICard title="Approval Rate" value={kpis.approvalRate} suffix="%" trend={2.1} trendLabel="vs last month" icon={CheckCircle} color="green" />
        <KPICard title="Denial Rate" value={kpis.denialRate} suffix="%" trend={-1.8} trendLabel="vs last month" icon={XCircle} color="red" />
        <KPICard title="Avg Claim Value" value={kpis.avgValue} prefix="$" trend={3.2} trendLabel="vs last month" icon={DollarSign} color="yellow" />
        <KPICard title="AR Aging" value={kpis.arAging} suffix=" days" trend={-2.1} trendLabel="vs last quarter" icon={Clock} color="purple" />
        <KPICard title="Appeals Pending" value={kpis.appealsPending} trend={12.3} trendLabel="vs last week" icon={AlertCircle} color="yellow" />
      </div>

      {/* ── Quick Stats Row ───────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Claims Submitted Today', value: '23', icon: FileText, color: '#3B9ED4', bg: 'rgba(59,158,212,0.08)' },
          { label: 'Claims Approved Today', value: '18', icon: CheckCircle, color: '#22C55E', bg: 'rgba(34,197,94,0.08)' },
          { label: 'Claims Denied Today', value: '5', icon: XCircle, color: '#EF4444', bg: 'rgba(239,68,68,0.08)' },
          { label: 'Revenue Collected Today', value: '$284,320', icon: DollarSign, color: '#F59E0B', bg: 'rgba(245,158,11,0.08)' },
        ].map((s) => (
          <div key={s.label} className="glass-card p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: s.bg }}>
              <s.icon size={18} style={{ color: s.color }} />
            </div>
            <div>
              <div className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{s.value}</div>
              <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Charts Row ────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">

        {/* Revenue by Status – Stacked Bar */}
        <div className="xl:col-span-3">
          <ChartCard title="Revenue by Claim Status" subtitle="Monthly breakdown — Approved / Pending / Denied ($K)" height={300}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueByStatusData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,45,69,0.6)" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
                <YAxis tick={{ fontSize: 10, fill: 'var(--text-muted)' }} tickFormatter={(v) => `$${v/1000}K`} />
                <Tooltip
                  formatter={(v: number, name: string) => [`$${v.toLocaleString()}K`, name]}
                  contentStyle={{ background: 'var(--surface-card)', border: '1px solid var(--surface-border)', borderRadius: 8, fontSize: 12 }}
                />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 11, color: 'var(--text-muted)' }} />
                <Bar dataKey="approved" name="Approved" stackId="a" fill="#22C55E" radius={[0, 0, 0, 0]} />
                <Bar dataKey="pending" name="Pending" stackId="a" fill="#F59E0B" />
                <Bar dataKey="denied" name="Denied" stackId="a" fill="#EF4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Denial Reasons – Horizontal Bar */}
        <div className="xl:col-span-2">
          <ChartCard title="Top Denial Reasons" subtitle="By claim count" height={300}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={denialReasonsData}
                layout="vertical"
                margin={{ top: 4, right: 12, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,45,69,0.6)" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 9, fill: 'var(--text-muted)' }} />
                <YAxis type="category" dataKey="reason" tick={{ fontSize: 9.5, fill: 'var(--text-muted)' }} width={90} />
                <Tooltip
                  formatter={(v: number) => [v, 'Claims']}
                  contentStyle={{ background: 'var(--surface-card)', border: '1px solid var(--surface-border)', borderRadius: 8, fontSize: 12 }}
                />
                <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                  {denialReasonsData.map((_, i) => (
                    <Cell key={i} fill={`hsl(${210 + i * 20}, 70%, ${55 - i * 3}%)`} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

      {/* ── Bottom Section ────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Payer Performance Table */}
        <div className="xl:col-span-2 glass-card overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid rgba(30,45,69,0.6)' }}>
            <div>
              <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Payer Performance</h3>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Click headers to sort</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  {([
                    { k: 'payer', l: 'Payer' },
                    { k: 'claims', l: 'Claims' },
                    { k: 'approvalRate', l: 'Approval %' },
                    { k: 'avgPayDays', l: 'Avg Pay Days' },
                    { k: 'denialRate', l: 'Denial %' },
                  ] as { k: SortKey; l: string }[]).map((col) => (
                    <th key={col.k} onClick={() => handleSort(col.k)} className="cursor-pointer select-none">
                      <div className="flex items-center gap-1">
                        {col.l}
                        <SortIcon k={col.k} />
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sortedPayers.map((p) => (
                  <tr key={p.payer}>
                    <td className="font-medium">{p.payer}</td>
                    <td>{p.claims.toLocaleString()}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="progress-bar flex-1" style={{ minWidth: 60 }}>
                          <div className="progress-fill-success" style={{
                            height: '100%', width: `${p.approvalRate}%`,
                            borderRadius: 99, background: p.approvalRate >= 80 ? '#22C55E' : p.approvalRate >= 70 ? '#F59E0B' : '#EF4444'
                          }} />
                        </div>
                        <span className="text-xs font-semibold" style={{
                          color: p.approvalRate >= 80 ? '#22C55E' : p.approvalRate >= 70 ? '#F59E0B' : '#EF4444'
                        }}>{p.approvalRate}%</span>
                      </div>
                    </td>
                    <td>
                      <span className={`text-xs font-semibold ${p.avgPayDays <= 22 ? 'trend-up' : p.avgPayDays <= 35 ? 'trend-neutral' : 'trend-down'}`}>
                        {p.avgPayDays}d
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${p.denialRate > 25 ? 'badge-danger' : p.denialRate > 15 ? 'badge-warning' : 'badge-success'}`}>
                        {p.denialRate}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Insights */}
        <div className="glass-card overflow-hidden">
          <div className="px-5 py-4" style={{ borderBottom: '1px solid rgba(30,45,69,0.6)' }}>
            <div className="flex items-center gap-2">
              <Sparkles size={14} style={{ color: 'var(--hyphene-blue)' }} />
              <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>AI Insights</h3>
              <span className="badge badge-info">3 new</span>
            </div>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Powered by HYPHENE AI Engine</p>
          </div>
          <div className="p-4 space-y-4">
            {aiInsights.map((ins) => (
              <div key={ins.id} className="p-3 rounded-xl" style={{ background: 'var(--surface-raised)', border: '1px solid var(--surface-border)' }}>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: `${ins.color}18` }}>
                    <ins.icon size={15} style={{ color: ins.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>{ins.title}</p>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{ins.desc}</p>
                    <button className="mt-2 text-xs font-semibold flex items-center gap-1" style={{ color: 'var(--hyphene-blue)' }}>
                      {ins.action} <ArrowRight size={10} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Recent Claims Feed ────────────────────────────────────────────── */}
      <div className="glass-card overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-4 gap-3"
          style={{ borderBottom: '1px solid rgba(30,45,69,0.6)' }}>
          <div>
            <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Recent Claims</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Last 10 claims — real-time feed</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
              <input
                className="input-field text-xs pl-8 py-2"
                style={{ width: 200 }}
                placeholder="Search patient or ID..."
                value={searchClaim}
                onChange={(e) => setSearchClaim(e.target.value)}
              />
            </div>
            <select
              className="input-field text-xs py-2"
              style={{ width: 130 }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as ClaimStatus | 'all')}
            >
              <option value="all">All Status</option>
              <option value="approved">Approved</option>
              <option value="pending">Pending</option>
              <option value="denied">Denied</option>
              <option value="in_review">In Review</option>
              <option value="appealed">Appealed</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Claim ID</th>
                <th>Patient</th>
                <th>Payer</th>
                <th>ICD Code</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Submitted</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredClaims.map((c) => (
                <tr key={c.id}>
                  <td className="font-mono text-xs" style={{ color: 'var(--hyphene-blue)' }}>{c.id}</td>
                  <td className="font-medium">{c.patient}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{c.payer}</td>
                  <td>
                    <span className="font-mono text-xs px-1.5 py-0.5 rounded" style={{ background: 'rgba(59,158,212,0.1)', color: 'var(--hyphene-blue)' }}>
                      {c.icdCode}
                    </span>
                  </td>
                  <td className="font-semibold">${c.amount.toLocaleString()}</td>
                  <td><StatusBadge status={c.status} /></td>
                  <td style={{ color: 'var(--text-muted)' }}>{c.submittedDate}</td>
                  <td>
                    <button 
                      onClick={() => navigate('/claimpilot/patient-journey')}
                      className="flex items-center gap-1 text-xs hover:underline" 
                      style={{ color: 'var(--hyphene-blue)' }}
                    >
                      <Eye size={12} /> View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Quick Actions ──────────────────────────────────────────────────── */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Quick Actions</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: 'New Claim', icon: Plus, color: '#3B9ED4', bg: 'rgba(59,158,212,0.1)', border: 'rgba(59,158,212,0.2)' },
            { label: 'Generate Appeal', icon: FileText, color: '#A78BFA', bg: 'rgba(124,58,237,0.1)', border: 'rgba(124,58,237,0.2)' },
            { label: 'AR Follow-Up', icon: Clock, color: '#F59E0B', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.2)' },
            { label: 'Coverage Check', icon: ShieldCheck, color: '#22C55E', bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.2)' },
          ].map((a) => (
            <button
              key={a.label}
              onClick={() => {
                if (a.label === 'New Claim') {
                  setIsNewClaimModalOpen(true);
                } else if (a.label === 'Generate Appeal') {
                  navigate('/claimpilot/appeals');
                } else if (a.label === 'AR Follow-Up') {
                  navigate('/claimpilot/ar-followup');
                } else if (a.label === 'Coverage Check') {
                  navigate('/claimpilot/coverage-verification');
                }
              }}
              className="flex items-center gap-3 p-4 rounded-xl transition-all hover:scale-105"
              style={{ background: a.bg, border: `1px solid ${a.border}` }}
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${a.color}20` }}>
                <a.icon size={16} style={{ color: a.color }} />
              </div>
              <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{a.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── New Claim Modal ────────────────────────────────────────────────── */}
      {isNewClaimModalOpen && (
        <div className="modal-overlay" onClick={() => setIsNewClaimModalOpen(false)}>
          <div className="modal-content p-6 max-w-lg" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5 border-b pb-4" style={{ borderColor: 'var(--surface-border)' }}>
              <div className="flex items-center gap-2">
                <Plus size={18} style={{ color: 'var(--hyphene-blue)' }} />
                <h2 className="text-base font-bold text-white">Create New Claim</h2>
              </div>
              <button onClick={() => setIsNewClaimModalOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateClaim} className="space-y-4 text-left">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Patient Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  className="input-field w-full text-sm"
                  value={newClaimPatient}
                  onChange={(e) => setNewClaimPatient(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">Payer</label>
                  <select
                    className="input-field w-full text-sm"
                    value={newClaimPayer}
                    onChange={(e) => setNewClaimPayer(e.target.value)}
                    style={{ background: 'var(--surface)' }}
                  >
                    <option value="Medicare">Medicare</option>
                    <option value="Medicaid">Medicaid</option>
                    <option value="Blue Cross">Blue Cross</option>
                    <option value="Aetna">Aetna</option>
                    <option value="Cigna">Cigna</option>
                    <option value="UnitedHealth">UnitedHealth</option>
                    <option value="Self-Pay">Self-Pay</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">Billed Amount ($)</label>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="e.g. 4500"
                    className="input-field w-full text-sm"
                    value={newClaimAmount}
                    onChange={(e) => setNewClaimAmount(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">ICD-10 Code</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. E11.9"
                    className="input-field w-full text-sm font-mono"
                    value={newClaimIcd}
                    onChange={(e) => setNewClaimIcd(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">CPT Code</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 99223"
                    className="input-field w-full text-sm font-mono"
                    value={newClaimCpt}
                    onChange={(e) => setNewClaimCpt(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Facility</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Meridian General"
                  className="input-field w-full text-sm"
                  value={newClaimFacility}
                  onChange={(e) => setNewClaimFacility(e.target.value)}
                />
              </div>

              <div className="flex gap-3 pt-4 border-t" style={{ borderColor: 'var(--surface-border)' }}>
                <button
                  type="button"
                  onClick={() => setIsNewClaimModalOpen(false)}
                  className="flex-1 py-2 rounded-xl text-xs font-semibold border transition-all hover:bg-white/5"
                  style={{ borderColor: 'var(--surface-border)', color: 'var(--text-secondary)' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 btn-primary justify-center text-xs font-semibold py-2"
                >
                  Submit Claim
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default ClaimPilotDashboard;
