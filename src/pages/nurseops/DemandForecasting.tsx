import React, { useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, ReferenceLine
} from 'recharts';
import {
  TrendingUp, Users, AlertTriangle, Target, RefreshCw, Sun,
  CloudSnow, Calendar, Info, ChevronRight
} from 'lucide-react';

// ── Mock Data ──────────────────────────────────────────────────────────────
const forecastData = [
  { week: 'W1',  actual: 312, forecast: 318, lower: 305, upper: 331 },
  { week: 'W2',  actual: 325, forecast: 321, lower: 314, upper: 328 },
  { week: 'W3',  actual: 318, forecast: 316, lower: 309, upper: 323 },
  { week: 'W4',  actual: 330, forecast: 327, lower: 320, upper: 334 },
  { week: 'W5',  actual: 341, forecast: 338, lower: 331, upper: 345 },
  { week: 'W6',  actual: 335, forecast: 332, lower: 325, upper: 339 },
  { week: 'W7',  actual: 328, forecast: 330, lower: 323, upper: 337 },
  { week: 'W8',  actual: 344, forecast: 340, lower: 333, upper: 347 },
  { week: 'W9',  actual: 350, forecast: 346, lower: 339, upper: 353 },
  { week: 'W10', actual: 342, forecast: 345, lower: 338, upper: 352 },
  { week: 'W11', actual: null, forecast: 349, lower: 342, upper: 356 },
  { week: 'W12', actual: null, forecast: 354, lower: 347, upper: 361 },
];

interface StaffingRow {
  unit: string;
  forecastCensus: number;
  requiredStaff: number;
  currentStaff: number;
  gap: number;
}

const staffingTable: StaffingRow[] = [
  { unit: 'ICU',      forecastCensus: 22, requiredStaff: 22, currentStaff: 20, gap: -2 },
  { unit: 'ER',       forecastCensus: 68, requiredStaff: 28, currentStaff: 24, gap: -4 },
  { unit: 'Med-Surg', forecastCensus: 98, requiredStaff: 46, currentStaff: 44, gap: -2 },
  { unit: 'OB/GYN',  forecastCensus: 30, requiredStaff: 15, currentStaff: 15, gap: 0 },
  { unit: 'Peds',    forecastCensus: 24, requiredStaff: 12, currentStaff: 12, gap: 0 },
  { unit: 'Oncology',forecastCensus: 20, requiredStaff: 10, currentStaff: 8,  gap: -2 },
  { unit: 'Ortho',   forecastCensus: 34, requiredStaff: 14, currentStaff: 14, gap: 0 },
  { unit: 'Neuro',   forecastCensus: 22, requiredStaff: 11, currentStaff: 9,  gap: -2 },
  { unit: 'NICU',    forecastCensus: 14, requiredStaff: 8,  currentStaff: 8,  gap: 0 },
  { unit: 'Cardiac', forecastCensus: 10, requiredStaff: 7,  currentStaff: 5,  gap: -2 },
];

const seasonalFactors = [
  { icon: <Calendar size={14} />, label: 'Memorial Day +8%',    impact: '+8%',  type: 'holiday',   date: 'May 26' },
  { icon: <Sun size={14} />,      label: 'Summer Trauma Season', impact: '+12%', type: 'seasonal',  date: 'Jun–Aug' },
  { icon: <CloudSnow size={14} />,label: 'Flu Season Pre-wave', impact: '+5%',  type: 'clinical',  date: 'Sep–Oct' },
  { icon: <Calendar size={14} />, label: 'Labor Day',           impact: '+6%',  type: 'holiday',   date: 'Sep 1' },
];

const accuracyMetrics = [
  { label: 'MAE', value: '4.2 pts', desc: 'Mean Absolute Error' },
  { label: 'RMSE', value: '5.8 pts', desc: 'Root Mean Sq. Error' },
  { label: 'MAPE', value: '1.4%', desc: 'Mean Abs. % Error' },
];

// ── Helpers ────────────────────────────────────────────────────────────────
const gapColor = (gap: number) => {
  if (gap === 0)  return 'text-green-400';
  if (gap >= -1)  return 'text-yellow-400';
  if (gap >= -3)  return 'text-orange-400';
  return 'text-red-400';
};

const gapBg = (gap: number) => {
  if (gap === 0)  return 'bg-green-500/10';
  if (gap >= -1)  return 'bg-yellow-500/10';
  if (gap >= -3)  return 'bg-orange-500/10';
  return 'bg-red-500/10';
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 text-xs space-y-1">
        <p className="text-white font-semibold">{label}</p>
        {payload.map((p: any, i: number) => p.value !== null && (
          <p key={i} style={{ color: p.color }}>{p.name}: {p.value}</p>
        ))}
      </div>
    );
  }
  return null;
};

// ── Main Component ─────────────────────────────────────────────────────────
const DemandForecasting: React.FC = () => {
  const [updating, setUpdating] = useState(false);

  const handleUpdate = () => {
    setUpdating(true);
    setTimeout(() => setUpdating(false), 1800);
  };

  const alertUnits = staffingTable.filter(r => r.gap <= -3);

  return (
    <div className="p-6 space-y-6 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <TrendingUp size={24} className="text-green-400" /> Demand Forecasting
          </h1>
          <p className="text-slate-400 text-sm mt-1">AI-powered census and staffing demand prediction — 12-week horizon</p>
        </div>
        <button onClick={handleUpdate}
          className="btn-primary flex items-center gap-2 text-sm px-5 py-2 w-fit">
          <RefreshCw size={14} className={updating ? 'animate-spin' : ''} />
          {updating ? 'Updating Forecast…' : 'Update Forecast'}
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Next 7 Days Census', value: '342', icon: <Users size={18} />, color: 'blue', sub: '+3.2% vs last week' },
          { label: 'Predicted Staffing Need', value: '91', icon: <Target size={18} />, color: 'green', sub: 'FTE for optimal coverage' },
          { label: 'Forecast Accuracy', value: '94.1%', icon: <TrendingUp size={18} />, color: 'purple', sub: 'Last 12-week rolling' },
          { label: 'Alert Units', value: '3', icon: <AlertTriangle size={18} />, color: 'red', sub: 'Gap exceeds threshold' },
        ].map((k) => (
          <div key={k.label} className="kpi-card">
            <div className={`p-2 rounded-xl bg-${k.color}-500/20 text-${k.color}-400 w-fit mb-3`}>{k.icon}</div>
            <p className="text-2xl font-bold text-white">{k.value}</p>
            <p className="text-xs text-slate-400 uppercase tracking-wider mt-0.5">{k.label}</p>
            <p className="text-xs text-slate-500 mt-1">{k.sub}</p>
          </div>
        ))}
      </div>

      {/* Forecast Chart */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <div>
            <h3 className="text-white font-semibold flex items-center gap-2">
              <TrendingUp size={16} className="text-green-400" /> Predicted vs Actual Census — 12 Weeks
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Shaded area = 95% confidence interval · Dashed = forecast</p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            {accuracyMetrics.map(m => (
              <div key={m.label} className="text-center px-3 py-1.5 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <p className="text-white font-bold">{m.value}</p>
                <p className="text-slate-500">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={forecastData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="ciGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#a855f7" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="week" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis domain={[290, 375]} tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 12, color: '#94a3b8' }} />
            <ReferenceLine x="W10" stroke="#64748b" strokeDasharray="4 4" label={{ value: 'Today', fill: '#64748b', fontSize: 11 }} />
            {/* Confidence interval shaded area */}
            <Area type="monotone" dataKey="upper" stroke="none" fill="url(#ciGrad)" name="CI Upper" legendType="none" />
            <Area type="monotone" dataKey="lower" stroke="none" fill="#0f172a" name="CI Lower" legendType="none" />
            {/* Actual */}
            <Area type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={2.5} fill="url(#actualGrad)" name="Actual Census" dot={{ fill: '#3b82f6', r: 3 }} connectNulls={false} />
            {/* Forecast */}
            <Area type="monotone" dataKey="forecast" stroke="#a855f7" strokeWidth={2} strokeDasharray="6 3" fill="none" name="Forecast" dot={{ fill: '#a855f7', r: 3 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Staffing Table + Alerts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Staffing Need Table */}
        <div className="glass-card p-5 xl:col-span-2">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Users size={16} className="text-blue-400" /> Staffing Need by Unit — Next 7 Days
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700/50">
                  {['Unit', 'Forecast Census', 'Required Staff', 'Current Staff', 'Gap'].map(h => (
                    <th key={h} className="text-left text-xs text-slate-400 uppercase tracking-wider pb-2 pr-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {staffingTable.map((row) => (
                  <tr key={row.unit} className={`border-b border-slate-800/50 hover:bg-white/2 transition-colors ${gapBg(row.gap)}`}>
                    <td className="py-2.5 pr-4 text-white font-medium">{row.unit}</td>
                    <td className="pr-4 text-slate-300 text-center">{row.forecastCensus}</td>
                    <td className="pr-4 text-slate-300 text-center">{row.requiredStaff}</td>
                    <td className="pr-4 text-slate-300 text-center">{row.currentStaff}</td>
                    <td className="pr-4">
                      <span className={`font-bold ${gapColor(row.gap)}`}>
                        {row.gap === 0 ? '✓ Staffed' : `${row.gap} FTE`}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right col: Alerts + Seasonal */}
        <div className="space-y-5">
          {/* Alert Panel */}
          <div className="glass-card p-4 border border-red-500/20">
            <h4 className="text-white font-semibold text-sm mb-3 flex items-center gap-2">
              <AlertTriangle size={14} className="text-red-400" /> Staffing Gap Alerts
            </h4>
            {staffingTable.filter(r => r.gap < 0).map(r => (
              <div key={r.unit} className={`p-3 rounded-xl mb-2 border ${r.gap <= -3 ? 'border-red-500/30 bg-red-500/10' : r.gap <= -2 ? 'border-orange-500/30 bg-orange-500/10' : 'border-yellow-500/20 bg-yellow-500/5'}`}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold text-white">{r.unit}</span>
                  <span className={`text-xs font-bold ${gapColor(r.gap)}`}>{r.gap} FTE</span>
                </div>
                <p className="text-xs text-slate-400">Needs {Math.abs(r.gap)} additional nurse{Math.abs(r.gap) > 1 ? 's' : ''}</p>
                <button className="mt-1.5 text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
                  Request Coverage <ChevronRight size={11} />
                </button>
              </div>
            ))}
          </div>

          {/* Seasonal Factors */}
          <div className="glass-card p-4">
            <h4 className="text-white font-semibold text-sm mb-3 flex items-center gap-2">
              <Info size={14} className="text-yellow-400" /> Seasonal Factors
            </h4>
            <div className="space-y-2">
              {seasonalFactors.map((f, i) => (
                <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-800/40 border border-slate-700/40">
                  <span className="text-yellow-400">{f.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-white font-medium truncate">{f.label}</p>
                    <p className="text-xs text-slate-500">{f.date}</p>
                  </div>
                  <span className="text-xs font-bold text-green-400 flex-shrink-0">{f.impact}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="text-center py-2">
        <span className="text-xs text-slate-600">Powered by HYPHENE HealthOS · Demand Forecasting Engine v2.6</span>
      </div>
    </div>
  );
};

export default DemandForecasting;
