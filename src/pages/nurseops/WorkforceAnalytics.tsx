import React, { useState } from 'react';
import {
  TrendingUp, Download, Calendar, Filter, Sparkles, PieChart as PieIcon,
  Activity, Users, Award, ShieldCheck
} from 'lucide-react';
import PageHeader from '../../components/shared/PageHeader';
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, Tooltip, Legend, LineChart, Line, PieChart, Pie, Cell,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import { toast } from 'sonner';

const STATS = [
  { label: 'Workforce Full-Time Equivalents', value: '284.5' },
  { label: 'Fatigue Risk Threshold Flagged', value: '14%' },
  { label: 'Average Staff Retention Rate', value: '94.2%' },
  { label: 'Monthly Overtime Hours', value: '1,420' }
];

const UNIT_DISTRIBUTION = [
  { name: 'ICU', value: 54, color: '#3B82F6' },
  { name: 'ER', value: 48, color: '#EF4444' },
  { name: 'Med-Surg', value: 92, color: '#10B981' },
  { name: 'Oncology', value: 32, color: '#F59E0B' },
  { name: 'Pediatrics', value: 36, color: '#8B5CF6' },
  { name: 'Labor & Delivery', value: 22, color: '#EC4899' }
];

const OVERTIME_TREND = [
  { week: 'W1', hours: 120 },
  { week: 'W2', hours: 150 },
  { week: 'W3', hours: 140 },
  { week: 'W4', hours: 180 },
  { week: 'W5', hours: 110 },
  { week: 'W6', hours: 95 },
  { week: 'W7', hours: 130 },
  { week: 'W8', hours: 145 },
  { week: 'W9', hours: 125 },
  { week: 'W10', hours: 160 },
  { week: 'W11', hours: 115 },
  { week: 'W12', hours: 90 }
];

const SPEND_VS_BUDGET = [
  { month: 'Jan', spend: 85000, budget: 90000 },
  { month: 'Feb', spend: 92000, budget: 90000 },
  { month: 'Mar', spend: 115000, budget: 95000 },
  { month: 'Apr', spend: 98000, budget: 95000 },
  { month: 'May', spend: 124000, budget: 100000 },
  { month: 'Jun', spend: 142000, budget: 100000 }
];

const DEPARTMENTS_TURNOVER = [
  { dept: 'ER', rate: 14.5 },
  { dept: 'ICU', rate: 12.2 },
  { dept: 'Med-Surg', rate: 18.4 },
  { dept: 'Pediatrics', rate: 8.5 },
  { dept: 'Oncology', rate: 9.1 }
];

const SATISFACTION_TREND = [
  { week: 'W1', score: 3.8 },
  { week: 'W2', score: 3.9 },
  { week: 'W3', score: 3.7 },
  { week: 'W4', score: 4.1 },
  { week: 'W5', score: 4.2 },
  { week: 'W6', score: 4.0 },
  { week: 'W7', score: 4.3 },
  { week: 'W8', score: 4.2 },
  { week: 'W9', score: 4.4 },
  { week: 'W10', score: 4.3 },
  { week: 'W11', score: 4.5 },
  { week: 'W12', score: 4.6 }
];

const SKILL_MIX = [
  { subject: 'BSN Degree', value: 84 },
  { subject: 'ACLS Cert', value: 72 },
  { subject: 'PALS Cert', value: 45 },
  { subject: 'CCN Cert', value: 58 },
  { subject: 'TNCC Cert', value: 38 }
];

const WorkforceAnalytics: React.FC = () => {
  const [range, setRange] = useState('12w');

  const handleExport = () => {
    toast.success('Compiling workforce analytics report PDF...');
  };

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Workforce Analytics"
        subtitle="Operational intelligence dashboards for staff distribution, overtime, and turnover"
        module="nurseops"
        actions={
          <div className="flex items-center gap-2">
            <div className="relative">
              <select
                value={range}
                onChange={(e) => setRange(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-lg pl-3 pr-8 py-1.5 text-xs text-white outline-none focus:border-blue-500/50 appearance-none"
              >
                <option value="4w" className="bg-gray-900">Last 4 Weeks</option>
                <option value="12w" className="bg-gray-900">Last 12 Weeks</option>
                <option value="6m" className="bg-gray-900">Last 6 Months</option>
              </select>
              <Filter size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
            <button
              onClick={handleExport}
              className="btn-primary py-1.5 px-3 text-xs flex items-center gap-1.5"
            >
              <Download size={13} />
              Export PDF
            </button>
          </div>
        }
      />

      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {STATS.map((s, idx) => (
          <div key={idx} className="glass-card p-6">
            <p className="text-sm text-gray-400 font-medium">{s.label}</p>
            <p className="text-2xl font-bold text-white mt-2">{s.value}</p>
          </div>
        ))}
      </div>

      {/* AI Recommendation panel */}
      <div
        className="rounded-xl p-4 flex items-start gap-3 border"
        style={{
          background: 'rgba(124,58,237,0.08)',
          borderColor: 'rgba(124,58,237,0.2)'
        }}
      >
        <Sparkles size={16} className="text-purple-400 mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-white">AI Optimization Insight</p>
          <p className="text-xs text-gray-400 mt-0.5">
            Nursing satisfaction metrics have risen <strong className="text-purple-300">+12%</strong> since the rollout of the automated shift-swap tool.
            However, Med-Surg floors show elevated turnover risk due to localized scheduling overlaps.
          </p>
        </div>
      </div>

      {/* Charts Grid - 2x3 layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Chart 1: Staff Distribution */}
        <div className="glass-card p-5 h-[300px] flex flex-col justify-between">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Staff Distribution by Floor</h4>
          <div className="flex-1 w-full h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={UNIT_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  outerRadius={65}
                  dataKey="value"
                >
                  {UNIT_DISTRIBUTION.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#151E2D', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F4FF' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-2">
            {UNIT_DISTRIBUTION.slice(0, 4).map((item, idx) => (
              <div key={idx} className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-[9px] text-gray-400">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 2: OT Hours */}
        <div className="glass-card p-5 h-[300px] flex flex-col justify-between">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Weekly Overtime Hours Trend</h4>
          <div className="flex-1 w-full h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={OVERTIME_TREND}>
                <XAxis dataKey="week" stroke="#8A9BC0" fontSize={9} />
                <YAxis stroke="#8A9BC0" fontSize={9} />
                <Tooltip contentStyle={{ background: '#151E2D', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F4FF' }} />
                <Line type="monotone" dataKey="hours" stroke="#7C3AED" strokeWidth={2} activeDot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Spend vs Budget */}
        <div className="glass-card p-5 h-[300px] flex flex-col justify-between">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Agency Spend vs Budget ($)</h4>
          <div className="flex-1 w-full h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SPEND_VS_BUDGET}>
                <XAxis dataKey="month" stroke="#8A9BC0" fontSize={9} />
                <YAxis stroke="#8A9BC0" fontSize={9} />
                <Tooltip contentStyle={{ background: '#151E2D', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F4FF' }} />
                <Legend wrapperStyle={{ fontSize: 9 }} />
                <Bar dataKey="spend" name="Spend" fill="#EC4899" radius={[2, 2, 0, 0]} />
                <Bar dataKey="budget" name="Budget" fill="#3B82F6" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Turnover Rate */}
        <div className="glass-card p-5 h-[300px] flex flex-col justify-between">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Turnover Rate by Department (%)</h4>
          <div className="flex-1 w-full h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DEPARTMENTS_TURNOVER} layout="vertical">
                <XAxis type="number" stroke="#8A9BC0" fontSize={9} />
                <YAxis dataKey="dept" type="category" stroke="#8A9BC0" fontSize={9} />
                <Tooltip contentStyle={{ background: '#151E2D', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F4FF' }} />
                <Bar dataKey="rate" fill="#EF4444" radius={[0, 2, 2, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 5: Satisfaction score */}
        <div className="glass-card p-5 h-[300px] flex flex-col justify-between">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Staff Satisfaction Index (1-5)</h4>
          <div className="flex-1 w-full h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SATISFACTION_TREND}>
                <XAxis dataKey="week" stroke="#8A9BC0" fontSize={9} />
                <YAxis stroke="#8A9BC0" domain={[2, 5]} fontSize={9} />
                <Tooltip contentStyle={{ background: '#151E2D', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F4FF' }} />
                <Area type="monotone" dataKey="score" stroke="#10B981" fill="rgba(16,185,129,0.08)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 6: Skill Mix */}
        <div className="glass-card p-5 h-[300px] flex flex-col justify-between">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Skill Mix Certification Profile</h4>
          <div className="flex-1 w-full h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius={60} data={SKILL_MIX}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="subject" stroke="#8A9BC0" fontSize={8} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#8A9BC0" fontSize={8} />
                <Radar name="Staff Ratio %" dataKey="value" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.15} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkforceAnalytics;
