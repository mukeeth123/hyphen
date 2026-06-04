import React, { useState } from 'react';
import {
  Sparkles, ChevronDown, CheckCircle, XCircle,
  FileText, AlertCircle, PlusCircle, ArrowRight,
  ClipboardList, History, ShieldCheck,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────
interface CodeSuggestion {
  code: string;
  description: string;
  confidence: number;
  type: 'ICD10' | 'CPT';
  accepted: boolean | null;
}

interface RecentCodedClaim {
  id: string;
  patient: string;
  date: string;
  icdCodes: string[];
  cptCodes: string[];
  status: 'validated' | 'pending' | 'rejected';
}

// ─── Mock Patients ────────────────────────────────────────────────────────────
const demoPatients = [
  { id: 'P001', name: 'Robert Harrington', dob: '1958-03-14', mrn: 'MRN-441920', encounter: 'Type 2 Diabetes w/ CKD Stage 3' },
  { id: 'P002', name: 'Diana Flores', dob: '1974-11-02', mrn: 'MRN-882731', encounter: 'Coronary Artery Disease – Cath Lab' },
  { id: 'P003', name: 'Samuel Okonkwo', dob: '1945-07-19', mrn: 'MRN-336712', encounter: 'Right Knee Osteoarthritis – Arthroplasty' },
  { id: 'P004', name: 'Maria Gutierrez', dob: '1982-04-28', mrn: 'MRN-558043', encounter: 'OB – 32 Weeks Gestation' },
  { id: 'P005', name: 'David Kim', dob: '1967-09-11', mrn: 'MRN-774291', encounter: 'Migraine – Neurological Workup' },
];

const sampleNotes: Record<string, string> = {
  P001: `Patient: Robert Harrington | DOB: 03/14/1958 | MRN: MRN-441920
Date of Service: 05/28/2026 | Provider: Dr. Emily Santos | Facility: Meridian General

CHIEF COMPLAINT: Follow-up for diabetes management with worsening kidney function.

HISTORY OF PRESENT ILLNESS:
Mr. Harrington is a 68-year-old male with a long-standing history of Type 2 diabetes mellitus (diagnosed 2009) presenting for routine follow-up. Patient reports increased fatigue, mild pedal edema bilaterally, and nocturia x3 per night. HbA1c at last visit was 8.4%. Recent labs show eGFR of 42 mL/min (down from 51 six months ago), consistent with CKD Stage 3b progression. Urine albumin-creatinine ratio is 280 mg/g (microalbuminuria range). Blood pressure today: 148/92 mmHg.

MEDICATIONS: Metformin 1000mg BID (held per CKD protocol), Glipizide 10mg daily, Lisinopril 20mg daily, Furosemide 40mg daily, Atorvastatin 40mg QHS.

PHYSICAL EXAM: Alert and oriented x3. BP 148/92, HR 78, RR 16, SpO2 98% RA. Weight 224 lbs (up 6 lbs from last visit). Mild pitting edema +1 bilateral ankles. No JVD. Lungs clear to auscultation.

ASSESSMENT & PLAN:
1. Type 2 Diabetes mellitus without complications — adjust Glipizide, initiate Empagliflozin 10mg pending renal tolerance
2. Chronic Kidney Disease Stage 3b — nephrology referral placed, dietary sodium restriction
3. Essential hypertension — increase Lisinopril to 40mg, re-check BP in 2 weeks
4. Pedal edema — likely multifactorial (CKD + HTN), increase Furosemide 60mg daily
5. Hyperlipidemia — continue statin therapy, LDL at goal

FOLLOW-UP: 6 weeks or sooner PRN. Labs ordered: CMP, CBC, HbA1c, lipid panel, urine ACR.`,

  P002: `Patient: Diana Flores | DOB: 11/02/1974 | MRN: MRN-882731
Date of Service: 05/29/2026 | Provider: Dr. Marcus Webb | Facility: Meridian Heart Center

PROCEDURE: Left Heart Catheterization with Coronary Angiography.

INDICATION: Chest pain on exertion x 3 weeks. Positive stress test. Rule out CAD.

FINDINGS: Significant 3-vessel disease. LAD 80% stenosis proximal, RCA 70% mid, LCx 60% distal. EF estimated 50-55%. No acute thrombus.

PLAN: PCI deferred to allow medical optimization. Cardiology conference to discuss CABG vs staged PCI. Started aspirin 325mg, clopidogrel 75mg, metoprolol 50mg BID.`,

  P003: `Patient: Samuel Okonkwo | DOB: 07/19/1945 | MRN: MRN-336712
Date of Service: 05/25/2026 | Provider: Dr. Lisa Park | Facility: Meridian Ortho

PROCEDURE: Right Total Knee Arthroplasty.

PRE-OP DIAGNOSIS: Severe primary osteoarthritis, right knee. Radiographic Kellgren-Lawrence Grade 4 changes with bone-on-bone medial compartment narrowing.

POST-OP: Uncomplicated. Regional block placed. PT initiated POD1. VTE prophylaxis with Aspirin 81mg BID. Patient discharged POD2 to inpatient rehab.`,

  P004: `Patient: Maria Gutierrez | DOB: 04/28/1982 | MRN: MRN-558043
Date of Service: 05/30/2026 | Provider: Dr. Thomas Reid | Facility: Meridian OB/GYN

OB VISIT — 32 Weeks Gestation (G2P1). Routine prenatal visit. Fetal heart tones 148 bpm. Fundal height 32 cm. BP 118/74. GDM screening negative. GBS pending. No preterm labor symptoms. Patient counseled on birth plan and postpartum depression screening.`,

  P005: `Patient: David Kim | DOB: 09/11/1967 | MRN: MRN-774291
Date of Service: 05/26/2026 | Provider: Dr. Rachel Morgan | Facility: Meridian Neuro

CHIEF COMPLAINT: Severe unilateral headache with nausea and photophobia, 3rd episode this month.

HPI: 58-year-old male with history of migraines, presenting with typical migraine presentation. No aura. Duration 12–18 hours. Triptan-responsive. No red flag symptoms. MRI Brain unremarkable (2025).

ASSESSMENT: Migraine without aura, episodic — increase preventive therapy. Initiate Topiramate 25mg QHS. Sumatriptan 100mg PRN rescue.`,
};

// ─── Initial suggestions (for P001 default) ──────────────────────────────────
const initialSuggestions: CodeSuggestion[] = [
  { code: 'E11.65', description: 'Type 2 diabetes mellitus with hyperglycemia', confidence: 97, type: 'ICD10', accepted: null },
  { code: 'N18.32', description: 'Chronic kidney disease, stage 3b', confidence: 94, type: 'ICD10', accepted: null },
  { code: 'I10', description: 'Essential (primary) hypertension', confidence: 91, type: 'ICD10', accepted: null },
  { code: 'E78.5', description: 'Hyperlipidemia, unspecified', confidence: 88, type: 'ICD10', accepted: null },
  { code: 'R60.0', description: 'Localized edema – bilateral ankle', confidence: 75, type: 'ICD10', accepted: null },
  { code: '99213', description: 'Office/outpatient visit, est. pt, moderate complexity', confidence: 96, type: 'CPT', accepted: null },
  { code: '80053', description: 'Comprehensive metabolic panel', confidence: 93, type: 'CPT', accepted: null },
  { code: '83036', description: 'Hemoglobin A1C', confidence: 91, type: 'CPT', accepted: null },
  { code: '82043', description: 'Urine albumin-creatinine ratio', confidence: 89, type: 'CPT', accepted: null },
];

const perPatientSuggestions: Record<string, CodeSuggestion[]> = {
  P001: initialSuggestions,
  P002: [
    { code: 'I25.10', description: 'Atherosclerotic heart disease of native coronary artery', confidence: 98, type: 'ICD10', accepted: null },
    { code: 'I21.9', description: 'Acute myocardial infarction, unspecified', confidence: 62, type: 'ICD10', accepted: null },
    { code: 'Z79.02', description: 'Long-term (current) use of antithrombotics', confidence: 84, type: 'ICD10', accepted: null },
    { code: '93510', description: 'Left heart catheterization, retrograde', confidence: 97, type: 'CPT', accepted: null },
    { code: '93454', description: 'Coronary angiography without left heart cath', confidence: 88, type: 'CPT', accepted: null },
  ],
  P003: [
    { code: 'M17.11', description: 'Primary osteoarthritis, right knee', confidence: 99, type: 'ICD10', accepted: null },
    { code: 'Z96.651', description: 'Presence of right artificial knee joint', confidence: 90, type: 'ICD10', accepted: null },
    { code: '27447', description: 'Arthroplasty, knee, condyle and plateau; medial and lateral compartments', confidence: 99, type: 'CPT', accepted: null },
    { code: '97110', description: 'Therapeutic exercises – PT', confidence: 88, type: 'CPT', accepted: null },
  ],
  P004: [
    { code: 'Z34.32', description: 'Encounter for supervision of normal pregnancy, second trimester', confidence: 97, type: 'ICD10', accepted: null },
    { code: 'Z3A.32', description: '32 weeks gestation of pregnancy', confidence: 96, type: 'ICD10', accepted: null },
    { code: '59400', description: 'Routine obstetric care including antepartum care', confidence: 94, type: 'CPT', accepted: null },
  ],
  P005: [
    { code: 'G43.909', description: 'Migraine, unspecified, not intractable, without status migrainosus', confidence: 95, type: 'ICD10', accepted: null },
    { code: 'R51', description: 'Headache, unspecified', confidence: 58, type: 'ICD10', accepted: null },
    { code: '99213', description: 'Office/outpatient visit, est. pt, moderate complexity', confidence: 92, type: 'CPT', accepted: null },
    { code: '70553', description: 'MRI brain with and without contrast', confidence: 76, type: 'CPT', accepted: null },
  ],
};

const recentCodedClaims: RecentCodedClaim[] = [
  { id: 'CLM-08820', patient: 'Angela Torres', date: '2026-06-01', icdCodes: ['J18.9', 'R05.9'], cptCodes: ['99214', '71046'], status: 'validated' },
  { id: 'CLM-08819', patient: 'Linda Chen', date: '2026-05-31', icdCodes: ['F32.9', 'F41.1'], cptCodes: ['90834', '96127'], status: 'validated' },
  { id: 'CLM-08818', patient: 'Mark Patterson', date: '2026-05-30', icdCodes: ['N18.5', 'Z99.2'], cptCodes: ['90935', '90940'], status: 'pending' },
  { id: 'CLM-08817', patient: 'James Mitchell', date: '2026-05-29', icdCodes: ['K57.30'], cptCodes: ['45378', '45380'], status: 'validated' },
  { id: 'CLM-08816', patient: 'Sarah Williams', date: '2026-05-28', icdCodes: ['C34.10', 'Z51.11'], cptCodes: ['99215', '96413'], status: 'rejected' },
];

// ─── Confidence Bar ───────────────────────────────────────────────────────────
const ConfidenceBar: React.FC<{ value: number }> = ({ value }) => {
  const color = value >= 90 ? '#22C55E' : value >= 75 ? '#F59E0B' : '#EF4444';
  return (
    <div className="flex items-center gap-2">
      <div className="progress-bar flex-1" style={{ minWidth: 60 }}>
        <div style={{ height: '100%', width: `${value}%`, borderRadius: 99, background: color, transition: 'width 0.8s ease' }} />
      </div>
      <span className="text-xs font-bold w-8 text-right" style={{ color }}>{value}%</span>
    </div>
  );
};

// ─── Medical Necessity Indicator ──────────────────────────────────────────────
const MedNecessityBadge: React.FC<{ status: 'pass' | 'warn' | 'fail' }> = ({ status }) => {
  const map = {
    pass: { label: 'Medical Necessity — VALIDATED', cls: 'badge-success', icon: CheckCircle, color: '#22C55E', bg: 'rgba(34,197,94,0.08)' },
    warn: { label: 'Medical Necessity — REVIEW REQUIRED', cls: 'badge-warning', icon: AlertCircle, color: '#F59E0B', bg: 'rgba(245,158,11,0.08)' },
    fail: { label: 'Medical Necessity — NOT MET', cls: 'badge-danger', icon: XCircle, color: '#EF4444', bg: 'rgba(239,68,68,0.08)' },
  };
  const { label, cls, icon: Icon, color, bg } = map[status];
  return (
    <div className="flex items-center gap-3 p-4 rounded-xl" style={{ background: bg, border: `1px solid ${color}30` }}>
      <Icon size={20} style={{ color }} />
      <div>
        <p className="text-sm font-bold" style={{ color }}>{label}</p>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
          {status === 'pass'
            ? 'All accepted codes meet payer medical necessity criteria. Safe to submit.'
            : status === 'warn'
            ? 'Some CPT codes may require additional documentation. Review before submission.'
            : 'Selected diagnosis codes do not support the billed procedures. Revise coding.'}
        </p>
      </div>
    </div>
  );
};

// ─── Component ────────────────────────────────────────────────────────────────
const CodingAssistant: React.FC = () => {
  const [selectedPatient, setSelectedPatient] = useState(demoPatients[0]);
  const [clinicalNote, setClinicalNote] = useState(sampleNotes['P001']);
  const [suggestions, setSuggestions] = useState<CodeSuggestion[]>(initialSuggestions);
  const [isExtracting, setIsExtracting] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [medNecessity, setMedNecessity] = useState<'pass' | 'warn' | 'fail' | null>(null);
  const [addedToClaim, setAddedToClaim] = useState(false);

  const handlePatientChange = (id: string) => {
    const p = demoPatients.find((pt) => pt.id === id)!;
    setSelectedPatient(p);
    setClinicalNote(sampleNotes[id]);
    setSuggestions(perPatientSuggestions[id] || []);
    setMedNecessity(null);
    setAddedToClaim(false);
  };

  const handleExtract = () => {
    setIsExtracting(true);
    setSuggestions([]);
    setMedNecessity(null);
    setTimeout(() => {
      setSuggestions(
        (perPatientSuggestions[selectedPatient.id] || initialSuggestions).map((s) => ({ ...s, accepted: null }))
      );
      setIsExtracting(false);
    }, 1600);
  };

  const handleAccept = (code: string) => {
    setSuggestions((prev) => prev.map((s) => s.code === code ? { ...s, accepted: true } : s));
  };

  const handleReject = (code: string) => {
    setSuggestions((prev) => prev.map((s) => s.code === code ? { ...s, accepted: false } : s));
  };

  const handleValidate = () => {
    setIsValidating(true);
    setTimeout(() => {
      const accepted = suggestions.filter((s) => s.accepted === true);
      const hasCPT = accepted.some((s) => s.type === 'CPT');
      const hasICD = accepted.some((s) => s.type === 'ICD10');
      if (accepted.length === 0) { setMedNecessity('fail'); }
      else if (!hasCPT || !hasICD) { setMedNecessity('warn'); }
      else { setMedNecessity('pass'); }
      setIsValidating(false);
    }, 1200);
  };

  const handleAddToClaim = () => {
    setAddedToClaim(true);
    setTimeout(() => setAddedToClaim(false), 3000);
  };

  const icdSuggestions = suggestions.filter((s) => s.type === 'ICD10');
  const cptSuggestions = suggestions.filter((s) => s.type === 'CPT');
  const acceptedCount = suggestions.filter((s) => s.accepted === true).length;

  return (
    <div className="p-6 space-y-6 animate-slide-up">

      {/* ── Page Header ───────────────────────────────────────────────────── */}
      <div className="flex items-center gap-4">
        <div className="bg-white px-2 py-1 rounded-xl shadow-md flex items-center justify-center border border-white/10">
          <img src="/Claimpilot.png" alt="ClaimPilot" className="h-11 object-contain" />
        </div>
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--hyphene-blue)' }}>AI Coding Assistant</h1>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            ICD-10 / CPT Code Extraction & Medical Necessity Validation
          </p>
        </div>
        {acceptedCount > 0 && (
          <span className="badge badge-success ml-auto">{acceptedCount} codes accepted</span>
        )}
      </div>

      {/* ── Main Split Layout ─────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Left: Clinical Notes Input */}
        <div className="space-y-4">
          <div className="glass-card overflow-hidden">
            <div className="px-5 py-4" style={{ borderBottom: '1px solid rgba(30,45,69,0.6)' }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText size={14} style={{ color: 'var(--hyphene-blue)' }} />
                  <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Clinical Notes</h3>
                </div>
                {/* Patient selector */}
                <div className="relative">
                  <select
                    className="input-field text-xs py-1.5 pr-8"
                    style={{ width: 220 }}
                    value={selectedPatient.id}
                    onChange={(e) => handlePatientChange(e.target.value)}
                  >
                    {demoPatients.map((p) => (
                      <option key={p.id} value={p.id}>{p.name} — {p.encounter.slice(0, 22)}...</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-2 flex gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                <span>MRN: <strong style={{ color: 'var(--text-secondary)' }}>{selectedPatient.mrn}</strong></span>
                <span>·</span>
                <span>DOB: <strong style={{ color: 'var(--text-secondary)' }}>{selectedPatient.dob}</strong></span>
              </div>
            </div>
            <div className="p-4">
              <textarea
                className="input-field text-xs leading-relaxed resize-none"
                rows={20}
                value={clinicalNote}
                onChange={(e) => setClinicalNote(e.target.value)}
                style={{ fontFamily: 'monospace', fontSize: 11.5 }}
              />
              <button
                onClick={handleExtract}
                disabled={isExtracting}
                className="btn-primary w-full mt-3 justify-center"
              >
                {isExtracting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Extracting Codes...
                  </>
                ) : (
                  <>
                    <Sparkles size={15} />
                    Extract Codes with AI
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right: AI Coding Suggestions */}
        <div className="space-y-4">
          <div className="glass-card overflow-hidden">
            <div className="px-5 py-4" style={{ borderBottom: '1px solid rgba(30,45,69,0.6)' }}>
              <div className="flex items-center gap-2">
                <Sparkles size={14} style={{ color: 'var(--hyphene-blue)' }} />
                <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>AI Coding Suggestions</h3>
                {suggestions.length > 0 && (
                  <span className="badge badge-info">{suggestions.length} codes</span>
                )}
              </div>
            </div>

            <div className="p-4 space-y-5">
              {isExtracting ? (
                <div className="space-y-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="skeleton h-16 rounded-xl" />
                  ))}
                </div>
              ) : suggestions.length === 0 ? (
                <div className="text-center py-12">
                  <Sparkles size={32} style={{ color: 'var(--text-muted)' }} className="mx-auto mb-3" />
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    Select a patient and click "Extract Codes with AI"
                  </p>
                </div>
              ) : (
                <>
                  {/* ICD-10 Codes */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="badge badge-info">ICD-10</span>
                      <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>Diagnosis Codes</span>
                      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>({icdSuggestions.length})</span>
                    </div>
                    <div className="space-y-2">
                      {icdSuggestions.map((s) => (
                        <div
                          key={s.code}
                          className="p-3 rounded-xl transition-all"
                          style={{
                            background: s.accepted === true ? 'rgba(34,197,94,0.08)' : s.accepted === false ? 'rgba(239,68,68,0.06)' : 'var(--surface-raised)',
                            border: `1px solid ${s.accepted === true ? 'rgba(34,197,94,0.25)' : s.accepted === false ? 'rgba(239,68,68,0.2)' : 'var(--surface-border)'}`,
                          }}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-mono text-xs font-bold" style={{ color: 'var(--hyphene-blue)' }}>{s.code}</span>
                                {s.accepted === true && <CheckCircle size={12} color="#22C55E" />}
                                {s.accepted === false && <XCircle size={12} color="#EF4444" />}
                              </div>
                              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{s.description}</p>
                              <div className="mt-2">
                                <ConfidenceBar value={s.confidence} />
                              </div>
                            </div>
                            {s.accepted === null && (
                              <div className="flex gap-1 flex-shrink-0">
                                <button
                                  onClick={() => handleAccept(s.code)}
                                  className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                                  style={{ background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.25)' }}
                                  title="Accept"
                                >
                                  <CheckCircle size={13} color="#22C55E" />
                                </button>
                                <button
                                  onClick={() => handleReject(s.code)}
                                  className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                                  style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.25)' }}
                                  title="Reject"
                                >
                                  <XCircle size={13} color="#EF4444" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CPT Codes */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="badge badge-purple">CPT</span>
                      <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>Procedure Codes</span>
                      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>({cptSuggestions.length})</span>
                    </div>
                    <div className="space-y-2">
                      {cptSuggestions.map((s) => (
                        <div
                          key={s.code}
                          className="p-3 rounded-xl transition-all"
                          style={{
                            background: s.accepted === true ? 'rgba(34,197,94,0.08)' : s.accepted === false ? 'rgba(239,68,68,0.06)' : 'var(--surface-raised)',
                            border: `1px solid ${s.accepted === true ? 'rgba(34,197,94,0.25)' : s.accepted === false ? 'rgba(239,68,68,0.2)' : 'var(--surface-border)'}`,
                          }}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-mono text-xs font-bold" style={{ color: '#A78BFA' }}>{s.code}</span>
                                {s.accepted === true && <CheckCircle size={12} color="#22C55E" />}
                                {s.accepted === false && <XCircle size={12} color="#EF4444" />}
                              </div>
                              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{s.description}</p>
                              <div className="mt-2">
                                <ConfidenceBar value={s.confidence} />
                              </div>
                            </div>
                            {s.accepted === null && (
                              <div className="flex gap-1 flex-shrink-0">
                                <button
                                  onClick={() => handleAccept(s.code)}
                                  className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                                  style={{ background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.25)' }}
                                >
                                  <CheckCircle size={13} color="#22C55E" />
                                </button>
                                <button
                                  onClick={() => handleReject(s.code)}
                                  className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                                  style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.25)' }}
                                >
                                  <XCircle size={13} color="#EF4444" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-2">
                    <button
                      className="btn-secondary flex-1 justify-center text-xs"
                      onClick={handleValidate}
                      disabled={isValidating}
                    >
                      {isValidating ? (
                        <><div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Validating...</>
                      ) : (
                        <><ShieldCheck size={13} /> Validate Codes</>
                      )}
                    </button>
                    <button
                      className="btn-primary flex-1 justify-center text-xs"
                      onClick={handleAddToClaim}
                    >
                      {addedToClaim ? (
                        <><CheckCircle size={13} /> Added!</>
                      ) : (
                        <><PlusCircle size={13} /> Add to Claim</>
                      )}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Medical Necessity Result */}
          {medNecessity && (
            <div className="animate-slide-up">
              <MedNecessityBadge status={medNecessity} />
            </div>
          )}
        </div>
      </div>

      {/* ── Code History Table ────────────────────────────────────────────── */}
      <div className="glass-card overflow-hidden">
        <div className="px-5 py-4" style={{ borderBottom: '1px solid rgba(30,45,69,0.6)' }}>
          <div className="flex items-center gap-2">
            <History size={14} style={{ color: 'var(--hyphene-blue)' }} />
            <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Recently Coded Claims</h3>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Claim ID</th>
                <th>Patient</th>
                <th>Date Coded</th>
                <th>ICD-10 Codes</th>
                <th>CPT Codes</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {recentCodedClaims.map((c) => (
                <tr key={c.id}>
                  <td className="font-mono text-xs" style={{ color: 'var(--hyphene-blue)' }}>{c.id}</td>
                  <td className="font-medium">{c.patient}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{c.date}</td>
                  <td>
                    <div className="flex gap-1 flex-wrap">
                      {c.icdCodes.map((code) => (
                        <span key={code} className="font-mono text-xs px-1.5 py-0.5 rounded" style={{ background: 'rgba(59,158,212,0.1)', color: 'var(--hyphene-blue)' }}>
                          {code}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <div className="flex gap-1 flex-wrap">
                      {c.cptCodes.map((code) => (
                        <span key={code} className="font-mono text-xs px-1.5 py-0.5 rounded" style={{ background: 'rgba(124,58,237,0.1)', color: '#A78BFA' }}>
                          {code}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${c.status === 'validated' ? 'badge-success' : c.status === 'pending' ? 'badge-warning' : 'badge-danger'}`}>
                      {c.status.charAt(0).toUpperCase() + c.status.slice(1)}
                    </span>
                  </td>
                  <td>
                    <button className="text-xs flex items-center gap-1" style={{ color: 'var(--hyphene-blue)' }}>
                      Edit <ArrowRight size={10} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>


    </div>
  );
};

export default CodingAssistant;
