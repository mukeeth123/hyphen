import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, LineChart, Line, ResponsiveContainer
} from 'recharts';
import {
  Users, TrendingDown, DollarSign, AlertTriangle, Clock, Activity,
  Brain, ChevronRight, Zap, Shield, Star, Bell, Calendar, RefreshCw
} from 'lucide-react';

// ── Types ──────────────────────────────────────────────────────────────────
interface KPICardProps {
  title: string;
  value: string;
  sub?: string;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
  color?: string;
}

// ── Mock Data ──────────────────────────────────────────────────────────────
const burnoutDistribution = [
  { name: 'Low', value: 118, color: '#22c55e' },
  { name: 'Medium', value: 97,  color: '#f59e0b' },
  { name: 'High', value: 52,   color: '#f97316' },
  { name: 'Critical', value: 17, color: '#ef4444' },
];

const unitCoverage = [
  { unit: 'ICU',       staffed: 18, needed: 20 },
  { unit: 'ER',        staffed: 24, needed: 28 },
  { unit: 'Med-Surg',  staffed: 42, needed: 45 },
  { unit: 'OB/GYN',   staffed: 14, needed: 15 },
  { unit: 'Peds',     staffed: 11, needed: 12 },
  { unit: 'Oncology', staffed: 9,  needed: 10 },
  { unit: 'Ortho',    staffed: 13, needed: 14 },
  { unit: 'Neuro',    staffed: 8,  needed: 10 },
];

const staffingByShift = [
  { shift: 'Mon', Day: 92, Evening: 88, Night: 79 },
  { shift: 'Tue', Day: 95, Evening: 91, Night: 82 },
  { shift: 'Wed', Day: 89, Evening: 85, Night: 76 },
  { shift: 'Thu', Day: 97, Evening: 90, Night: 84 },
  { shift: 'Fri', Day: 94, Evening: 87, Night: 80 },
  { shift: 'Sat', Day: 83, Evening: 79, Night: 72 },
  { shift: 'Sun', Day: 78, Evening: 74, Night: 68 },
];

const satisfactionTrend = [
  { week: 'W1',  score: 72 }, { week: 'W2',  score: 71 }, { week: 'W3',  score: 69 },
  { week: 'W4',  score: 70 }, { week: 'W5',  score: 68 }, { week: 'W6',  score: 67 },
  { week: 'W7',  score: 69 }, { week: 'W8',  score: 71 }, { week: 'W9',  score: 73 },
  { week: 'W10', score: 72 }, { week: 'W11', score: 74 }, { week: 'W12', score: 76 },
];

const atRiskStaff = [
  { id: 1, name: 'Sarah Johnson',  unit: 'ICU',      burnout: 84, attrition: 72, shift: 'Day',   tenure: '4 yrs', flag: 'Critical' },
  { id: 2, name: 'Marcus Williams',unit: 'ER',       burnout: 78, attrition: 65, shift: 'Night', tenure: '2 yrs', flag: 'High' },
  { id: 3, name: 'Emily Chen',     unit: 'Med-Surg', burnout: 76, attrition: 61, shift: 'Evening',tenure: '6 yrs',flag: 'High' },
  { id: 4, name: 'Robert Davis',   unit: 'Oncology', burnout: 82, attrition: 69, shift: 'Day',   tenure: '3 yrs', flag: 'Critical' },
  { id: 5, name: 'Priya Patel',    unit: 'Neuro',    burnout: 73, attrition: 58, shift: 'Night', tenure: '1 yr',  flag: 'High' },
  { id: 6, name: 'James Martin',   unit: 'ER',       burnout: 71, attrition: 55, shift: 'Day',   tenure: '5 yrs', flag: 'High' },
];

const upcomingShifts = [
  { time: '07:00', unit: 'ICU',     staff: 'A. Torres, K. Brown', coverage: 90, status: 'ok' },
  { time: '07:00', unit: 'ER',      staff: 'M. Lee, J. Clark + 3', coverage: 85, status: 'ok' },
  { time: '11:00', unit: 'Med-Surg',staff: 'D. Kim, S. Nguyen', coverage: 93, status: 'ok' },
  { time: '15:00', unit: 'Neuro',   staff: 'P. Adams',          coverage: 67, status: 'low' },
  { time: '19:00', unit: 'ICU',     staff: '⚠ 1 gap remaining', coverage: 78, status: 'warn' },
  { time: '23:00', unit: 'ER',      staff: '⚠ 2 gaps remaining', coverage: 64, status: 'critical' },
];

const aiRecommendations = [
  {
    icon: <Zap size={16} className="text-yellow-400" />,
    text: 'Move 2 float pool nurses from Med-Surg to ER Night shift — predicted to raise ER coverage from 64% to 91%.',
    priority: 'High',
  },
  {
    icon: <Shield size={16} className="text-blue-400" />,
    text: 'Schedule mandatory PTO for Sarah Johnson (ICU) — burnout score 84. Predicted 38% reduction in attrition risk.',
    priority: 'High',
  },
  {
    icon: <Star size={16} className="text-blue-400" />,
    text: 'Agency spend can be reduced by $12K this week — internal overtime optimization available for Sunday night.',
    priority: 'Medium',
  },
];

// ── Sub-components ─────────────────────────────────────────────────────────
const KPICard: React.FC<KPICardProps> = ({ title, value, sub, icon, trend, trendUp, color = 'blue' }) => (
  <div className="kpi-card group">
    <div className="flex items-start justify-between mb-3">
      <div className={`p-2.5 rounded-xl bg-${color}-500/20 text-${color}-400`}>{icon}</div>
      {trend && (
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${trendUp ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
          {trendUp ? '↑' : '↓'} {trend}
        </span>
      )}
    </div>
    <p className="text-2xl font-bold text-white mb-0.5">{value}</p>
    <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{title}</p>
    {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
  </div>
);

const flagColor = (flag: string) => {
  if (flag === 'Critical') return 'bg-red-500/20 text-red-400 border border-red-500/30';
  if (flag === 'High')     return 'bg-orange-500/20 text-orange-400 border border-orange-500/30';
  return 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30';
};

const shiftStatusColor = (status: string) => {
  if (status === 'critical') return 'border-red-500/40 bg-red-500/5';
  if (status === 'warn')     return 'border-yellow-500/40 bg-yellow-500/5';
  if (status === 'low')      return 'border-orange-500/40 bg-orange-500/5';
  return 'border-slate-700/50 bg-white/2';
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 text-xs">
        <p className="text-white font-semibold mb-1">{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} style={{ color: p.color }}>{p.name}: {p.value}{typeof p.value === 'number' && p.name !== 'score' ? '%' : ''}</p>
        ))}
      </div>
    );
  }
  return null;
};

// ── Main Component ─────────────────────────────────────────────────────────
const NurseOpsDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeStaff, setActiveStaff] = useState<number | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    const toastId = toast.loading('Refreshing NurseOps live telemetry...');
    setTimeout(() => {
      setRefreshing(false);
      toast.dismiss(toastId);
      toast.success('Live telemetry refreshed successfully.');
    }, 1200);
  };

  return (
    <div className="p-6 space-y-6 min-h-screen">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">NurseOps Command Center</h1>
            <p className="text-slate-400 text-sm mt-0.5">AI-Powered Workforce Intelligence · Real-time Staffing Visibility</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 text-xs text-green-400 bg-green-500/10 border border-green-500/20 rounded-full px-3 py-1.5">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Live · Updated {new Date().toLocaleTimeString()}
          </span>
          <button onClick={handleRefresh} className="btn-primary flex items-center gap-2 text-sm px-4 py-2">
            <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
            Refresh
          </button>
          <button 
            onClick={() => toast.info('Accessing NurseOps live alerts console...')}
            className="flex items-center gap-2 text-sm px-4 py-2 rounded-xl bg-slate-700/60 text-slate-300 hover:bg-slate-600/60 border border-slate-600/40 transition-all"
          >
            <Bell size={14} />
            Alerts <span className="bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5 ml-1">7</span>
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <KPICard title="Total Staff" value="284" sub="Active nurses on roster" icon={<Users size={20} />} trend="3.2%" trendUp color="blue" />
        <KPICard title="Coverage Rate" value="91.2%" sub="vs 93.4% last week" icon={<Activity size={20} />} trend="2.2%" trendUp={false} color="green" />
        <KPICard title="Avg Burnout Score" value="61.4" sub="Threshold: 70 = High Risk" icon={<Brain size={20} />} trend="1.8" trendUp={false} color="orange" />
        <KPICard title="OT Cost / Month" value="$284K" sub="Budget: $310K" icon={<DollarSign size={20} />} trend="8%" trendUp={false} color="yellow" />
        <KPICard title="Agency Spend" value="$47.2K" sub="YTD: $312K" icon={<TrendingDown size={20} />} trend="12%" trendUp={false} color="blue" />
        <KPICard title="Open Shifts" value="23" sub="Next 7 days unfilled" icon={<AlertTriangle size={20} />} trend="5" trendUp={false} color="red" />
      </div>

      {/* Row 2: Burnout Pie + Unit Coverage Bar */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Burnout Risk Distribution */}
        <div className="glass-card p-5">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Brain size={16} className="text-orange-400" /> Burnout Risk Distribution
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={burnoutDistribution} cx="50%" cy="50%" innerRadius={55} outerRadius={85}
                dataKey="value" paddingAngle={3}>
                {burnoutDistribution.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v: any) => [`${v} nurses`, '']} contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {burnoutDistribution.map((d) => (
              <div key={d.name} className="flex items-center gap-2 text-xs">
                <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: d.color }} />
                <span className="text-slate-400">{d.name}</span>
                <span className="text-white font-semibold ml-auto">{d.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Unit Coverage */}
        <div className="glass-card p-5 xl:col-span-2">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Users size={16} className="text-blue-400" /> Unit Coverage — Staffed vs Needed
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={unitCoverage} barGap={4} barCategoryGap="25%">
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="unit" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#94a3b8' }} />
              <Bar dataKey="staffed" name="Staffed" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="needed"  name="Needed"  fill="#1e40af" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 3: Shift Coverage + Satisfaction Trend */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Staffing by Shift */}
        <div className="glass-card p-5">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Clock size={16} className="text-blue-400" /> Staffing Coverage % by Shift
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={staffingByShift} barGap={3} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="shift" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 100]} tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#94a3b8' }} />
              <Bar dataKey="Day"     fill="#22c55e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Evening" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Night"   fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Satisfaction Trend */}
        <div className="glass-card p-5">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Star size={16} className="text-yellow-400" /> Staff Satisfaction Score — 12 Weeks
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={satisfactionTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="week" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 85]} tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8, fontSize: 12 }} />
              <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2.5} dot={{ fill: '#3b82f6', r: 4 }} activeDot={{ r: 6 }} name="Satisfaction" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 4: At-Risk Staff + Shifts Timeline */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* At-Risk Staff Table */}
        <div className="glass-card p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold flex items-center gap-2">
              <AlertTriangle size={16} className="text-red-400" /> At-Risk Staff
            </h3>
            <button 
              onClick={() => navigate('/nurseops/burnout')}
              className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"
            >
              View All <ChevronRight size={14} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700/50">
                  {['Nurse', 'Unit', 'Shift', 'Burnout', 'Attrition Risk', 'Tenure', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left text-xs text-slate-400 uppercase tracking-wider pb-2 pr-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {atRiskStaff.map((s) => (
                  <tr key={s.id} className={`border-b border-slate-800/50 cursor-pointer transition-colors hover:bg-white/3 ${activeStaff === s.id ? 'bg-blue-500/5' : ''}`}
                    onClick={() => setActiveStaff(activeStaff === s.id ? null : s.id)}>
                    <td className="py-2.5 pr-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          {s.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-white font-medium whitespace-nowrap">{s.name}</span>
                      </div>
                    </td>
                    <td className="pr-3 text-slate-300 whitespace-nowrap">{s.unit}</td>
                    <td className="pr-3 text-slate-300">{s.shift}</td>
                    <td className="pr-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${s.burnout}%`, background: s.burnout > 80 ? '#ef4444' : '#f97316' }} />
                        </div>
                        <span className={`text-xs font-semibold ${s.burnout > 80 ? 'text-red-400' : 'text-orange-400'}`}>{s.burnout}</span>
                      </div>
                    </td>
                    <td className="pr-3">
                      <span className={`text-xs font-bold ${s.attrition > 65 ? 'text-red-400' : 'text-orange-400'}`}>{s.attrition}%</span>
                    </td>
                    <td className="pr-3 text-slate-400 text-xs">{s.tenure}</td>
                    <td className="pr-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${flagColor(s.flag)}`}>{s.flag}</span>
                    </td>
                    <td>
                      <div className="flex items-center gap-1">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            toast.success(`PTO successfully scheduled for ${s.name}. Shift coverage gap is updated.`);
                          }}
                          className="text-xs px-2 py-1 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors whitespace-nowrap"
                        >
                          Schedule PTO
                        </button>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            toast.success(`Burnout intervention dispatched for ${s.name}. Counseling scheduled.`);
                          }}
                          className="text-xs px-2.5 py-1 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors"
                        >
                          Intervene
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Today's Shift Timeline */}
        <div className="glass-card p-5">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Calendar size={16} className="text-green-400" /> Today's Shift Timeline
          </h3>
          <div className="space-y-2.5">
            {upcomingShifts.map((s, i) => (
              <div key={i} className={`p-3 rounded-xl border ${shiftStatusColor(s.status)} transition-all`}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-slate-300">{s.time} — {s.unit}</span>
                  <span className={`text-xs font-semibold ${s.coverage >= 85 ? 'text-green-400' : s.coverage >= 75 ? 'text-yellow-400' : 'text-red-400'}`}>
                    {s.coverage}%
                  </span>
                </div>
                <p className="text-xs text-slate-400 truncate">{s.staff}</p>
                <div className="mt-1.5 h-1 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{
                    width: `${s.coverage}%`,
                    background: s.coverage >= 85 ? '#22c55e' : s.coverage >= 75 ? '#f59e0b' : '#ef4444'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold flex items-center gap-2">
            <Zap size={16} className="text-yellow-400" /> AI Workforce Recommendations
          </h3>
          <span className="text-xs text-slate-400">Generated at {new Date().toLocaleTimeString()}</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {aiRecommendations.map((r, i) => (
            <div key={i} className="p-4 rounded-xl border border-slate-700/50 bg-gradient-to-br from-slate-800/50 to-slate-900/30 hover:border-blue-500/30 transition-all group">
              <div className="flex items-center gap-2 mb-2">
                {r.icon}
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${r.priority === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                  {r.priority} Priority
                </span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{r.text}</p>
              <button 
                onClick={() => toast.success(`Recommendation successfully applied! ${r.text.split(' — ')[0]}`)}
                className="mt-3 text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 group-hover:gap-2 transition-all"
              >
                Apply Recommendation <ChevronRight size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default NurseOpsDashboard;
