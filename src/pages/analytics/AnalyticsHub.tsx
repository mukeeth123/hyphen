import React, { useState } from 'react';
import {
  TrendingUp, BarChart3, Users, Calendar, Filter, Download,
  Sparkles, RefreshCw, FileBarChart, PieChart as PieIcon, LineChart as LineIcon
} from 'lucide-react';
import PageHeader from '../../components/shared/PageHeader';
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, Tooltip, Legend, LineChart, Line, PieChart, Pie, Cell
} from 'recharts';
import { toast } from 'sonner';

const REVENUE_DATA = [
  { month: 'Jan', billed: 2.1, collected: 1.8, denied: 0.3 },
  { month: 'Feb', billed: 2.4, collected: 2.1, denied: 0.3 },
  { month: 'Mar', billed: 2.8, collected: 2.4, denied: 0.4 },
  { month: 'Apr', billed: 3.1, collected: 2.6, denied: 0.5 },
  { month: 'May', billed: 3.4, collected: 2.9, denied: 0.5 },
  { month: 'Jun', billed: 3.8, collected: 3.2, denied: 0.6 }
];

const WORKFORCE_DATA = [
  { month: 'Jan', burnout: 45, coverage: 92, overtime: 1200 },
  { month: 'Feb', burnout: 48, coverage: 91, overtime: 1400 },
  { month: 'Mar', burnout: 55, coverage: 88, overtime: 1800 },
  { month: 'Apr', burnout: 61, coverage: 90, overtime: 1600 },
  { month: 'May', burnout: 64, coverage: 91, overtime: 1500 },
  { month: 'Jun', burnout: 60, coverage: 93, overtime: 1100 }
];

const OPERATIONAL_DATA = [
  { month: 'Jan', admit: 280, discharge: 270, icu: 45 },
  { month: 'Feb', admit: 310, discharge: 300, icu: 42 },
  { month: 'Mar', admit: 340, discharge: 320, icu: 58 },
  { month: 'Apr', admit: 320, discharge: 330, icu: 52 },
  { month: 'May', admit: 360, discharge: 340, icu: 61 },
  { month: 'Jun', admit: 390, discharge: 380, icu: 65 }
];

const PAYER_MIX_DATA = [
  { name: 'Medicare', value: 42, color: '#3B82F6' },
  { name: 'Medicaid', value: 24, color: '#10B981' },
  { name: 'Commercial', value: 28, color: '#F59E0B' },
  { name: 'Self-Pay', value: 6, color: '#EF4444' }
];

const AnalyticsHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'revenue' | 'workforce' | 'operational'>('revenue');
  const [range, setRange] = useState('6m');

  const handleExport = () => {
    toast.success('Compiling cross-module analytics dashboard report...');
  };

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Analytics Hub"
        subtitle="Cross-module operational and financial performance intelligence"
        module="executive"
        actions={
          <div className="flex items-center gap-2">
            <div className="relative">
              <select
                value={range}
                onChange={(e) => setRange(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-lg pl-3 pr-8 py-1.5 text-xs text-white outline-none focus:border-blue-500/50 appearance-none"
              >
                <option value="3m" className="bg-gray-900">Last 3 Months</option>
                <option value="6m" className="bg-gray-900">Last 6 Months</option>
                <option value="12m" className="bg-gray-900">Last 12 Months</option>
              </select>
              <Filter size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
            <button
              onClick={handleExport}
              className="btn-primary py-1.5 px-3 text-xs flex items-center gap-1.5"
            >
              <Download size={13} />
              Export Summary
            </button>
          </div>
        }
      />

      {/* Tabs */}
      <div className="flex border-b border-white/10">
        <button
          onClick={() => setActiveTab('revenue')}
          className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-all ${
            activeTab === 'revenue'
              ? 'border-blue-500 text-blue-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          Revenue & Claims
        </button>
        <button
          onClick={() => setActiveTab('workforce')}
          className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-all ${
            activeTab === 'workforce'
              ? 'border-purple-500 text-purple-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          Workforce & Fatigue
        </button>
        <button
          onClick={() => setActiveTab('operational')}
          className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-all ${
            activeTab === 'operational'
              ? 'border-green-500 text-green-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          Patient Flow & Throughput
        </button>
      </div>

      {/* AI Recommendation Alert */}
      <div
        className="rounded-xl p-4 flex items-start gap-3 border"
        style={{
          background: 'rgba(59,158,212,0.08)',
          borderColor: 'rgba(59,158,212,0.2)'
        }}
      >
        <Sparkles size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-white">AI Cross-Module Summary</p>
          <p className="text-xs text-gray-400 mt-0.5 font-medium">
            Clinical admission volumes surged <strong className="text-blue-300">+14%</strong> in May, causing a corresponding spike in nursing overtime.
            Due to coding automation, claim processing days dropped to <strong className="text-green-300">1.1 days</strong>, cushioning net revenue flow.
          </p>
        </div>
      </div>

      {/* Tab Panels */}
      {activeTab === 'revenue' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Billed vs Collected */}
          <div className="glass-card p-6 h-[320px] flex flex-col justify-between">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Billed vs Collected Revenue ($M)</h4>
            <div className="flex-1 w-full h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={REVENUE_DATA}>
                  <XAxis dataKey="month" stroke="#8A9BC0" fontSize={9} />
                  <YAxis stroke="#8A9BC0" fontSize={9} />
                  <Tooltip contentStyle={{ background: '#151E2D', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F4FF' }} />
                  <Legend wrapperStyle={{ fontSize: 9 }} />
                  <Area type="monotone" dataKey="billed" name="Billed" stroke="#3B9ED4" fill="rgba(59,158,212,0.08)" strokeWidth={2} />
                  <Area type="monotone" dataKey="collected" name="Collected" stroke="#10B981" fill="rgba(16,185,129,0.08)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Payer mix pie chart */}
          <div className="glass-card p-6 h-[320px] flex flex-col justify-between">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Active Payer Mix Ratio</h4>
            <div className="flex-1 w-full h-[200px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={PAYER_MIX_DATA}
                    cx="50%"
                    cy="50%"
                    outerRadius={75}
                    dataKey="value"
                  >
                    {PAYER_MIX_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: '#151E2D', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F4FF' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-around text-xs mt-2">
              {PAYER_MIX_DATA.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-400">{item.name} ({item.value}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'workforce' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Overtime vs Burnout */}
          <div className="glass-card p-6 h-[320px] flex flex-col justify-between">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Overtime Hours vs Burnout Score Index</h4>
            <div className="flex-1 w-full h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={WORKFORCE_DATA}>
                  <XAxis dataKey="month" stroke="#8A9BC0" fontSize={9} />
                  <YAxis stroke="#8A9BC0" fontSize={9} />
                  <Tooltip contentStyle={{ background: '#151E2D', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F4FF' }} />
                  <Legend wrapperStyle={{ fontSize: 9 }} />
                  <Line type="monotone" dataKey="overtime" name="OT Hours" stroke="#7C3AED" strokeWidth={2} />
                  <Line type="monotone" dataKey="burnout" name="Burnout Index" stroke="#EC4899" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Coverage rate bar chart */}
          <div className="glass-card p-6 h-[320px] flex flex-col justify-between">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Staffing Coverage Efficiency (%)</h4>
            <div className="flex-1 w-full h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WORKFORCE_DATA}>
                  <XAxis dataKey="month" stroke="#8A9BC0" fontSize={9} />
                  <YAxis stroke="#8A9BC0" domain={[80, 100]} fontSize={9} />
                  <Tooltip contentStyle={{ background: '#151E2D', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F4FF' }} />
                  <Bar dataKey="coverage" name="Coverage %" fill="#3B82F6" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'operational' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Patient flow Area Chart */}
          <div className="glass-card p-6 h-[320px] flex flex-col justify-between">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Monthly Patient Flow Admissions vs Discharges</h4>
            <div className="flex-1 w-full h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={OPERATIONAL_DATA}>
                  <XAxis dataKey="month" stroke="#8A9BC0" fontSize={9} />
                  <YAxis stroke="#8A9BC0" fontSize={9} />
                  <Tooltip contentStyle={{ background: '#151E2D', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F4FF' }} />
                  <Legend wrapperStyle={{ fontSize: 9 }} />
                  <Area type="monotone" dataKey="admit" name="Admissions" stroke="#10B981" fill="rgba(16,185,129,0.05)" strokeWidth={2} />
                  <Area type="monotone" dataKey="discharge" name="Discharges" stroke="#3B82F6" fill="rgba(59,130,246,0.05)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* ICU Patient Census */}
          <div className="glass-card p-6 h-[320px] flex flex-col justify-between">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">ICU Dedicated Patient Volume</h4>
            <div className="flex-1 w-full h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={OPERATIONAL_DATA}>
                  <XAxis dataKey="month" stroke="#8A9BC0" fontSize={9} />
                  <YAxis stroke="#8A9BC0" fontSize={9} />
                  <Tooltip contentStyle={{ background: '#151E2D', border: '1px solid rgba(255,255,255,0.1)', color: '#F0F4FF' }} />
                  <Bar dataKey="icu" name="ICU Census" fill="#EF4444" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalyticsHub;
