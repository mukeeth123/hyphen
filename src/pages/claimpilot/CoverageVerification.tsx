import React, { useState } from 'react';
import {
  ShieldCheck, Search, Filter, AlertTriangle, CheckCircle, XCircle,
  Building, User, Calendar, CreditCard, Sparkles, RefreshCw
} from 'lucide-react';
import PageHeader from '../../components/shared/PageHeader';
import { toast } from 'sonner';

const STATS = [
  { label: 'Verified Today', value: '342', color: 'green' },
  { label: 'Active Coverage Gaps', value: '23', color: 'red' },
  { label: 'Expired Policies', value: '8', color: 'yellow' },
  { label: 'Revenue At Risk', value: '$127,400', color: 'red' }
];

const INITIAL_PATIENTS = [
  { id: 'pat-001', name: 'Dorothy Hawkins', dob: '1948-03-12', payer: 'Medicare', memberId: 'MC-847291', status: 'Verified', plan: 'Medicare Part A & B', deductible: '$0', outOfPocket: '$1,600', authRequired: 'No' },
  { id: 'pat-002', name: 'Gerald Thompson', dob: '1955-07-04', payer: 'UnitedHealthcare', memberId: 'UHC-993041', status: 'Verified', plan: 'UHC Choice Plus POS', deductible: '$1,500', outOfPocket: '$4,000', authRequired: 'Yes' },
  { id: 'pat-005', name: 'Evelyn Chambers', dob: '1985-02-14', payer: 'Blue Cross Blue Shield', memberId: 'BC-110293', status: 'Coverage Gap', plan: 'Incomplete COB', deductible: '-', outOfPocket: '-', authRequired: 'Yes' },
  { id: 'pat-006', name: 'Harold Preston', dob: '1950-06-30', payer: 'Medicare', memberId: 'MC-223049', status: 'Expired', plan: 'Medicare Advantage', deductible: '-', outOfPocket: '-', authRequired: 'No' },
  { id: 'pat-007', name: 'Linda Vasquez', dob: '1991-12-05', payer: 'Cigna', memberId: 'CI-334902', status: 'Verified', plan: 'Cigna Open Access Plus', deductible: '$500', outOfPocket: '$3,000', authRequired: 'Yes' }
];

const PRE_AUTH_GAPS = [
  { patient: 'Gerald Thompson', procedure: '92928 (Coronary Stent)', payer: 'UnitedHealthcare', status: 'Pending Auth Code', code: 'REQ-109' },
  { patient: 'Evelyn Chambers', procedure: '36556 (Central Line)', payer: 'Blue Cross Blue Shield', status: 'Prior Auth Required', code: 'REQ-114' }
];

const CoverageVerification: React.FC = () => {
  const [patients, setPatients] = useState(INITIAL_PATIENTS);
  const [search, setSearch] = useState('');
  const [checking, setChecking] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<typeof INITIAL_PATIENTS[0] | null>(INITIAL_PATIENTS[0]);

  // Form states
  const [formName, setFormName] = useState('');
  const [formPayer, setFormPayer] = useState('Medicare');
  const [formId, setFormId] = useState('');

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formId) {
      toast.warning('Please enter patient name and member ID.');
      return;
    }
    setChecking(true);
    setTimeout(() => {
      setChecking(false);
      const isUHC = formPayer === 'UnitedHealthcare';
      const newPatient = {
        id: `pat-${Date.now().toString().slice(-3)}`,
        name: formName,
        dob: '1980-01-01',
        payer: formPayer,
        memberId: formId,
        status: 'Verified' as const,
        plan: `${formPayer} Standard Plan`,
        deductible: isUHC ? '$1,000' : '$250',
        outOfPocket: isUHC ? '$3,500' : '$1,500',
        authRequired: isUHC ? 'Yes' as const : 'No' as const
      };
      setPatients([newPatient, ...patients]);
      setSelectedPatient(newPatient);
      setFormName('');
      setFormId('');
      toast.success(`Coverage verified successfully for ${formName}!`);
    }, 1200);
  };

  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.memberId.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Coverage Verification"
        subtitle="Real-time insurance eligibility checks and coverage analysis"
        module="claimpilot"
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: Verification check form + gaps */}
        <div className="space-y-6 lg:col-span-1">
          {/* Form */}
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-blue-400" />
              <h3 className="text-md font-semibold text-white">Eligibility Check Tool</h3>
            </div>

            <form onSubmit={handleVerify} className="space-y-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Patient Full Name</label>
                <div className="relative">
                  <User size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="e.g. John Doe"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="input-field pl-9"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">Insurance Payer</label>
                <div className="relative">
                  <Building size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <select
                    value={formPayer}
                    onChange={(e) => setFormPayer(e.target.value)}
                    className="input-field pl-9 appearance-none"
                  >
                    <option value="Medicare">Medicare</option>
                    <option value="UnitedHealthcare">UnitedHealthcare</option>
                    <option value="Blue Cross Blue Shield">Blue Cross Blue Shield</option>
                    <option value="Cigna">Cigna</option>
                    <option value="Aetna">Aetna</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">Member ID</label>
                <div className="relative">
                  <CreditCard size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="e.g. ABC-12345"
                    value={formId}
                    onChange={(e) => setFormId(e.target.value)}
                    className="input-field pl-9"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={checking}
                className="btn-primary w-full justify-center py-2"
              >
                {checking ? (
                  <>
                    <RefreshCw size={14} className="animate-spin" />
                    Checking Eligibility...
                  </>
                ) : (
                  <>
                    <Sparkles size={14} />
                    Run Eligibility Check
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Gaps alert */}
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-2">
              <AlertTriangle size={18} className="text-yellow-400" />
              <h3 className="text-md font-semibold text-white">Prior Auth Alerts</h3>
            </div>
            <div className="space-y-3">
              {PRE_AUTH_GAPS.map((gap, i) => (
                <div key={i} className="p-3 bg-yellow-500/5 border border-yellow-500/20 rounded-lg text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">{gap.patient}</span>
                    <span className="badge badge-warning text-[9px] px-1 py-0.5">{gap.status}</span>
                  </div>
                  <p className="text-gray-400">{gap.procedure} • {gap.payer}</p>
                  <p className="text-[10px] text-yellow-300 font-mono">Reference Code: {gap.code}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Patient selector + details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Patient selector */}
            <div className="glass-card p-6 flex flex-col space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-md font-semibold text-white">Patient Queue</h3>
                <div className="relative w-40">
                  <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search patients..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-8 pr-2.5 py-1 text-xs text-white outline-none focus:border-blue-500/50"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto space-y-2 max-h-[360px] pr-1">
                {filteredPatients.map(p => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPatient(p)}
                    className={`w-full p-3 bg-white/3 border border-white/5 rounded-xl flex items-center justify-between hover:bg-white/5 transition-all text-left ${
                      selectedPatient?.id === p.id ? 'border-blue-500/30 bg-blue-500/5' : ''
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{p.name}</p>
                      <p className="text-xs text-gray-400">ID: {p.memberId}</p>
                    </div>
                    <span
                      className={`badge text-[9px] px-2 py-0.5 ${
                        p.status === 'Verified' ? 'badge-success' :
                        p.status === 'Expired' ? 'badge-warning' : 'badge-danger'
                      }`}
                    >
                      {p.status}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Coverage Details Card */}
            <div className="glass-card p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-md font-semibold text-white mb-4">Coverage Analysis</h3>
                {selectedPatient ? (
                  <div className="space-y-4">
                    <div className="border-b border-white/5 pb-2">
                      <p className="text-[10px] text-gray-400 uppercase">Insured Patient</p>
                      <p className="text-sm font-semibold text-white mt-0.5">{selectedPatient.name}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <p className="text-gray-400">Plan Carrier</p>
                        <p className="text-white font-medium mt-0.5">{selectedPatient.payer}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Member Plan</p>
                        <p className="text-white font-medium mt-0.5">{selectedPatient.plan}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Deductible</p>
                        <p className="text-white font-medium mt-0.5">{selectedPatient.deductible}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Out-Of-Pocket Max</p>
                        <p className="text-white font-medium mt-0.5">{selectedPatient.outOfPocket}</p>
                      </div>
                    </div>

                    <div className="mt-4 p-3 bg-white/3 rounded-xl border border-white/5 flex items-center justify-between">
                      <span className="text-xs text-gray-400">Pre-Auth Required</span>
                      <span
                        className={`text-xs font-semibold ${
                          selectedPatient.authRequired === 'Yes' ? 'text-red-400' : 'text-green-400'
                        }`}
                      >
                        {selectedPatient.authRequired}
                      </span>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 text-center py-12">Select a patient to view details</p>
                )}
              </div>

              {selectedPatient && selectedPatient.status !== 'Verified' && (
                <button
                  onClick={() => {
                    const updated = patients.map(p => p.id === selectedPatient.id ? { ...p, status: 'Verified' as const, plan: 'Standard Plan Plus', deductible: '$250', outOfPocket: '$1,500', authRequired: 'No' as const } : p);
                    setPatients(updated);
                    setSelectedPatient({ ...selectedPatient, status: 'Verified', plan: 'Standard Plan Plus', deductible: '$250', outOfPocket: '$1,500', authRequired: 'No' });
                    toast.success('Eligibility re-fetched. Plan restored to active verified status.');
                  }}
                  className="btn-primary w-full justify-center text-xs py-2 mt-4"
                >
                  Request Manual Overrides
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoverageVerification;
