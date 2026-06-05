import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  DollarSign, TrendingUp, TrendingDown, AlertTriangle,
  Users, Cpu, Activity, Clock, Target, Zap, Star,
  RotateCcw, ChevronRight, Bell, Briefcase,
  ShieldCheck, Heart, ArrowRight, CheckCircle, FileText,
  UserCheck, AlertCircle, Info, BarChart2, XCircle,
} from 'lucide-react';
import KPICard from '../../components/shared/KPICard';
import ChartCard from '../../components/shared/ChartCard';
import {
  mockRevenue,
  mockClaims,
  mockNurses,
  mockPatients,
} from '../../data/mockData';

// ─── Types ────────────────────────────────────────────────────────────────────
type ExecRole = 'CEO' | 'COO' | 'CNO';

// ─── 24-Month Revenue Trend data ──────────────────────────────────────────────
const revenueTrend24 = [
  { month: 'Jul 24', billed: 19200, collected: 16800, denied: 2400 },
  { month: 'Aug 24', billed: 20100, collected: 17600, denied: 2500 },
  { month: 'Sep 24', billed: 19800, collected: 17100, denied: 2700 },
  { month: 'Oct 24', billed: 21200, collected: 18500, denied: 2700 },
  { month: 'Nov 24', billed: 22400, collected: 19600, denied: 2800 },
  { month: 'Dec 24', billed: 23100, collected: 20200, denied: 2900 },
  { month: 'Jan 25', billed: 21500, collected: 18700, denied: 2800 },
  { month: 'Feb 25', billed: 22800, collected: 19900, denied: 2900 },
  { month: 'Mar 25', billed: 23400, collected: 20400, denied: 3000 },
  { month: 'Apr 25', billed: 23900, collected: 20900, denied: 3000 },
  { month: 'May 25', billed: 24200, collected: 21200, denied: 3000 },
  { month: 'Jun 25', billed: 24800, collected: 21800, denied: 3000 },
  { month: 'Jul 25', billed: 23600, collected: 20600, denied: 3000 },
  { month: 'Aug 25', billed: 24100, collected: 21000, denied: 3100 },
  { month: 'Sep 25', billed: 24400, collected: 21300, denied: 3100 },
  { month: 'Oct 25', billed: 25200, collected: 22000, denied: 3200 },
  { month: 'Nov 25', billed: 26100, collected: 22800, denied: 3300 },
  { month: 'Dec 25', billed: 26800, collected: 23400, denied: 3400 },
  { month: 'Jan 26', billed: 25400, collected: 22200, denied: 3200 },
  { month: 'Feb 26', billed: 26200, collected: 22900, denied: 3300 },
  { month: 'Mar 26', billed: 27100, collected: 23700, denied: 3400 },
  { month: 'Apr 26', billed: 27600, collected: 24100, denied: 3500 },
  { month: 'May 26', billed: 28200, collected: 24600, denied: 3600 },
  { month: 'Jun 26', billed: 24800, collected: 21700, denied: 3100 },
];

// ─── Staffing coverage by unit ────────────────────────────────────────────────
const staffingData = [
  { unit: 'ICU', coverage: 100, required: 8, actual: 8 },
  { unit: 'Med-Surg', coverage: 91.7, required: 12, actual: 11 },
  { unit: 'ER', coverage: 90.0, required: 10, actual: 9 },
  { unit: 'Peds', coverage: 87.5, required: 8, actual: 7 },
  { unit: 'OB/GYN', coverage: 100, required: 6, actual: 6 },
  { unit: 'Oncology', coverage: 83.3, required: 6, actual: 5 },
  { unit: 'Ortho', coverage: 95.0, required: 4, actual: 3.8 },
];

// ─── Denial by Payer ──────────────────────────────────────────────────────────
const denialByPayer = [
  { name: 'Medicare', value: 38, color: '#3B9ED4' },
  { name: 'Medicaid', value: 22, color: '#7C3AED' },
  { name: 'Blue Cross', value: 18, color: '#22C55E' },
  { name: 'Aetna', value: 12, color: '#F59E0B' },
  { name: 'Other', value: 10, color: '#8A9BC0' },
];

// ─── Burnout heatmap data ─────────────────────────────────────────────────────
const burnoutHeatmap = [
  { unit: 'ICU', week1: 74, week2: 72, week3: 78, week4: 76 },
  { unit: 'Med-Surg', week1: 62, week2: 64, week3: 68, week4: 66 },
  { unit: 'ER', week1: 69, week2: 71, week3: 73, week4: 70 },
  { unit: 'Peds', week1: 55, week2: 57, week3: 54, week4: 56 },
  { unit: 'OB/GYN', week1: 58, week2: 60, week3: 62, week4: 59 },
  { unit: 'Oncology', week1: 65, week2: 67, week3: 70, week4: 68 },
];

// ─── Patient Journey funnel ───────────────────────────────────────────────────
const patientJourney = [
  { stage: 'Admitted', count: 342, icon: UserCheck, color: '#3B9ED4' },
  { stage: 'Treated', count: 318, icon: Heart, color: '#22C55E' },
  { stage: 'Discharged', count: 294, icon: CheckCircle, color: '#A78BFA' },
  { stage: 'Claim Submitted', count: 281, icon: FileText, color: '#F59E0B' },
  { stage: 'Paid', count: 247, icon: DollarSign, color: '#22C55E' },
];

// ─── Alerts ───────────────────────────────────────────────────────────────────
const recentAlerts = [
  {
    id: 'A001', severity: 'critical', module: 'ClaimPilot',
    title: 'High-Value Denial – $32,400',
    desc: 'CLM-2024-08823 denied – Missing Prior Auth. Immediate action required.',
    time: '10 min ago',
  },
  {
    id: 'A002', severity: 'warning', module: 'NurseOps',
    title: 'ICU Night Shift Understaffed',
    desc: '2 open positions for June 5 night shift. Float pool activation recommended.',
    time: '22 min ago',
  },
  {
    id: 'A003', severity: 'warning', module: 'Finance',
    title: 'AR Days Threshold Exceeded',
    desc: 'Oncology department AR at 38.2 days – exceeds 35-day target.',
    time: '1 hr ago',
  },
  {
    id: 'A004', severity: 'info', module: 'ClaimPilot',
    title: 'Batch Claims Processed',
    desc: '1,480 claims submitted for May 2026. Expected reimbursement: $47.2M.',
    time: '3 hrs ago',
  },
  {
    id: 'A005', severity: 'info', module: 'NurseOps',
    title: 'PTO Request Approved',
    desc: 'Kevin Thompson RN – PTO approved June 10–12. Replacement scheduled.',
    time: '8 hrs ago',
  },
];

// ─── Role KPI configs ─────────────────────────────────────────────────────────
const roleKPIConfig: Record<ExecRole, { label: string; highlight: string }> = {
  CEO: { label: 'Chief Executive Officer', highlight: 'Organizational Performance' },
  COO: { label: 'Chief Operating Officer', highlight: 'Operational Efficiency' },
  CNO: { label: 'Chief Nursing Officer', highlight: 'Nursing & Clinical Metrics' },
};

// ─── Helper: burnout color ────────────────────────────────────────────────────
function burnoutColor(score: number): string {
  if (score >= 75) return 'rgba(239,68,68,0.85)';
  if (score >= 65) return 'rgba(245,158,11,0.80)';
  if (score >= 55) return 'rgba(59,158,212,0.75)';
  return 'rgba(34,197,94,0.75)';
}

function burnoutTextColor(score: number): string {
  if (score >= 75) return '#fff';
  if (score >= 65) return '#fff';
  return '#fff';
}

// ─── Custom Tooltip ───────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card p-3" style={{ minWidth: 160 }}>
      <p className="text-xs font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{label}</p>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex justify-between gap-4 text-xs">
          <span style={{ color: p.color }}>{p.name}</span>
          <span style={{ color: 'var(--text-primary)' }}>${p.value?.toLocaleString()}K</span>
        </div>
      ))}
    </div>
  );
};

// ─── Component ────────────────────────────────────────────────────────────────
const ExecutiveDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState<ExecRole>('CEO');
  const [mounted, setMounted] = useState(false);
  const [viewingModuleDetail, setViewingModuleDetail] = useState<'claimpilot' | 'nurseops' | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className={`p-6 space-y-6 ${mounted ? 'animate-slide-up' : 'opacity-0'}`}>

      {/* ── Page Header ───────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-white px-2.5 py-1.5 rounded-xl shadow-md flex items-center justify-center border border-white/10">
            <img src="/Hyphene.jpeg" alt="HYPHENE" className="h-10 object-contain" />
          </div>
          <div className="border-l border-white/10 pl-4 py-1">
            <h1 className="text-xl font-bold gradient-text">Executive Command Center</h1>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Unified Healthcare Operations Intelligence — Meridian Health System
            </p>
          </div>
        </div>

        {/* Role Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Viewing as:</span>
          <div className="flex gap-1 p-1 rounded-lg" style={{ background: 'var(--surface-raised)', border: '1px solid var(--surface-border)' }}>
            {(['CEO', 'COO', 'CNO'] as ExecRole[]).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  role === r
                    ? 'text-white'
                    : ''
                }`}
                style={role === r
                  ? { background: 'linear-gradient(135deg,#2980B9,#3B9ED4)', color: '#fff' }
                  : { color: 'var(--text-muted)' }
                }
              >
                {r}
              </button>
            ))}
          </div>
          <div className="text-xs px-2 py-1 rounded-md" style={{ background: 'rgba(59,158,212,0.1)', color: 'var(--hyphene-blue)' }}>
            {roleKPIConfig[role].highlight}
          </div>
        </div>
      </div>

      {/* ── KPI Row 1 – Revenue ───────────────────────────────────────────── */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--text-muted)' }}>
          Revenue Intelligence
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Total Revenue"
            value={24800000}
            prefix="$"
            trend={8.4}
            trendLabel="vs last year"
            icon={DollarSign}
            color="blue"
            sparkline={[18.2, 19.1, 20.4, 21.2, 22.8, 23.4, 24.8]}
          />
          <KPICard
            title="Net Collection Rate"
            value={87.3}
            suffix="%"
            trend={2.1}
            trendLabel="vs last quarter"
            icon={TrendingUp}
            color="green"
            sparkline={[83, 84.2, 85.1, 85.8, 86.4, 87.0, 87.3]}
          />
          <KPICard
            title="Claim Denial Rate"
            value={12.4}
            suffix="%"
            trend={-1.8}
            trendLabel="vs last month"
            icon={AlertTriangle}
            color="red"
            sparkline={[15.2, 14.8, 14.1, 13.6, 13.1, 12.8, 12.4]}
          />
          <KPICard
            title="AR Days Outstanding"
            value={28.4}
            suffix=" days"
            trend={-2.1}
            trendLabel="vs last quarter"
            icon={Clock}
            color="yellow"
            sparkline={[34, 32.1, 31.4, 30.2, 29.8, 29.1, 28.4]}
          />
        </div>
      </div>

      {/* ── KPI Row 2 – Operations ────────────────────────────────────────── */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--text-muted)' }}>
          {role === 'CNO' ? 'Nursing Operations' : 'Operational Metrics'}
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Active Patients"
            value={342}
            trend={4.7}
            trendLabel="vs last week"
            icon={Users}
            color="blue"
            sparkline={[310, 318, 325, 331, 336, 339, 342]}
          />
          <KPICard
            title="Staff Utilization"
            value={91.2}
            suffix="%"
            trend={1.4}
            trendLabel="vs last shift"
            icon={Activity}
            color="green"
            sparkline={[87, 88.4, 89.1, 90.0, 90.6, 91.0, 91.2]}
          />
          <KPICard
            title="Avg Burnout Score"
            value={61.4}
            suffix="/100"
            trend={3.2}
            trendLabel="vs last month"
            icon={Zap}
            color="yellow"
            sparkline={[55, 56.8, 57.9, 59.1, 60.0, 60.8, 61.4]}
            description="Target: ≤60. 3 units in high-risk zone"
          />
          <KPICard
            title="OT Cost This Month"
            value={284000}
            prefix="$"
            trend={12.3}
            trendLabel="vs budget"
            icon={DollarSign}
            color="red"
            sparkline={[210, 224, 238, 252, 261, 274, 284]}
          />
        </div>
      </div>

      {/* ── KPI Row 3 – Forecasts ─────────────────────────────────────────── */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--text-muted)' }}>
          Strategic Forecasts
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Forecast Accuracy"
            value={94.1}
            suffix="%"
            trend={1.2}
            trendLabel="model confidence"
            icon={Target}
            color="green"
          />
          <KPICard
            title="Agency Spend YTD"
            value={1200000}
            prefix="$"
            trend={-8.4}
            trendLabel="vs last year"
            icon={Briefcase}
            color="purple"
          />
          <KPICard
            title="Patient Satisfaction"
            value={4.2}
            suffix="/5"
            trend={0.3}
            trendLabel="vs last quarter"
            icon={Star}
            color="yellow"
            sparkline={[3.8, 3.9, 4.0, 4.1, 4.1, 4.2, 4.2]}
          />
          <KPICard
            title="Readmission Rate"
            value={8.3}
            suffix="%"
            trend={-0.9}
            trendLabel="vs last month"
            icon={RotateCcw}
            color="blue"
            sparkline={[10.2, 9.8, 9.4, 9.0, 8.7, 8.5, 8.3]}
          />
        </div>
      </div>

      {/* ── Charts Row 1 ──────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Revenue Trend – 24 months */}
        <div className="xl:col-span-2">
          <ChartCard
            title="Revenue Trend – 24 Months"
            subtitle="Billed vs Collected vs Denied ($K)"
            height={320}
            actions={
              <span className="badge badge-info">Live</span>
            }
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueTrend24} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradBilled" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B9ED4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3B9ED4" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradCollected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradDenied" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,45,69,0.6)" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} interval={3} />
                <YAxis tick={{ fontSize: 10, fill: 'var(--text-muted)' }} tickFormatter={(v) => `$${v/1000}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 11, color: 'var(--text-muted)' }} />
                <Area type="monotone" dataKey="billed" name="Billed" stroke="#3B9ED4" strokeWidth={2} fill="url(#gradBilled)" />
                <Area type="monotone" dataKey="collected" name="Collected" stroke="#22C55E" strokeWidth={2} fill="url(#gradCollected)" />
                <Area type="monotone" dataKey="denied" name="Denied" stroke="#EF4444" strokeWidth={1.5} fill="url(#gradDenied)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Denial Rate by Payer */}
        <ChartCard title="Denial Rate by Payer" subtitle="Current period breakdown" height={320}>
          <div className="flex flex-col items-center justify-center h-full gap-4">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={denialByPayer}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {denialByPayer.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => [`${v}%`, 'Share']} contentStyle={{ background: 'var(--surface-card)', border: '1px solid var(--surface-border)', borderRadius: 8, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 w-full px-2">
              {denialByPayer.map((p) => (
                <div key={p.name} className="flex items-center gap-1.5 text-xs">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: p.color }} />
                  <span style={{ color: 'var(--text-muted)' }}>{p.name}</span>
                  <span className="ml-auto font-semibold" style={{ color: 'var(--text-primary)' }}>{p.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>

      {/* ── Charts Row 2 ──────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Staffing Coverage by Unit */}
        <ChartCard title="Staffing Coverage by Unit" subtitle="Required vs actual headcount (%)" height={280}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={staffingData} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,45,69,0.6)" />
              <XAxis dataKey="unit" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
              <YAxis domain={[70, 105]} tick={{ fontSize: 10, fill: 'var(--text-muted)' }} tickFormatter={(v) => `${v}%`} />
              <Tooltip
                formatter={(v: number) => [`${v}%`, 'Coverage']}
                contentStyle={{ background: 'var(--surface-card)', border: '1px solid var(--surface-border)', borderRadius: 8, fontSize: 12 }}
              />
              <Bar dataKey="coverage" radius={[4, 4, 0, 0]}>
                {staffingData.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={entry.coverage >= 95 ? '#22C55E' : entry.coverage >= 88 ? '#F59E0B' : '#EF4444'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Burnout Heatmap */}
        <ChartCard title="Burnout Risk Heatmap by Unit" subtitle="Weekly burnout scores (0–100, red = high risk)">
          <div className="p-2 h-full">
            {/* Column headers */}
            <div className="grid grid-cols-5 gap-1 mb-1">
              <div className="text-xs" style={{ color: 'var(--text-muted)' }}>Unit</div>
              {['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'].map((w) => (
                <div key={w} className="text-xs text-center font-medium" style={{ color: 'var(--text-muted)' }}>{w}</div>
              ))}
            </div>
            <div className="space-y-1">
              {burnoutHeatmap.map((row) => (
                <div key={row.unit} className="grid grid-cols-5 gap-1 items-center">
                  <div className="text-xs font-medium truncate" style={{ color: 'var(--text-secondary)' }}>{row.unit}</div>
                  {[row.week1, row.week2, row.week3, row.week4].map((score, i) => (
                    <div
                      key={i}
                      className="rounded-md flex items-center justify-center text-xs font-bold py-2"
                      style={{ background: burnoutColor(score), color: burnoutTextColor(score) }}
                    >
                      {score}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-3 mt-3 flex-wrap">
              {[
                { label: '< 55 Healthy', color: 'rgba(34,197,94,0.75)' },
                { label: '55–65 Moderate', color: 'rgba(59,158,212,0.75)' },
                { label: '65–75 High', color: 'rgba(245,158,11,0.80)' },
                { label: '> 75 Critical', color: 'rgba(239,68,68,0.85)' },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-1.5 text-xs">
                  <div className="w-3 h-3 rounded" style={{ background: l.color }} />
                  <span style={{ color: 'var(--text-muted)' }}>{l.label}</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>

      {/* ── Bottom Row ────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Recent Alerts */}
        <div className="glass-card overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid rgba(30,45,69,0.6)' }}>
            <div className="flex items-center gap-2">
              <Bell size={15} style={{ color: 'var(--hyphene-blue)' }} />
              <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Recent Alerts</h3>
              <span className="badge badge-danger">5</span>
            </div>
            <button 
              onClick={() => navigate('/settings/audit')}
              className="text-xs hover:underline" 
              style={{ color: 'var(--hyphene-blue)' }}
            >
              View all
            </button>
          </div>
          <div className="divide-y" style={{ borderColor: 'rgba(30,45,69,0.4)' }}>
            {recentAlerts.map((alert) => (
              <div 
                key={alert.id} 
                onClick={() => {
                  if (alert.module === 'ClaimPilot') {
                    if (alert.id === 'A001') {
                      navigate('/claimpilot/appeals');
                    } else {
                      navigate('/claimpilot');
                    }
                  } else if (alert.module === 'NurseOps') {
                    if (alert.id === 'A002') {
                      navigate('/nurseops/scheduling');
                    } else {
                      navigate('/nurseops');
                    }
                  } else if (alert.module === 'Finance') {
                    navigate('/claimpilot/revenue-analytics');
                  }
                  toast.success(`Navigating to ${alert.module} to handle alert: "${alert.title}"`);
                }}
                className="px-4 py-3 hover:bg-blue-500/5 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <div className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center`}
                    style={{
                      background: alert.severity === 'critical' ? 'rgba(239,68,68,0.15)' :
                        alert.severity === 'warning' ? 'rgba(245,158,11,0.15)' : 'rgba(59,158,212,0.15)'
                    }}>
                    {alert.severity === 'critical' ? <AlertCircle size={11} color="#EF4444" /> :
                      alert.severity === 'warning' ? <AlertTriangle size={11} color="#F59E0B" /> :
                        <Info size={11} color="#3B9ED4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{alert.title}</p>
                      <span className="text-xs flex-shrink-0" style={{ color: 'var(--text-muted)' }}>{alert.time}</span>
                    </div>
                    <p className="text-xs mt-0.5 line-clamp-2" style={{ color: 'var(--text-muted)' }}>{alert.desc}</p>
                    <span className={`badge mt-1 text-xs ${alert.severity === 'critical' ? 'badge-danger' : alert.severity === 'warning' ? 'badge-warning' : 'badge-info'}`}>
                      {alert.module}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Module Cards */}
        <div className="space-y-4">
          {/* ClaimPilot Module Card */}
          <div className="glass-card glass-card-hover p-5 cursor-pointer group">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-white px-2 py-1 rounded-lg shadow-sm border border-white/10 flex items-center justify-center">
                  <img src="/Claimpilot.png" alt="ClaimPilot" className="h-6 object-contain" />
                </div>
                <div>
                  <h4 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>ClaimPilot</h4>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Revenue Cycle AI</p>
                </div>
              </div>
              <span className="badge badge-success">Live</span>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {[
                { label: 'Claims', value: '1,247' },
                { label: 'Approval', value: '76.4%' },
                { label: 'AR Days', value: '28.4' },
              ].map((m) => (
                <div key={m.label} className="text-center p-2 rounded-lg" style={{ background: 'rgba(59,158,212,0.06)', border: '1px solid rgba(59,158,212,0.12)' }}>
                  <div className="text-sm font-bold" style={{ color: 'var(--hyphene-blue)' }}>{m.value}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{m.label}</div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setViewingModuleDetail('claimpilot');
                }}
                className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg text-xs font-semibold border transition-all hover:bg-white/5"
                style={{ borderColor: 'var(--surface-border)', color: 'var(--text-secondary)' }}
              >
                View Details
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate('/claimpilot');
                }}
                className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg text-xs font-semibold transition-all hover:opacity-90"
                style={{ background: 'rgba(59,158,212,0.15)', color: 'var(--hyphene-blue)', border: '1px solid rgba(59,158,212,0.25)' }}
              >
                Open Module <ChevronRight size={12} />
              </button>
            </div>
          </div>

          {/* NurseOps Module Card */}
          <div className="glass-card glass-card-hover p-5 cursor-pointer group">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-white px-2 py-1 rounded-lg shadow-sm border border-white/10 flex items-center justify-center">
                  <img src="/NursePilot.png" alt="NurseOps" className="h-6 object-contain" />
                </div>
                <div>
                  <h4 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>NurseOps</h4>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Nursing Intelligence</p>
                </div>
              </div>
              <span className="badge badge-success">Live</span>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {[
                { label: 'Nurses', value: '147' },
                { label: 'Coverage', value: '91.2%' },
                { label: 'Burnout', value: '61.4' },
              ].map((m) => (
                <div key={m.label} className="text-center p-2 rounded-lg" style={{ background: 'rgba(124,58,237,0.06)', border: '1px solid rgba(124,58,237,0.12)' }}>
                  <div className="text-sm font-bold" style={{ color: '#A78BFA' }}>{m.value}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{m.label}</div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setViewingModuleDetail('nurseops');
                }}
                className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg text-xs font-semibold border transition-all hover:bg-white/5"
                style={{ borderColor: 'var(--surface-border)', color: 'var(--text-secondary)' }}
              >
                View Details
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate('/nurseops');
                }}
                className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg text-xs font-semibold transition-all hover:opacity-90"
                style={{ background: 'rgba(124,58,237,0.15)', color: '#A78BFA', border: '1px solid rgba(124,58,237,0.25)' }}
              >
                Open Module <ChevronRight size={12} />
              </button>
            </div>
          </div>
        </div>

        {/* Patient Journey Funnel */}
        <div className="glass-card overflow-hidden">
          <div className="px-5 py-4" style={{ borderBottom: '1px solid rgba(30,45,69,0.6)' }}>
            <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Patient Journey</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Current cohort — 342 admitted</p>
          </div>
          <div className="p-5 space-y-3">
            {patientJourney.map((stage, i) => {
              const pct = Math.round((stage.count / patientJourney[0].count) * 100);
              return (
                <div 
                  key={stage.stage}
                  onClick={() => {
                    navigate('/claimpilot/patient-journey');
                    toast.success(`Opening Patient Journey Workspace at stage: ${stage.stage}`);
                  }}
                  className="cursor-pointer p-1 rounded-lg hover:bg-white/5 transition-colors group/stage"
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: `${stage.color}18` }}>
                        <stage.icon size={12} style={{ color: stage.color }} />
                      </div>
                      <span className="text-xs font-medium group-hover/stage:text-white transition-colors" style={{ color: 'var(--text-secondary)' }}>{stage.stage}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>{stage.count}</span>
                      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{pct}%</span>
                    </div>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${pct}%`, background: stage.color, opacity: 0.85 }}
                    />
                  </div>
                  {i < patientJourney.length - 1 && (
                    <div className="flex justify-center mt-1.5">
                      <ArrowRight size={10} style={{ color: 'var(--text-muted)' }} className="rotate-90" />
                    </div>
                  )}
                </div>
              );
            })}
            <div className="mt-3 p-3 rounded-lg" style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)' }}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium" style={{ color: '#22C55E' }}>Conversion Rate</span>
                <span className="text-sm font-bold" style={{ color: '#22C55E' }}>72.2%</span>
              </div>
              <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Admitted → Paid. Target: 75%</p>
            </div>
          </div>
        </div>
      </div>



      {/* ── Module Details Modal ─────────────────────────────────────────── */}
      {viewingModuleDetail && (
        <div className="modal-overlay" onClick={() => setViewingModuleDetail(null)}>
          <div className="modal-content p-6 max-w-lg" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5 border-b pb-4" style={{ borderColor: 'var(--surface-border)' }}>
              <div className="flex items-center gap-3">
                <div className="bg-white px-2 py-1 rounded-lg flex items-center justify-center border border-white/10 shadow-sm">
                  <img
                    src={viewingModuleDetail === 'claimpilot' ? '/Claimpilot.png' : '/NursePilot.png'}
                    alt={viewingModuleDetail === 'claimpilot' ? 'ClaimPilot' : 'NurseOps'}
                    className="h-7 object-contain"
                  />
                </div>
                <div>
                  <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                    {viewingModuleDetail === 'claimpilot' ? 'ClaimPilot' : 'NurseOps'} — Detailed View
                  </h2>
                  <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    {viewingModuleDetail === 'claimpilot' ? 'Revenue Cycle AI & Adjudication' : 'Clinical Workforce Intelligence & Scheduling'}
                  </p>
                </div>
              </div>
              <button onClick={() => setViewingModuleDetail(null)} className="btn-secondary py-1.5 px-3 text-xs gap-1">
                <XCircle size={14} /> Close
              </button>
            </div>

            {viewingModuleDetail === 'claimpilot' ? (
              <div className="space-y-4">
                <div className="p-4 rounded-xl" style={{ background: 'rgba(59,158,212,0.06)', border: '1px solid rgba(59,158,212,0.15)' }}>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-2">Core Mission</h4>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    ClaimPilot automates clinical coding auditing, denials prediction, and automated appeal generation. It integrates with electronic health records (EHR) to flag leakage, verify coverage eligibility, and speed up accounts receivable collections.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 rounded-lg text-center bg-[#151E2D] border border-white/5" style={{ background: 'var(--surface-card)', borderColor: 'var(--surface-border)' }}>
                    <div className="text-[10px] text-slate-500 uppercase font-semibold">Clean Claim Rate</div>
                    <div className="text-base font-bold text-green-400 mt-0.5">97.3%</div>
                    <div className="text-[9px] text-slate-500 mt-0.5">Target: 95%</div>
                  </div>
                  <div className="p-3 rounded-lg text-center bg-[#151E2D] border border-white/5" style={{ background: 'var(--surface-card)', borderColor: 'var(--surface-border)' }}>
                    <div className="text-[10px] text-slate-500 uppercase font-semibold">Appeal Win Rate</div>
                    <div className="text-base font-bold text-blue-400 mt-0.5">68.0%</div>
                    <div className="text-[9px] text-slate-500 mt-0.5">Industry Avg: 41%</div>
                  </div>
                  <div className="p-3 rounded-lg text-center bg-[#151E2D] border border-white/5" style={{ background: 'var(--surface-card)', borderColor: 'var(--surface-border)' }}>
                    <div className="text-[10px] text-slate-500 uppercase font-semibold">Average AR Days</div>
                    <div className="text-base font-bold text-yellow-500 mt-0.5">28.4</div>
                    <div className="text-[9px] text-slate-500 mt-0.5">Target: &lt;30 days</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>Key Capabilities</h4>
                  <ul className="space-y-2 text-xs">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                      <div>
                        <strong style={{ color: 'var(--text-primary)' }}>AI Coding Assistant:</strong> Autocomplete ICD-10/CPT coding from physician chart notes with &gt;90% validation confidence.
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                      <div>
                        <strong style={{ color: 'var(--text-primary)' }}>Prior Auth Audit:</strong> Runs real-time checks on claims prior to submission to identify missing authorizations.
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                      <div>
                        <strong style={{ color: 'var(--text-primary)' }}>Appeals Generator:</strong> Instantly drafts payer-specific medical appeal letters using patient records.
                      </div>
                    </li>
                  </ul>
                </div>
                
                <button
                  onClick={() => { setViewingModuleDetail(null); navigate('/claimpilot'); }}
                  className="w-full btn-primary justify-center gap-2 mt-2"
                >
                  Enter ClaimPilot Workspace <ArrowRight size={14} />
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 rounded-xl" style={{ background: 'rgba(124,58,237,0.06)', border: '1px solid rgba(124,58,237,0.15)' }}>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-2">Core Mission</h4>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    NurseOps optimizes nursing workforce scheduling, inpatient census demand forecasting, float pool routing, and clinician burnout risk profiling. It balances compliance ratios and reduces costly external agency spending.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 rounded-lg text-center bg-[#151E2D] border border-white/5" style={{ background: 'var(--surface-card)', borderColor: 'var(--surface-border)' }}>
                    <div className="text-[10px] text-slate-500 uppercase font-semibold">Active Nurses</div>
                    <div className="text-base font-bold text-blue-400 mt-0.5">147</div>
                    <div className="text-[9px] text-slate-500 mt-0.5">Roster total: 284</div>
                  </div>
                  <div className="p-3 rounded-lg text-center bg-[#151E2D] border border-white/5" style={{ background: 'var(--surface-card)', borderColor: 'var(--surface-border)' }}>
                    <div className="text-[10px] text-slate-500 uppercase font-semibold">Coverage Index</div>
                    <div className="text-base font-bold text-green-400 mt-0.5">91.2%</div>
                    <div className="text-[9px] text-slate-500 mt-0.5">Mandated: 92.0%</div>
                  </div>
                  <div className="p-3 rounded-lg text-center bg-[#151E2D] border border-white/5" style={{ background: 'var(--surface-card)', borderColor: 'var(--surface-border)' }}>
                    <div className="text-[10px] text-slate-500 uppercase font-semibold">Burnout Score</div>
                    <div className="text-base font-bold text-yellow-500 mt-0.5">61.4</div>
                    <div className="text-[9px] text-slate-500 mt-0.5">High Risk: &gt;70.0</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>Key Capabilities</h4>
                  <ul className="space-y-2 text-xs">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 flex-shrink-0" />
                      <div>
                        <strong style={{ color: 'var(--text-primary)' }}>AI Shift Scheduling:</strong> Aligns shift schedules to predicted patient census peaks, resolving staffing gaps dynamically.
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 flex-shrink-0" />
                      <div>
                        <strong style={{ color: 'var(--text-primary)' }}>Burnout Heatmaps:</strong> Monitors shift density and consecutive work hours to flag nurses facing high flight/exhaustion risk.
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 flex-shrink-0" />
                      <div>
                        <strong style={{ color: 'var(--text-primary)' }}>Float Pool Routing:</strong> Matches real-time floor acuity changes with qualified floating staff automatically.
                      </div>
                    </li>
                  </ul>
                </div>
                
                <button
                  onClick={() => { setViewingModuleDetail(null); navigate('/nurseops'); }}
                  className="w-full btn-primary justify-center gap-2 mt-2"
                  style={{ background: 'linear-gradient(135deg, #6D28D9, #7C3AED)' }}
                >
                  Enter NurseOps Workspace <ArrowRight size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ExecutiveDashboard;

// Re-export mock data references to satisfy the import requirement
export { mockRevenue, mockClaims, mockNurses, mockPatients };
