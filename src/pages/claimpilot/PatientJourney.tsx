import React, { useState, useMemo } from 'react';
import {
  Users, Search, Clock, ArrowRight, DollarSign, Activity,
  CheckCircle, ShieldAlert, Award, FileText, ChevronRight, User,
  Filter, Calendar, ChevronLeft, Download, ShieldCheck, Heart,
  AlertTriangle, Play, Brain, Sparkles, Database, Plus, ChevronDown, RefreshCw
} from 'lucide-react';
import PageHeader from '../../components/shared/PageHeader';
import { extendedPatients, Patient, mockClaims } from '../../data/mockData';
import { toast } from 'sonner';

const ITEMS_PER_PAGE = 10;

const PatientJourney: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>(extendedPatients);
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [claimFilter, setClaimFilter] = useState('All');
  const [insurerFilter, setInsurerFilter] = useState('All');
  const [revenueFilter, setRevenueFilter] = useState('All');
  const [insuranceStatusFilter, setInsuranceStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedScanIndex, setSelectedScanIndex] = useState(0);
  
  // Document AI State
  const [selectedDocForAI, setSelectedDocForAI] = useState('Discharge Summary');
  const [isAIAnalyzing, setIsAIAnalyzing] = useState(false);
  const [aiAnalysisResult, setAIAnalysisResult] = useState<any | null>(null);

  // New Patient Form States
  const [isNewPatientModalOpen, setIsNewPatientModalOpen] = useState(false);
  const [newPatientName, setNewPatientName] = useState('');
  const [newPatientDOB, setNewPatientDOB] = useState('1980-01-01');
  const [newPatientAge, setNewPatientAge] = useState('45');
  const [newPatientGender, setNewPatientGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [newPatientInsurance, setNewPatientInsurance] = useState('Blue Cross Blue Shield');
  const [newPatientDiagnosis, setNewPatientDiagnosis] = useState('');
  const [newPatientPhysician, setNewPatientPhysician] = useState('Dr. Rachel Kim');
  const [newPatientAdmitDate, setNewPatientAdmitDate] = useState(new Date().toISOString().split('T')[0]);
  const [newPatientPhone, setNewPatientPhone] = useState('+1 (512) 555-0199');
  const [newPatientEmergencyName, setNewPatientEmergencyName] = useState('');
  const [newPatientEmergencyRelation, setNewPatientEmergencyRelation] = useState('Spouse');
  const [newPatientEmergencyPhone, setNewPatientEmergencyPhone] = useState('');
  const [newPatientOutstanding, setNewPatientOutstanding] = useState('1500');
  const [newPatientStatus, setNewPatientStatus] = useState<'admitted' | 'discharged' | 'icu' | 'observation'>('admitted');

  // Selected Patient
  const selectedPatient = useMemo(() => {
    if (!selectedPatientId) return null;
    return patients.find(p => p.id === selectedPatientId) || null;
  }, [selectedPatientId, patients]);

  // Filtered List
  const filteredPatients = useMemo(() => {
    return patients.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.mrn.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.primaryDiagnosis.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
      const matchesClaim = claimFilter === 'All' || p.claimStatus === claimFilter;
      const matchesInsurer = insurerFilter === 'All' || p.insuranceProvider === insurerFilter;
      const matchesRevenue = revenueFilter === 'All' || p.revenueStatus === revenueFilter;
      
      // Eligibility indicator mock match
      const isVerified = parseInt(p.mrn.replace(/\D/g, '')) % 2 === 0;
      const matchesInsuranceStatus = insuranceStatusFilter === 'All' ||
        (insuranceStatusFilter === 'Verified' && isVerified) ||
        (insuranceStatusFilter === 'Unverified' && !isVerified);

      return matchesSearch && matchesStatus && matchesClaim && matchesInsurer && matchesRevenue && matchesInsuranceStatus;
    });
  }, [patients, searchQuery, statusFilter, claimFilter, insurerFilter, revenueFilter, insuranceStatusFilter]);

  // Paginated List
  const paginatedPatients = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredPatients.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredPatients, currentPage]);

  const handleAddPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientName.trim()) {
      toast.error('Please enter a patient name.');
      return;
    }
    if (!newPatientDiagnosis.trim()) {
      toast.error('Please enter a primary diagnosis.');
      return;
    }
    if (!newPatientPhysician.trim()) {
      toast.error('Please select or enter an attending physician.');
      return;
    }

    // Determine ID and MRN suffix
    const idNumbers = patients.map(p => {
      const match = p.id.match(/pat-(\d+)/);
      return match ? parseInt(match[1], 10) : 0;
    });
    const nextIdVal = idNumbers.length > 0 ? Math.max(...idNumbers) + 1 : 1;
    const newId = `pat-${String(nextIdVal).padStart(3, '0')}`;

    const mrnNumbers = patients.map(p => {
      const match = p.mrn.match(/MRN-2024-(\d+)/);
      return match ? parseInt(match[1], 10) : 0;
    });
    const nextMrnVal = mrnNumbers.length > 0 ? Math.max(...mrnNumbers) + 1 : 1000;
    const newMrn = `MRN-2024-${String(nextMrnVal).padStart(4, '0')}`;

    const insurersMapReverse: Record<string, string> = {
      'UnitedHealthcare': 'pay-001',
      'Aetna': 'pay-002',
      'Blue Cross Blue Shield': 'pay-003',
      'Cigna': 'pay-004',
      'Humana': 'pay-005',
      'Medicare': 'pay-006',
      'Medicaid': 'pay-007',
      'WellPoint / Anthem': 'pay-008',
    };
    const newInsurerId = insurersMapReverse[newPatientInsurance] || 'pay-003';

    const ageVal = parseInt(newPatientAge, 10) || 45;
    const outstandingVal = parseFloat(newPatientOutstanding) || 0;
    const revenueStatusVal = 'Patient Registered';

    const newPatient: Patient = {
      id: newId,
      name: newPatientName.trim(),
      dob: newPatientDOB,
      age: ageVal,
      gender: newPatientGender,
      mrn: newMrn,
      admissionDate: newPatientAdmitDate,
      dischargeDate: null,
      primaryDiagnosis: newPatientDiagnosis.trim(),
      icdCodes: ['J18.9', 'R05.9'],
      cptCodes: ['99223', '94640'],
      status: newPatientStatus,
      insurerId: newInsurerId,
      insuranceProvider: newPatientInsurance,
      claimStatus: 'pending',
      roomNumber: `${Math.floor(Math.random() * 6) + 1}-B${10 + Math.floor(Math.random() * 20)}`,
      attendingPhysician: newPatientPhysician,
      outstandingBalance: outstandingVal,
      revenueStatus: revenueStatusVal,
      careTeam: [newPatientPhysician, 'Nurse Sarah Jenkins'],
      phone: newPatientPhone.trim(),
      email: `${newPatientName.trim().toLowerCase().replace(/\s+/g, '.')}@hyphen.com`,
      emergencyContact: {
        name: newPatientEmergencyName.trim() || `${newPatientName.split(' ')[0]} Emergency`,
        relation: newPatientEmergencyRelation,
        phone: newPatientEmergencyPhone.trim() || '+1 (512) 555-9999'
      },
      riskScore: outstandingVal > 3500 ? 'High' : outstandingVal > 1000 ? 'Medium' : 'Low',
      problemList: [newPatientDiagnosis.trim(), 'Essential Hypertension'],
      allergies: ['NKDA'],
      chronicConditions: ['None reported'],
      familyHistory: ['Father: None reported', 'Mother: None reported'],
      history: ['None reported']
    };

    setPatients(prev => [newPatient, ...prev]);
    toast.success(`Registered and admitted patient: ${newPatientName}`);
    
    // Reset form
    setNewPatientName('');
    setNewPatientDOB('1980-01-01');
    setNewPatientAge('45');
    setNewPatientGender('Male');
    setNewPatientInsurance('Blue Cross Blue Shield');
    setNewPatientDiagnosis('');
    setNewPatientPhysician('Dr. Rachel Kim');
    setNewPatientAdmitDate(new Date().toISOString().split('T')[0]);
    setNewPatientPhone('+1 (512) 555-0199');
    setNewPatientEmergencyName('');
    setNewPatientEmergencyRelation('Spouse');
    setNewPatientEmergencyPhone('');
    setNewPatientOutstanding('1500');
    setNewPatientStatus('admitted');
    setIsNewPatientModalOpen(false);
  };

  const totalPages = Math.ceil(filteredPatients.length / ITEMS_PER_PAGE);

  // Handle Sync
  const handleSyncEHR = () => {
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1500)),
      {
        loading: 'Syncing live patient admissions from Epic EHR...',
        success: 'Sync complete! Loaded 14 new admissions and updated 32 billing logs.',
        error: 'Sync failed.'
      }
    );
  };

  // Run Document AI Analysis
  const handleRunDocumentAI = () => {
    setIsAIAnalyzing(true);
    setTimeout(() => {
      setIsAIAnalyzing(false);
      
      let suggestions: string[] = [];
      let recommendations: string[] = [];
      let alerts: string[] = [];
      let leakage = 'Low';
      let leakageDesc = 'No leakage detected.';

      if (selectedDocForAI === 'Discharge Summary') {
        suggestions = ['J18.9 (Pneumonia)', 'J96.00 (Acute Respiratory Failure)'];
        recommendations = ['Submit clean claim to Blue Cross', 'Undercoded CPT 94640 detected ($180 value)'];
        alerts = ['Incomplete smoking status documentation', 'Lobar segment details missing for pneumonia dx'];
        leakage = 'High';
        leakageDesc = 'Undercoded CPT 94640 (Inhalation Therapy) in narrative stay summary not added to billed ledger.';
      } else if (selectedDocForAI === 'Lab Reports') {
        suggestions = ['E11.9 (Type 2 Diabetes)', 'R73.09 (Prediabetes)'];
        recommendations = ['Verify HbA1c test CPT 83036 is charged on billing ledger', 'Confirm lab order physician signature'];
        alerts = ['Reference range threshold warning on Comprehensive Metabolic Panel (Glucose 110 mg/dL)'];
      } else if (selectedDocForAI === 'Radiology Reports') {
        suggestions = ['M17.11 (Osteoarthritis Right Knee)', '73721 (MRI Lower Joint)'];
        recommendations = ['Cross-reference prior auth code with radiology billing form', 'Scrub for duplicate scan codes'];
        alerts = ['Attending sign-off missing from Radiology diagnostic note'];
      } else if (selectedDocForAI === 'Clinical Notes') {
        suggestions = ['I25.10 (CAD)', '99232 (Subsequent Care Evaluation)'];
        recommendations = ['Verify time-based evaluation billing requirements are met', 'Cross-reference chronic conditions checklist'];
        alerts = ['Gap: Missing daily progress note entry for admission date'];
      } else if (selectedDocForAI === 'Authorization Documents') {
        suggestions = ['CPT 27447 (Knee Replacement)', 'CPT 93306 (Echocardiogram)'];
        recommendations = ['Ensure prior auth number is appended to Box 23 of CMS-1500 form', 'Verify auth approval dates window'];
        alerts = ['Authorization document expiration date window ends in 3 days'];
      } else if (selectedDocForAI === 'Claims Documents') {
        suggestions = ['CPT 99223', 'ICD J18.9'];
        recommendations = ['Scrub for CCI bundling edits compliance before transmission', 'Map primary payer coordination of benefits'];
        alerts = ['Payer ID mapping mismatch on secondary insurance record'];
      }

      setAIAnalysisResult({
        docType: selectedDocForAI,
        suggestedICD10: suggestions,
        suggestedCPT: recommendations,
        leakageRisk: leakage,
        leakageDesc: leakageDesc,
        gapAlerts: alerts.length > 0 ? alerts : ['No gaps identified']
      });
      toast.success('AI Document analysis complete!');
    }, 1200);
  };

  const handleDownloadPDF = (docName: string) => {
    toast.success(`Downloading ${docName} as HIPAA-compliant PDF packet...`);
  };

  // Unique Insurers List for Filter
  const insurersList = ['Medicare', 'Medicaid', 'Blue Cross Blue Shield', 'Aetna', 'Cigna', 'UnitedHealthcare', 'Humana', 'WellPoint / Anthem'];
  
  // Unique Revenue Stages
  const revenueStages = [
    'Patient Registered',
    'Insurance Verified',
    'Authorization Approved',
    'Treatment Completed',
    'Claim Generated',
    'Claim Submitted',
    'Claim Approved',
    'Payment Received',
    'Revenue Closed'
  ];

  const lifecycleStages = [
    { key: 'intake', label: 'Patient Intake', desc: 'Patient checked into system, demographics logged, clinical charts initialized.' },
    { key: 'registration', label: 'Registration', desc: 'Clinical intake check-in records completed and MRN code mapped.' },
    { key: 'verification', label: 'Insurance Verification', desc: 'Active policy coverage eligibility checked and confirmed.' },
    { key: 'preauth', label: 'Pre-Authorization', desc: 'Prior authorization requests sent to insurance payer for approval.' },
    { key: 'consultation', label: 'Consultation', desc: 'Specialist consultation and clinical stay evaluation.' },
    { key: 'diagnosis', label: 'Diagnosis', desc: 'ICD-10 clinical diagnosis code assigned by attending physician.' },
    { key: 'labs', label: 'Lab Tests', desc: 'Diagnostic blood panel scans (CBC, CMP) processed.' },
    { key: 'radiology', label: 'Radiology', desc: 'X-Ray, MRI, or CT Scan diagnostic imaging scans completed.' },
    { key: 'procedures', label: 'Procedures', desc: 'Medical and surgical clinical procedures performed.' },
    { key: 'admission', label: 'Admission', desc: 'Inpatient admission processed, ward assigned.' },
    { key: 'treatment', label: 'Treatment', desc: 'Active treatment plan, drug therapy, and daily care logs administered.' },
    { key: 'documentation', label: 'Clinical Documentation', desc: 'Attending physician signs progress notes and clinical charts.' },
    { key: 'discharge_planning', label: 'Discharge Planning', desc: 'Discharge checklist and post-care coordination completed.' },
    { key: 'discharge', label: 'Discharge', desc: 'Patient discharged from care facility.' },
    { key: 'claim_gen', label: 'Claim Generation', desc: 'Claim generated and scrubbed via AI engine.' },
    { key: 'claim_sub', label: 'Claim Submission', desc: 'Claim submitted to payer for adjudication.' },
    { key: 'denial_mgmt', label: 'Denial Management', desc: 'Denial risks monitored and coded logs reviewed.' },
    { key: 'appeals', label: 'Appeals', desc: 'Appeal packet generated and transmitted to insurance carrier.' },
    { key: 'reimbursement', label: 'Reimbursement', desc: 'Payer reimbursement payment received.' },
    { key: 'followup', label: 'Post-Discharge Follow-up', desc: 'Post-discharge recovery and medication adherence tracked.' },
    { key: 'closure', label: 'Revenue Closure', desc: 'Ledger balance zeroed and revenue cycle closed.' }
  ];

  const getCurrentLifecycleIndex = (p: Patient) => {
    if (p.revenueStatus === 'Revenue Closed') return 20;
    if (p.status === 'discharged' && p.claimStatus === 'paid') return 18;
    if (p.status === 'discharged' && p.claimStatus === 'appealed') return 17;
    if (p.status === 'discharged' && p.claimStatus === 'denied') return 16;
    if (p.status === 'discharged' && p.claimStatus === 'pending') return 15;
    if (p.status === 'discharged') return 13;
    if (p.revenueStatus === 'Discharge Planning') return 12;
    if (p.status === 'observation' || p.status === 'icu' || p.status === 'admitted') return 10;
    if (p.cptCodes.length > 1) return 8;
    if (p.icdCodes.length > 0) return 5;
    return 3;
  };

  return (
    <div className="p-6 space-y-6">
      {!selectedPatient ? (
        // ─── LIST VIEW: PATIENT MANAGEMENT ─────────────────────────────────────
        <div className="space-y-6">
          <PageHeader
            title="Patient Journey Intelligence"
            subtitle="Full patient lifecycle financial auditing from intake to final reimbursement closure"
            module="claimpilot"
            actions={
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsNewPatientModalOpen(true)}
                  className="px-3.5 py-2 bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold rounded-lg shadow-lg shadow-blue-500/10 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus size={13} />
                  Add New Patient
                </button>
                <button
                  onClick={handleSyncEHR}
                  className="btn-secondary text-xs flex items-center gap-1.5 py-2 px-3"
                >
                  <RefreshCw size={13} />
                  Sync EHR Admissions
                </button>
              </div>
            }
          />

          {/* Analytics Overview Cards - Patient Analytics Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-9 gap-4">
            <div className="glass-card p-4 flex flex-col justify-between border border-white/5">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Admissions</span>
              <h3 className="text-xl font-bold text-white mt-1 font-sans">1,050</h3>
              <span className="text-[9px] text-green-400 mt-1 flex items-center gap-0.5">
                <Activity size={8} /> +4% wk
              </span>
            </div>
            
            <div className="glass-card p-4 flex flex-col justify-between border border-white/5">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Discharges</span>
              <h3 className="text-xl font-bold text-white mt-1 font-sans">842</h3>
              <span className="text-[9px] text-blue-400 mt-1 flex items-center gap-0.5">
                <CheckCircle size={8} /> Stable
              </span>
            </div>

            <div className="glass-card p-4 flex flex-col justify-between border border-white/5">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Average LOS</span>
              <h3 className="text-xl font-bold text-white mt-1 font-sans">5.2d</h3>
              <span className="text-[9px] text-gray-500 mt-1">Target: &lt; 6.0d</span>
            </div>

            <div className="glass-card p-4 flex flex-col justify-between border border-white/5">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Claims Sub</span>
              <h3 className="text-xl font-bold text-white mt-1 font-sans">812</h3>
              <span className="text-[9px] text-green-400 mt-1">+2.4% vs prev</span>
            </div>

            <div className="glass-card p-4 flex flex-col justify-between border border-white/5">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Claims Appr</span>
              <h3 className="text-xl font-bold text-white mt-1 font-sans">642</h3>
              <span className="text-[9px] text-green-400 mt-1">79% Appr rate</span>
            </div>

            <div className="glass-card p-4 flex flex-col justify-between border border-white/5">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Revenue Gen</span>
              <h3 className="text-xl font-bold text-white mt-1 font-sans">$12.8M</h3>
              <span className="text-[9px] text-blue-400 mt-1">YTD growth</span>
            </div>

            <div className="glass-card p-4 flex flex-col justify-between border border-white/5">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Outstanding</span>
              <h3 className="text-xl font-bold text-red-400 mt-1 font-sans">$2.4M</h3>
              <span className="text-[9px] text-red-400 mt-1">In collection</span>
            </div>

            <div className="glass-card p-4 flex flex-col justify-between border border-white/5">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Readmit Rate</span>
              <h3 className="text-xl font-bold text-white mt-1 font-sans">8.3%</h3>
              <span className="text-[9px] text-green-400 mt-1">-0.9% mo</span>
            </div>

            <div className="glass-card p-4 flex flex-col justify-between border border-white/5">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Satisfaction</span>
              <h3 className="text-xl font-bold text-yellow-400 mt-1 font-sans">4.5/5</h3>
              <span className="text-[9px] text-yellow-400 mt-1">★★★★★</span>
            </div>
          </div>

          {/* Search and Filters panel */}
          <div className="glass-card p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
              {/* Search */}
              <div className="relative md:col-span-2">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search patient name, MRN, ID, diagnosis..."
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white outline-none focus:border-blue-500/50"
                />
              </div>

              {/* Status */}
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-blue-500/50 appearance-none cursor-pointer"
                >
                  <option value="All" className="bg-gray-900">All Admissions</option>
                  <option value="admitted" className="bg-gray-900">Admitted</option>
                  <option value="icu" className="bg-gray-900">ICU</option>
                  <option value="observation" className="bg-gray-900">Observation</option>
                  <option value="discharged" className="bg-gray-900">Discharged</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>

              {/* Claim Status */}
              <div className="relative">
                <select
                  value={claimFilter}
                  onChange={(e) => { setClaimFilter(e.target.value); setCurrentPage(1); }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-blue-500/50 appearance-none cursor-pointer"
                >
                  <option value="All" className="bg-gray-900">All Claim Status</option>
                  <option value="paid" className="bg-gray-900">Paid</option>
                  <option value="approved" className="bg-gray-900">Approved</option>
                  <option value="denied" className="bg-gray-900">Denied</option>
                  <option value="appealed" className="bg-gray-900">Appealed</option>
                  <option value="pending" className="bg-gray-900">Pending</option>
                  <option value="in_review" className="bg-gray-900">In Review</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>

              {/* Insurer */}
              <div className="relative">
                <select
                  value={insurerFilter}
                  onChange={(e) => { setInsurerFilter(e.target.value); setCurrentPage(1); }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-blue-500/50 appearance-none cursor-pointer"
                >
                  <option value="All" className="bg-gray-900">All Insurers</option>
                  {insurersList.map(ins => (
                    <option key={ins} value={ins} className="bg-gray-900">{ins}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>

              {/* Insurance Status */}
              <div className="relative">
                <select
                  value={insuranceStatusFilter}
                  onChange={(e) => { setInsuranceStatusFilter(e.target.value); setCurrentPage(1); }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-blue-500/50 appearance-none cursor-pointer"
                >
                  <option value="All" className="bg-gray-900">All Ins. Status</option>
                  <option value="Verified" className="bg-gray-900">Verified</option>
                  <option value="Unverified" className="bg-gray-900">Unverified</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Patients Grid Table */}
          <div className="glass-card overflow-hidden border border-white/5">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-gray-400 font-medium text-xs bg-white/2">
                    <th className="py-3 px-4">Patient ID</th>
                    <th className="py-3 px-4">Name</th>
                    <th className="py-3 px-4">Age / Gender</th>
                    <th className="py-3 px-4">Insurance Provider</th>
                    <th className="py-3 px-4">Diagnosis</th>
                    <th className="py-3 px-4">Admit Date</th>
                    <th className="py-3 px-4">Discharge Date</th>
                    <th className="py-3 px-4">Claim Status</th>
                    <th className="py-3 px-4">Outstanding</th>
                    <th className="py-3 px-4">Revenue Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedPatients.map((p) => (
                    <tr key={p.id} className="border-b border-white/5 hover:bg-white/2 transition-all">
                      <td className="py-3 px-4 font-mono text-xs text-blue-400">{p.id}</td>
                      <td className="py-3 px-4 font-semibold text-white">
                        <p>{p.name}</p>
                        <span className="text-[10px] text-gray-500 font-mono">{p.mrn}</span>
                      </td>
                      <td className="py-3 px-4 text-gray-300">
                        {p.age} yrs • {p.gender}
                      </td>
                      <td className="py-3 px-4 text-gray-400">{p.insuranceProvider}</td>
                      <td className="py-3 px-4 text-gray-300 truncate max-w-[150px]" title={p.primaryDiagnosis}>
                        {p.primaryDiagnosis}
                      </td>
                      <td className="py-3 px-4 text-gray-400">{p.admissionDate}</td>
                      <td className="py-3 px-4 text-gray-400">{p.dischargeDate || 'Active Stay'}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`badge text-[10px] px-2 py-0.5 ${
                            p.claimStatus === 'paid' ? 'badge-success' :
                            p.claimStatus === 'denied' ? 'badge-danger' :
                            p.claimStatus === 'pending' ? 'badge-warning' : 'badge-info'
                          }`}
                        >
                          {p.claimStatus.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-white font-semibold">
                        ${p.outstandingBalance?.toLocaleString()}
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-xs text-blue-300 font-medium">
                          {p.revenueStatus}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => {
                            setSelectedPatientId(p.id);
                            setActiveTab('overview');
                            setAIAnalysisResult(null);
                          }}
                          className="px-2.5 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 text-xs font-semibold rounded-lg border border-blue-500/20 transition-all inline-flex items-center gap-1"
                        >
                          Audit Profile <ChevronRight size={12} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredPatients.length === 0 && (
                    <tr>
                      <td colSpan={11} className="py-12 text-center text-gray-500">
                        No patients matching current filter queries found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination controls */}
            {totalPages > 1 && (
              <div className="px-4 py-3 border-t border-white/5 flex items-center justify-between bg-white/2">
                <span className="text-xs text-gray-400">
                  Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1} to {Math.min(currentPage * ITEMS_PER_PAGE, filteredPatients.length)} of {filteredPatients.length} patients
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(c => Math.max(c - 1, 1))}
                    className="p-1.5 rounded-lg border border-white/10 hover:bg-white/5 text-gray-400 disabled:opacity-40"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  <span className="text-xs font-medium text-white px-2">Page {currentPage} of {totalPages}</span>
                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(c => Math.min(c + 1, totalPages))}
                    className="p-1.5 rounded-lg border border-white/10 hover:bg-white/5 text-gray-400 disabled:opacity-40"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        // ─── PROFILE VIEW: PATIENT PROFILE PAGE ──────────────────────────────────
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <button
              onClick={() => setSelectedPatientId(null)}
              className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
            >
              <ChevronLeft size={14} /> Back to Patient Directory
            </button>
            <div className="flex items-center gap-2">
              <span className="text-xs text-green-400 bg-green-500/10 border border-green-500/20 rounded-full px-2.5 py-1">
                Risk Score: {selectedPatient.riskScore}
              </span>
              <button
                onClick={() => handleDownloadPDF('Financial Journey Package')}
                className="btn-secondary text-xs flex items-center gap-1 px-3 py-1.5"
              >
                <Download size={12} /> Export Chart
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* LEFT SIDEBAR: PATIENT BRIEF CARD */}
            <div className="space-y-6 lg:col-span-1">
              <div className="glass-card p-6 space-y-4">
                <div className="text-center space-y-2">
                  <div className="w-16 h-16 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mx-auto">
                    <User size={32} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{selectedPatient.name}</h3>
                    <p className="text-xs font-mono text-gray-500">ID: {selectedPatient.id}</p>
                    <p className="text-xs text-gray-400">{selectedPatient.age} yrs • {selectedPatient.gender}</p>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-4 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-400">MRN:</span>
                    <span className="font-mono text-white">{selectedPatient.mrn}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">DOB:</span>
                    <span className="text-white">{selectedPatient.dob}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Phone:</span>
                    <span className="text-white">{selectedPatient.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Admit Date:</span>
                    <span className="text-white">{selectedPatient.admissionDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Discharge:</span>
                    <span className="text-white">{selectedPatient.dischargeDate || 'Active Stay'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Primary Physician:</span>
                    <span className="text-white">{selectedPatient.attendingPhysician}</span>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-4">
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-2">Emergency Contact</p>
                  <p className="text-xs font-semibold text-white">{selectedPatient.emergencyContact?.name}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{selectedPatient.emergencyContact?.relation} • {selectedPatient.emergencyContact?.phone}</p>
                </div>
              </div>

              {/* Patient Revenue Journey Stages Progress */}
              <div className="glass-card p-5 space-y-4">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Patient Revenue Stages</h4>
                <div className="space-y-3.5 relative pl-4 before:content-[''] before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
                  {revenueStages.map((stage, idx) => {
                    const currentStageIdx = revenueStages.indexOf(selectedPatient.revenueStatus || '');
                    const isCompleted = idx <= currentStageIdx;
                    return (
                      <div key={stage} className="relative text-xs flex items-center gap-2.5">
                        <div
                          className={`absolute -left-[14.5px] w-2 h-2 rounded-full border ${
                            isCompleted ? 'bg-green-500 border-green-500' : 'bg-slate-800 border-slate-700'
                          }`}
                        />
                        <span className={isCompleted ? 'text-white font-medium' : 'text-gray-500'}>{stage}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="border-t border-white/5 pt-4 space-y-2 text-[11px]">
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-2">Revenue Journey Intelligence</p>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Leakage Risk:</span>
                    <span className={`font-semibold ${selectedPatient.outstandingBalance && selectedPatient.outstandingBalance > 3000 ? 'text-red-400' : 'text-green-400'}`}>
                      {selectedPatient.outstandingBalance && selectedPatient.outstandingBalance > 3000 ? 'High' : 'Low'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Expected Reimb:</span>
                    <span className="text-white font-semibold">
                      ${(selectedPatient.outstandingBalance ? selectedPatient.outstandingBalance * 2.1 : 2000).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Actual Reimb:</span>
                    <span className="text-green-400 font-semibold">
                      ${(selectedPatient.claimStatus === 'paid' && selectedPatient.outstandingBalance ? selectedPatient.outstandingBalance * 2.1 : 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Variance:</span>
                    <span className="text-white font-semibold">
                      ${(selectedPatient.claimStatus === 'paid' ? 0 : (selectedPatient.outstandingBalance ? selectedPatient.outstandingBalance * 2.1 : 2000)).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: TABS AND WORKSPACE DETAILS */}
            <div className="lg:col-span-3 space-y-6">
              {/* Tab selector bar */}
              <div className="glass-card p-1.5 flex gap-1 overflow-x-auto">
                {[
                  { key: 'overview', label: 'Overview' },
                  { key: 'records', label: 'Medical Records' },
                  { key: 'notes', label: 'Clinical Notes' },
                  { key: 'labs', label: 'Lab Results' },
                  { key: 'radiology', label: 'Radiology' },
                  { key: 'meds', label: 'Medications' },
                  { key: 'procedures', label: 'Procedures' },
                  { key: 'insurance', label: 'Insurance' },
                  { key: 'claims', label: 'Claims' },
                  { key: 'billing', label: 'Billing' },
                  { key: 'documents', label: 'Documents' },
                  { key: 'timeline', label: 'Timeline' },
                  { key: 'followups', label: 'Follow-ups' }
                ].map(tab => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`text-xs font-semibold px-3.5 py-2 rounded-lg transition-all whitespace-nowrap ${
                      activeTab === tab.key
                        ? 'bg-blue-500/20 text-blue-400 border border-blue-500/20'
                        : 'text-gray-400 hover:text-white border border-transparent'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content Panes Container */}
              <div className="glass-card p-6 border border-white/5 min-h-[400px]">
                
                {/* T1: OVERVIEW */}
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <h3 className="text-md font-bold text-white border-b border-white/5 pb-2">Overview Summary</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-white/2 p-4 rounded-xl border border-white/5">
                        <p className="text-xs text-gray-400">Total Billed Charges</p>
                        <p className="text-xl font-bold text-white mt-1.5">
                          ${(selectedPatient.outstandingBalance ? selectedPatient.outstandingBalance * 2.5 : 2400).toLocaleString()}
                        </p>
                      </div>
                      <div className="bg-white/2 p-4 rounded-xl border border-white/5">
                        <p className="text-xs text-gray-400">Outstanding Balance</p>
                        <p className="text-xl font-bold text-red-400 mt-1.5">${selectedPatient.outstandingBalance?.toLocaleString()}</p>
                      </div>
                      <div className="bg-white/2 p-4 rounded-xl border border-white/5">
                        <p className="text-xs text-gray-400">Revenue Leakage Risk</p>
                        <p className="text-xl font-bold text-white mt-1.5 flex items-center gap-1">
                          {selectedPatient.outstandingBalance && selectedPatient.outstandingBalance > 3000 ? (
                            <span className="text-red-400 font-bold">High Risk</span>
                          ) : (
                            <span className="text-green-400">Low Risk</span>
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">Patient Demographics</h4>
                        <div className="space-y-2 text-xs text-gray-400">
                          <p>Patient Name: <strong className="text-white">{selectedPatient.name}</strong></p>
                          <p>Patient ID: <strong className="font-mono text-white">{selectedPatient.id}</strong></p>
                          <p>MRN: <strong className="font-mono text-white">{selectedPatient.mrn}</strong></p>
                          <p>DOB: <strong className="text-white">{selectedPatient.dob}</strong></p>
                          <p>Age / Gender: <strong className="text-white">{selectedPatient.age} years • {selectedPatient.gender}</strong></p>
                          <p>Contact Details: <strong className="text-white">{selectedPatient.email || `${selectedPatient.name.toLowerCase().replace(' ', '')}@hyphen.com`} • {selectedPatient.phone}</strong></p>
                          <p>Emergency Contact: <strong className="text-white">{selectedPatient.emergencyContact?.name} ({selectedPatient.emergencyContact?.relation}) • {selectedPatient.emergencyContact?.phone}</strong></p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">Clinical & Insurance Details</h4>
                        <div className="space-y-2 text-xs text-gray-400">
                          <p>Attending Physician: <strong className="text-white">{selectedPatient.attendingPhysician}</strong></p>
                          <p>Primary Care Team: <strong className="text-white">{selectedPatient.careTeam?.join(' • ')}</strong></p>
                          <p>Admission Status: <strong className="text-white capitalize">{selectedPatient.status}</strong></p>
                          <p>Current Revenue Status: <strong className="text-white">{selectedPatient.revenueStatus || 'Registration'}</strong></p>
                          <p>Insurance Carrier: <strong className="text-white">{selectedPatient.insuranceProvider}</strong></p>
                          <p>Policy Number: <strong className="font-mono text-white">POL-{selectedPatient.mrn}</strong></p>
                          <p>Deductible Limit: <strong className="text-white">$1,500 ($1,200 met)</strong></p>
                          <p>Risk Score: <strong className="text-green-400">{selectedPatient.riskScore}</strong></p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* T2: MEDICAL RECORDS */}
                {activeTab === 'records' && (
                  <div className="space-y-6">
                    <h3 className="text-md font-bold text-white border-b border-white/5 pb-2">Medical History & Records</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3 bg-white/2 p-4 rounded-xl border border-white/5">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                          <Activity size={14} className="text-blue-400" /> Diagnosis & Problem List
                        </h4>
                        <ul className="list-disc pl-5 text-xs text-gray-300 space-y-1">
                          {selectedPatient.problemList?.map((p, idx) => (
                            <li key={idx}>{p}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3 bg-white/2 p-4 rounded-xl border border-white/5">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                          <ShieldAlert size={14} className="text-red-400" /> Allergies
                        </h4>
                        <ul className="list-disc pl-5 text-xs text-red-300 space-y-1">
                          {selectedPatient.allergies?.map((a, idx) => (
                            <li key={idx}>{a}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3 bg-white/2 p-4 rounded-xl border border-white/5">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                          <Heart size={14} className="text-blue-400" /> Diagnosis History & Chronic Conditions
                        </h4>
                        <div className="text-xs text-gray-300 space-y-2">
                          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wide">Diagnosis Codes Assigned:</p>
                          <div className="flex flex-wrap gap-1">
                            {selectedPatient.icdCodes.map((code) => (
                              <span key={code} className="px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 font-mono text-[10px]">{code}</span>
                            ))}
                          </div>
                          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wide mt-2">Chronic Conditions:</p>
                          <ul className="list-disc pl-5 space-y-1">
                            {selectedPatient.chronicConditions?.map((c, idx) => (
                              <li key={idx}>{c}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="space-y-3 bg-white/2 p-4 rounded-xl border border-white/5">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                          <Users size={14} className="text-blue-400" /> Family History
                        </h4>
                        <ul className="list-disc pl-5 text-xs text-gray-300 space-y-1">
                          {selectedPatient.familyHistory?.map((f, idx) => (
                            <li key={idx}>{f}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3 bg-white/2 p-4 rounded-xl border border-white/5 md:col-span-2">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">Clinical Stay Summary</h4>
                        <p className="text-xs text-gray-300 leading-relaxed italic">
                          "Patient admitted on {selectedPatient.admissionDate} presenting with symptoms associated with {selectedPatient.primaryDiagnosis}. Full treatment plan executed including diagnostic lab sweeps, physician bedside consultations, and appropriate drug therapy. Currently {selectedPatient.status === 'discharged' ? 'discharged to outpatient follow-up care' : 'ongoing inpatient care monitoring'}."
                        </p>
                      </div>

                      <div className="space-y-3 bg-white/2 p-4 rounded-xl border border-white/5 md:col-span-2">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">Previous Admissions History</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between border-b border-white/5 pb-1 text-gray-400">
                            <span>Admit / Discharge Date</span>
                            <span>Admitting Diagnosis</span>
                            <span>Facility</span>
                          </div>
                          <div className="flex justify-between text-gray-300">
                            <span>2024-05-12 / 2024-05-15</span>
                            <span>Chest pain, Observation Stay</span>
                            <span>Meridian General Hospital</span>
                          </div>
                          <div className="flex justify-between text-gray-300">
                            <span>2023-11-04 / 2023-11-09</span>
                            <span>High fever & dehydration</span>
                            <span>Meridian General Hospital</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* T3: CLINICAL NOTES */}
                {activeTab === 'notes' && (
                  <div className="space-y-4">
                    <h3 className="text-md font-bold text-white border-b border-white/5 pb-2">Clinical Documentation Notes</h3>
                    <div className="p-4 bg-white/3 border border-white/5 rounded-xl space-y-3 text-xs">
                      <div className="flex justify-between items-center text-gray-400">
                        <span>Attending Note: PROGRESS LOG</span>
                        <span>Date: {selectedPatient.admissionDate}</span>
                      </div>
                      <p className="text-gray-300 leading-relaxed font-serif">
                        "Patient admitted with acute complaints of {selectedPatient.primaryDiagnosis}. Intermittent respiratory distress noted. Administered IV therapy, initial lab panel ordered including CBC and CMP. Radiology scan confirmed diagnosis parameters. Attending physician monitored throughout stay, patient is clinically stable and progressing as expected."
                      </p>
                      <div className="border-t border-white/5 pt-3 flex justify-between text-gray-400">
                        <span>Signed by: {selectedPatient.attendingPhysician}</span>
                        <span>Co-Sign Status: Co-signed</span>
                      </div>
                    </div>

                    {/* Documentation Gap Alert */}
                    <div className="p-4 rounded-xl border flex items-start gap-3 bg-amber-500/10 border-amber-500/20">
                      <AlertTriangle size={16} className="text-amber-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase">Documentation Gap Alert</h4>
                        <p className="text-[11px] text-gray-300 mt-1">
                          Clinical stay note mentions oxygen inhalation therapy, but matching CPT billing codes were not generated. Correct coding prior to claim submission is recommended.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* T4: LAB RESULTS */}
                {activeTab === 'labs' && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <h3 className="text-md font-bold text-white">Laboratory Diagnostic Panel</h3>
                      <button
                        onClick={() => handleDownloadPDF('Laboratory Report')}
                        className="px-2.5 py-1 bg-white/5 border border-white/10 hover:bg-white/10 text-xs rounded-lg text-white flex items-center gap-1.5"
                      >
                        <Download size={12} /> PDF Report
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-white/5 text-gray-400 font-medium">
                            <th className="py-2 px-1">Test Name</th>
                            <th className="py-2 px-1">Value Outcome</th>
                            <th className="py-2 px-1">Reference Range</th>
                            <th className="py-2 px-1">Ordering Physician</th>
                            <th className="py-2 px-1">Test Date</th>
                            <th className="py-2 px-1">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { name: 'Complete Blood Count (CBC)', val: '14.2 g/dL', ref: '12.0 - 16.0 g/dL', doc: selectedPatient.attendingPhysician, status: 'Normal', date: selectedPatient.admissionDate },
                            { name: 'Comprehensive Metabolic Panel (CMP)', val: 'Glucose 110 mg/dL', ref: '70 - 99 mg/dL', doc: selectedPatient.attendingPhysician, status: 'Elevated', date: selectedPatient.admissionDate },
                            { name: 'HbA1c Glycated Hemoglobin', val: '6.4%', ref: '< 5.7%', doc: selectedPatient.attendingPhysician, status: 'Elevated', date: selectedPatient.admissionDate },
                            { name: 'Lipid Profile (Cholesterol)', val: '185 mg/dL', ref: '< 200 mg/dL', doc: selectedPatient.attendingPhysician, status: 'Normal', date: selectedPatient.admissionDate },
                            { name: 'Urinalysis (UA)', val: 'Protein 30 mg/dL', ref: 'Negative', doc: selectedPatient.attendingPhysician, status: 'Elevated', date: selectedPatient.admissionDate },
                            { name: 'Biopsy Pathology Report', val: 'Benign tissue sample, no atypical cells', ref: 'Negative for malignancy', doc: 'Dr. Sarah Jenkins', status: 'Normal', date: selectedPatient.admissionDate }
                          ].map((lab, i) => (
                            <tr key={i} className="border-b border-white/5">
                              <td className="py-2 px-1 text-white font-medium">{lab.name}</td>
                              <td className="py-2 px-1 text-gray-300 font-semibold">{lab.val}</td>
                              <td className="py-2 px-1 text-gray-400">{lab.ref}</td>
                              <td className="py-2 px-1 text-gray-400">{lab.doc}</td>
                              <td className="py-2 px-1 text-gray-400">{lab.date}</td>
                              <td className="py-2 px-1">
                                <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                                  lab.status === 'Normal' ? 'bg-green-500/10 text-green-400' : 'bg-amber-500/10 text-amber-400'
                                }`}>
                                  {lab.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* T5: RADIOLOGY */}
                {activeTab === 'radiology' && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <h3 className="text-md font-bold text-white">Radiology Scans & Imaging</h3>
                      <button
                        onClick={() => handleDownloadPDF('Radiology Imaging Packet')}
                        className="px-2.5 py-1 bg-white/5 border border-white/10 hover:bg-white/10 text-xs rounded-lg text-white flex items-center gap-1.5"
                      >
                        <Download size={12} /> Download Scan
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      {/* Interactive Scan List Sidebar */}
                      <div className="md:col-span-1 space-y-2">
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-2">Available Scans</p>
                        {[
                          { type: 'X-Ray', name: 'Chest X-Ray 2-Views' },
                          { type: 'MRI', name: 'Brain MRI w/o Contrast' },
                          { type: 'CT Scan', name: 'CT Abdomen & Pelvis' },
                          { type: 'Ultrasound', name: 'Renal Ultrasound' },
                          { type: 'PET Scan', name: 'Whole Body PET/CT' }
                        ].map((scan, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedScanIndex(idx)}
                            className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all ${
                              selectedScanIndex === idx
                                ? 'bg-blue-500/15 border-blue-500/30 text-blue-400 font-semibold'
                                : 'bg-white/2 border-white/5 text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                          >
                            <p className="font-semibold">{scan.type}</p>
                            <p className="text-[10px] text-gray-500 truncate mt-0.5">{scan.name}</p>
                          </button>
                        ))}
                      </div>

                      {/* Scan details view */}
                      <div className="md:col-span-2 space-y-3 text-xs">
                        {(() => {
                          const scans = [
                            { type: 'X-Ray', name: 'Chest X-Ray 2-Views', date: selectedPatient.admissionDate, findings: 'Infiltration present in lower right lobe segment. Consistent with moderate pneumonia clinical symptoms. Hilar contours are within normal limits. No pleural effusion detected.', notes: 'Attending sign-off missing from Radiology diagnostic note. Follow-up recommended in 7-10 days.', file: 'LOBAR_PNEUMONIA_R.DCM' },
                            { type: 'MRI', name: 'Brain MRI w/o Contrast', date: selectedPatient.admissionDate, findings: 'No acute intracranial hemorrhage or large territorial infarction. Ventricles and sulci are symmetric and within normal limits for age.', notes: 'Signed off by Dr. Alan Vance. Normal brain MRI.', file: 'BRAIN_MRI_SAG.DCM' },
                            { type: 'CT Scan', name: 'CT Abdomen & Pelvis', date: selectedPatient.admissionDate, findings: 'Mild diverticulosis without acute diverticulitis. Normal appearance of solid abdominal organs.', notes: 'Signed off by Dr. Alan Vance.', file: 'CT_ABD_PELVIS.DCM' },
                            { type: 'Ultrasound', name: 'Renal Ultrasound', date: selectedPatient.admissionDate, findings: 'Kidneys are normal in size, shape, and position. No hydronephrosis, calculi, or solid masses detected.', notes: 'Signed off by Dr. Alan Vance.', file: 'RENAL_US_LEFT.DCM' },
                            { type: 'PET Scan', name: 'Whole Body PET/CT', date: selectedPatient.admissionDate, findings: 'No abnormal FDG avidity or metabolic activity suspicious for malignancy detected.', notes: 'Signed off by Dr. Alan Vance.', file: 'PET_CT_FULLBODY.DCM' }
                          ];
                          const activeScan = scans[selectedScanIndex] || scans[0];
                          return (
                            <div className="bg-white/2 p-4 rounded-xl border border-white/5 space-y-3">
                              <div>
                                <p className="text-gray-400 uppercase text-[9px] font-bold tracking-wider">Procedure Detail</p>
                                <p className="text-white font-semibold text-sm">{activeScan.name}</p>
                              </div>
                              <div className="grid grid-cols-2 gap-2 text-[11px] border-t border-b border-white/5 py-2">
                                <p className="text-gray-400">Scan Type: <strong className="text-white">{activeScan.type}</strong></p>
                                <p className="text-gray-400">Scan Date: <strong className="text-white">{activeScan.date}</strong></p>
                              </div>
                              <div>
                                <p className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Radiologist Findings</p>
                                <p className="text-gray-300 mt-1 italic leading-relaxed">"{activeScan.findings}"</p>
                              </div>
                              <div>
                                <p className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Radiologist Notes</p>
                                <p className="text-gray-400 mt-1">{activeScan.notes}</p>
                              </div>
                            </div>
                          );
                        })()}
                      </div>

                      {/* Mock Dicom Image Box */}
                      <div className="md:col-span-1 border border-white/10 bg-black/40 rounded-xl flex flex-col justify-between p-4 min-h-[160px]">
                        <p className="text-[10px] text-gray-500 font-mono">Dicom Viewer Frame #01</p>
                        {(() => {
                          const files = ['LOBAR_PNEUMONIA_R.DCM', 'BRAIN_MRI_SAG.DCM', 'CT_ABD_PELVIS.DCM', 'RENAL_US_LEFT.DCM', 'PET_CT_FULLBODY.DCM'];
                          const activeFile = files[selectedScanIndex] || files[0];
                          return (
                            <div className="flex flex-col items-center justify-center py-6">
                              <Activity size={32} className="text-blue-500/40 animate-pulse" />
                              <span className="text-[10px] text-gray-400 mt-2 font-mono text-center truncate max-w-[120px]">{activeFile}</span>
                            </div>
                          );
                        })()}
                        <span className="text-[9px] text-gray-600 text-right">Meridian Radiology Inc.</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* T6: MEDICATIONS */}
                {activeTab === 'meds' && (
                  <div className="space-y-6">
                    <h3 className="text-md font-bold text-white border-b border-white/5 pb-2">Prescribed Medications</h3>
                    
                    <div className="space-y-4">
                      {/* Current Ongoing Medications */}
                      <div className="bg-white/2 p-4 rounded-xl border border-white/5 space-y-3">
                        <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
                          <CheckCircle size={14} /> Current Ongoing Medications
                        </h4>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs border-collapse">
                            <thead>
                              <tr className="border-b border-white/5 text-gray-400 font-medium">
                                <th className="py-2 px-1">Drug Name</th>
                                <th className="py-2 px-1">Dosage</th>
                                <th className="py-2 px-1">Frequency</th>
                                <th className="py-2 px-1">Duration</th>
                                <th className="py-2 px-1">Prescribing Doctor</th>
                                <th className="py-2 px-1">Refills</th>
                              </tr>
                            </thead>
                            <tbody>
                              {[
                                { name: 'Amoxicillin Clavulanate (Augmentin)', dose: '875/125 mg', freq: 'Twice daily', dur: '10 days', doc: selectedPatient.attendingPhysician, refills: '0 refills' },
                                { name: 'Metformin Hydrochloride', dose: '500 mg', freq: 'Once daily', dur: 'Ongoing', doc: selectedPatient.attendingPhysician, refills: '3 refills' },
                                { name: 'Lisinopril', dose: '10 mg', freq: 'Once daily', dur: 'Ongoing', doc: selectedPatient.attendingPhysician, refills: '2 refills' }
                              ].map((med, i) => (
                                <tr key={i} className="border-b border-white/5">
                                  <td className="py-2 px-1 text-white font-medium">{med.name}</td>
                                  <td className="py-2 px-1 text-gray-300 font-semibold">{med.dose}</td>
                                  <td className="py-2 px-1 text-gray-400">{med.freq}</td>
                                  <td className="py-2 px-1 text-gray-400">{med.dur}</td>
                                  <td className="py-2 px-1 text-gray-400">{med.doc}</td>
                                  <td className="py-2 px-1 text-gray-400">{med.refills}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Past / Discontinued Medications */}
                      <div className="bg-white/2 p-4 rounded-xl border border-white/5 space-y-3">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                          <Clock size={14} /> Past / Discontinued Medications
                        </h4>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs border-collapse">
                            <thead>
                              <tr className="border-b border-white/5 text-gray-400 font-medium">
                                <th className="py-2 px-1">Drug Name</th>
                                <th className="py-2 px-1">Dosage</th>
                                <th className="py-2 px-1">Frequency</th>
                                <th className="py-2 px-1">Duration</th>
                                <th className="py-2 px-1">Prescribing Doctor</th>
                                <th className="py-2 px-1">Reason for Discontinuation</th>
                              </tr>
                            </thead>
                            <tbody>
                              {[
                                { name: 'Ibuprofen', dose: '600 mg', freq: 'As needed (prn)', dur: '7 days', doc: 'Dr. Alan Vance', reason: 'Discontinued 2 weeks ago - therapy completed' },
                                { name: 'Atorvastatin', dose: '20 mg', freq: 'Once daily', dur: '30 days', doc: 'Dr. Rachel Kim', reason: 'Discontinued 1 month ago due to muscle soreness' }
                              ].map((med, i) => (
                                <tr key={i} className="border-b border-white/5">
                                  <td className="py-2 px-1 text-gray-400 font-medium">{med.name}</td>
                                  <td className="py-2 px-1 text-gray-400">{med.dose}</td>
                                  <td className="py-2 px-1 text-gray-500">{med.freq}</td>
                                  <td className="py-2 px-1 text-gray-500">{med.dur}</td>
                                  <td className="py-2 px-1 text-gray-500">{med.doc}</td>
                                  <td className="py-2 px-1 text-amber-500 font-medium">{med.reason}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* T7: PROCEDURES */}
                {activeTab === 'procedures' && (
                  <div className="space-y-4">
                    <h3 className="text-md font-bold text-white border-b border-white/5 pb-2">Performed Procedures</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-white/5 text-gray-400 font-medium">
                            <th className="py-2 px-1">CPT Code</th>
                            <th className="py-2 px-1">Procedure Detail</th>
                            <th className="py-2 px-1">Cost</th>
                            <th className="py-2 px-1">Date</th>
                            <th className="py-2 px-1">Provider</th>
                            <th className="py-2 px-1">Authorization</th>
                            <th className="py-2 px-1">Claim Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { cpt: selectedPatient.cptCodes[0] || '99223', desc: 'Initial Hospital Care Clinical Stay Evaluation', cost: '$420', date: selectedPatient.admissionDate, doc: selectedPatient.attendingPhysician, auth: 'AUTH-9831', status: 'Approved' },
                            { cpt: selectedPatient.cptCodes[1] || '71046', desc: 'Chest Radiology Imaging 2-Views', cost: '$180', date: selectedPatient.admissionDate, doc: 'Dr. Alan Vance', auth: 'AUTH-9832', status: 'Approved' }
                          ].map((proc, i) => (
                            <tr key={i} className="border-b border-white/5">
                              <td className="py-2 px-1 font-mono text-blue-400">{proc.cpt}</td>
                              <td className="py-2 px-1 text-white font-medium">{proc.desc}</td>
                              <td className="py-2 px-1 text-white font-semibold">{proc.cost}</td>
                              <td className="py-2 px-1 text-gray-400">{proc.date}</td>
                              <td className="py-2 px-1 text-gray-400">{proc.doc}</td>
                              <td className="py-2 px-1 text-gray-400 font-mono">{proc.auth}</td>
                              <td className="py-2 px-1">
                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-green-500/10 text-green-400">
                                  {proc.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* T8: INSURANCE */}
                {activeTab === 'insurance' && (
                  <div className="space-y-6">
                    <h3 className="text-md font-bold text-white border-b border-white/5 pb-2">Insurance Policy & Pre-Authorization Workflow</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                      {/* Policy Details */}
                      <div className="space-y-3 bg-white/2 p-4 rounded-xl border border-white/5">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">Policy details</h4>
                        <p className="text-gray-400">Carrier: <strong className="text-white">{selectedPatient.insuranceProvider}</strong></p>
                        <p className="text-gray-400">Policy Number: <strong className="font-mono text-white">POL-{selectedPatient.mrn}</strong></p>
                        <p className="text-gray-400">Coverage Type: <strong className="text-white">Commercial Health Plan</strong></p>
                        <p className="text-gray-400">Deductible Limit: <strong className="text-white">$1,500 ($1,200 met)</strong></p>
                        <hr className="border-white/5" />
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider pt-1">Eligibility Checks</h4>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-green-400">
                            <CheckCircle size={14} /> Coverage Verification: Verified Active
                          </div>
                          <div className="flex items-center gap-2 text-green-400">
                            <CheckCircle size={14} /> Member Plan Co-pay Tier: Tier 2 Approved
                          </div>
                          <p className="text-[10px] text-gray-500">Last Eligibility Check: Today 08:30 AM (EDI 270/271 Electronic Query)</p>
                        </div>
                      </div>

                      {/* Pre-Authorization Management Workflow */}
                      <div className="space-y-4 bg-white/2 p-4 rounded-xl border border-white/5">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1">
                          <Brain size={13} className="text-purple-400" /> Pre-Authorization Management
                        </h4>
                        
                        {(() => {
                          const authStatus = selectedPatient.claimStatus === 'denied' ? 'Denied' : selectedPatient.revenueStatus === 'Revenue Closed' ? 'Expired' : 'Approved';
                          const isHighRisk = selectedPatient.riskScore === 'High';
                          const riskScore = isHighRisk ? '45%' : selectedPatient.riskScore === 'Medium' ? '18%' : '4%';
                          const approvalProb = isHighRisk ? '55%' : selectedPatient.riskScore === 'Medium' ? '82%' : '96%';
                          return (
                            <div className="space-y-3">
                              <div className="flex justify-between items-center">
                                <span className="text-gray-400">Workflow Request:</span>
                                <span className={`badge text-[10px] px-2 py-0.5 ${
                                  authStatus === 'Approved' ? 'badge-success' :
                                  authStatus === 'Denied' ? 'badge-danger' : 'badge-warning'
                                }`}>
                                  {authStatus}
                                </span>
                              </div>

                              <div className="flex justify-between items-center">
                                <span className="text-gray-400">AI Prior Auth Denial Risk Score:</span>
                                <span className={`font-semibold ${isHighRisk ? 'text-red-400' : 'text-green-400'}`}>{riskScore} Risk</span>
                              </div>

                              <div className="flex justify-between items-center">
                                <span className="text-gray-400">AI Approval Probability:</span>
                                <span className="text-white font-semibold">{approvalProb} Prediction</span>
                              </div>

                              <div className="border-t border-white/5 pt-3 space-y-2">
                                <p className="text-gray-400 text-[10px] uppercase font-bold tracking-wider">Missing Documents checklist</p>
                                <div className="space-y-1.5 text-[11px]">
                                  <div className="flex items-center gap-1.5 text-green-400">
                                    <CheckCircle size={12} /> Clinical progress notes (Verified)
                                  </div>
                                  <div className="flex items-center gap-1.5 text-green-400">
                                    <CheckCircle size={12} /> Attending physician referral (Verified)
                                  </div>
                                  {isHighRisk ? (
                                    <div className="flex items-center gap-1.5 text-red-400">
                                      <AlertTriangle size={12} /> Prior scan reports (Missing)
                                    </div>
                                  ) : (
                                    <div className="flex items-center gap-1.5 text-green-400">
                                      <CheckCircle size={12} /> Diagnostic scan reports (Verified)
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                    </div>
                  </div>
                )}

                {/* T9: CLAIMS */}
                {activeTab === 'claims' && (
                  <div className="space-y-4">
                    <h3 className="text-md font-bold text-white border-b border-white/5 pb-2">Platform Claims History</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-white/5 text-gray-400 font-medium">
                            <th className="py-2 px-1">Claim Number</th>
                            <th className="py-2 px-1">Submission Date</th>
                            <th className="py-2 px-1">Payer</th>
                            <th className="py-2 px-1">Status</th>
                            <th className="py-2 px-1">Denial Risk</th>
                            <th className="py-2 px-1">Appeal Status</th>
                            <th className="py-2 px-1">Reimbursement Amount</th>
                            <th className="py-2 px-1">Outstanding Amount</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(() => {
                            // Filter claims from mockClaims
                            const patientClaims = mockClaims.filter(c => c.patientId === selectedPatient.id);
                            const claimsToRender = patientClaims.length > 0 ? patientClaims : [
                              {
                                id: `CLM-${selectedPatient.id.replace('pat-', '')}`,
                                patientId: selectedPatient.id,
                                patientName: selectedPatient.name,
                                payerName: selectedPatient.insuranceProvider,
                                claimDate: selectedPatient.admissionDate,
                                amount: selectedPatient.outstandingBalance ? selectedPatient.outstandingBalance * 2.5 : 2400,
                                paidAmount: selectedPatient.claimStatus === 'paid' ? (selectedPatient.outstandingBalance ? selectedPatient.outstandingBalance * 1.5 : 1800) : 0,
                                status: selectedPatient.claimStatus,
                                denialRisk: selectedPatient.outstandingBalance && selectedPatient.outstandingBalance > 2000 ? 'High' : 'Low',
                                appealStatus: selectedPatient.claimStatus === 'appealed' ? 'In Progress' : 'None'
                              }
                            ];
                            return claimsToRender.map((c, i) => (
                              <tr key={i} className="border-b border-white/5">
                                <td className="py-2 px-1 font-mono text-blue-400">{c.id}</td>
                                <td className="py-2 px-1 text-gray-400">{c.claimDate || selectedPatient.admissionDate}</td>
                                <td className="py-2 px-1 text-white">{c.payerName}</td>
                                <td className="py-2 px-1">
                                  <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                                    c.status === 'paid' ? 'bg-green-500/10 text-green-400' :
                                    c.status === 'denied' ? 'bg-red-500/10 text-red-400' :
                                    c.status === 'pending' ? 'bg-amber-500/10 text-amber-400' : 'bg-blue-500/10 text-blue-400'
                                  }`}>
                                    {c.status}
                                  </span>
                                </td>
                                <td className="py-2 px-1 text-gray-300">
                                  <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                                    selectedPatient.outstandingBalance && selectedPatient.outstandingBalance > 2000 ? 'bg-red-500/10 text-red-400 font-bold' : 'bg-green-500/10 text-green-400'
                                  }`}>
                                    {selectedPatient.outstandingBalance && selectedPatient.outstandingBalance > 2000 ? 'High Risk' : 'Low Risk'}
                                  </span>
                                </td>
                                <td className="py-2 px-1 text-gray-400">{c.appealStatus || 'None'}</td>
                                <td className="py-2 px-1 text-green-400 font-bold">
                                  ${c.paidAmount?.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                                </td>
                                <td className="py-2 px-1 text-red-400 font-bold">
                                  ${(selectedPatient.outstandingBalance || 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                                </td>
                              </tr>
                            ));
                          })()}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* T10: BILLING */}
                {activeTab === 'billing' && (
                  <div className="space-y-6">
                    <h3 className="text-md font-bold text-white border-b border-white/5 pb-2">Financial Ledger & Patient Billing</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                      {/* Charges Breakdown */}
                      <div className="space-y-3 bg-white/2 p-4 rounded-xl border border-white/5">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">Patient Charges Ledger</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-gray-400">Total Billed Charges:</span>
                            <span className="text-white font-bold">
                              ${(selectedPatient.outstandingBalance ? selectedPatient.outstandingBalance * 2.5 : 2400).toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Insurance Payments:</span>
                            <span className="text-green-400 font-semibold">
                              ${selectedPatient.claimStatus === 'paid' ? (selectedPatient.outstandingBalance || 1000).toLocaleString() : '$0'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Payer System Adjustments:</span>
                            <span className="text-slate-400 font-semibold">$0</span>
                          </div>
                          <hr className="border-white/5" />
                          <div className="flex justify-between text-sm">
                            <span className="text-white font-semibold">Remaining Patient Balance:</span>
                            <span className="text-red-400 font-bold">${selectedPatient.outstandingBalance?.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>

                      {/* Collection status details */}
                      <div className="space-y-3 bg-white/2 p-4 rounded-xl border border-white/5">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">Collection Status</h4>
                        <p className="text-gray-400">Payment Status: <strong className="text-white">{selectedPatient.claimStatus === 'paid' ? 'Settled' : 'Pending Payment'}</strong></p>
                        <p className="text-gray-400">Collection Stage: <strong className="text-white">Active Adjudication</strong></p>
                        <div className="space-y-1">
                          <p className="text-gray-400">Revenue Recovery Progress:</p>
                          <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden mt-1">
                            <div
                              className="bg-green-500 h-full rounded-full"
                              style={{ width: selectedPatient.claimStatus === 'paid' ? '100%' : '35%' }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* T11: DOCUMENTS */}
                {activeTab === 'documents' && (
                  <div className="space-y-4">
                    <h3 className="text-md font-bold text-white border-b border-white/5 pb-2">Document Library Center</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      {[
                        { name: 'Admission Intake Form.pdf', size: '240 KB', type: 'Admission Forms' },
                        { name: 'General Care Consent Form.pdf', size: '180 KB', type: 'Consent Forms' },
                        { name: 'Insurance Card Scan.pdf', size: '410 KB', type: 'Insurance Cards' },
                        { name: 'Laboratory Diagnostics Panel.pdf', size: '520 KB', type: 'Lab Reports' },
                        { name: 'Radiology Scan Diagnostic Packet.pdf', size: '820 KB', type: 'Radiology Reports' },
                        { name: 'Clinical Discharge Summary.pdf', size: '350 KB', type: 'Discharge Summary' },
                        { name: 'Appeals Submission Documents.pdf', size: '1.4 MB', type: 'Appeal Documents' },
                        { name: 'Explanation of Benefits (EOB).pdf', size: '1.2 MB', type: 'Explanation of Benefits' },
                        { name: 'Detailed Invoice Ledger.pdf', size: '98 KB', type: 'Invoices' }
                      ].map((doc, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-white/2 border border-white/5 rounded-xl hover:bg-white/5 transition-all">
                          <div className="flex items-center gap-2">
                            <FileText size={16} className="text-blue-400" />
                            <div>
                              <p className="font-semibold text-white">{doc.name}</p>
                              <p className="text-[10px] text-gray-500">{doc.type} • {doc.size}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => handleDownloadPDF(doc.name)}
                            className="p-1.5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                          >
                            <Download size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* T12: TIMELINE */}
                {activeTab === 'timeline' && (
                  <div className="space-y-6">
                    <h3 className="text-md font-bold text-white border-b border-white/5 pb-2">Patient Journey Lifecycle Timeline</h3>
                    <p className="text-[11px] text-gray-400">Visualization of the 21-step Patient Financial & Clinical Lifecycle. Current step is highlighted.</p>
                    
                    <div className="max-h-[480px] overflow-y-auto pr-2 space-y-4 relative pl-8 before:content-[''] before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
                      {(() => {
                        const activeIndex = getCurrentLifecycleIndex(selectedPatient);
                        return lifecycleStages.map((step, idx) => {
                          const isCompleted = idx < activeIndex;
                          const isActive = idx === activeIndex;
                          return (
                            <div key={step.key} className="relative space-y-1 text-xs">
                              {/* Connector Indicator Dot */}
                              <div
                                className={`absolute -left-[29px] top-1.5 w-3 h-3 rounded-full border-2 ${
                                  isCompleted ? 'bg-green-500 border-green-500 shadow-green-500/20' :
                                  isActive ? 'bg-blue-500 border-blue-400 animate-pulse shadow-md shadow-blue-500/50' :
                                  'bg-slate-900 border-slate-700'
                                }`}
                              />
                              <div className="flex justify-between items-center">
                                <h4 className={`font-bold ${
                                  isCompleted ? 'text-green-400' :
                                  isActive ? 'text-blue-400 font-extrabold text-sm' :
                                  'text-gray-400'
                                }`}>
                                  {step.label} {isActive && '• Active Step'}
                                </h4>
                                <span className="text-[9px] text-gray-500">{isCompleted ? 'Completed' : isActive ? 'In Progress' : 'Upcoming'}</span>
                              </div>
                              <p className={`text-[11px] ${isActive ? 'text-gray-200 font-medium' : 'text-gray-500'}`}>{step.desc}</p>
                            </div>
                          );
                        });
                      })()}
                    </div>
                  </div>
                )}

                {/* T13: FOLLOW-UPS */}
                {activeTab === 'followups' && (
                  <div className="space-y-6 text-xs">
                    <h3 className="text-md font-bold text-white border-b border-white/5 pb-2">Post-Discharge Follow-up Management</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4">
                      <div className="bg-white/2 p-4 rounded-xl border border-white/5 flex flex-col justify-between min-h-[90px]">
                        <p className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Medication Adherence</p>
                        <p className="text-2xl font-bold text-green-400 mt-1.5">92%</p>
                        <span className="text-[10px] text-gray-500">Normal Adherence Threshold</span>
                      </div>
                      
                      <div className="bg-white/2 p-4 rounded-xl border border-white/5 flex flex-col justify-between min-h-[90px]">
                        <p className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Readmission Risk Index</p>
                        <p className="text-2xl font-bold text-white mt-1.5">14.2%</p>
                        <span className="text-[10px] text-green-400">Low Risk Threshold</span>
                      </div>

                      <div className="bg-white/2 p-4 rounded-xl border border-white/5 flex flex-col justify-between min-h-[90px]">
                        <p className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Follow-up Appointment</p>
                        <p className="text-xs font-bold text-blue-400 mt-2">Scheduled: June 15, 2026</p>
                        <span className="text-[10px] text-gray-500">Dr. Rachel Kim • Oncology Specialist</span>
                      </div>

                      <div className="bg-white/2 p-4 rounded-xl border border-white/5 flex flex-col justify-between min-h-[90px]">
                        <p className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Patient Satisfaction</p>
                        <p className="text-2xl font-bold text-yellow-400 mt-1.5">4.8/5</p>
                        <span className="text-[10px] text-yellow-400">★★★★★ (Excellent)</span>
                      </div>

                      <div className="bg-white/2 p-4 rounded-xl border border-white/5 flex flex-col justify-between min-h-[90px]">
                        <p className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Pending Claims</p>
                        <p className="text-2xl font-bold text-white mt-1.5">1 Claim</p>
                        <span className="text-[10px] text-gray-500">Value: ${(selectedPatient.outstandingBalance || 0).toLocaleString()}</span>
                      </div>

                      <div className="bg-white/2 p-4 rounded-xl border border-white/5 flex flex-col justify-between min-h-[90px]">
                        <p className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Outstanding Payments</p>
                        <p className="text-2xl font-bold text-red-400 mt-1.5">
                          ${(selectedPatient.outstandingBalance ? Math.floor(selectedPatient.outstandingBalance * 0.1) : 240).toLocaleString()}
                        </p>
                        <span className="text-[10px] text-red-400">Patient responsibility</span>
                      </div>

                      <div className="bg-white/2 p-4 rounded-xl border border-white/5 flex flex-col justify-between min-h-[90px] md:col-span-2">
                        <p className="text-gray-400 font-bold uppercase text-[9px] tracking-wider">Recovery Status</p>
                        <p className="text-xs font-semibold text-white mt-2">Recovering at Home (No complications reported)</p>
                        <span className="text-[10px] text-green-400 font-medium">Active telemetry monitoring connected</span>
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* INTEGRATED PANEL: AI REVENUE INTELLIGENCE AGENT */}
              <div className="glass-card p-6 border border-blue-500/20 bg-blue-500/5 space-y-4">
                <div className="flex items-center gap-2 text-blue-400">
                  <Sparkles size={18} className="animate-pulse" />
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider font-sans">Patient Revenue Intelligence Agent</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-xs">
                  <div className="space-y-1">
                    <p className="text-gray-400 font-bold text-[10px] uppercase">1. Revenue Leakage</p>
                    <p className="text-red-400 font-medium">CPT 94640 (Inhalation Therapy) undercoded ($180 leakage identified).</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-gray-400 font-bold text-[10px] uppercase">2. Denial Risk</p>
                    <p className="text-green-400 font-semibold">Low (12% predicted prior auth denial risk).</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-gray-400 font-bold text-[10px] uppercase">3. Reimb. Delay</p>
                    <p className="text-white font-medium">Expected payment: 18 days (no delays predicted).</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-gray-400 font-bold text-[10px] uppercase">4. Appeals Rec</p>
                    <p className="text-blue-300 font-semibold">Clean claim status. No appeals recommended.</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-gray-400 font-bold text-[10px] uppercase">5. Documentation Gaps</p>
                    <p className="text-amber-400 font-medium">Lobar pneumonia details missing in clinical documentation.</p>
                  </div>
                </div>
              </div>

              {/* DYNAMIC DOCUMENT AI ANALYZER */}
              <div className="glass-card p-6 space-y-4 border border-white/5">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <div className="flex items-center gap-2">
                    <Brain size={18} className="text-purple-400" />
                    <h4 className="text-sm font-bold text-white">Patient Document AI Analyzer</h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={selectedDocForAI}
                      onChange={(e) => setSelectedDocForAI(e.target.value)}
                      className="bg-white/5 border border-white/10 rounded-lg text-xs px-2.5 py-1 text-white outline-none focus:border-blue-500/50 cursor-pointer"
                    >
                      <option value="Discharge Summary" className="bg-gray-900">Discharge Summary</option>
                      <option value="Lab Reports" className="bg-gray-900">Lab Reports</option>
                      <option value="Radiology Reports" className="bg-gray-900">Radiology Reports</option>
                      <option value="Clinical Notes" className="bg-gray-900">Clinical Notes</option>
                      <option value="Authorization Documents" className="bg-gray-900">Authorization Documents</option>
                      <option value="Claims Documents" className="bg-gray-900">Claims Documents</option>
                    </select>
                    <button
                      onClick={handleRunDocumentAI}
                      disabled={isAIAnalyzing}
                      className="px-3 py-1 bg-purple-500 hover:bg-purple-600 disabled:bg-purple-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                    >
                      <Play size={10} /> {isAIAnalyzing ? 'Analyzing...' : 'Analyze'}
                    </button>
                  </div>
                </div>

                {aiAnalysisResult ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs animate-slide-up">
                    <div className="space-y-2 bg-white/2 p-3 rounded-lg border border-white/5">
                      <p className="text-gray-400 font-bold uppercase tracking-wider">Suggested ICD-10/CPT Codes</p>
                      <div className="space-y-1 mt-1 font-mono text-[11px]">
                        {aiAnalysisResult.suggestedICD10.map((code: string) => (
                          <div key={code} className="text-blue-400">• {code}</div>
                        ))}
                        {aiAnalysisResult.suggestedCPT.map((code: string) => (
                          <div key={code} className="text-purple-400">• {code}</div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2 bg-white/2 p-3 rounded-lg border border-white/5">
                      <p className="text-gray-400 font-bold uppercase tracking-wider">Revenue Leakage Check</p>
                      <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] ${
                        aiAnalysisResult.leakageRisk === 'High' ? 'bg-red-500/10 text-red-400 font-bold' : 'bg-green-500/10 text-green-400'
                      }`}>
                        Leakage Risk: {aiAnalysisResult.leakageRisk}
                      </span>
                      <p className="text-gray-300 mt-1 leading-relaxed">{aiAnalysisResult.leakageDesc}</p>
                    </div>

                    <div className="space-y-2 bg-white/2 p-3 rounded-lg border border-white/5">
                      <p className="text-gray-400 font-bold uppercase tracking-wider">Documentation Gaps</p>
                      <div className="space-y-1 mt-1 text-amber-400 font-semibold">
                        {aiAnalysisResult.gapAlerts.map((gap: string, idx: number) => (
                          <div key={idx} className="flex items-start gap-1.5">
                            <AlertTriangle size={12} className="flex-shrink-0 mt-0.5" />
                            <span>{gap}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-6 text-center text-xs text-gray-500">
                    Select a patient clinical document above and click "Analyze" to generate AI recommendations.
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      )}

      {isNewPatientModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="glass-card w-full max-w-2xl border border-white/10 shadow-2xl p-6 relative max-h-[90vh] overflow-y-auto animate-fade-in text-white space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-base font-bold flex items-center gap-2 text-white">
                <Plus size={18} className="text-blue-400" /> Admit & Register New Patient
              </h3>
              <button
                onClick={() => setIsNewPatientModalOpen(false)}
                className="text-gray-400 hover:text-white transition-colors cursor-pointer text-sm"
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handleAddPatient} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Demographics */}
                <div className="space-y-1">
                  <label className="text-gray-400 font-semibold">Patient Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    value={newPatientName}
                    onChange={(e) => setNewPatientName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500/50"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-gray-400 font-semibold">Age *</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 45"
                      value={newPatientAge}
                      onChange={(e) => setNewPatientAge(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500/50"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-gray-400 font-semibold">Gender *</label>
                    <select
                      value={newPatientGender}
                      onChange={(e) => setNewPatientGender(e.target.value as any)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500/50 cursor-pointer"
                    >
                      <option value="Male" className="bg-gray-900 text-white">Male</option>
                      <option value="Female" className="bg-gray-900 text-white">Female</option>
                      <option value="Other" className="bg-gray-900 text-white">Other</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-gray-400 font-semibold">Date of Birth *</label>
                  <input
                    type="date"
                    required
                    value={newPatientDOB}
                    onChange={(e) => setNewPatientDOB(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500/50"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-400 font-semibold">Phone Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. +1 (512) 555-0199"
                    value={newPatientPhone}
                    onChange={(e) => setNewPatientPhone(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500/50"
                  />
                </div>

                {/* Admission info */}
                <div className="space-y-1">
                  <label className="text-gray-400 font-semibold">Primary Diagnosis *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Acute Appendicitis"
                    value={newPatientDiagnosis}
                    onChange={(e) => setNewPatientDiagnosis(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500/50"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-400 font-semibold">Attending Physician *</label>
                  <select
                    value={newPatientPhysician}
                    onChange={(e) => setNewPatientPhysician(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500/50 cursor-pointer"
                  >
                    <option value="Dr. Rachel Kim" className="bg-gray-900 text-white">Dr. Rachel Kim</option>
                    <option value="Dr. Paul Nguyen" className="bg-gray-900 text-white">Dr. Paul Nguyen</option>
                    <option value="Dr. Susan Lee" className="bg-gray-900 text-white">Dr. Susan Lee</option>
                    <option value="Dr. James Park" className="bg-gray-900 text-white">Dr. James Park</option>
                    <option value="Dr. Wei Zhang" className="bg-gray-900 text-white">Dr. Wei Zhang</option>
                    <option value="Dr. Monica Ramirez" className="bg-gray-900 text-white">Dr. Monica Ramirez</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-gray-400 font-semibold">Admission Date *</label>
                  <input
                    type="date"
                    required
                    value={newPatientAdmitDate}
                    onChange={(e) => setNewPatientAdmitDate(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500/50"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-400 font-semibold">Admission Status *</label>
                  <select
                    value={newPatientStatus}
                    onChange={(e) => setNewPatientStatus(e.target.value as any)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500/50 cursor-pointer"
                  >
                    <option value="admitted" className="bg-gray-900 text-white">Admitted</option>
                    <option value="icu" className="bg-gray-900 text-white">ICU</option>
                    <option value="observation" className="bg-gray-900 text-white">Observation</option>
                    <option value="discharged" className="bg-gray-900 text-white">Discharged</option>
                  </select>
                </div>

                {/* Insurance & Financial */}
                <div className="space-y-1">
                  <label className="text-gray-400 font-semibold">Insurance Provider *</label>
                  <select
                    value={newPatientInsurance}
                    onChange={(e) => setNewPatientInsurance(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500/50 cursor-pointer"
                  >
                    <option value="Medicare" className="bg-gray-900 text-white">Medicare</option>
                    <option value="Medicaid" className="bg-gray-900 text-white">Medicaid</option>
                    <option value="Blue Cross Blue Shield" className="bg-gray-900 text-white">Blue Cross Blue Shield</option>
                    <option value="Aetna" className="bg-gray-900 text-white">Aetna</option>
                    <option value="Cigna" className="bg-gray-900 text-white">Cigna</option>
                    <option value="UnitedHealthcare" className="bg-gray-900 text-white">UnitedHealthcare</option>
                    <option value="Humana" className="bg-gray-900 text-white">Humana</option>
                    <option value="WellPoint / Anthem" className="bg-gray-900 text-white">WellPoint / Anthem</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-gray-400 font-semibold">Billed / Outstanding Balance ($) *</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 1500"
                    value={newPatientOutstanding}
                    onChange={(e) => setNewPatientOutstanding(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500/50"
                  />
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="border-t border-white/10 pt-3 mt-2 space-y-2">
                <p className="font-semibold text-white tracking-wide uppercase text-[10px]">Emergency Contact details</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-gray-400">Contact Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Mary Doe"
                      value={newPatientEmergencyName}
                      onChange={(e) => setNewPatientEmergencyName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-2 py-1.5 text-white outline-none focus:border-blue-500/50"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-gray-400">Relation</label>
                    <select
                      value={newPatientEmergencyRelation}
                      onChange={(e) => setNewPatientEmergencyRelation(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-2 py-1.5 text-white outline-none focus:border-blue-500/50 cursor-pointer"
                    >
                      <option value="Spouse" className="bg-gray-900 text-white">Spouse</option>
                      <option value="Parent" className="bg-gray-900 text-white">Parent</option>
                      <option value="Sibling" className="bg-gray-900 text-white">Sibling</option>
                      <option value="Child" className="bg-gray-900 text-white">Child</option>
                      <option value="Other" className="bg-gray-900 text-white">Other</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-gray-400">Phone</label>
                    <input
                      type="text"
                      placeholder="e.g. +1 (512) 555-9999"
                      value={newPatientEmergencyPhone}
                      onChange={(e) => setNewPatientEmergencyPhone(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-2 py-1.5 text-white outline-none focus:border-blue-500/50"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-white/10 pt-4 mt-4">
                <button
                  type="button"
                  onClick={() => setIsNewPatientModalOpen(false)}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white rounded-xl font-semibold transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-blue-500/20 transition-all cursor-pointer"
                >
                  Admit Patient
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientJourney;
