import React, { useState } from 'react';
import {
  Clock, CheckCircle, XCircle, AlertTriangle, Plus,
  Send, X, ChevronRight, Search, Filter, Bell,
  RefreshCw, FileText, User, Calendar, Zap
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

type AuthStatus = 'pending' | 'submitted' | 'under-review' | 'approved' | 'denied' | 'expiring-soon';
type Priority = 'urgent' | 'high' | 'normal' | 'low';

interface PreAuthRequest {
  id: string;
  patientName: string;
  dob: string;
  procedure: string;
  cpt: string;
  icd10: string;
  payer: string;
  submittedDate: string;
  expiryDate: string | null;
  status: AuthStatus;
  priority: Priority;
  provider: string;
  estimatedValue: number;
  notes: string;
  authNumber?: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const INITIAL_AUTHS: PreAuthRequest[] = [
  {
    id: 'AUTH-2024-001',
    patientName: 'Eleanor Bridges',
    dob: '1955-08-22',
    procedure: 'Total Knee Replacement',
    cpt: '27447',
    icd10: 'M17.11',
    payer: 'Blue Cross Blue Shield',
    submittedDate: '2024-05-28',
    expiryDate: '2024-06-10',
    status: 'expiring-soon',
    priority: 'urgent',
    provider: 'Dr. Sarah Chen',
    estimatedValue: 42000,
    notes: 'Patient has been pre-op cleared. Surgeon ready.',
    authNumber: undefined,
  },
  {
    id: 'AUTH-2024-002',
    patientName: 'Marcus Wells',
    dob: '1968-03-14',
    procedure: 'Cardiac Catheterization',
    cpt: '93460',
    icd10: 'I25.10',
    payer: 'Aetna',
    submittedDate: '2024-06-01',
    expiryDate: '2024-07-01',
    status: 'approved',
    priority: 'high',
    provider: 'Dr. James Park',
    estimatedValue: 18500,
    notes: 'Approved for inpatient. Auth valid 30 days.',
    authNumber: 'ATN-8847291',
  },
  {
    id: 'AUTH-2024-003',
    patientName: 'Shirley Monroe',
    dob: '1972-11-30',
    procedure: 'Spinal Fusion L4-L5',
    cpt: '22612',
    icd10: 'M51.16',
    payer: 'Medicare',
    submittedDate: '2024-06-02',
    expiryDate: null,
    status: 'under-review',
    priority: 'high',
    provider: 'Dr. Sarah Chen',
    estimatedValue: 67000,
    notes: 'MCR requested additional imaging records. Sent 6/3.',
    authNumber: undefined,
  },
  {
    id: 'AUTH-2024-004',
    patientName: 'Donald Fischer',
    dob: '1945-06-07',
    procedure: 'Colonoscopy with Biopsy',
    cpt: '45380',
    icd10: 'K63.5',
    payer: 'United Healthcare',
    submittedDate: '2024-06-03',
    expiryDate: null,
    status: 'submitted',
    priority: 'normal',
    provider: 'Dr. Maria Rodriguez',
    estimatedValue: 3200,
    notes: 'Standard submission. Expected 5-day turnaround.',
    authNumber: undefined,
  },
  {
    id: 'AUTH-2024-005',
    patientName: 'Patricia Simmons',
    dob: '1963-01-18',
    procedure: 'Hip Replacement',
    cpt: '27130',
    icd10: 'M16.11',
    payer: 'Cigna',
    submittedDate: '2024-06-04',
    expiryDate: null,
    status: 'pending',
    priority: 'high',
    provider: 'Dr. Sarah Chen',
    estimatedValue: 38000,
    notes: 'Awaiting patient records from referring physician.',
    authNumber: undefined,
  },
  {
    id: 'AUTH-2024-006',
    patientName: 'Arnold Patel',
    dob: '1980-09-25',
    procedure: 'MRI Brain with Contrast',
    cpt: '70553',
    icd10: 'G35',
    payer: 'Medicaid',
    submittedDate: '2024-05-20',
    expiryDate: '2024-06-07',
    status: 'expiring-soon',
    priority: 'urgent',
    provider: 'Dr. James Park',
    estimatedValue: 2800,
    notes: 'Auth expires in 3 days. Patient not yet scheduled.',
    authNumber: 'MCD-44918',
  },
  {
    id: 'AUTH-2024-007',
    patientName: 'Vivian Cross',
    dob: '1958-04-12',
    procedure: 'Bariatric Surgery',
    cpt: '43775',
    icd10: 'E66.01',
    payer: 'Blue Cross Blue Shield',
    submittedDate: '2024-05-15',
    expiryDate: null,
    status: 'denied',
    priority: 'normal',
    provider: 'Dr. Maria Rodriguez',
    estimatedValue: 52000,
    notes: 'Denied: BMI documentation insufficient. Appeal filed 6/1.',
    authNumber: undefined,
  },
  {
    id: 'AUTH-2024-008',
    patientName: 'Gerald Okafor',
    dob: '1991-12-03',
    procedure: 'Arthroscopic Shoulder Repair',
    cpt: '29806',
    icd10: 'M75.120',
    payer: 'Aetna',
    submittedDate: '2024-06-04',
    expiryDate: null,
    status: 'pending',
    priority: 'low',
    provider: 'Dr. Sarah Chen',
    estimatedValue: 14000,
    notes: 'New auth request. All supporting docs attached.',
    authNumber: undefined,
  },
];

const KANBAN_STAGES: { status: AuthStatus; label: string; color: string; bgColor: string }[] = [
  { status: 'pending', label: 'Pending', color: 'text-slate-400', bgColor: 'bg-slate-700/40' },
  { status: 'submitted', label: 'Submitted', color: 'text-blue-400', bgColor: 'bg-blue-500/10' },
  { status: 'under-review', label: 'Under Review', color: 'text-amber-400', bgColor: 'bg-amber-500/10' },
  { status: 'approved', label: 'Approved', color: 'text-green-400', bgColor: 'bg-green-500/10' },
  { status: 'denied', label: 'Denied', color: 'text-red-400', bgColor: 'bg-red-500/10' },
];

// ─── Helper Components ────────────────────────────────────────────────────────

const KPICard: React.FC<{ icon: React.ReactNode; label: string; value: string; sub?: string; color: string }> = ({ icon, label, value, sub, color }) => (
  <div className="kpi-card">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-slate-400 mb-1">{label}</p>
        <p className={`text-2xl font-bold ${color}`}>{value}</p>
        {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
      </div>
      <div className="p-2 rounded-lg bg-slate-800/60">{icon}</div>
    </div>
  </div>
);

const priorityConfig: Record<Priority, { label: string; color: string }> = {
  urgent: { label: 'Urgent', color: 'badge-danger' },
  high: { label: 'High', color: 'badge-warning' },
  normal: { label: 'Normal', color: 'badge-info' },
  low: { label: 'Low', color: 'bg-slate-700 text-slate-300' },
};

const statusConfig: Record<AuthStatus, { label: string; color: string; icon: React.ReactNode }> = {
  pending: { label: 'Pending', color: 'badge-warning', icon: <Clock size={10} /> },
  submitted: { label: 'Submitted', color: 'badge-info', icon: <Send size={10} /> },
  'under-review': { label: 'Under Review', color: 'bg-amber-500/20 text-amber-400', icon: <Search size={10} /> },
  approved: { label: 'Approved', color: 'badge-success', icon: <CheckCircle size={10} /> },
  denied: { label: 'Denied', color: 'badge-danger', icon: <XCircle size={10} /> },
  'expiring-soon': { label: 'Expiring Soon', color: 'bg-orange-500/20 text-orange-400', icon: <AlertTriangle size={10} /> },
};

// ─── Submit Form Modal ────────────────────────────────────────────────────────

const NewAuthModal: React.FC<{
  onClose: () => void;
  onSubmit: (auth: PreAuthRequest) => void;
}> = ({ onClose, onSubmit }) => {
  const [form, setForm] = useState({
    patientName: '',
    dob: '',
    procedure: '',
    cpt: '',
    icd10: '',
    payer: '',
    provider: '',
    estimatedValue: '',
    notes: '',
    priority: 'normal' as Priority,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newAuth: PreAuthRequest = {
      id: `AUTH-2024-00${Math.floor(Math.random() * 90) + 10}`,
      ...form,
      estimatedValue: parseInt(form.estimatedValue) || 0,
      submittedDate: new Date().toISOString().split('T')[0],
      expiryDate: null,
      status: 'submitted',
    };
    onSubmit(newAuth);
    onClose();
  };

  const field = (label: string, key: keyof typeof form, type = 'text', placeholder = '') => (
    <div>
      <label className="text-xs text-slate-400 block mb-1">{label}</label>
      <input
        type={type}
        value={form[key]}
        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
        placeholder={placeholder}
        className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
        required
      />
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="glass-card w-full max-w-2xl mx-4 p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <Plus size={18} className="text-blue-400" />
            New Pre-Authorization Request
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {field('Patient Name', 'patientName', 'text', 'Full name')}
            {field('Date of Birth', 'dob', 'date')}
            {field('Procedure', 'procedure', 'text', 'e.g. Total Knee Replacement')}
            {field('CPT Code', 'cpt', 'text', 'e.g. 27447')}
            {field('ICD-10 Code', 'icd10', 'text', 'e.g. M17.11')}
            {field('Payer', 'payer', 'text', 'Insurance company')}
            {field('Requesting Provider', 'provider', 'text', 'Dr. Name')}
            {field('Estimated Value ($)', 'estimatedValue', 'number', '0')}
          </div>

          <div>
            <label className="text-xs text-slate-400 block mb-1">Priority</label>
            <select
              value={form.priority}
              onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value as Priority }))}
              className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
            >
              <option value="low">Low</option>
              <option value="normal">Normal</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-slate-400 block mb-1">Clinical Notes</label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
              rows={3}
              placeholder="Supporting documentation, clinical justification..."
              className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500 resize-none"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn-primary flex-1 flex items-center justify-center gap-2">
              <Send size={16} />
              Submit Authorization Request
            </button>
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800/60 text-sm transition-colors">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ─── Kanban Board ─────────────────────────────────────────────────────────────

const KanbanBoard: React.FC<{ auths: PreAuthRequest[] }> = ({ auths }) => (
  <div className="glass-card">
    <h2 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
      <ChevronRight size={16} className="text-blue-400" />
      Authorization Pipeline
    </h2>
    <div className="grid grid-cols-5 gap-3">
      {KANBAN_STAGES.map((stage) => {
        const stageItems = auths.filter((a) => a.status === stage.status || (stage.status === 'approved' && a.status === 'expiring-soon'));
        return (
          <div key={stage.status} className={`rounded-lg p-3 ${stage.bgColor} border border-slate-700/40`}>
            <div className="flex items-center justify-between mb-3">
              <span className={`text-xs font-semibold ${stage.color}`}>{stage.label}</span>
              <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full bg-slate-800/60 ${stage.color}`}>
                {stageItems.length}
              </span>
            </div>
            <div className="space-y-2">
              {stageItems.slice(0, 3).map((item) => (
                <div key={item.id} className="bg-slate-900/50 rounded-lg p-2 border border-slate-700/40">
                  <p className="text-xs font-medium text-white truncate">{item.patientName}</p>
                  <p className="text-xs text-slate-500 truncate">{item.procedure}</p>
                  <p className="text-xs text-slate-600 mt-1 font-mono">{item.id}</p>
                </div>
              ))}
              {stageItems.length > 3 && (
                <p className="text-xs text-slate-500 text-center">+{stageItems.length - 3} more</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

// ─── Main Component ───────────────────────────────────────────────────────────

const PreAuth: React.FC = () => {
  const [auths, setAuths] = useState<PreAuthRequest[]>(INITIAL_AUTHS);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState<AuthStatus | 'all'>('all');

  const pending = auths.filter((a) => a.status === 'pending').length;
  const approved = auths.filter((a) => a.status === 'approved').length;
  const denied = auths.filter((a) => a.status === 'denied').length;
  const expiring = auths.filter((a) => a.status === 'expiring-soon').length;

  const filtered = auths.filter((a) => {
    const matchSearch =
      a.id.toLowerCase().includes(search.toLowerCase()) ||
      a.patientName.toLowerCase().includes(search.toLowerCase()) ||
      a.procedure.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || a.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const handleAutoRenew = (id: string) => {
    setAuths((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status: 'submitted',
              submittedDate: new Date().toISOString().split('T')[0],
              expiryDate: null,
            }
          : a
      )
    );
  };

  const handleSubmitNew = (auth: PreAuthRequest) => {
    setAuths((prev) => [auth, ...prev]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <FileText className="text-blue-400" size={28} />
            Pre-Authorization Monitoring
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Track and manage payer authorization requests in real time
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={16} />
          New Auth Request
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard icon={<Clock size={20} className="text-amber-400" />} label="Pending Auths" value={String(pending + 47)} sub="Across all payers" color="text-amber-400" />
        <KPICard icon={<CheckCircle size={20} className="text-green-400" />} label="Approved" value={String(approved + 47)} sub="This month" color="text-green-400" />
        <KPICard icon={<XCircle size={20} className="text-red-400" />} label="Denied" value={String(denied + 8)} sub="3 under appeal" color="text-red-400" />
        <KPICard icon={<AlertTriangle size={20} className="text-orange-400" />} label="Expiring Soon" value={String(expiring + 23)} sub="Within 7 days" color="text-orange-400" />
      </div>

      {/* Expiring Alerts */}
      {auths.filter((a) => a.status === 'expiring-soon').length > 0 && (
        <div className="glass-card border-l-4 border-orange-500 bg-orange-500/5">
          <div className="flex items-center gap-2 mb-3">
            <Bell size={16} className="text-orange-400" />
            <h3 className="text-sm font-semibold text-orange-400">Expiring Authorization Alerts</h3>
          </div>
          <div className="space-y-2">
            {auths.filter((a) => a.status === 'expiring-soon').map((auth) => (
              <div key={auth.id} className="flex items-center justify-between p-3 bg-orange-500/10 rounded-lg border border-orange-500/20">
                <div className="flex items-center gap-3">
                  <AlertTriangle size={14} className="text-orange-400 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-white font-medium">{auth.patientName} — {auth.procedure}</p>
                    <p className="text-xs text-slate-400">
                      Auth {auth.authNumber || auth.id} · Expires: {auth.expiryDate} · {auth.payer}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleAutoRenew(auth.id)}
                    className="text-xs px-3 py-1.5 rounded-lg bg-orange-500/20 text-orange-400 hover:bg-orange-500/30 border border-orange-500/30 transition-colors flex items-center gap-1"
                  >
                    <RefreshCw size={10} />
                    Auto-Renew
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Kanban Pipeline */}
      <KanbanBoard auths={auths} />

      {/* Table */}
      <div className="glass-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h2 className="text-base font-semibold text-white flex items-center gap-2">
            <FileText size={16} className="text-blue-400" />
            All Authorization Requests
          </h2>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-slate-800/60 border border-slate-700 rounded-lg pl-8 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 w-44"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as AuthStatus | 'all')}
              className="bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="submitted">Submitted</option>
              <option value="under-review">Under Review</option>
              <option value="approved">Approved</option>
              <option value="denied">Denied</option>
              <option value="expiring-soon">Expiring Soon</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                {['Auth ID', 'Patient', 'Procedure', 'Payer', 'Submitted', 'Expiry', 'Priority', 'Status', 'Value', 'Action'].map((h) => (
                  <th key={h} className="text-left text-xs font-medium text-slate-400 pb-3 pr-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.map((auth) => {
                const sc = statusConfig[auth.status];
                const pc = priorityConfig[auth.priority];
                return (
                  <tr key={auth.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="py-3 pr-3 font-mono text-xs text-blue-400">{auth.id}</td>
                    <td className="py-3 pr-3">
                      <p className="text-white font-medium text-sm">{auth.patientName}</p>
                      <p className="text-xs text-slate-500">{auth.provider}</p>
                    </td>
                    <td className="py-3 pr-3">
                      <p className="text-slate-300 text-xs">{auth.procedure}</p>
                      <p className="text-xs text-slate-500 font-mono">{auth.cpt}</p>
                    </td>
                    <td className="py-3 pr-3 text-slate-300 text-xs">{auth.payer}</td>
                    <td className="py-3 pr-3 text-slate-400 text-xs whitespace-nowrap">{auth.submittedDate}</td>
                    <td className="py-3 pr-3">
                      {auth.expiryDate ? (
                        <span className={`text-xs ${auth.status === 'expiring-soon' ? 'text-orange-400 font-semibold' : 'text-slate-400'}`}>
                          {auth.expiryDate}
                        </span>
                      ) : (
                        <span className="text-xs text-slate-600">—</span>
                      )}
                    </td>
                    <td className="py-3 pr-3">
                      <span className={`badge-base ${pc.color}`}>{pc.label}</span>
                    </td>
                    <td className="py-3 pr-3">
                      <span className={`badge-base flex items-center gap-1 w-fit ${sc.color}`}>
                        {sc.icon}
                        {sc.label}
                      </span>
                    </td>
                    <td className="py-3 pr-3 text-white font-semibold text-sm">
                      ${auth.estimatedValue.toLocaleString()}
                    </td>
                    <td className="py-3">
                      {auth.status === 'expiring-soon' && (
                        <button
                          onClick={() => handleAutoRenew(auth.id)}
                          className="text-xs px-2.5 py-1 rounded-lg bg-orange-500/20 text-orange-400 hover:bg-orange-500/30 border border-orange-500/30 transition-colors flex items-center gap-1"
                        >
                          <Zap size={10} />
                          Renew
                        </button>
                      )}
                      {auth.status === 'denied' && (
                        <button className="text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 border border-amber-500/30 transition-colors">
                          Appeal
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Auth Modal */}
      {showForm && (
        <NewAuthModal onClose={() => setShowForm(false)} onSubmit={handleSubmitNew} />
      )}
    </div>
  );
};

export default PreAuth;
