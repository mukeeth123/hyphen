import React, { useState } from 'react';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer
} from 'recharts';
import {
  Brain, AlertTriangle, DollarSign, Shield, FileText, Filter,
  ChevronDown, Activity, TrendingUp, CheckCircle, Clock, X
} from 'lucide-react';

// ── Types ──────────────────────────────────────────────────────────────────
interface HeatmapCell {
  value: number;
  nurse: string;
}

// ── Mock Data ──────────────────────────────────────────────────────────────
const departments = ['ICU', 'ER', 'Med-Surg', 'OB/GYN', 'Peds', 'Oncology', 'Ortho', 'Neuro'];
const nurseLabels = ['N-01', 'N-02', 'N-03', 'N-04', 'N-05', 'N-06'];

const nurseNames: { [key: string]: string } = {
  'ICU-0':   'Sarah J.', 'ICU-1':   'Tom R.',   'ICU-2':   'Amy L.',
  'ICU-3':   'Jake P.',  'ICU-4':   'Nina W.',  'ICU-5':   'Carl M.',
  'ER-0':    'Marcus W.','ER-1':    'Lisa K.',  'ER-2':    'Dan S.',
  'ER-3':    'Faye O.',  'ER-4':    'Greg T.',  'ER-5':    'Mia H.',
};

function generateHeatmapData(): { [dept: string]: HeatmapCell[] } {
  const seeds: { [dept: string]: number[] } = {
    'ICU':      [84, 71, 59, 45, 38, 62],
    'ER':       [78, 65, 70, 52, 48, 55],
    'Med-Surg': [76, 58, 43, 67, 39, 51],
    'OB/GYN':   [42, 38, 54, 61, 29, 47],
    'Peds':     [35, 44, 28, 51, 33, 40],
    'Oncology': [82, 73, 65, 55, 48, 70],
    'Ortho':    [58, 44, 37, 62, 41, 55],
    'Neuro':    [73, 67, 55, 48, 60, 45],
  };
  const result: { [dept: string]: HeatmapCell[] } = {};
  departments.forEach(dept => {
    result[dept] = (seeds[dept] || [50, 50, 50, 50, 50, 50]).map((v, i) => ({
      value: v,
      nurse: nurseNames[`${dept}-${i}`] || `N-${i + 1}`,
    }));
  });
  return result;
}

const heatmapData = generateHeatmapData();

function cellColor(v: number): string {
  if (v >= 80) return '#ef4444';
  if (v >= 70) return '#f97316';
  if (v >= 55) return '#f59e0b';
  if (v >= 40) return '#84cc16';
  return '#22c55e';
}
function cellLabel(v: number): string {
  if (v >= 80) return 'Critical';
  if (v >= 70) return 'High';
  if (v >= 55) return 'Medium';
  if (v >= 40) return 'Low';
  return 'Minimal';
}

const burnoutFactors = [
  { factor: 'Workload',         ICU: 88, ER: 82, MedSurg: 74 },
  { factor: 'Scheduling',       ICU: 76, ER: 71, MedSurg: 65 },
  { factor: 'Moral Distress',   ICU: 80, ER: 75, MedSurg: 58 },
  { factor: 'Peer Support',     ICU: 48, ER: 55, MedSurg: 62 },
  { factor: 'Recognition',      ICU: 42, ER: 50, MedSurg: 58 },
  { factor: 'Work-Life Balance',ICU: 35, ER: 40, MedSurg: 55 },
];

const burnoutTrend = [
  { week: 'W1',  ICU: 74, ER: 69, MedSurg: 65, Oncology: 71 },
  { week: 'W2',  ICU: 76, ER: 70, MedSurg: 64, Oncology: 73 },
  { week: 'W3',  ICU: 78, ER: 72, MedSurg: 66, Oncology: 74 },
  { week: 'W4',  ICU: 80, ER: 71, MedSurg: 68, Oncology: 76 },
  { week: 'W5',  ICU: 79, ER: 74, MedSurg: 67, Oncology: 78 },
  { week: 'W6',  ICU: 81, ER: 76, MedSurg: 69, Oncology: 79 },
  { week: 'W7',  ICU: 83, ER: 74, MedSurg: 71, Oncology: 80 },
  { week: 'W8',  ICU: 82, ER: 77, MedSurg: 70, Oncology: 81 },
  { week: 'W9',  ICU: 84, ER: 78, MedSurg: 72, Oncology: 82 },
  { week: 'W10', ICU: 83, ER: 76, MedSurg: 71, Oncology: 80 },
  { week: 'W11', ICU: 85, ER: 79, MedSurg: 73, Oncology: 83 },
  { week: 'W12', ICU: 84, ER: 78, MedSurg: 72, Oncology: 82 },
];

const atRiskNurses = [
  {
    id: 1, name: 'Sarah Johnson', unit: 'ICU', shift: 'Day', burnout: 84, tenure: '4 yrs',
    factors: ['Excessive overtime (56 hrs/wk)', 'Moral distress – end-of-life cases', 'No PTO in 11 weeks'],
    interventions: ['Schedule mandatory 2-week PTO', 'Peer support sessions', 'Workload reduction plan'],
    risk: 'Critical',
  },
  {
    id: 2, name: 'Robert Davis', unit: 'Oncology', shift: 'Day', burnout: 82, tenure: '3 yrs',
    factors: ['High emotional labor', 'Understaffed unit (−20%)', 'Recognition deficit'],
    interventions: ['Unit staffing review', 'Manager 1-on-1 sessions', 'Wellness program enrollment'],
    risk: 'Critical',
  },
  {
    id: 3, name: 'Marcus Williams', unit: 'ER', shift: 'Night', burnout: 78, tenure: '2 yrs',
    factors: ['Night shift circadian disruption', 'Low peer support scores', 'Recent schedule conflict'],
    interventions: ['Shift rotation to day', 'EAP counseling referral', 'Flexible scheduling options'],
    risk: 'High',
  },
  {
    id: 4, name: 'Emily Chen', unit: 'Med-Surg', shift: 'Evening', burnout: 76, tenure: '6 yrs',
    factors: ['Work-life imbalance (score: 35)', 'Low recognition (score: 42)', '3 consecutive weeks no weekend off'],
    interventions: ['Weekend rotation improvement', 'Peer recognition program', 'Flexible PTO booking'],
    risk: 'High',
  },
];

const interventions = [
  { id: 1, nurse: 'Amy Liu',       type: 'PTO Schedule',      started: '2025-05-01', due: '2025-05-15', status: 'Completed', impact: '+12 score' },
  { id: 2, nurse: 'Jake Park',     type: 'EAP Counseling',    started: '2025-05-10', due: 'Ongoing',    status: 'Active',    impact: 'Monitoring' },
  { id: 3, nurse: 'Faye Oliver',   type: 'Shift Rotation',    started: '2025-05-20', due: '2025-06-05', status: 'Active',    impact: '−8 score est.' },
  { id: 4, nurse: 'Sarah Johnson', type: 'Workload Review',   started: '2025-06-01', due: '2025-06-10', status: 'Pending',   impact: 'TBD' },
  { id: 5, nurse: 'Robert Davis',  type: 'Peer Support Group',started: '2025-06-02', due: 'Ongoing',    status: 'Active',    impact: 'Monitoring' },
];

// ── Sub-components ─────────────────────────────────────────────────────────
const ScoreRing: React.FC<{ score: number; size?: number }> = ({ score, size = 56 }) => {
  const r = (size / 2) - 6;
  const circ = 2 * Math.PI * r;
  const filled = (score / 100) * circ;
  const color = score >= 80 ? '#ef4444' : score >= 70 ? '#f97316' : score >= 55 ? '#f59e0b' : '#22c55e';
  return (
    <svg width={size} height={size} className="flex-shrink-0">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#1e293b" strokeWidth={6} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={6}
        strokeDasharray={`${filled} ${circ - filled}`} strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      <text x={size / 2} y={size / 2 + 5} textAnchor="middle" fill={color} fontSize={13} fontWeight={700}>{score}</text>
    </svg>
  );
};

const statusBadge = (status: string) => {
  if (status === 'Completed') return 'bg-green-500/20 text-green-400';
  if (status === 'Active')    return 'bg-blue-500/20 text-blue-400';
  return 'bg-yellow-500/20 text-yellow-400';
};

const riskBorder = (risk: string) => risk === 'Critical' ? 'border-red-500/40' : 'border-orange-500/30';

// ── Main Component ─────────────────────────────────────────────────────────
const BurnoutIntelligence: React.FC = () => {
  const [hoveredCell, setHoveredCell] = useState<{ dept: string; idx: number; cell: HeatmapCell } | null>(null);
  const [unitFilter, setUnitFilter] = useState('All');
  const [shiftFilter, setShiftFilter] = useState('All');
  const [riskFilter, setRiskFilter] = useState('All');
  const [generating, setGenerating] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => setGenerating(false), 2000);
  };

  const filteredNurses = atRiskNurses.filter(n => {
    if (unitFilter !== 'All' && n.unit !== unitFilter) return false;
    if (shiftFilter !== 'All' && n.shift !== shiftFilter) return false;
    if (riskFilter !== 'All' && n.risk !== riskFilter) return false;
    return true;
  });

  return (
    <div className="p-6 space-y-6 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Brain size={24} className="text-orange-400" /> Burnout Intelligence
          </h1>
          <p className="text-slate-400 text-sm mt-1">AI-powered burnout detection, risk scoring, and intervention management</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handleGenerate}
            className="btn-primary flex items-center gap-2 text-sm px-5 py-2">
            <FileText size={14} className={generating ? 'animate-spin' : ''} />
            {generating ? 'Generating…' : 'Generate Burnout Report'}
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'High Risk Staff', value: '47', icon: <AlertTriangle size={18} />, color: 'red', sub: '17 critical, 30 high' },
          { label: 'Avg Burnout Score', value: '61.4', icon: <Brain size={18} />, color: 'orange', sub: 'Threshold: 70 = High Risk' },
          { label: 'Turnover Risk Value', value: '$1.2M', icon: <DollarSign size={18} />, color: 'yellow', sub: 'Est. replacement cost' },
          { label: 'Interventions Needed', value: '23', icon: <Shield size={18} />, color: 'blue', sub: '5 active, 18 pending' },
        ].map((k) => (
          <div key={k.label} className="kpi-card">
            <div className={`p-2 rounded-xl bg-${k.color}-500/20 text-${k.color}-400 w-fit mb-3`}>{k.icon}</div>
            <p className="text-2xl font-bold text-white">{k.value}</p>
            <p className="text-xs text-slate-400 uppercase tracking-wider mt-0.5">{k.label}</p>
            <p className="text-xs text-slate-500 mt-1">{k.sub}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="glass-card p-4 flex flex-wrap items-center gap-3">
        <span className="text-xs text-slate-400 flex items-center gap-1 uppercase tracking-wider">
          <Filter size={12} /> Filters
        </span>
        {[
          { label: 'Unit', val: unitFilter, set: setUnitFilter, opts: ['All', 'ICU', 'ER', 'Med-Surg', 'Oncology', 'Neuro', 'Peds', 'OB/GYN', 'Ortho'] },
          { label: 'Shift', val: shiftFilter, set: setShiftFilter, opts: ['All', 'Day', 'Evening', 'Night'] },
          { label: 'Risk', val: riskFilter, set: setRiskFilter, opts: ['All', 'Critical', 'High', 'Medium'] },
        ].map(({ label, val, set, opts }) => (
          <div key={label} className="relative">
            <select value={val} onChange={e => set(e.target.value)}
              className="appearance-none bg-slate-700/60 border border-slate-600/40 rounded-xl text-xs text-slate-300 px-3 py-1.5 pr-7 cursor-pointer focus:outline-none focus:border-blue-500/50">
              {opts.map(o => <option key={o} value={o}>{label}: {o}</option>)}
            </select>
            <ChevronDown size={10} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        ))}
        {(unitFilter !== 'All' || shiftFilter !== 'All' || riskFilter !== 'All') && (
          <button onClick={() => { setUnitFilter('All'); setShiftFilter('All'); setRiskFilter('All'); }}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1">
            <X size={12} /> Clear
          </button>
        )}
      </div>

      {/* Burnout Heatmap */}
      <div className="glass-card p-5">
        <h3 className="text-white font-semibold mb-1 flex items-center gap-2">
          <Activity size={16} className="text-orange-400" /> Burnout Heatmap — Departments × Nurses
        </h3>
        <p className="text-xs text-slate-500 mb-4">Hover cells for details · Color: Green (Low) → Red (Critical)</p>
        <div className="overflow-x-auto">
          <div className="min-w-[600px]">
            {/* Column headers */}
            <div className="grid mb-1" style={{ gridTemplateColumns: '100px repeat(6, 1fr)', gap: '4px' }}>
              <div />
              {nurseLabels.map(l => (
                <div key={l} className="text-center text-xs text-slate-500">{l}</div>
              ))}
            </div>
            {/* Rows */}
            {departments.map(dept => (
              <div key={dept} className="grid mb-1" style={{ gridTemplateColumns: '100px repeat(6, 1fr)', gap: '4px' }}>
                <div className="flex items-center text-xs text-slate-400 font-medium pr-2 justify-end">{dept}</div>
                {heatmapData[dept].map((cell, idx) => (
                  <div key={idx} className="relative"
                    onMouseEnter={() => { setHoveredCell({ dept, idx, cell }); setShowTooltip(true); }}
                    onMouseLeave={() => { setHoveredCell(null); setShowTooltip(false); }}>
                    <div
                      className="h-10 rounded-lg cursor-pointer transition-all hover:scale-105 hover:shadow-lg flex items-center justify-center text-xs font-bold text-white/80"
                      style={{ background: cellColor(cell.value), opacity: 0.85 }}>
                      {cell.value}
                    </div>
                    {showTooltip && hoveredCell?.dept === dept && hoveredCell?.idx === idx && (
                      <div className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 glass-card p-2 text-xs whitespace-nowrap shadow-xl">
                        <p className="text-white font-semibold">{cell.nurse}</p>
                        <p className="text-slate-400">{dept} · Score: <span style={{ color: cellColor(cell.value) }} className="font-bold">{cell.value}</span></p>
                        <p className="text-slate-400">Risk: {cellLabel(cell.value)}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        {/* Legend */}
        <div className="flex items-center gap-4 mt-4 flex-wrap">
          {[['#22c55e', 'Low (<40)'], ['#84cc16', 'Minimal (40–54)'], ['#f59e0b', 'Medium (55–69)'], ['#f97316', 'High (70–79)'], ['#ef4444', 'Critical (80+)']].map(([color, label]) => (
            <div key={label} className="flex items-center gap-1.5 text-xs text-slate-400">
              <span className="w-3 h-3 rounded-sm" style={{ background: color }} />
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* Radar + Trend */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Burnout Factors Radar */}
        <div className="glass-card p-5">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Brain size={16} className="text-purple-400" /> Burnout Factors by Unit
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={burnoutFactors}>
              <PolarGrid stroke="#1e293b" />
              <PolarAngleAxis dataKey="factor" tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 10 }} />
              <Radar name="ICU" dataKey="ICU" stroke="#ef4444" fill="#ef4444" fillOpacity={0.2} strokeWidth={2} />
              <Radar name="ER" dataKey="ER" stroke="#f97316" fill="#f97316" fillOpacity={0.15} strokeWidth={2} />
              <Radar name="Med-Surg" dataKey="MedSurg" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} strokeWidth={2} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#94a3b8' }} />
              <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8, fontSize: 12 }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Burnout Trend Line */}
        <div className="glass-card p-5">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <TrendingUp size={16} className="text-red-400" /> Burnout Score Trend — 12 Weeks
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={burnoutTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="week" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 90]} tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#94a3b8' }} />
              <Line type="monotone" dataKey="ICU"      stroke="#ef4444" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="ER"       stroke="#f97316" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="MedSurg"  stroke="#3b82f6" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="Oncology" stroke="#a855f7" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* At-Risk Nurse Cards */}
      <div>
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
          <AlertTriangle size={16} className="text-red-400" /> At-Risk Nurse Profiles
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredNurses.map(n => (
            <div key={n.id} className={`glass-card p-5 border ${riskBorder(n.risk)} hover:shadow-xl transition-all`}>
              <div className="flex items-start gap-4 mb-4">
                <ScoreRing score={n.burnout} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-white font-semibold">{n.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${n.risk === 'Critical' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-orange-500/20 text-orange-400 border border-orange-500/30'}`}>
                      {n.risk}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{n.unit} · {n.shift} Shift · {n.tenure} tenure</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1.5">Risk Factors</p>
                  <ul className="space-y-1">
                    {n.factors.map((f, i) => (
                      <li key={i} className="text-xs text-slate-300 flex items-start gap-1.5">
                        <span className="text-red-400 mt-0.5 flex-shrink-0">•</span>{f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1.5">Interventions</p>
                  <ul className="space-y-1">
                    {n.interventions.map((v, i) => (
                      <li key={i} className="text-xs text-slate-300 flex items-start gap-1.5">
                        <span className="text-green-400 mt-0.5 flex-shrink-0">✓</span>{v}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <button className="flex-1 text-xs py-1.5 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 border border-blue-500/20 transition-colors">
                  Start Intervention
                </button>
                <button className="flex-1 text-xs py-1.5 rounded-lg bg-slate-700/60 text-slate-300 hover:bg-slate-600/60 border border-slate-600/30 transition-colors">
                  View Full Profile
                </button>
              </div>
            </div>
          ))}
        </div>
        {filteredNurses.length === 0 && (
          <div className="glass-card p-8 text-center text-slate-400 text-sm">
            No nurses match the selected filters.
          </div>
        )}
      </div>

      {/* Intervention Tracker */}
      <div className="glass-card p-5">
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
          <CheckCircle size={16} className="text-green-400" /> Active Intervention Tracker
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700/50">
                {['Nurse', 'Intervention Type', 'Started', 'Due / Duration', 'Status', 'Projected Impact'].map(h => (
                  <th key={h} className="text-left text-xs text-slate-400 uppercase tracking-wider pb-2 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {interventions.map(iv => (
                <tr key={iv.id} className="border-b border-slate-800/50 hover:bg-white/2 transition-colors">
                  <td className="py-2.5 pr-4 text-white font-medium">{iv.nurse}</td>
                  <td className="pr-4 text-slate-300">{iv.type}</td>
                  <td className="pr-4 text-slate-400 text-xs">{iv.started}</td>
                  <td className="pr-4 text-slate-400 text-xs">
                    <span className="flex items-center gap-1">
                      <Clock size={11} />{iv.due}
                    </span>
                  </td>
                  <td className="pr-4">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusBadge(iv.status)}`}>
                      {iv.status}
                    </span>
                  </td>
                  <td className="text-xs text-green-400 font-medium">{iv.impact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="text-center py-2">
        <span className="text-xs text-slate-600">Powered by HYPHENE HealthOS · Burnout Intelligence Engine v2.1</span>
      </div>
    </div>
  );
};

export default BurnoutIntelligence;
