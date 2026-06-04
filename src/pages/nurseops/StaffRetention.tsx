import React, { useState } from 'react';
import {
  TrendingUp, Sparkles, Filter, AlertTriangle, ShieldCheck,
  Calculator, UserCheck, Calendar, DollarSign, Brain, Eye
} from 'lucide-react';
import PageHeader from '../../components/shared/PageHeader';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip
} from 'recharts';
import { toast } from 'sonner';

const STATS = [
  { label: 'Nurses at High Attrition Risk', value: '23', color: 'red' },
  { label: 'Medium Attrition Risk', value: '68', color: 'yellow' },
  { label: 'Model Accuracy', value: '87.4%', color: 'green' },
  { label: 'Est. Replacement Value Saved', value: '$2,450,000', color: 'green' }
];

const RETENTION_FACTORS = [
  { factor: 'Consecutive Overtime', percentage: 42, color: '#EF4444' },
  { factor: 'Low Satisfaction Score', percentage: 28, color: '#F59E0B' },
  { factor: 'Tenure Burnout (2-3 Yrs)', percentage: 18, color: '#3B82F6' },
  { factor: 'Lack of Peer Support', percentage: 12, color: '#8B5CF6' }
];

const MOCK_RISK_NURSES = [
  { name: 'Sarah Jenkins', unit: 'ICU', tenure: '2.5 Years', burnout: 82, satisfaction: 2.1, prob: 88, action: 'Adjust scheduling, offer 1-on-1' },
  { name: 'Michael Chang', unit: 'ER', tenure: '1.2 Years', burnout: 65, satisfaction: 3.0, prob: 54, action: 'Shift rotation adjustment' },
  { name: 'Emily Larson', unit: 'Med-Surg', tenure: '4.0 Years', burnout: 78, satisfaction: 2.4, prob: 76, action: 'Offer clinical lead promotion' },
  { name: 'David Miller', unit: 'ICU', tenure: '0.8 Years', burnout: 45, satisfaction: 3.2, prob: 32, action: 'Pair with peer mentor' },
  { name: 'Jessica Taylor', unit: 'Pediatrics', tenure: '5.2 Years', burnout: 90, satisfaction: 1.8, prob: 92, action: 'Immediate paid leave offer' }
];

const StaffRetention: React.FC = () => {
  const [nurses, setNurses] = useState(MOCK_RISK_NURSES);
  const [filterUnit, setFilterUnit] = useState('All');
  const [selectedNurse, setSelectedNurse] = useState<typeof MOCK_RISK_NURSES[0] | null>(MOCK_RISK_NURSES[0]);

  // ROI Calculator states
  const [salaryInput, setSalaryInput] = useState(85000);
  const [countInput, setCountInput] = useState(5);

  const costOfReplacement = salaryInput * 1.5; // industry standard replacement factor is ~1.5x salary
  const totalPotentialLoss = costOfReplacement * countInput;
  const retentionProgramCost = countInput * 8000;
  const netSavings = totalPotentialLoss - retentionProgramCost;

  const handleApplyIntervention = (nurseName: string) => {
    setNurses(prev => prev.filter(n => n.name !== nurseName));
    if (selectedNurse?.name === nurseName) {
      setSelectedNurse(null);
    }
    toast.success(`Retention intervention plan applied to ${nurseName}. Risk score updated.`);
  };

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Staff Retention & Attrition"
        subtitle="AI-driven nurse retention intelligence and flight risk diagnostics"
        module="nurseops"
      />

      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {STATS.map((s, idx) => (
          <div key={idx} className="glass-card p-6 flex flex-col justify-between">
            <p className="text-sm text-gray-400 font-medium">{s.label}</p>
            <div className="flex items-baseline justify-between mt-3">
              <span className="text-2xl font-bold text-white">{s.value}</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full ${
                  s.color === 'red' ? 'bg-red-500/15 text-red-400' :
                  s.color === 'yellow' ? 'bg-yellow-500/15 text-yellow-400' :
                  'bg-green-500/15 text-green-400'
                }`}
              >
                94% Predictability
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attrition Risk queue */}
        <div className="glass-card p-6 lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle size={18} className="text-red-400" />
              <h3 className="text-md font-semibold text-white">Attrition Risk Directory</h3>
            </div>
            {/* Filter */}
            <div className="relative">
              <select
                value={filterUnit}
                onChange={(e) => setFilterUnit(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-lg pl-3 pr-8 py-1 text-xs text-white outline-none focus:border-blue-500/50 appearance-none"
              >
                <option value="All" className="bg-gray-900">All Units</option>
                <option value="ICU" className="bg-gray-900">ICU</option>
                <option value="ER" className="bg-gray-900">ER</option>
                <option value="Med-Surg" className="bg-gray-900">Med-Surg</option>
                <option value="Pediatrics" className="bg-gray-900">Pediatrics</option>
              </select>
              <Filter size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 font-medium">
                  <th className="py-2.5 px-3">Nurse</th>
                  <th className="py-2.5 px-3">Unit</th>
                  <th className="py-2.5 px-3">Tenure</th>
                  <th className="py-2.5 px-3">Burnout Score</th>
                  <th className="py-2.5 px-3">Flight Probability</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {nurses
                  .filter(n => filterUnit === 'All' || n.unit === filterUnit)
                  .map((n) => (
                    <tr
                      key={n.name}
                      onClick={() => setSelectedNurse(n)}
                      className={`border-b border-white/5 hover:bg-white/2 cursor-pointer transition-all ${
                        selectedNurse?.name === n.name ? 'bg-white/3' : ''
                      }`}
                    >
                      <td className="py-3 px-3 text-white font-medium">{n.name}</td>
                      <td className="py-3 px-3 text-gray-300">{n.unit}</td>
                      <td className="py-3 px-3 text-gray-400">{n.tenure}</td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-1.5">
                          <span className={n.burnout > 75 ? 'text-red-400' : 'text-yellow-400'}>{n.burnout}/100</span>
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-white/5 h-1.5 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${n.prob}%`,
                                backgroundColor: n.prob > 80 ? '#EF4444' : n.prob > 50 ? '#F59E0B' : '#22C55E'
                              }}
                            />
                          </div>
                          <span className="text-xs text-gray-400 font-semibold">{n.prob}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleApplyIntervention(n.name);
                          }}
                          className="px-2.5 py-1.5 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 text-xs font-semibold rounded-lg border border-purple-500/20 transition-all"
                        >
                          Intervene
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right column: ROI Calculator + Intervention suggestion */}
        <div className="space-y-6">
          {/* ROI Calculator */}
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Calculator size={18} className="text-purple-400" />
              <h3 className="text-md font-semibold text-white">Retention ROI Calculator</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-gray-400 mb-1">Average Nurse Salary ($)</label>
                <input
                  type="number"
                  value={salaryInput}
                  onChange={(e) => setSalaryInput(Number(e.target.value))}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-1">Nurses Targeted for Retention</label>
                <input
                  type="number"
                  value={countInput}
                  onChange={(e) => setCountInput(Number(e.target.value))}
                  className="input-field"
                />
              </div>

              <div className="pt-3 border-t border-white/5 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Est. Cost of Attrition:</span>
                  <span className="text-red-400 font-bold">${totalPotentialLoss.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Retention Action Budget:</span>
                  <span className="text-blue-300 font-semibold">${retentionProgramCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-1.5 border-t border-white/5">
                  <span className="text-gray-300 font-semibold">Net ROI Savings:</span>
                  <span className="text-green-400 font-bold">${netSavings.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Selected Nurse detail */}
          {selectedNurse && (
            <div className="glass-card p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Brain size={18} className="text-blue-400" />
                <h3 className="text-md font-semibold text-white">Flight Risk Profiler</h3>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-gray-400">Profile:</span>
                  <span className="text-white font-semibold">{selectedNurse.name} ({selectedNurse.unit})</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-400">Satisfaction Score:</span>
                  <span className="text-red-400 font-bold">{selectedNurse.satisfaction} / 5</span>
                </div>

                <div>
                  <p className="text-gray-400 mb-1">AI Recommendation Action:</p>
                  <p className="text-blue-300 font-semibold p-2 bg-blue-500/5 border border-blue-500/10 rounded-lg">
                    {selectedNurse.action}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StaffRetention;
