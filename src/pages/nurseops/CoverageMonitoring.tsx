import React, { useState } from 'react';
import {
  Eye, AlertTriangle, CheckCircle, RefreshCw, Users, ShieldAlert,
  ArrowRight, Sparkles, Filter, Calendar
} from 'lucide-react';
import PageHeader from '../../components/shared/PageHeader';
import { toast } from 'sonner';

const UNIT_COVERAGE = [
  { unit: 'ICU Floor 1', required: 12, actual: 11, status: 'warning', gap: -1 },
  { unit: 'ER Main Room', required: 15, actual: 15, status: 'ok', gap: 0 },
  { unit: 'Med-Surg East', required: 18, actual: 14, status: 'danger', gap: -4 },
  { unit: 'Pediatrics Unit', required: 8, actual: 8, status: 'ok', gap: 0 },
  { unit: 'Labor & Delivery', required: 10, actual: 9, status: 'warning', gap: -1 }
];

const FLOAT_POOL = [
  { id: 'nurse-101', name: 'Sarah Jenkins', unit: 'Float Pool', skills: ['ICU Certified', 'ER Support'], status: 'Available' },
  { id: 'nurse-104', name: 'Michael Chang', unit: 'Float Pool', skills: ['Med-Surg', 'Pediatrics'], status: 'Available' },
  { id: 'nurse-109', name: 'Emily Larson', unit: 'Float Pool', skills: ['ICU Certified', 'Telemetry'], status: 'On Shift' }
];

const CoverageMonitoring: React.FC = () => {
  const [coverage, setCoverage] = useState(UNIT_COVERAGE);
  const [floatPool, setFloatPool] = useState(FLOAT_POOL);
  const [updating, setUpdating] = useState(false);

  const handleDispatch = (nurseName: string, unitName: string) => {
    // Dispatch nurse to unit, update states
    setCoverage(prev =>
      prev.map(u =>
        u.unit === unitName
          ? { ...u, actual: u.actual + 1, gap: u.gap + 1, status: u.gap + 1 === 0 ? 'ok' : 'warning' }
          : u
      )
    );
    setFloatPool(prev => prev.filter(n => n.name !== nurseName));
    toast.success(`Dispatched ${nurseName} to ${unitName} floor. Coverage gaps corrected.`);
  };

  const handleReload = () => {
    setUpdating(true);
    setTimeout(() => {
      setUpdating(false);
      toast.success('Live census and coverage levels re-fetched.');
    }, 1000);
  };

  const totalRequired = coverage.reduce((acc, c) => acc + c.required, 0);
  const totalActual = coverage.reduce((acc, c) => acc + c.actual, 0);
  const coveragePercent = Math.round((totalActual / totalRequired) * 100);

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Coverage Monitoring"
        subtitle="Real-time shift coverage checks, scheduling gaps, and float pool routing"
        module="nurseops"
        actions={
          <button
            onClick={handleReload}
            disabled={updating}
            className="btn-primary flex items-center gap-2"
          >
            <RefreshCw size={15} className={updating ? 'animate-spin' : ''} />
            {updating ? 'Refreshing Feed...' : 'Sync Census Data'}
          </button>
        }
      />

      {/* Summary KPI row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex flex-col justify-between">
          <p className="text-sm text-gray-400 font-medium">Overall System Coverage</p>
          <div className="flex items-baseline justify-between mt-3">
            <span className="text-3xl font-bold text-white">{coveragePercent}%</span>
            <span className="text-xs text-yellow-400 font-semibold">{totalRequired - totalActual} Shifts Short</span>
          </div>
        </div>

        <div className="glass-card p-6 flex flex-col justify-between">
          <p className="text-sm text-gray-400 font-medium">Understaffed Departments</p>
          <div className="flex items-baseline justify-between mt-3">
            <span className="text-3xl font-bold text-white">
              {coverage.filter(c => c.status !== 'ok').length}
            </span>
            <span className="text-xs text-red-400 font-semibold">Critical Priority: 1</span>
          </div>
        </div>

        <div className="glass-card p-6 flex flex-col justify-between">
          <p className="text-sm text-gray-400 font-medium">Float Nurses Available</p>
          <div className="flex items-baseline justify-between mt-3">
            <span className="text-3xl font-bold text-white">
              {floatPool.filter(n => n.status === 'Available').length}
            </span>
            <span className="text-xs text-green-400 font-semibold">Ready for dispatch</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Department Levels */}
        <div className="glass-card p-6 lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <ShieldAlert size={18} className="text-red-400" />
            <h3 className="text-md font-semibold text-white">Live Department Staffing Gaps</h3>
          </div>

          <div className="space-y-4">
            {coverage.map((c, i) => (
              <div key={i} className="p-4 bg-white/3 border border-white/5 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-semibold text-white">{c.unit}</h4>
                    <p className="text-xs text-gray-400">
                      Staff: {c.actual} present / {c.required} needed
                    </p>
                  </div>
                  <span
                    className={`badge text-[10px] px-2 py-0.5 ${
                      c.status === 'ok' ? 'badge-success' :
                      c.status === 'warning' ? 'badge-warning' : 'badge-danger'
                    }`}
                  >
                    {c.status === 'ok' ? 'Fully Staffed' : c.status === 'warning' ? 'Short Staffed' : 'Critical Shortage'}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-white/5 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        c.status === 'ok' ? 'bg-green-500' :
                        c.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.min(100, (c.actual / c.required) * 100)}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-400 font-medium">
                    {Math.round((c.actual / c.required) * 100)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Float Pool Routing Panel */}
        <div className="glass-card p-6 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={18} className="text-blue-400" />
            <h3 className="text-md font-semibold text-white">AI Dispatch Suggestions</h3>
          </div>

          <div className="space-y-4">
            {floatPool.filter(n => n.status === 'Available').length > 0 ? (
              floatPool.filter(n => n.status === 'Available').map((nurse) => {
                // Determine recommendation unit
                const targetUnit = coverage.find(c => c.status === 'danger') || coverage.find(c => c.status === 'warning');
                return (
                  <div key={nurse.id} className="p-3 bg-white/3 border border-white/5 rounded-xl space-y-3">
                    <div>
                      <h4 className="text-xs font-semibold text-white">{nurse.name}</h4>
                      <p className="text-[10px] text-gray-400">Skills: {nurse.skills.join(', ')}</p>
                    </div>
                    {targetUnit && (
                      <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                        <span className="text-[11px] text-blue-300">Route to {targetUnit.unit}</span>
                        <button
                          onClick={() => handleDispatch(nurse.name, targetUnit.unit)}
                          className="px-2 py-1 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 text-[10px] font-bold rounded-lg border border-blue-500/20 flex items-center gap-1 transition-all"
                        >
                          Dispatch
                          <ArrowRight size={10} />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <p className="text-xs text-gray-500 text-center py-8">No float pool staff currently available for dispatch.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoverageMonitoring;
