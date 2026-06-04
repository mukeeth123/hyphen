import React, { useState } from 'react';
import {
  Users, Search, Clock, ArrowRight, DollarSign, Activity,
  CheckCircle, ShieldAlert, Award, FileText, ChevronRight, User
} from 'lucide-react';
import PageHeader from '../../components/shared/PageHeader';
import { toast } from 'sonner';

const FUNNEL_STAGES = [
  { stage: 'Admission', count: 342, duration: '0.4 days', bottleneck: 'MFA/Consent lag' },
  { stage: 'Clinical Stay', count: 310, duration: '4.2 days', bottleneck: 'Discharge timing' },
  { stage: 'Coding & Scrubbing', count: 284, duration: '1.1 days', bottleneck: 'ICD query delays' },
  { stage: 'Claim Submitted', count: 268, duration: '14.5 days', bottleneck: 'Payer adjudication' },
  { stage: 'Fully Reimbursed', count: 212, duration: '8.2 days', bottleneck: 'None' }
];

const MOCK_PATIENTS_JOURNEY = [
  {
    id: 'pat-001',
    name: 'Dorothy Hawkins',
    mrn: 'MRN-2024-0001',
    payer: 'Medicare',
    admissionDate: '2025-05-28',
    stayDays: 4,
    billingTotal: 14200,
    expectedReimburse: 11360,
    actualReimburse: 0,
    claimStatus: 'in_review',
    timeline: [
      { event: 'Admitted via ER', date: 'May 28, 2025', desc: 'Admitted for lobar pneumonia, Attending Dr. Rachel Kim' },
      { event: 'Prior Auth Match', date: 'May 29, 2025', desc: 'Eligible Medicare Part A coverage confirmed' },
      { event: 'Clinical Discharge', date: 'June 01, 2025', desc: 'Discharged to home care with outpatient follow-up' },
      { event: 'ICD-10/CPT Coded', date: 'June 02, 2025', desc: 'Diagnosis coded as J18.9, CPT 99223, 71046' },
      { event: 'Claim Scrubbed & Sent', date: 'June 03, 2025', desc: 'Sent to Medicare. Status: In Adjudication Review' }
    ]
  },
  {
    id: 'pat-003',
    name: 'Maria Gonzalez',
    mrn: 'MRN-2024-0003',
    payer: 'Aetna',
    admissionDate: '2025-04-15',
    stayDays: 7,
    billingTotal: 8700,
    expectedReimburse: 6525,
    actualReimburse: 6525,
    claimStatus: 'paid',
    timeline: [
      { event: 'Scheduled Admit', date: 'Apr 15, 2025', desc: 'Admitted to Med-Surg unit for diabetic complication management' },
      { event: 'Clinical Discharge', date: 'Apr 22, 2025', desc: 'Discharged following insulin stabilization program' },
      { event: 'Codes Scrubbed', date: 'Apr 23, 2025', desc: 'Coded E11.9, CPT 99232, 83036. Validation passed' },
      { event: 'Claim Submitted', date: 'Apr 24, 2025', desc: 'Submitted to Aetna portal' },
      { event: 'Payer Settled', date: 'May 04, 2025', desc: 'Electronic funds transfer received. Fully paid' }
    ]
  },
  {
    id: 'pat-006',
    name: 'Harold Preston',
    mrn: 'MRN-2024-0006',
    payer: 'Medicare',
    admissionDate: '2025-05-10',
    stayDays: 8,
    billingTotal: 18900,
    expectedReimburse: 15120,
    actualReimburse: 0,
    claimStatus: 'denied',
    timeline: [
      { event: 'Admitted', date: 'May 10, 2025', desc: 'Heart failure exacerbation clinical stay' },
      { event: 'Discharge', date: 'May 18, 2025', desc: 'Discharged after diuretic therapeutic recovery' },
      { event: 'Claim Sent', date: 'May 20, 2025', desc: 'Claim filed to Medicare agency' },
      { event: 'Denial Issued', date: 'May 30, 2025', desc: 'Claim denied. Reason: Missing clinical documentation (CO-16)' }
    ]
  }
];

const PatientJourney: React.FC = () => {
  const [selectedPatientId, setSelectedPatientId] = useState(MOCK_PATIENTS_JOURNEY[0].id);
  const [searchQuery, setSearchQuery] = useState('');

  const selectedPatient = MOCK_PATIENTS_JOURNEY.find(p => p.id === selectedPatientId) || MOCK_PATIENTS_JOURNEY[0];

  const filteredList = MOCK_PATIENTS_JOURNEY.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.mrn.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Patient Journey Analytics"
        subtitle="Tracking patient encounters from initial admission through final claim settlement"
        module="claimpilot"
      />

      {/* Funnel Pipeline Flow */}
      <div className="glass-card p-6">
        <h3 className="text-md font-semibold text-white mb-6">Operations Funnel Pipeline</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {FUNNEL_STAGES.map((s, idx) => (
            <div key={idx} className="relative bg-white/3 border border-white/5 p-4 rounded-xl flex flex-col justify-between">
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">{s.stage}</p>
                <p className="text-2xl font-bold text-white mt-1.5">{s.count}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/5 text-xs text-gray-400">
                <p>Avg Duration: <strong className="text-white">{s.duration}</strong></p>
                <p className="text-[10px] mt-1 text-red-300 truncate" title={s.bottleneck}>
                  Bottleneck: {s.bottleneck}
                </p>
              </div>
              {idx < 4 && (
                <div className="hidden md:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 bg-blue-500/10 border border-blue-500/20 rounded-full items-center justify-center text-blue-400">
                  <ChevronRight size={14} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient Selection Queue */}
        <div className="glass-card p-6 flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-md font-semibold text-white">Admitted Patients</h3>
            <div className="relative w-36">
              <Search size={12} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-7 pr-2.5 py-1 text-xs text-white outline-none focus:border-blue-500/50"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 max-h-[380px] pr-1">
            {filteredList.map(p => (
              <button
                key={p.id}
                onClick={() => setSelectedPatientId(p.id)}
                className={`w-full p-3 bg-white/3 border border-white/5 rounded-xl flex items-center justify-between hover:bg-white/5 transition-all text-left ${
                  selectedPatient.id === p.id ? 'border-blue-500/30 bg-blue-500/5' : ''
                }`}
              >
                <div>
                  <p className="text-sm font-semibold text-white">{p.name}</p>
                  <p className="text-xs text-gray-400 font-mono">{p.mrn}</p>
                </div>
                <span
                  className={`badge text-[9px] px-1.5 py-0.5 ${
                    p.claimStatus === 'paid' ? 'badge-success' :
                    p.claimStatus === 'denied' ? 'badge-danger' : 'badge-info'
                  }`}
                >
                  {p.claimStatus.replace('_', ' ')}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Patient Timeline */}
        <div className="glass-card p-6 lg:col-span-2 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-white/5 pb-4 gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <User size={18} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">{selectedPatient.name}</h4>
                <p className="text-xs text-gray-400">MRN: {selectedPatient.mrn} • Payer: {selectedPatient.payer}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="bg-white/3 p-2 rounded-lg border border-white/5 text-center">
                <p className="text-gray-400">Billed Total</p>
                <p className="text-sm font-bold text-white mt-0.5">${selectedPatient.billingTotal.toLocaleString()}</p>
              </div>
              <div className="bg-white/3 p-2 rounded-lg border border-white/5 text-center">
                <p className="text-gray-400">Reimbursement Outcome</p>
                <p className="text-sm font-bold text-green-400 mt-0.5">
                  ${selectedPatient.actualReimburse.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Timeline points */}
          <div className="relative pl-6 space-y-6 before:content-[''] before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
            {selectedPatient.timeline.map((step, idx) => (
              <div key={idx} className="relative space-y-1">
                {/* Bullet node */}
                <div
                  className={`absolute -left-[22px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#151E2D] flex items-center justify-center ${
                    idx === selectedPatient.timeline.length - 1
                      ? selectedPatient.claimStatus === 'denied'
                        ? 'bg-red-500'
                        : selectedPatient.claimStatus === 'paid'
                        ? 'bg-green-500'
                        : 'bg-blue-400 animate-pulse'
                      : 'bg-gray-500'
                  }`}
                />
                <div className="flex items-baseline justify-between gap-2">
                  <h5 className="text-xs font-semibold text-white">{step.event}</h5>
                  <span className="text-[10px] text-gray-500">{step.date}</span>
                </div>
                <p className="text-xs text-gray-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientJourney;
