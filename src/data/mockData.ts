// ============================================================
// HYPHENE HealthOS — Master Mock Data File
// ============================================================

// ─── Types ───────────────────────────────────────────────────

export type UserRole =
  | 'CEO'
  | 'COO'
  | 'CNO'
  | 'Revenue Director'
  | 'Billing Manager'
  | 'Nurse Manager'
  | 'Workforce Planner'
  | 'Claims Analyst'
  | 'Medical Coder'
  | 'Staff Nurse';

export interface MockUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  avatar: string;
  department: string;
  phone: string;
  mfaEnabled: boolean;
  mfaSecret: string;
  lastLogin: string;
  status: 'active' | 'inactive' | 'pending';
  permissions: string[];
  organization?: string;
}

export interface Hospital {
  id: string;
  name: string;
  location: string;
  beds: number;
  units: string[];
  departments: string[];
}

export interface Patient {
  id: string;
  name: string;
  dob: string;
  age?: number;
  gender?: 'Male' | 'Female' | 'Other';
  mrn: string;
  admissionDate: string;
  dischargeDate: string | null;
  primaryDiagnosis: string;
  icdCodes: string[];
  cptCodes: string[];
  status: 'admitted' | 'discharged' | 'icu' | 'observation';
  insurerId: string;
  insuranceProvider?: string;
  claimStatus: string;
  roomNumber: string;
  attendingPhysician: string;
  outstandingBalance?: number;
  revenueStatus?: string;
  careTeam?: string[];
  riskScore?: 'Low' | 'Medium' | 'High';
  phone?: string;
  email?: string;
  emergencyContact?: { name: string; relation: string; phone: string };
  problemList?: string[];
  allergies?: string[];
  chronicConditions?: string[];
  history?: string[];
  familyHistory?: string[];
}

export interface Claim {
  id: string;
  patientId: string;
  patientName: string;
  hospitalId: string;
  payerId: string;
  payerName: string;
  claimDate: string;
  serviceDate: string;
  amount: number;
  paidAmount: number;
  status: 'pending' | 'approved' | 'denied' | 'appealed' | 'paid' | 'in_review';
  denialReason: string | null;
  denialCode: string | null;
  appealStatus: string | null;
  icdCodes: string[];
  cptCodes: string[];
  daysInAR: number;
  followUpDate: string | null;
}

export interface Payer {
  id: string;
  name: string;
  type: 'Medicare' | 'Medicaid' | 'Commercial' | 'Self-Pay' | 'Workers Comp';
  contractRate: number;
  avgPaymentDays: number;
  denialRate: number;
  appealSuccessRate: number;
  totalPaid: number;
  totalBilled: number;
  claimsCount: number;
}

export interface Nurse {
  id: string;
  name: string;
  unit: string;
  department: string;
  shift: 'Day' | 'Evening' | 'Night';
  employmentType: 'Full-Time' | 'Part-Time' | 'Agency' | 'Float';
  burnoutScore: number;
  fatigueScore: number;
  overtimeHours: number;
  satisfactionScore: number;
  attritionRisk: 'Low' | 'Medium' | 'High';
  skills: string[];
  certifications: string[];
  hireDate: string;
  yearsExp: number;
  callOutRate: number;
  patientRatio: number;
}

export interface Schedule {
  id: string;
  nurseId: string;
  nurseName: string;
  unit: string;
  date: string;
  shift: 'Day' | 'Evening' | 'Night';
  type: 'Regular' | 'Overtime' | 'Agency' | 'Float' | 'On-Call';
  status: 'scheduled' | 'confirmed' | 'swapped' | 'called-out' | 'filled';
}

export interface RevenueMetric {
  month: string;
  billed: number;
  collected: number;
  denied: number;
  appealed: number;
  netRevenue: number;
  collectionRate: number;
}

export interface ForecastData {
  week: string;
  predictedCensus: number;
  actualCensus: number | null;
  predictedStaff: number;
  actualStaff: number | null;
  accuracy: number;
}

export interface Notification {
  id: string;
  type: 'success' | 'warning' | 'danger' | 'info';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  module: 'claimpilot' | 'nurseops' | 'system';
}

// ─── Mock Users ──────────────────────────────────────────────

export const mockUsers: MockUser[] = [
  {
    id: 'usr-001',
    name: 'James Whitfield',
    email: 'james@hyphen.com',
    password: 'Demo@1234',
    role: 'CEO',
    avatar: 'JW',
    department: 'Executive Leadership',
    phone: '+1 (512) 904-2201',
    mfaEnabled: true,
    mfaSecret: '482916',
    lastLogin: '2025-06-03T08:14:00Z',
    status: 'active',
    permissions: ['executive:read', 'executive:write', 'analytics:read', 'reports:read', 'settings:write', 'claimpilot:read', 'nurseops:read'],
  },
  {
    id: 'usr-002',
    name: 'Sandra Morales',
    email: 'sandra@hyphen.com',
    password: 'Demo@1234',
    role: 'COO',
    avatar: 'SM',
    department: 'Operations',
    phone: '+1 (512) 904-2202',
    mfaEnabled: true,
    mfaSecret: '482916',
    lastLogin: '2025-06-03T09:05:00Z',
    status: 'active',
    permissions: ['executive:read', 'analytics:read', 'reports:read', 'nurseops:read', 'nurseops:write', 'claimpilot:read', 'settings:read'],
  },
  {
    id: 'usr-003',
    name: 'Patricia Chen',
    email: 'patricia@hyphen.com',
    password: 'Demo@1234',
    role: 'CNO',
    avatar: 'PC',
    department: 'Nursing Administration',
    phone: '+1 (512) 904-2203',
    mfaEnabled: true,
    mfaSecret: '482916',
    lastLogin: '2025-06-04T07:22:00Z',
    status: 'active',
    permissions: ['nurseops:read', 'nurseops:write', 'analytics:read', 'reports:read', 'executive:read'],
  },
  {
    id: 'usr-004',
    name: 'Michael Torres',
    email: 'michael@hyphen.com',
    password: 'Demo@1234',
    role: 'Revenue Director',
    avatar: 'MT',
    department: 'Revenue Cycle Management',
    phone: '+1 (512) 904-2204',
    mfaEnabled: true,
    mfaSecret: '482916',
    lastLogin: '2025-06-04T08:47:00Z',
    status: 'active',
    permissions: ['claimpilot:read', 'claimpilot:write', 'analytics:read', 'reports:read', 'executive:read'],
  },
  {
    id: 'usr-005',
    name: 'Angela Russo',
    email: 'angela@hyphen.com',
    password: 'Demo@1234',
    role: 'Billing Manager',
    avatar: 'AR',
    department: 'Billing & Coding',
    phone: '+1 (512) 904-2205',
    mfaEnabled: true,
    mfaSecret: '482916',
    lastLogin: '2025-06-04T09:30:00Z',
    status: 'active',
    permissions: ['claimpilot:read', 'claimpilot:write', 'reports:read'],
  },
  {
    id: 'usr-006',
    name: 'Derek Sullivan',
    email: 'derek@hyphen.com',
    password: 'Demo@1234',
    role: 'Nurse Manager',
    avatar: 'DS',
    department: 'ICU / Step-Down Nursing',
    phone: '+1 (512) 904-2206',
    mfaEnabled: true,
    mfaSecret: '482916',
    lastLogin: '2025-06-04T06:45:00Z',
    status: 'active',
    permissions: ['nurseops:read', 'nurseops:write', 'reports:read'],
  },
  {
    id: 'usr-007',
    name: 'Renee Patel',
    email: 'renee@hyphen.com',
    password: 'Demo@1234',
    role: 'Workforce Planner',
    avatar: 'RP',
    department: 'Human Resources / Staffing',
    phone: '+1 (512) 904-2207',
    mfaEnabled: false,
    mfaSecret: '482916',
    lastLogin: '2025-06-03T14:20:00Z',
    status: 'active',
    permissions: ['nurseops:read', 'nurseops:write', 'analytics:read', 'reports:read'],
  },
  {
    id: 'usr-008',
    name: 'Brian Nakamura',
    email: 'brian@hyphen.com',
    password: 'Demo@1234',
    role: 'Claims Analyst',
    avatar: 'BN',
    department: 'Revenue Cycle Management',
    phone: '+1 (512) 904-2208',
    mfaEnabled: false,
    mfaSecret: '482916',
    lastLogin: '2025-06-04T10:10:00Z',
    status: 'active',
    permissions: ['claimpilot:read', 'claimpilot:write', 'reports:read'],
  },
  {
    id: 'usr-009',
    name: 'Lydia Okonkwo',
    email: 'lydia@hyphen.com',
    password: 'Demo@1234',
    role: 'Medical Coder',
    avatar: 'LO',
    department: 'Billing & Coding',
    phone: '+1 (512) 904-2209',
    mfaEnabled: false,
    mfaSecret: '482916',
    lastLogin: '2025-06-04T08:00:00Z',
    status: 'active',
    permissions: ['claimpilot:read', 'claimpilot:write'],
  },
  {
    id: 'usr-010',
    name: 'Carlos Mendez',
    email: 'carlos@hyphen.com',
    password: 'Demo@1234',
    role: 'Staff Nurse',
    avatar: 'CM',
    department: 'Med-Surg Nursing',
    phone: '+1 (512) 904-2210',
    mfaEnabled: false,
    mfaSecret: '482916',
    lastLogin: '2025-06-04T07:00:00Z',
    status: 'active',
    permissions: ['nurseops:read'],
  },
];

// ─── Mock Hospitals ──────────────────────────────────────────

export const mockHospitals: Hospital[] = [
  {
    id: 'hosp-001',
    name: 'Metro General Medical Center',
    location: 'Austin, TX 78701',
    beds: 748,
    units: ['ICU', 'Med-Surg', 'ER', 'Oncology', 'Pediatrics', 'Labor & Delivery', 'Step-Down', 'Telemetry', 'NICU'],
    departments: ['Cardiology', 'Neurology', 'Orthopedics', 'Oncology', 'Obstetrics', 'Emergency Medicine', 'Radiology', 'Surgery'],
  },
  {
    id: 'hosp-002',
    name: 'Riverside Community Hospital',
    location: 'San Antonio, TX 78205',
    beds: 312,
    units: ['ICU', 'Med-Surg', 'ER', 'Step-Down', 'Telemetry'],
    departments: ['Internal Medicine', 'Emergency Medicine', 'Cardiology', 'Pulmonology', 'Radiology'],
  },
  {
    id: 'hosp-003',
    name: 'Summit Healthcare System',
    location: 'Dallas, TX 75201',
    beds: 580,
    units: ['ICU', 'Med-Surg', 'ER', 'Oncology', 'Step-Down', 'Telemetry', 'NICU', 'Burn Unit'],
    departments: ['Oncology', 'Neurosurgery', 'Cardiology', 'Burns', 'Emergency Medicine', 'Pediatrics', 'Radiology'],
  },
  {
    id: 'hosp-004',
    name: 'Valley Medical Center',
    location: 'Houston, TX 77002',
    beds: 430,
    units: ['ICU', 'Med-Surg', 'ER', 'Pediatrics', 'Labor & Delivery', 'Step-Down'],
    departments: ['Maternal-Fetal Medicine', 'Pediatrics', 'Emergency Medicine', 'Internal Medicine', 'Surgery'],
  },
  {
    id: 'hosp-005',
    name: 'Coastal Regional Hospital',
    location: 'Corpus Christi, TX 78401',
    beds: 215,
    units: ['ICU', 'Med-Surg', 'ER', 'Telemetry'],
    departments: ['Internal Medicine', 'Emergency Medicine', 'Cardiology', 'Radiology', 'Surgery'],
  },
];

// ─── Mock Patients ───────────────────────────────────────────

export const mockPatients: Patient[] = [
  { id: 'pat-001', name: 'Dorothy Hawkins', dob: '1948-03-12', mrn: 'MRN-2024-0001', admissionDate: '2025-05-28', dischargeDate: null, primaryDiagnosis: 'Community-Acquired Pneumonia', icdCodes: ['J18.9', 'J96.00', 'R05.9'], cptCodes: ['99223', '71046', '94640'], status: 'admitted', insurerId: 'pay-006', claimStatus: 'in_review', roomNumber: '4-A12', attendingPhysician: 'Dr. Rachel Kim' },
  { id: 'pat-002', name: 'Gerald Thompson', dob: '1955-07-04', mrn: 'MRN-2024-0002', admissionDate: '2025-05-30', dischargeDate: null, primaryDiagnosis: 'Acute Myocardial Infarction', icdCodes: ['I21.9', 'I25.10', 'Z82.49'], cptCodes: ['99291', '93010', '92928'], status: 'icu', insurerId: 'pay-001', claimStatus: 'pending', roomNumber: 'ICU-02', attendingPhysician: 'Dr. Paul Nguyen' },
  { id: 'pat-003', name: 'Maria Gonzalez', dob: '1972-11-19', mrn: 'MRN-2024-0003', admissionDate: '2025-04-15', dischargeDate: '2025-04-22', primaryDiagnosis: 'Type 2 Diabetes with Complications', icdCodes: ['E11.9', 'E11.65', 'E11.40'], cptCodes: ['99232', '83036', '99213'], status: 'discharged', insurerId: 'pay-002', claimStatus: 'paid', roomNumber: '2-B04', attendingPhysician: 'Dr. Susan Lee' },
  { id: 'pat-004', name: 'Robert Fitzgerald', dob: '1963-09-28', mrn: 'MRN-2024-0004', admissionDate: '2025-05-20', dischargeDate: '2025-05-27', primaryDiagnosis: 'Hip Fracture', icdCodes: ['S72.001A', 'M81.0', 'Z96.641'], cptCodes: ['27236', '99232', '72197'], status: 'discharged', insurerId: 'pay-006', claimStatus: 'approved', roomNumber: '3-C08', attendingPhysician: 'Dr. James Park' },
  { id: 'pat-005', name: 'Evelyn Chambers', dob: '1985-02-14', mrn: 'MRN-2024-0005', admissionDate: '2025-06-01', dischargeDate: null, primaryDiagnosis: 'Sepsis', icdCodes: ['A41.9', 'R65.20', 'N39.0'], cptCodes: ['99291', '87040', '36556'], status: 'icu', insurerId: 'pay-003', claimStatus: 'pending', roomNumber: 'ICU-07', attendingPhysician: 'Dr. Rachel Kim' },
  { id: 'pat-006', name: 'Harold Preston', dob: '1950-06-30', mrn: 'MRN-2024-0006', admissionDate: '2025-05-10', dischargeDate: '2025-05-18', primaryDiagnosis: 'Congestive Heart Failure', icdCodes: ['I50.9', 'I10', 'E11.9'], cptCodes: ['99232', '93306', '71046'], status: 'discharged', insurerId: 'pay-006', claimStatus: 'denied', roomNumber: '5-D01', attendingPhysician: 'Dr. Paul Nguyen' },
  { id: 'pat-007', name: 'Linda Vasquez', dob: '1991-12-05', mrn: 'MRN-2024-0007', admissionDate: '2025-06-02', dischargeDate: null, primaryDiagnosis: 'Preterm Labor', icdCodes: ['O60.00', 'O09.522', 'Z34.32'], cptCodes: ['59025', '76815', '99232'], status: 'observation', insurerId: 'pay-004', claimStatus: 'pending', roomNumber: 'L&D-03', attendingPhysician: 'Dr. Monica Ramirez' },
  { id: 'pat-008', name: 'Carl Stevenson', dob: '1967-04-22', mrn: 'MRN-2024-0008', admissionDate: '2025-05-25', dischargeDate: '2025-06-01', primaryDiagnosis: 'Stroke – Ischemic', icdCodes: ['I63.9', 'I10', 'F41.9'], cptCodes: ['99223', '70553', '93000'], status: 'discharged', insurerId: 'pay-001', claimStatus: 'appealed', roomNumber: '6-A05', attendingPhysician: 'Dr. Wei Zhang' },
  { id: 'pat-009', name: 'Patricia Hoffman', dob: '1978-08-08', mrn: 'MRN-2024-0009', admissionDate: '2025-05-15', dischargeDate: '2025-05-20', primaryDiagnosis: 'Acute Appendicitis', icdCodes: ['K35.80', 'K37', 'Z87.39'], cptCodes: ['44950', '99232', '74177'], status: 'discharged', insurerId: 'pay-002', claimStatus: 'paid', roomNumber: '1-B11', attendingPhysician: 'Dr. James Park' },
  { id: 'pat-010', name: 'Arthur Coleman', dob: '1942-01-17', mrn: 'MRN-2024-0010', admissionDate: '2025-06-03', dischargeDate: null, primaryDiagnosis: 'COPD Exacerbation', icdCodes: ['J44.1', 'J44.0', 'R09.02'], cptCodes: ['99223', '94660', '94640'], status: 'admitted', insurerId: 'pay-006', claimStatus: 'pending', roomNumber: '4-C03', attendingPhysician: 'Dr. Susan Lee' },
  { id: 'pat-011', name: 'Frances Rivera', dob: '1960-05-25', mrn: 'MRN-2024-0011', admissionDate: '2025-04-01', dischargeDate: '2025-04-07', primaryDiagnosis: 'Urinary Tract Infection', icdCodes: ['N39.0', 'N18.3', 'E11.9'], cptCodes: ['99232', '87088', '81003'], status: 'discharged', insurerId: 'pay-005', claimStatus: 'paid', roomNumber: '2-A07', attendingPhysician: 'Dr. Rachel Kim' },
  { id: 'pat-012', name: 'Thomas Brennan', dob: '1975-10-10', mrn: 'MRN-2024-0012', admissionDate: '2025-05-05', dischargeDate: '2025-05-09', primaryDiagnosis: 'Acute Kidney Injury', icdCodes: ['N17.9', 'I10', 'E87.6'], cptCodes: ['99232', '82565', '36415'], status: 'discharged', insurerId: 'pay-003', claimStatus: 'approved', roomNumber: '3-B02', attendingPhysician: 'Dr. Wei Zhang' },
  { id: 'pat-013', name: 'Gloria Nguyen', dob: '1988-03-31', mrn: 'MRN-2024-0013', admissionDate: '2025-06-04', dischargeDate: null, primaryDiagnosis: 'Asthma Exacerbation', icdCodes: ['J45.51', 'J45.901', 'R06.2'], cptCodes: ['99223', '94640', '94664'], status: 'admitted', insurerId: 'pay-007', claimStatus: 'pending', roomNumber: '4-D08', attendingPhysician: 'Dr. Susan Lee' },
  { id: 'pat-014', name: 'Charles Fletcher', dob: '1953-12-01', mrn: 'MRN-2024-0014', admissionDate: '2025-03-12', dischargeDate: '2025-03-19', primaryDiagnosis: 'Lung Cancer – Stage III', icdCodes: ['C34.10', 'Z85.118', 'Z87.891'], cptCodes: ['99232', '71550', '96372'], status: 'discharged', insurerId: 'pay-001', claimStatus: 'paid', roomNumber: '7-A01', attendingPhysician: 'Dr. Paul Nguyen' },
  { id: 'pat-015', name: 'Irene Matthews', dob: '1969-07-16', mrn: 'MRN-2024-0015', admissionDate: '2025-06-01', dischargeDate: null, primaryDiagnosis: 'Hypertensive Crisis', icdCodes: ['I16.9', 'I10', 'N18.2'], cptCodes: ['99223', '93000', '80053'], status: 'observation', insurerId: 'pay-006', claimStatus: 'in_review', roomNumber: '5-A04', attendingPhysician: 'Dr. Rachel Kim' },
  { id: 'pat-016', name: 'George Patterson', dob: '1944-09-09', mrn: 'MRN-2024-0016', admissionDate: '2025-05-18', dischargeDate: '2025-05-24', primaryDiagnosis: 'Deep Vein Thrombosis', icdCodes: ['I82.401', 'I82.4Y1', 'Z79.01'], cptCodes: ['99232', '93971', '85730'], status: 'discharged', insurerId: 'pay-002', claimStatus: 'paid', roomNumber: '3-D11', attendingPhysician: 'Dr. James Park' },
  { id: 'pat-017', name: 'Rebecca Crawford', dob: '1995-01-23', mrn: 'MRN-2024-0017', admissionDate: '2025-06-03', dischargeDate: null, primaryDiagnosis: 'Acute Pancreatitis', icdCodes: ['K85.10', 'K85.90', 'E11.9'], cptCodes: ['99223', '74177', '82150'], status: 'admitted', insurerId: 'pay-004', claimStatus: 'pending', roomNumber: '2-C06', attendingPhysician: 'Dr. Monica Ramirez' },
  { id: 'pat-018', name: 'William Simmons', dob: '1958-04-14', mrn: 'MRN-2024-0018', admissionDate: '2025-04-20', dischargeDate: '2025-04-28', primaryDiagnosis: 'Atrial Fibrillation', icdCodes: ['I48.91', 'I25.10', 'I10'], cptCodes: ['99232', '93306', '93000'], status: 'discharged', insurerId: 'pay-001', claimStatus: 'appealed', roomNumber: '6-B03', attendingPhysician: 'Dr. Paul Nguyen' },
  { id: 'pat-019', name: 'Helen Foster', dob: '1981-08-27', mrn: 'MRN-2024-0019', admissionDate: '2025-05-14', dischargeDate: '2025-05-17', primaryDiagnosis: 'Gastroenteritis', icdCodes: ['K59.1', 'K52.9', 'E86.0'], cptCodes: ['99232', '78290', '81003'], status: 'discharged', insurerId: 'pay-005', claimStatus: 'paid', roomNumber: '1-A09', attendingPhysician: 'Dr. Wei Zhang' },
  { id: 'pat-020', name: 'Douglas Reed', dob: '1970-03-03', mrn: 'MRN-2024-0020', admissionDate: '2025-05-29', dischargeDate: null, primaryDiagnosis: 'Diabetic Ketoacidosis', icdCodes: ['E13.10', 'E11.65', 'E87.2'], cptCodes: ['99223', '83036', '80048'], status: 'admitted', insurerId: 'pay-003', claimStatus: 'in_review', roomNumber: '4-B07', attendingPhysician: 'Dr. Susan Lee' },
  { id: 'pat-021', name: 'Shirley Banks', dob: '1949-11-20', mrn: 'MRN-2024-0021', admissionDate: '2025-04-08', dischargeDate: '2025-04-15', primaryDiagnosis: 'Hip Replacement Surgery', icdCodes: ['Z96.641', 'M16.11', 'Z87.39'], cptCodes: ['27130', '99232', '72197'], status: 'discharged', insurerId: 'pay-006', claimStatus: 'paid', roomNumber: '3-A10', attendingPhysician: 'Dr. James Park' },
  { id: 'pat-022', name: 'Raymond Bell', dob: '1987-06-12', mrn: 'MRN-2024-0022', admissionDate: '2025-06-02', dischargeDate: null, primaryDiagnosis: 'Cellulitis Right Leg', icdCodes: ['L03.115', 'L03.125', 'E11.9'], cptCodes: ['99223', '87205', '36415'], status: 'admitted', insurerId: 'pay-004', claimStatus: 'pending', roomNumber: '2-D02', attendingPhysician: 'Dr. Rachel Kim' },
  { id: 'pat-023', name: 'Norma Tucker', dob: '1965-02-07', mrn: 'MRN-2024-0023', admissionDate: '2025-05-08', dischargeDate: '2025-05-12', primaryDiagnosis: 'Anemia – Iron Deficiency', icdCodes: ['D50.9', 'K92.1', 'Z87.39'], cptCodes: ['99232', '85025', '96365'], status: 'discharged', insurerId: 'pay-002', claimStatus: 'paid', roomNumber: '1-C05', attendingPhysician: 'Dr. Wei Zhang' },
  { id: 'pat-024', name: 'Martin Quinn', dob: '1940-09-14', mrn: 'MRN-2024-0024', admissionDate: '2025-06-01', dischargeDate: null, primaryDiagnosis: 'Pulmonary Embolism', icdCodes: ['I26.99', 'I82.401', 'R09.02'], cptCodes: ['99291', '71275', '93306'], status: 'icu', insurerId: 'pay-006', claimStatus: 'pending', roomNumber: 'ICU-04', attendingPhysician: 'Dr. Paul Nguyen' },
  { id: 'pat-025', name: 'Agnes Reynolds', dob: '1955-12-30', mrn: 'MRN-2024-0025', admissionDate: '2025-04-22', dischargeDate: '2025-04-29', primaryDiagnosis: 'Colon Cancer – Post Resection', icdCodes: ['C18.9', 'Z85.038', 'K63.5'], cptCodes: ['44150', '99232', '88305'], status: 'discharged', insurerId: 'pay-001', claimStatus: 'paid', roomNumber: '7-B02', attendingPhysician: 'Dr. Rachel Kim' },
  { id: 'pat-026', name: 'Eugene Dixon', dob: '1978-05-19', mrn: 'MRN-2024-0026', admissionDate: '2025-05-16', dischargeDate: '2025-05-21', primaryDiagnosis: 'Hypertension – Uncontrolled', icdCodes: ['I10', 'I50.9', 'E11.9'], cptCodes: ['99232', '93000', '80053'], status: 'discharged', insurerId: 'pay-003', claimStatus: 'approved', roomNumber: '5-B06', attendingPhysician: 'Dr. Susan Lee' },
  { id: 'pat-027', name: 'Bonnie Harper', dob: '1992-10-01', mrn: 'MRN-2024-0027', admissionDate: '2025-06-04', dischargeDate: null, primaryDiagnosis: 'Pregnancy – 38 Weeks', icdCodes: ['Z34.38', 'O09.522', 'Z23'], cptCodes: ['59400', '76815', '99232'], status: 'observation', insurerId: 'pay-004', claimStatus: 'pending', roomNumber: 'L&D-01', attendingPhysician: 'Dr. Monica Ramirez' },
  { id: 'pat-028', name: 'Dennis Walsh', dob: '1962-07-07', mrn: 'MRN-2024-0028', admissionDate: '2025-05-03', dischargeDate: '2025-05-08', primaryDiagnosis: 'Spinal Stenosis – Post Decompression', icdCodes: ['M48.06', 'M54.5', 'Z96.641'], cptCodes: ['63047', '99232', '72148'], status: 'discharged', insurerId: 'pay-001', claimStatus: 'denied', roomNumber: '6-C09', attendingPhysician: 'Dr. Wei Zhang' },
  { id: 'pat-029', name: 'Lillian Warren', dob: '1983-01-25', mrn: 'MRN-2024-0029', admissionDate: '2025-05-22', dischargeDate: '2025-05-26', primaryDiagnosis: 'Alcohol Withdrawal', icdCodes: ['F10.239', 'F10.10', 'G40.909'], cptCodes: ['99232', '80307', '36415'], status: 'discharged', insurerId: 'pay-008', claimStatus: 'paid', roomNumber: '1-D12', attendingPhysician: 'Dr. James Park' },
  { id: 'pat-030', name: 'Victor Mason', dob: '1957-03-08', mrn: 'MRN-2024-0030', admissionDate: '2025-06-02', dischargeDate: null, primaryDiagnosis: 'Liver Cirrhosis', icdCodes: ['K74.60', 'K70.30', 'K72.90'], cptCodes: ['99223', '80076', '91200'], status: 'admitted', insurerId: 'pay-006', claimStatus: 'in_review', roomNumber: '2-E01', attendingPhysician: 'Dr. Paul Nguyen' },
  { id: 'pat-031', name: 'Joanne Crawford', dob: '1976-09-17', mrn: 'MRN-2024-0031', admissionDate: '2025-04-30', dischargeDate: '2025-05-04', primaryDiagnosis: 'Post-Op Knee Replacement', icdCodes: ['Z96.651', 'M17.11', 'T84.042A'], cptCodes: ['27447', '99232', '73721'], status: 'discharged', insurerId: 'pay-002', claimStatus: 'paid', roomNumber: '3-C03', attendingPhysician: 'Dr. James Park' },
  { id: 'pat-032', name: 'Stanley Peters', dob: '1947-06-21', mrn: 'MRN-2024-0032', admissionDate: '2025-05-27', dischargeDate: null, primaryDiagnosis: 'Acute Respiratory Failure', icdCodes: ['J96.01', 'J18.9', 'J44.1'], cptCodes: ['99291', '94660', '71046'], status: 'icu', insurerId: 'pay-006', claimStatus: 'pending', roomNumber: 'ICU-09', attendingPhysician: 'Dr. Rachel Kim' },
  { id: 'pat-033', name: 'Mildred Price', dob: '1990-04-04', mrn: 'MRN-2024-0033', admissionDate: '2025-05-06', dischargeDate: '2025-05-10', primaryDiagnosis: 'Pyelonephritis', icdCodes: ['N10', 'N39.0', 'B96.20'], cptCodes: ['99232', '87088', '81015'], status: 'discharged', insurerId: 'pay-005', claimStatus: 'paid', roomNumber: '1-B03', attendingPhysician: 'Dr. Susan Lee' },
  { id: 'pat-034', name: 'Bernard Ellis', dob: '1961-11-11', mrn: 'MRN-2024-0034', admissionDate: '2025-06-03', dischargeDate: null, primaryDiagnosis: 'Endocarditis', icdCodes: ['I33.0', 'B37.6', 'I38'], cptCodes: ['99291', '93306', '87070'], status: 'icu', insurerId: 'pay-001', claimStatus: 'pending', roomNumber: 'ICU-11', attendingPhysician: 'Dr. Paul Nguyen' },
  { id: 'pat-035', name: 'Alma Washington', dob: '1973-07-28', mrn: 'MRN-2024-0035', admissionDate: '2025-04-14', dischargeDate: '2025-04-20', primaryDiagnosis: 'Breast Cancer – Lumpectomy', icdCodes: ['C50.912', 'Z85.3', 'Z23'], cptCodes: ['19301', '99232', '88305'], status: 'discharged', insurerId: 'pay-003', claimStatus: 'paid', roomNumber: '7-C04', attendingPhysician: 'Dr. Monica Ramirez' },
  { id: 'pat-036', name: 'Calvin Jenkins', dob: '1980-12-15', mrn: 'MRN-2024-0036', admissionDate: '2025-05-31', dischargeDate: null, primaryDiagnosis: 'Hyponatremia', icdCodes: ['E87.1', 'I10', 'N18.3'], cptCodes: ['99232', '80051', '36415'], status: 'admitted', insurerId: 'pay-004', claimStatus: 'pending', roomNumber: '2-A10', attendingPhysician: 'Dr. Wei Zhang' },
  { id: 'pat-037', name: 'Pauline Hayes', dob: '1945-08-03', mrn: 'MRN-2024-0037', admissionDate: '2025-05-01', dischargeDate: '2025-05-09', primaryDiagnosis: 'Dementia with Behavioral Disturbance', icdCodes: ['F02.81', 'G30.9', 'R45.1'], cptCodes: ['99232', '96132', '90833'], status: 'discharged', insurerId: 'pay-006', claimStatus: 'denied', roomNumber: '6-D07', attendingPhysician: 'Dr. Rachel Kim' },
  { id: 'pat-038', name: 'Ralph Simmons', dob: '1966-02-20', mrn: 'MRN-2024-0038', admissionDate: '2025-06-04', dischargeDate: null, primaryDiagnosis: 'Bowel Obstruction', icdCodes: ['K56.609', 'K57.30', 'K56.50'], cptCodes: ['99223', '74177', '44005'], status: 'admitted', insurerId: 'pay-001', claimStatus: 'pending', roomNumber: '2-C12', attendingPhysician: 'Dr. James Park' },
  { id: 'pat-039', name: 'Elaine Curtis', dob: '1989-05-05', mrn: 'MRN-2024-0039', admissionDate: '2025-05-19', dischargeDate: '2025-05-23', primaryDiagnosis: 'Migraine – Intractable', icdCodes: ['G43.319', 'G43.309', 'R51'], cptCodes: ['99232', '70553', '64490'], status: 'discharged', insurerId: 'pay-002', claimStatus: 'paid', roomNumber: '1-D06', attendingPhysician: 'Dr. Wei Zhang' },
  { id: 'pat-040', name: 'Howard Mitchell', dob: '1952-10-22', mrn: 'MRN-2024-0040', admissionDate: '2025-06-02', dischargeDate: null, primaryDiagnosis: 'Chronic Kidney Disease Stage 4', icdCodes: ['N18.4', 'I10', 'E11.65'], cptCodes: ['99232', '82565', '36415'], status: 'admitted', insurerId: 'pay-006', claimStatus: 'in_review', roomNumber: '5-C01', attendingPhysician: 'Dr. Susan Lee' },
  { id: 'pat-041', name: 'Thelma Barnes', dob: '1958-06-16', mrn: 'MRN-2024-0041', admissionDate: '2025-04-03', dischargeDate: '2025-04-11', primaryDiagnosis: 'Diverticulitis', icdCodes: ['K57.32', 'K57.30', 'K57.20'], cptCodes: ['99232', '74177', '87070'], status: 'discharged', insurerId: 'pay-005', claimStatus: 'paid', roomNumber: '2-B08', attendingPhysician: 'Dr. Monica Ramirez' },
  { id: 'pat-042', name: 'Clarence Brooks', dob: '1944-12-25', mrn: 'MRN-2024-0042', admissionDate: '2025-05-26', dischargeDate: null, primaryDiagnosis: 'Coronary Artery Disease', icdCodes: ['I25.10', 'I10', 'Z82.49'], cptCodes: ['99232', '93306', '92928'], status: 'admitted', insurerId: 'pay-001', claimStatus: 'approved', roomNumber: '6-A09', attendingPhysician: 'Dr. Paul Nguyen' },
{ id: 'pat-043', name: 'Florence Powell', dob: '1971-03-19', mrn: 'MRN-2024-0043', admissionDate: '2025-05-12', dischargeDate: '2025-05-17', primaryDiagnosis: 'Thyroid Storm', icdCodes: ['E05.91', 'E05.01', 'R73.09'], cptCodes: ['99291', '84443', '36415'], status: 'discharged', insurerId: 'pay-003', claimStatus: 'paid', roomNumber: 'ICU-06', attendingPhysician: 'Dr. Rachel Kim' },
  { id: 'pat-044', name: 'Julius Evans', dob: '1986-08-08', mrn: 'MRN-2024-0044', admissionDate: '2025-06-01', dischargeDate: null, primaryDiagnosis: 'Rhabdomyolysis', icdCodes: ['T79.6XXA', 'M62.9', 'N17.0'], cptCodes: ['99223', '82270', '36415'], status: 'admitted', insurerId: 'pay-004', claimStatus: 'pending', roomNumber: '3-E05', attendingPhysician: 'Dr. Wei Zhang' },
  { id: 'pat-045', name: 'Edna Griffin', dob: '1963-11-02', mrn: 'MRN-2024-0045', admissionDate: '2025-04-25', dischargeDate: '2025-05-02', primaryDiagnosis: 'Vertebral Fracture – Compression', icdCodes: ['M80.08XA', 'M81.0', 'S32.009A'], cptCodes: ['22510', '99232', '72148'], status: 'discharged', insurerId: 'pay-006', claimStatus: 'paid', roomNumber: '3-B07', attendingPhysician: 'Dr. James Park' },
  { id: 'pat-046', name: 'Wesley Carter', dob: '1979-07-30', mrn: 'MRN-2024-0046', admissionDate: '2025-05-30', dischargeDate: null, primaryDiagnosis: 'Pancreatitis – Chronic', icdCodes: ['K86.1', 'K86.0', 'K85.90'], cptCodes: ['99232', '74177', '82150'], status: 'admitted', insurerId: 'pay-002', claimStatus: 'in_review', roomNumber: '2-D04', attendingPhysician: 'Dr. Monica Ramirez' },
  { id: 'pat-047', name: 'Naomi Owens', dob: '1997-04-11', mrn: 'MRN-2024-0047', admissionDate: '2025-06-03', dischargeDate: null, primaryDiagnosis: 'Appendicitis – Perforated', icdCodes: ['K35.2', 'K35.20', 'K37'], cptCodes: ['44960', '99291', '74177'], status: 'icu', insurerId: 'pay-005', claimStatus: 'pending', roomNumber: 'ICU-13', attendingPhysician: 'Dr. Rachel Kim' },
  { id: 'pat-048', name: 'Franklin Ross', dob: '1954-01-06', mrn: 'MRN-2024-0048', admissionDate: '2025-05-04', dischargeDate: '2025-05-11', primaryDiagnosis: 'Post-Operative Ileus', icdCodes: ['K56.7', 'Z96.641', 'K91.89'], cptCodes: ['99232', '74177', '36415'], status: 'discharged', insurerId: 'pay-001', claimStatus: 'denied', roomNumber: '1-A11', attendingPhysician: 'Dr. James Park' },
  { id: 'pat-049', name: 'Vivian Foster', dob: '1982-09-24', mrn: 'MRN-2024-0049', admissionDate: '2025-06-04', dischargeDate: null, primaryDiagnosis: 'Lupus Nephritis Flare', icdCodes: ['M32.14', 'N04.9', 'M32.9'], cptCodes: ['99223', '82565', '86235'], status: 'admitted', insurerId: 'pay-003', claimStatus: 'pending', roomNumber: '4-E03', attendingPhysician: 'Dr. Susan Lee' },
  { id: 'pat-050', name: 'Leroy Henderson', dob: '1968-05-13', mrn: 'MRN-2024-0050', admissionDate: '2025-05-21', dischargeDate: '2025-05-28', primaryDiagnosis: 'Pneumothorax', icdCodes: ['J93.11', 'J93.9', 'S21.309A'], cptCodes: ['32551', '99232', '71046'], status: 'discharged', insurerId: 'pay-004', claimStatus: 'paid', roomNumber: '5-D12', attendingPhysician: 'Dr. Paul Nguyen' },
];

// Helper to calculate age
export const calculateAge = (dobString: string): number => {
  const birthday = new Date(dobString);
  const ageDifMs = Date.now() - birthday.getTime();
  const ageDate = new Date(ageDifMs);
  return Math.abs(ageDate.getUTCFullYear() - 1970);
};

// Programmatically generate 1000+ interconnected patients with all detailed tabs attributes
export const generateExtendedPatients = (): Patient[] => {
  const insurersMap: Record<string, string> = {
    'pay-001': 'UnitedHealthcare',
    'pay-002': 'Aetna',
    'pay-003': 'Blue Cross Blue Shield',
    'pay-004': 'Cigna',
    'pay-005': 'Humana',
    'pay-006': 'Medicare',
    'pay-007': 'Medicaid',
    'pay-008': 'WellPoint / Anthem',
  };

  const revenueStatuses = [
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

  const firstNames = ['John', 'Jane', 'Robert', 'Mary', 'William', 'Patricia', 'David', 'Jennifer', 'Richard', 'Elizabeth', 'Joseph', 'Linda', 'Thomas', 'Barbara', 'Charles', 'Susan', 'Christopher', 'Margaret', 'Daniel', 'Dorothy', 'Matthew', 'Lisa', 'Anthony', 'Nancy', 'Mark', 'Karen', 'Donald', 'Betty', 'Steven', 'Helen', 'Paul', 'Sandra', 'Andrew', 'Donna', 'Kenneth', 'Carol', 'Joshua', 'Ruth', 'Kevin', 'Sharon', 'Brian', 'Michelle', 'George', 'Laura', 'Edward', 'Sarah', 'Ronald', 'Kimberly', 'Timothy', 'Deborah'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts'];
  
  const careTeamPhysicians = ['Dr. Rachel Kim', 'Dr. Paul Nguyen', 'Dr. Susan Lee', 'Dr. James Park', 'Dr. Wei Zhang', 'Dr. Monica Ramirez', 'Dr. Sarah Patel', 'Dr. Alan Vance'];
  const careTeamNurses = ['Nurse Sarah Jenkins', 'Nurse David Miller', 'Nurse Amy Chen', 'Nurse Emily Watson', 'Nurse Carlos Mendez', 'Nurse Jessica Taylor'];

  const diagnoses = [
    { dx: 'Community-Acquired Pneumonia', icd: ['J18.9', 'J96.00', 'R05.9'], cpt: ['99223', '71046', '94640'], dept: 'Pulmonology' },
    { dx: 'Acute Myocardial Infarction', icd: ['I21.9', 'I25.10', 'Z82.49'], cpt: ['99291', '93010', '92928'], dept: 'Cardiology' },
    { dx: 'Type 2 Diabetes with Complications', icd: ['E11.9', 'E11.65', 'E11.40'], cpt: ['99232', '83036', '99213'], dept: 'Endocrinology' },
    { dx: 'Hip Fracture', icd: ['S72.001A', 'M81.0', 'Z96.641'], cpt: ['27236', '99232', '72197'], dept: 'Orthopedics' },
    { dx: 'Sepsis', icd: ['A41.9', 'R65.20', 'N39.0'], cpt: ['99291', '87040', '36556'], dept: 'Critical Care' },
    { dx: 'Urinary Tract Infection', icd: ['N39.0', 'N18.3', 'E11.9'], cpt: ['99232', '87088', '81003'], dept: 'Urology' },
    { dx: 'Chronic Obstructive Pulmonary Disease', icd: ['J44.1', 'J44.0', 'R09.02'], cpt: ['99223', '94660', '94640'], dept: 'Pulmonology' },
    { dx: 'Knee Osteoarthritis', icd: ['M17.11', 'T84.042A'], cpt: ['27447', '99232', '73721'], dept: 'Orthopedics' }
  ];

  // Base list mapped and updated
  const list: Patient[] = mockPatients.map((p, idx) => {
    const age = calculateAge(p.dob);
    const gender = idx % 2 === 0 ? 'Female' : 'Male';
    const insProvider = insurersMap[p.insurerId] || 'Commercial Payer';
    const outstanding = p.claimStatus === 'paid' ? 0 : Math.floor(Math.random() * 4500) + 100;
    const revIndex = p.claimStatus === 'paid' ? 8 : p.claimStatus === 'denied' ? 6 : p.claimStatus === 'approved' ? 7 : Math.floor(Math.random() * 5) + 1;
    const risk = outstanding > 2000 ? 'High' : outstanding > 500 ? 'Medium' : 'Low';
    
    return {
      ...p,
      age,
      gender,
      insuranceProvider: insProvider,
      outstandingBalance: outstanding,
      revenueStatus: revenueStatuses[revIndex],
      riskScore: risk,
      careTeam: [p.attendingPhysician, careTeamNurses[idx % careTeamNurses.length]],
      phone: `+1 (512) 555-01${idx < 10 ? '0' + idx : idx}`,
      email: `${p.name.toLowerCase().replace(' ', '.')}@hyphen.com`,
      emergencyContact: {
        name: `${p.name.split(' ')[0]} Emergency Contact`,
        relation: idx % 3 === 0 ? 'Spouse' : idx % 3 === 1 ? 'Parent' : 'Sibling',
        phone: `+1 (512) 555-99${idx < 10 ? '0' + idx : idx}`
      },
      problemList: [p.primaryDiagnosis, 'Essential Hypertension'],
      allergies: idx % 3 === 0 ? ['Penicillin'] : idx % 3 === 1 ? ['Sulfa Drugs'] : ['NKDA'],
      chronicConditions: idx % 2 === 0 ? ['Hypertension', 'Hyperlipidemia'] : ['GERD'],
      familyHistory: ['Father: Coronary Artery Disease', 'Mother: Hypertension'],
      history: ['Appendectomy (2018)', 'Knee Arthroscopy (2021)']
    };
  });

  // Generate 1000 more
  for (let i = 51; i <= 1050; i++) {
    const fn = firstNames[Math.floor(Math.random() * firstNames.length)];
    const ln = lastNames[Math.floor(Math.random() * lastNames.length)];
    const name = `${fn} ${ln}`;
    const age = Math.floor(Math.random() * 60) + 20;
    const gender = Math.random() > 0.5 ? 'Male' : 'Female';
    const dob = `${2026 - age}-0${Math.floor(Math.random() * 9) + 1}-${Math.floor(Math.random() * 20) + 10}`;
    const mrn = `MRN-2024-${1000 + i}`;
    
    // Diagnosis selection
    const dxObj = diagnoses[i % diagnoses.length];
    
    // Status and dates
    const status = i % 4 === 0 ? 'admitted' : i % 4 === 1 ? 'icu' : i % 4 === 2 ? 'observation' : 'discharged';
    const admitMonth = Math.floor(Math.random() * 5) + 1; // Jan - May
    const admitDay = Math.floor(Math.random() * 20) + 1;
    const admissionDate = `2025-0${admitMonth}-${admitDay < 10 ? '0' + admitDay : admitDay}`;
    const stay = Math.floor(Math.random() * 8) + 2;
    const dischargeDate = status === 'discharged' ? `2025-0${admitMonth}-${(admitDay + stay) < 10 ? '0' + (admitDay + stay) : (admitDay + stay)}` : null;
    
    const insurerId = `pay-00${(i % 8) + 1}`;
    const insProvider = insurersMap[insurerId] || 'Commercial Payer';
    
    const claimStatuses = ['paid', 'approved', 'denied', 'appealed', 'pending', 'in_review'];
    const claimStatus = status === 'discharged' ? claimStatuses[i % claimStatuses.length] : 'pending';
    
    const outstanding = claimStatus === 'paid' ? 0 : Math.floor(Math.random() * 8000) + 500;
    const revIndex = claimStatus === 'paid' ? 8 : claimStatus === 'denied' ? 6 : claimStatus === 'approved' ? 7 : Math.floor(Math.random() * 5) + 1;
    const risk = outstanding > 3500 ? 'High' : outstanding > 1000 ? 'Medium' : 'Low';
    
    const attending = careTeamPhysicians[i % careTeamPhysicians.length];
    const nurse = careTeamNurses[i % careTeamNurses.length];

    list.push({
      id: `pat-${i}`,
      name,
      dob,
      age,
      gender,
      mrn,
      admissionDate,
      dischargeDate,
      primaryDiagnosis: dxObj.dx,
      icdCodes: dxObj.icd,
      cptCodes: dxObj.cpt,
      status,
      insurerId,
      insuranceProvider: insProvider,
      claimStatus,
      roomNumber: `${Math.floor(Math.random() * 6) + 1}-B${10 + (i % 30)}`,
      attendingPhysician: attending,
      outstandingBalance: outstanding,
      revenueStatus: revenueStatuses[revIndex],
      riskScore: risk,
      careTeam: [attending, nurse],
      phone: `+1 (512) 555-${2000 + i}`,
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}@hyphen.com`,
      emergencyContact: {
        name: `${fn} Senior`,
        relation: i % 2 === 0 ? 'Parent' : 'Spouse',
        phone: `+1 (512) 555-${9000 + i}`
      },
      problemList: [dxObj.dx, 'Chronic Kidney Disease Stage 1'],
      allergies: i % 4 === 0 ? ['Sulfa Drugs'] : ['NKDA'],
      chronicConditions: ['Diabetes', 'Hypertension'],
      familyHistory: ['Mother: Type 2 Diabetes', 'Father: Stroke'],
      history: ['None reported']
    });
  }

  return list;
};

export const extendedPatients = generateExtendedPatients();

export const mockPayers: Payer[] = [
  { id: 'pay-001', name: 'UnitedHealthcare', type: 'Commercial', contractRate: 0.78, avgPaymentDays: 22, denialRate: 0.12, appealSuccessRate: 0.64, totalPaid: 4820000, totalBilled: 6200000, claimsCount: 418 },
  { id: 'pay-002', name: 'Aetna', type: 'Commercial', contractRate: 0.75, avgPaymentDays: 25, denialRate: 0.15, appealSuccessRate: 0.58, totalPaid: 3150000, totalBilled: 4200000, claimsCount: 302 },
  { id: 'pay-003', name: 'Blue Cross Blue Shield', type: 'Commercial', contractRate: 0.82, avgPaymentDays: 18, denialRate: 0.09, appealSuccessRate: 0.71, totalPaid: 5640000, totalBilled: 6900000, claimsCount: 524 },
  { id: 'pay-004', name: 'Cigna', type: 'Commercial', contractRate: 0.74, avgPaymentDays: 28, denialRate: 0.17, appealSuccessRate: 0.52, totalPaid: 2100000, totalBilled: 2850000, claimsCount: 214 },
  { id: 'pay-005', name: 'Humana', type: 'Commercial', contractRate: 0.76, avgPaymentDays: 24, denialRate: 0.14, appealSuccessRate: 0.60, totalPaid: 1830000, totalBilled: 2410000, claimsCount: 178 },
  { id: 'pay-006', name: 'Medicare', type: 'Medicare', contractRate: 0.68, avgPaymentDays: 14, denialRate: 0.08, appealSuccessRate: 0.77, totalPaid: 8200000, totalBilled: 12100000, claimsCount: 890 },
  { id: 'pay-007', name: 'Medicaid', type: 'Medicaid', contractRate: 0.55, avgPaymentDays: 32, denialRate: 0.22, appealSuccessRate: 0.44, totalPaid: 2640000, totalBilled: 4800000, claimsCount: 560 },
  { id: 'pay-008', name: 'WellPoint / Anthem', type: 'Commercial', contractRate: 0.73, avgPaymentDays: 27, denialRate: 0.16, appealSuccessRate: 0.55, totalPaid: 1420000, totalBilled: 1950000, claimsCount: 141 },
  { id: 'pay-009', name: 'CVS / Aetna Caremark', type: 'Commercial', contractRate: 0.71, avgPaymentDays: 30, denialRate: 0.18, appealSuccessRate: 0.49, totalPaid: 980000, totalBilled: 1380000, claimsCount: 98 },
  { id: 'pay-010', name: 'Self-Pay', type: 'Self-Pay', contractRate: 0.30, avgPaymentDays: 90, denialRate: 0.0, appealSuccessRate: 0.0, totalPaid: 420000, totalBilled: 1400000, claimsCount: 75 },
];

// ─── Mock Claims ─────────────────────────────────────────────

export const mockClaims: Claim[] = [
  { id: 'clm-001', patientId: 'pat-001', patientName: 'Dorothy Hawkins', hospitalId: 'hosp-001', payerId: 'pay-006', payerName: 'Medicare', claimDate: '2025-05-30', serviceDate: '2025-05-28', amount: 14200, paidAmount: 0, status: 'in_review', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['J18.9', 'J96.00'], cptCodes: ['99223', '71046'], daysInAR: 5, followUpDate: '2025-06-10' },
  { id: 'clm-002', patientId: 'pat-002', patientName: 'Gerald Thompson', hospitalId: 'hosp-001', payerId: 'pay-001', payerName: 'UnitedHealthcare', claimDate: '2025-06-01', serviceDate: '2025-05-30', amount: 38500, paidAmount: 0, status: 'pending', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['I21.9', 'I25.10'], cptCodes: ['99291', '92928'], daysInAR: 3, followUpDate: '2025-06-15' },
  { id: 'clm-003', patientId: 'pat-003', patientName: 'Maria Gonzalez', hospitalId: 'hosp-002', payerId: 'pay-002', payerName: 'Aetna', claimDate: '2025-04-25', serviceDate: '2025-04-15', amount: 8700, paidAmount: 6525, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['E11.9', 'E11.65'], cptCodes: ['99232', '83036'], daysInAR: 10, followUpDate: null },
  { id: 'clm-004', patientId: 'pat-004', patientName: 'Robert Fitzgerald', hospitalId: 'hosp-003', payerId: 'pay-006', payerName: 'Medicare', claimDate: '2025-05-28', serviceDate: '2025-05-20', amount: 32000, paidAmount: 21760, status: 'approved', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['S72.001A', 'M81.0'], cptCodes: ['27236', '99232'], daysInAR: 8, followUpDate: null },
  { id: 'clm-005', patientId: 'pat-005', patientName: 'Evelyn Chambers', hospitalId: 'hosp-001', payerId: 'pay-003', payerName: 'Blue Cross Blue Shield', claimDate: '2025-06-03', serviceDate: '2025-06-01', amount: 45800, paidAmount: 0, status: 'pending', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['A41.9', 'R65.20'], cptCodes: ['99291', '87040'], daysInAR: 1, followUpDate: '2025-06-20' },
  { id: 'clm-006', patientId: 'pat-006', patientName: 'Harold Preston', hospitalId: 'hosp-001', payerId: 'pay-006', payerName: 'Medicare', claimDate: '2025-05-20', serviceDate: '2025-05-10', amount: 18900, paidAmount: 0, status: 'denied', denialReason: 'Missing required documentation – discharge summary not attached', denialCode: 'CO-16', appealStatus: null, icdCodes: ['I50.9', 'I10'], cptCodes: ['99232', '93306'], daysInAR: 15, followUpDate: '2025-06-05' },
  { id: 'clm-007', patientId: 'pat-007', patientName: 'Linda Vasquez', hospitalId: 'hosp-004', payerId: 'pay-004', payerName: 'Cigna', claimDate: '2025-06-03', serviceDate: '2025-06-02', amount: 7200, paidAmount: 0, status: 'pending', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['O60.00', 'O09.522'], cptCodes: ['59025', '76815'], daysInAR: 2, followUpDate: '2025-06-17' },
  { id: 'clm-008', patientId: 'pat-008', patientName: 'Carl Stevenson', hospitalId: 'hosp-001', payerId: 'pay-001', payerName: 'UnitedHealthcare', claimDate: '2025-06-02', serviceDate: '2025-05-25', amount: 28400, paidAmount: 0, status: 'appealed', denialReason: 'Service not medically necessary per payer guidelines', denialCode: 'CO-50', appealStatus: 'In Progress', icdCodes: ['I63.9', 'I10'], cptCodes: ['99223', '70553'], daysInAR: 10, followUpDate: '2025-06-18' },
  { id: 'clm-009', patientId: 'pat-009', patientName: 'Patricia Hoffman', hospitalId: 'hosp-002', payerId: 'pay-002', payerName: 'Aetna', claimDate: '2025-05-22', serviceDate: '2025-05-15', amount: 22100, paidAmount: 16575, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['K35.80', 'K37'], cptCodes: ['44950', '99232'], daysInAR: 7, followUpDate: null },
  { id: 'clm-010', patientId: 'pat-010', patientName: 'Arthur Coleman', hospitalId: 'hosp-001', payerId: 'pay-006', payerName: 'Medicare', claimDate: '2025-06-04', serviceDate: '2025-06-03', amount: 11400, paidAmount: 0, status: 'pending', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['J44.1', 'J44.0'], cptCodes: ['99223', '94660'], daysInAR: 1, followUpDate: '2025-06-18' },
  { id: 'clm-011', patientId: 'pat-011', patientName: 'Frances Rivera', hospitalId: 'hosp-002', payerId: 'pay-005', payerName: 'Humana', claimDate: '2025-04-09', serviceDate: '2025-04-01', amount: 5600, paidAmount: 4256, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['N39.0', 'N18.3'], cptCodes: ['99232', '87088'], daysInAR: 8, followUpDate: null },
  { id: 'clm-012', patientId: 'pat-012', patientName: 'Thomas Brennan', hospitalId: 'hosp-003', payerId: 'pay-003', payerName: 'Blue Cross Blue Shield', claimDate: '2025-05-10', serviceDate: '2025-05-05', amount: 9400, paidAmount: 7708, status: 'approved', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['N17.9', 'I10'], cptCodes: ['99232', '82565'], daysInAR: 5, followUpDate: null },
  { id: 'clm-013', patientId: 'pat-013', patientName: 'Gloria Nguyen', hospitalId: 'hosp-001', payerId: 'pay-007', payerName: 'Medicaid', claimDate: '2025-06-05', serviceDate: '2025-06-04', amount: 6800, paidAmount: 0, status: 'pending', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['J45.51', 'J45.901'], cptCodes: ['99223', '94640'], daysInAR: 0, followUpDate: '2025-06-19' },
  { id: 'clm-014', patientId: 'pat-014', patientName: 'Charles Fletcher', hospitalId: 'hosp-003', payerId: 'pay-001', payerName: 'UnitedHealthcare', claimDate: '2025-03-20', serviceDate: '2025-03-12', amount: 55000, paidAmount: 42900, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['C34.10', 'Z85.118'], cptCodes: ['99232', '71550', '96372'], daysInAR: 8, followUpDate: null },
  { id: 'clm-015', patientId: 'pat-015', patientName: 'Irene Matthews', hospitalId: 'hosp-001', payerId: 'pay-006', payerName: 'Medicare', claimDate: '2025-06-02', serviceDate: '2025-06-01', amount: 8900, paidAmount: 0, status: 'in_review', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['I16.9', 'I10'], cptCodes: ['99223', '93000'], daysInAR: 3, followUpDate: '2025-06-15' },
  { id: 'clm-016', patientId: 'pat-016', patientName: 'George Patterson', hospitalId: 'hosp-002', payerId: 'pay-002', payerName: 'Aetna', claimDate: '2025-05-26', serviceDate: '2025-05-18', amount: 12300, paidAmount: 9225, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['I82.401', 'Z79.01'], cptCodes: ['99232', '93971'], daysInAR: 8, followUpDate: null },
  { id: 'clm-017', patientId: 'pat-017', patientName: 'Rebecca Crawford', hospitalId: 'hosp-001', payerId: 'pay-004', payerName: 'Cigna', claimDate: '2025-06-04', serviceDate: '2025-06-03', amount: 17500, paidAmount: 0, status: 'pending', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['K85.10', 'K85.90'], cptCodes: ['99223', '74177'], daysInAR: 1, followUpDate: '2025-06-18' },
  { id: 'clm-018', patientId: 'pat-018', patientName: 'William Simmons', hospitalId: 'hosp-001', payerId: 'pay-001', payerName: 'UnitedHealthcare', claimDate: '2025-04-30', serviceDate: '2025-04-20', amount: 21000, paidAmount: 0, status: 'appealed', denialReason: 'Duplicate claim submission detected', denialCode: 'CO-97', appealStatus: 'Submitted', icdCodes: ['I48.91', 'I25.10'], cptCodes: ['99232', '93306'], daysInAR: 35, followUpDate: '2025-06-08' },
  { id: 'clm-019', patientId: 'pat-019', patientName: 'Helen Foster', hospitalId: 'hosp-002', payerId: 'pay-005', payerName: 'Humana', claimDate: '2025-05-19', serviceDate: '2025-05-14', amount: 4900, paidAmount: 3724, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['K59.1', 'K52.9'], cptCodes: ['99232', '78290'], daysInAR: 5, followUpDate: null },
  { id: 'clm-020', patientId: 'pat-020', patientName: 'Douglas Reed', hospitalId: 'hosp-001', payerId: 'pay-003', payerName: 'Blue Cross Blue Shield', claimDate: '2025-06-01', serviceDate: '2025-05-29', amount: 24700, paidAmount: 0, status: 'in_review', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['E13.10', 'E11.65'], cptCodes: ['99223', '83036'], daysInAR: 4, followUpDate: '2025-06-14' },
  { id: 'clm-021', patientId: 'pat-021', patientName: 'Shirley Banks', hospitalId: 'hosp-003', payerId: 'pay-006', payerName: 'Medicare', claimDate: '2025-04-17', serviceDate: '2025-04-08', amount: 35000, paidAmount: 23800, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['Z96.641', 'M16.11'], cptCodes: ['27130', '99232'], daysInAR: 9, followUpDate: null },
  { id: 'clm-022', patientId: 'pat-022', patientName: 'Raymond Bell', hospitalId: 'hosp-001', payerId: 'pay-004', payerName: 'Cigna', claimDate: '2025-06-03', serviceDate: '2025-06-02', amount: 8100, paidAmount: 0, status: 'pending', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['L03.115', 'E11.9'], cptCodes: ['99223', '87205'], daysInAR: 2, followUpDate: '2025-06-17' },
  { id: 'clm-023', patientId: 'pat-023', patientName: 'Norma Tucker', hospitalId: 'hosp-002', payerId: 'pay-002', payerName: 'Aetna', claimDate: '2025-05-14', serviceDate: '2025-05-08', amount: 6400, paidAmount: 4800, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['D50.9', 'K92.1'], cptCodes: ['99232', '85025'], daysInAR: 6, followUpDate: null },
  { id: 'clm-024', patientId: 'pat-024', patientName: 'Martin Quinn', hospitalId: 'hosp-001', payerId: 'pay-006', payerName: 'Medicare', claimDate: '2025-06-02', serviceDate: '2025-06-01', amount: 52000, paidAmount: 0, status: 'pending', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['I26.99', 'I82.401'], cptCodes: ['99291', '71275'], daysInAR: 3, followUpDate: '2025-06-16' },
  { id: 'clm-025', patientId: 'pat-025', patientName: 'Agnes Reynolds', hospitalId: 'hosp-003', payerId: 'pay-001', payerName: 'UnitedHealthcare', claimDate: '2025-05-01', serviceDate: '2025-04-22', amount: 63000, paidAmount: 49140, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['C18.9', 'Z85.038'], cptCodes: ['44150', '99232'], daysInAR: 9, followUpDate: null },
  { id: 'clm-026', patientId: 'pat-026', patientName: 'Eugene Dixon', hospitalId: 'hosp-002', payerId: 'pay-003', payerName: 'Blue Cross Blue Shield', claimDate: '2025-05-23', serviceDate: '2025-05-16', amount: 7600, paidAmount: 6232, status: 'approved', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['I10', 'I50.9'], cptCodes: ['99232', '93000'], daysInAR: 7, followUpDate: null },
  { id: 'clm-027', patientId: 'pat-027', patientName: 'Bonnie Harper', hospitalId: 'hosp-004', payerId: 'pay-004', payerName: 'Cigna', claimDate: '2025-06-05', serviceDate: '2025-06-04', amount: 9200, paidAmount: 0, status: 'pending', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['Z34.38', 'O09.522'], cptCodes: ['59400', '76815'], daysInAR: 0, followUpDate: '2025-06-19' },
  { id: 'clm-028', patientId: 'pat-028', patientName: 'Dennis Walsh', hospitalId: 'hosp-001', payerId: 'pay-001', payerName: 'UnitedHealthcare', claimDate: '2025-05-10', serviceDate: '2025-05-03', amount: 41000, paidAmount: 0, status: 'denied', denialReason: 'Experimental or investigational service per policy exclusion', denialCode: 'PR-204', appealStatus: null, icdCodes: ['M48.06', 'M54.5'], cptCodes: ['63047', '99232'], daysInAR: 25, followUpDate: '2025-06-07' },
  { id: 'clm-029', patientId: 'pat-029', patientName: 'Lillian Warren', hospitalId: 'hosp-002', payerId: 'pay-008', payerName: 'WellPoint / Anthem', claimDate: '2025-05-28', serviceDate: '2025-05-22', amount: 11800, paidAmount: 8614, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['F10.239', 'F10.10'], cptCodes: ['99232', '80307'], daysInAR: 6, followUpDate: null },
  { id: 'clm-030', patientId: 'pat-030', patientName: 'Victor Mason', hospitalId: 'hosp-001', payerId: 'pay-006', payerName: 'Medicare', claimDate: '2025-06-03', serviceDate: '2025-06-02', amount: 19600, paidAmount: 0, status: 'in_review', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['K74.60', 'K70.30'], cptCodes: ['99223', '80076'], daysInAR: 2, followUpDate: '2025-06-13' },
  { id: 'clm-031', patientId: 'pat-031', patientName: 'Joanne Crawford', hospitalId: 'hosp-003', payerId: 'pay-002', payerName: 'Aetna', claimDate: '2025-05-06', serviceDate: '2025-04-30', amount: 38000, paidAmount: 28500, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['Z96.651', 'M17.11'], cptCodes: ['27447', '99232'], daysInAR: 6, followUpDate: null },
  { id: 'clm-032', patientId: 'pat-032', patientName: 'Stanley Peters', hospitalId: 'hosp-001', payerId: 'pay-006', payerName: 'Medicare', claimDate: '2025-05-29', serviceDate: '2025-05-27', amount: 47000, paidAmount: 0, status: 'pending', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['J96.01', 'J18.9'], cptCodes: ['99291', '94660'], daysInAR: 6, followUpDate: '2025-06-12' },
  { id: 'clm-033', patientId: 'pat-033', patientName: 'Mildred Price', hospitalId: 'hosp-002', payerId: 'pay-005', payerName: 'Humana', claimDate: '2025-05-12', serviceDate: '2025-05-06', amount: 6100, paidAmount: 4636, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['N10', 'N39.0'], cptCodes: ['99232', '87088'], daysInAR: 6, followUpDate: null },
  { id: 'clm-034', patientId: 'pat-034', patientName: 'Bernard Ellis', hospitalId: 'hosp-001', payerId: 'pay-001', payerName: 'UnitedHealthcare', claimDate: '2025-06-04', serviceDate: '2025-06-03', amount: 72000, paidAmount: 0, status: 'pending', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['I33.0', 'B37.6'], cptCodes: ['99291', '93306'], daysInAR: 1, followUpDate: '2025-06-18' },
  { id: 'clm-035', patientId: 'pat-035', patientName: 'Alma Washington', hospitalId: 'hosp-003', payerId: 'pay-003', payerName: 'Blue Cross Blue Shield', claimDate: '2025-04-22', serviceDate: '2025-04-14', amount: 28500, paidAmount: 23370, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['C50.912', 'Z85.3'], cptCodes: ['19301', '99232'], daysInAR: 8, followUpDate: null },
  { id: 'clm-036', patientId: 'pat-036', patientName: 'Calvin Jenkins', hospitalId: 'hosp-001', payerId: 'pay-004', payerName: 'Cigna', claimDate: '2025-06-02', serviceDate: '2025-05-31', amount: 7900, paidAmount: 0, status: 'pending', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['E87.1', 'I10'], cptCodes: ['99232', '80051'], daysInAR: 3, followUpDate: '2025-06-16' },
  { id: 'clm-037', patientId: 'pat-037', patientName: 'Pauline Hayes', hospitalId: 'hosp-001', payerId: 'pay-006', payerName: 'Medicare', claimDate: '2025-05-12', serviceDate: '2025-05-01', amount: 16800, paidAmount: 0, status: 'denied', denialReason: 'Patient not eligible on date of service', denialCode: 'CO-4', appealStatus: null, icdCodes: ['F02.81', 'G30.9'], cptCodes: ['99232', '96132'], daysInAR: 23, followUpDate: '2025-06-06' },
  { id: 'clm-038', patientId: 'pat-038', patientName: 'Ralph Simmons', hospitalId: 'hosp-001', payerId: 'pay-001', payerName: 'UnitedHealthcare', claimDate: '2025-06-05', serviceDate: '2025-06-04', amount: 31000, paidAmount: 0, status: 'pending', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['K56.609', 'K57.30'], cptCodes: ['99223', '74177'], daysInAR: 0, followUpDate: '2025-06-19' },
  { id: 'clm-039', patientId: 'pat-039', patientName: 'Elaine Curtis', hospitalId: 'hosp-002', payerId: 'pay-002', payerName: 'Aetna', claimDate: '2025-05-25', serviceDate: '2025-05-19', amount: 9800, paidAmount: 7350, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['G43.319', 'G43.309'], cptCodes: ['99232', '70553'], daysInAR: 6, followUpDate: null },
  { id: 'clm-040', patientId: 'pat-040', patientName: 'Howard Mitchell', hospitalId: 'hosp-001', payerId: 'pay-006', payerName: 'Medicare', claimDate: '2025-06-03', serviceDate: '2025-06-02', amount: 15400, paidAmount: 0, status: 'in_review', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['N18.4', 'I10'], cptCodes: ['99232', '82565'], daysInAR: 2, followUpDate: '2025-06-13' },
  { id: 'clm-041', patientId: 'pat-041', patientName: 'Thelma Barnes', hospitalId: 'hosp-002', payerId: 'pay-005', payerName: 'Humana', claimDate: '2025-04-13', serviceDate: '2025-04-03', amount: 10200, paidAmount: 7752, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['K57.32', 'K57.30'], cptCodes: ['99232', '74177'], daysInAR: 10, followUpDate: null },
  { id: 'clm-042', patientId: 'pat-042', patientName: 'Clarence Brooks', hospitalId: 'hosp-001', payerId: 'pay-001', payerName: 'UnitedHealthcare', claimDate: '2025-05-28', serviceDate: '2025-05-26', amount: 29800, paidAmount: 23244, status: 'approved', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['I25.10', 'I10'], cptCodes: ['99232', '93306'], daysInAR: 7, followUpDate: null },
  { id: 'clm-043', patientId: 'pat-043', patientName: 'Florence Powell', hospitalId: 'hosp-003', payerId: 'pay-003', payerName: 'Blue Cross Blue Shield', claimDate: '2025-05-19', serviceDate: '2025-05-12', amount: 22500, paidAmount: 18450, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['E05.91', 'E05.01'], cptCodes: ['99291', '84443'], daysInAR: 7, followUpDate: null },
  { id: 'clm-044', patientId: 'pat-044', patientName: 'Julius Evans', hospitalId: 'hosp-001', payerId: 'pay-004', payerName: 'Cigna', claimDate: '2025-06-02', serviceDate: '2025-06-01', amount: 13700, paidAmount: 0, status: 'pending', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['T79.6XXA', 'N17.0'], cptCodes: ['99223', '82270'], daysInAR: 3, followUpDate: '2025-06-17' },
  { id: 'clm-045', patientId: 'pat-045', patientName: 'Edna Griffin', hospitalId: 'hosp-003', payerId: 'pay-006', payerName: 'Medicare', claimDate: '2025-05-04', serviceDate: '2025-04-25', amount: 26400, paidAmount: 17952, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['M80.08XA', 'M81.0'], cptCodes: ['22510', '99232'], daysInAR: 9, followUpDate: null },
  { id: 'clm-046', patientId: 'pat-046', patientName: 'Wesley Carter', hospitalId: 'hosp-001', payerId: 'pay-002', payerName: 'Aetna', claimDate: '2025-06-01', serviceDate: '2025-05-30', amount: 14800, paidAmount: 0, status: 'in_review', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['K86.1', 'K86.0'], cptCodes: ['99232', '74177'], daysInAR: 4, followUpDate: '2025-06-14' },
  { id: 'clm-047', patientId: 'pat-047', patientName: 'Naomi Owens', hospitalId: 'hosp-001', payerId: 'pay-005', payerName: 'Humana', claimDate: '2025-06-04', serviceDate: '2025-06-03', amount: 48000, paidAmount: 0, status: 'pending', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['K35.2', 'K35.20'], cptCodes: ['44960', '99291'], daysInAR: 1, followUpDate: '2025-06-18' },
  { id: 'clm-048', patientId: 'pat-048', patientName: 'Franklin Ross', hospitalId: 'hosp-001', payerId: 'pay-001', payerName: 'UnitedHealthcare', claimDate: '2025-05-13', serviceDate: '2025-05-04', amount: 19400, paidAmount: 0, status: 'denied', denialReason: 'Authorization not obtained prior to procedure', denialCode: 'CO-15', appealStatus: null, icdCodes: ['K56.7', 'Z96.641'], cptCodes: ['99232', '74177'], daysInAR: 22, followUpDate: '2025-06-06' },
  { id: 'clm-049', patientId: 'pat-049', patientName: 'Vivian Foster', hospitalId: 'hosp-001', payerId: 'pay-003', payerName: 'Blue Cross Blue Shield', claimDate: '2025-06-05', serviceDate: '2025-06-04', amount: 17100, paidAmount: 0, status: 'pending', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['M32.14', 'N04.9'], cptCodes: ['99223', '82565'], daysInAR: 0, followUpDate: '2025-06-19' },
  { id: 'clm-050', patientId: 'pat-050', patientName: 'Leroy Henderson', hospitalId: 'hosp-004', payerId: 'pay-004', payerName: 'Cigna', claimDate: '2025-05-30', serviceDate: '2025-05-21', amount: 18300, paidAmount: 13542, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['J93.11', 'J93.9'], cptCodes: ['32551', '99232'], daysInAR: 9, followUpDate: null },
  { id: 'clm-051', patientId: 'pat-001', patientName: 'Dorothy Hawkins', hospitalId: 'hosp-001', payerId: 'pay-006', payerName: 'Medicare', claimDate: '2025-04-10', serviceDate: '2025-04-01', amount: 8900, paidAmount: 6052, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['J18.9'], cptCodes: ['99232'], daysInAR: 9, followUpDate: null },
  { id: 'clm-052', patientId: 'pat-002', patientName: 'Gerald Thompson', hospitalId: 'hosp-001', payerId: 'pay-001', payerName: 'UnitedHealthcare', claimDate: '2025-03-05', serviceDate: '2025-02-25', amount: 24000, paidAmount: 18720, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['I21.9'], cptCodes: ['99291'], daysInAR: 8, followUpDate: null },
  { id: 'clm-053', patientId: 'pat-005', patientName: 'Evelyn Chambers', hospitalId: 'hosp-001', payerId: 'pay-003', payerName: 'Blue Cross Blue Shield', claimDate: '2025-02-15', serviceDate: '2025-02-10', amount: 33000, paidAmount: 0, status: 'appealed', denialReason: 'Level of care not medically necessary', denialCode: 'CO-50', appealStatus: 'Pending Decision', icdCodes: ['A41.9'], cptCodes: ['99291'], daysInAR: 114, followUpDate: '2025-06-10' },
  { id: 'clm-054', patientId: 'pat-014', patientName: 'Charles Fletcher', hospitalId: 'hosp-003', payerId: 'pay-001', payerName: 'UnitedHealthcare', claimDate: '2025-02-01', serviceDate: '2025-01-20', amount: 78000, paidAmount: 60840, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['C34.10'], cptCodes: ['99232', '96372'], daysInAR: 12, followUpDate: null },
  { id: 'clm-055', patientId: 'pat-025', patientName: 'Agnes Reynolds', hospitalId: 'hosp-003', payerId: 'pay-001', payerName: 'UnitedHealthcare', claimDate: '2025-01-15', serviceDate: '2025-01-05', amount: 85000, paidAmount: 66300, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['C18.9'], cptCodes: ['44150'], daysInAR: 10, followUpDate: null },
  { id: 'clm-056', patientId: 'pat-008', patientName: 'Carl Stevenson', hospitalId: 'hosp-001', payerId: 'pay-001', payerName: 'UnitedHealthcare', claimDate: '2025-01-20', serviceDate: '2025-01-10', amount: 41000, paidAmount: 0, status: 'appealed', denialReason: 'Not medically necessary', denialCode: 'CO-50', appealStatus: 'Won', icdCodes: ['I63.9'], cptCodes: ['99223'], daysInAR: 135, followUpDate: null },
  { id: 'clm-057', patientId: 'pat-020', patientName: 'Douglas Reed', hospitalId: 'hosp-001', payerId: 'pay-003', payerName: 'Blue Cross Blue Shield', claimDate: '2025-02-28', serviceDate: '2025-02-20', amount: 19800, paidAmount: 16236, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['E13.10'], cptCodes: ['99223'], daysInAR: 8, followUpDate: null },
  { id: 'clm-058', patientId: 'pat-030', patientName: 'Victor Mason', hospitalId: 'hosp-001', payerId: 'pay-006', payerName: 'Medicare', claimDate: '2025-03-15', serviceDate: '2025-03-05', amount: 22000, paidAmount: 14960, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['K74.60'], cptCodes: ['99223'], daysInAR: 10, followUpDate: null },
  { id: 'clm-059', patientId: 'pat-040', patientName: 'Howard Mitchell', hospitalId: 'hosp-001', payerId: 'pay-006', payerName: 'Medicare', claimDate: '2025-04-05', serviceDate: '2025-03-28', amount: 12600, paidAmount: 8568, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['N18.4'], cptCodes: ['99232'], daysInAR: 8, followUpDate: null },
  { id: 'clm-060', patientId: 'pat-010', patientName: 'Arthur Coleman', hospitalId: 'hosp-001', payerId: 'pay-006', payerName: 'Medicare', claimDate: '2025-03-01', serviceDate: '2025-02-18', amount: 9400, paidAmount: 6392, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['J44.1'], cptCodes: ['99223'], daysInAR: 11, followUpDate: null },
  { id: 'clm-061', patientId: 'pat-015', patientName: 'Irene Matthews', hospitalId: 'hosp-001', payerId: 'pay-006', payerName: 'Medicare', claimDate: '2025-02-10', serviceDate: '2025-01-30', amount: 7800, paidAmount: 5304, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['I16.9'], cptCodes: ['99223'], daysInAR: 11, followUpDate: null },
  { id: 'clm-062', patientId: 'pat-032', patientName: 'Stanley Peters', hospitalId: 'hosp-001', payerId: 'pay-006', payerName: 'Medicare', claimDate: '2025-01-25', serviceDate: '2025-01-15', amount: 43000, paidAmount: 29240, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['J96.01'], cptCodes: ['99291'], daysInAR: 10, followUpDate: null },
  { id: 'clm-063', patientId: 'pat-034', patientName: 'Bernard Ellis', hospitalId: 'hosp-001', payerId: 'pay-001', payerName: 'UnitedHealthcare', claimDate: '2025-04-08', serviceDate: '2025-03-30', amount: 58000, paidAmount: 45240, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['I33.0'], cptCodes: ['99291'], daysInAR: 9, followUpDate: null },
  { id: 'clm-064', patientId: 'pat-042', patientName: 'Clarence Brooks', hospitalId: 'hosp-001', payerId: 'pay-001', payerName: 'UnitedHealthcare', claimDate: '2025-03-20', serviceDate: '2025-03-10', amount: 27400, paidAmount: 21372, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['I25.10'], cptCodes: ['99232'], daysInAR: 10, followUpDate: null },
  { id: 'clm-065', patientId: 'pat-024', patientName: 'Martin Quinn', hospitalId: 'hosp-001', payerId: 'pay-006', payerName: 'Medicare', claimDate: '2025-03-10', serviceDate: '2025-03-01', amount: 48000, paidAmount: 32640, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['I26.99'], cptCodes: ['99291'], daysInAR: 9, followUpDate: null },
  { id: 'clm-066', patientId: 'pat-016', patientName: 'George Patterson', hospitalId: 'hosp-002', payerId: 'pay-002', payerName: 'Aetna', claimDate: '2025-04-05', serviceDate: '2025-03-27', amount: 11700, paidAmount: 0, status: 'denied', denialReason: 'Claim submitted after filing deadline', denialCode: 'CO-29', appealStatus: null, icdCodes: ['I82.401'], cptCodes: ['93971'], daysInAR: 60, followUpDate: null },
  { id: 'clm-067', patientId: 'pat-011', patientName: 'Frances Rivera', hospitalId: 'hosp-002', payerId: 'pay-005', payerName: 'Humana', claimDate: '2025-03-08', serviceDate: '2025-02-28', amount: 4300, paidAmount: 3268, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['N39.0'], cptCodes: ['99232'], daysInAR: 8, followUpDate: null },
  { id: 'clm-068', patientId: 'pat-019', patientName: 'Helen Foster', hospitalId: 'hosp-002', payerId: 'pay-005', payerName: 'Humana', claimDate: '2025-04-18', serviceDate: '2025-04-10', amount: 5100, paidAmount: 3876, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['K59.1'], cptCodes: ['99232'], daysInAR: 8, followUpDate: null },
  { id: 'clm-069', patientId: 'pat-023', patientName: 'Norma Tucker', hospitalId: 'hosp-002', payerId: 'pay-002', payerName: 'Aetna', claimDate: '2025-03-22', serviceDate: '2025-03-14', amount: 5900, paidAmount: 4425, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['D50.9'], cptCodes: ['96365'], daysInAR: 8, followUpDate: null },
  { id: 'clm-070', patientId: 'pat-039', patientName: 'Elaine Curtis', hospitalId: 'hosp-002', payerId: 'pay-002', payerName: 'Aetna', claimDate: '2025-02-22', serviceDate: '2025-02-14', amount: 8600, paidAmount: 6450, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['G43.319'], cptCodes: ['99232'], daysInAR: 8, followUpDate: null },
  { id: 'clm-071', patientId: 'pat-047', patientName: 'Naomi Owens', hospitalId: 'hosp-001', payerId: 'pay-005', payerName: 'Humana', claimDate: '2025-01-30', serviceDate: '2025-01-22', amount: 51000, paidAmount: 0, status: 'appealed', denialReason: 'Concurrent review not requested in time', denialCode: 'CO-167', appealStatus: 'In Progress', icdCodes: ['K35.2'], cptCodes: ['44960'], daysInAR: 125, followUpDate: '2025-06-12' },
  { id: 'clm-072', patientId: 'pat-050', patientName: 'Leroy Henderson', hospitalId: 'hosp-004', payerId: 'pay-004', payerName: 'Cigna', claimDate: '2025-02-05', serviceDate: '2025-01-28', amount: 17600, paidAmount: 13024, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['J93.11'], cptCodes: ['32551'], daysInAR: 8, followUpDate: null },
  { id: 'clm-073', patientId: 'pat-026', patientName: 'Eugene Dixon', hospitalId: 'hosp-002', payerId: 'pay-003', payerName: 'Blue Cross Blue Shield', claimDate: '2025-01-28', serviceDate: '2025-01-20', amount: 6700, paidAmount: 5494, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['I10'], cptCodes: ['99232'], daysInAR: 8, followUpDate: null },
  { id: 'clm-074', patientId: 'pat-028', patientName: 'Dennis Walsh', hospitalId: 'hosp-001', payerId: 'pay-001', payerName: 'UnitedHealthcare', claimDate: '2025-04-02', serviceDate: '2025-03-25', amount: 37500, paidAmount: 0, status: 'denied', denialReason: 'Modifier not included on claim', denialCode: 'CO-4', appealStatus: null, icdCodes: ['M48.06'], cptCodes: ['63047'], daysInAR: 63, followUpDate: '2025-06-09' },
  { id: 'clm-075', patientId: 'pat-033', patientName: 'Mildred Price', hospitalId: 'hosp-002', payerId: 'pay-005', payerName: 'Humana', claimDate: '2025-02-18', serviceDate: '2025-02-10', amount: 5500, paidAmount: 4180, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['N10'], cptCodes: ['99232'], daysInAR: 8, followUpDate: null },
  { id: 'clm-076', patientId: 'pat-041', patientName: 'Thelma Barnes', hospitalId: 'hosp-002', payerId: 'pay-005', payerName: 'Humana', claimDate: '2025-03-25', serviceDate: '2025-03-15', amount: 9600, paidAmount: 7296, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['K57.32'], cptCodes: ['99232'], daysInAR: 10, followUpDate: null },
  { id: 'clm-077', patientId: 'pat-043', patientName: 'Florence Powell', hospitalId: 'hosp-003', payerId: 'pay-003', payerName: 'Blue Cross Blue Shield', claimDate: '2025-04-15', serviceDate: '2025-04-08', amount: 20000, paidAmount: 16400, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['E05.91'], cptCodes: ['99291'], daysInAR: 7, followUpDate: null },
  { id: 'clm-078', patientId: 'pat-044', patientName: 'Julius Evans', hospitalId: 'hosp-001', payerId: 'pay-004', payerName: 'Cigna', claimDate: '2025-04-28', serviceDate: '2025-04-20', amount: 12900, paidAmount: 9546, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['T79.6XXA'], cptCodes: ['99223'], daysInAR: 8, followUpDate: null },
  { id: 'clm-079', patientId: 'pat-046', patientName: 'Wesley Carter', hospitalId: 'hosp-001', payerId: 'pay-002', payerName: 'Aetna', claimDate: '2025-04-22', serviceDate: '2025-04-14', amount: 13500, paidAmount: 0, status: 'denied', denialReason: 'Bundled procedure billed separately', denialCode: 'CO-97', appealStatus: null, icdCodes: ['K86.1'], cptCodes: ['99232'], daysInAR: 43, followUpDate: '2025-06-08' },
  { id: 'clm-080', patientId: 'pat-049', patientName: 'Vivian Foster', hospitalId: 'hosp-001', payerId: 'pay-003', payerName: 'Blue Cross Blue Shield', claimDate: '2025-04-30', serviceDate: '2025-04-22', amount: 15800, paidAmount: 12956, status: 'paid', denialReason: null, denialCode: null, appealStatus: null, icdCodes: ['M32.14'], cptCodes: ['99223'], daysInAR: 8, followUpDate: null },
];

// ─── Mock Nurses ─────────────────────────────────────────────

const nurseSkillsSets: Record<string, string[]> = {
  ICU: ['Ventilator Management', 'Hemodynamic Monitoring', 'CRRT', 'Vasopressor Titration', 'Code Blue Response'],
  'Med-Surg': ['IV Therapy', 'Wound Care', 'Patient Education', 'EHR Documentation', 'Post-Op Care'],
  ER: ['Triage', 'Trauma Response', 'Cardiac Monitoring', 'Rapid Assessment', 'Splinting'],
  Oncology: ['Chemotherapy Administration', 'Port Access', 'Blood Transfusion', 'Patient Counseling', 'Pain Management'],
  Pediatrics: ['Pediatric Assessment', 'Neonatal Care', 'Vaccine Administration', 'Family Education', 'IV Therapy'],
  'Labor & Delivery': ['Fetal Monitoring', 'Labor Support', 'Epidural Assistance', 'Neonatal Resuscitation', 'Postpartum Care'],
  'Step-Down': ['Cardiac Monitoring', 'Ventilator Weaning', 'IV Therapy', 'Post-ICU Care', 'EHR Documentation'],
  Telemetry: ['Cardiac Rhythm Interpretation', 'IV Therapy', 'Defibrillation', 'Patient Education', 'EHR Documentation'],
};

const certSets: Record<string, string[]> = {
  ICU: ['CCRN', 'BLS', 'ACLS', 'PALS'],
  'Med-Surg': ['CMSRN', 'BLS', 'ACLS'],
  ER: ['CEN', 'BLS', 'ACLS', 'TNCC'],
  Oncology: ['OCN', 'BLS', 'ACLS', 'ONCC'],
  Pediatrics: ['CPN', 'BLS', 'PALS', 'NRP'],
  'Labor & Delivery': ['RNC-OB', 'BLS', 'NRP', 'ACLS'],
  'Step-Down': ['PCCN', 'BLS', 'ACLS'],
  Telemetry: ['PCCN', 'BLS', 'ACLS'],
};

const units = ['ICU', 'Med-Surg', 'ER', 'Oncology', 'Pediatrics', 'Labor & Delivery', 'Step-Down', 'Telemetry'];
const shifts: Array<'Day' | 'Evening' | 'Night'> = ['Day', 'Evening', 'Night'];
const employmentTypes: Array<'Full-Time' | 'Part-Time' | 'Agency' | 'Float'> = ['Full-Time', 'Part-Time', 'Agency', 'Float'];
const attritionRisks: Array<'Low' | 'Medium' | 'High'> = ['Low', 'Medium', 'High'];

const nurseData = [
  { name: 'Amanda Leigh', unit: 'ICU', shift: 'Day', emp: 'Full-Time', burnout: 72, fatigue: 68, ot: 14, sat: 42, risk: 'High', hire: '2019-03-15', exp: 7 },
  { name: 'Brandon Cole', unit: 'Med-Surg', shift: 'Night', emp: 'Full-Time', burnout: 38, fatigue: 35, ot: 4, sat: 78, risk: 'Low', hire: '2021-07-01', exp: 4 },
  { name: 'Cynthia Park', unit: 'ER', shift: 'Day', emp: 'Full-Time', burnout: 65, fatigue: 61, ot: 11, sat: 52, risk: 'Medium', hire: '2018-11-20', exp: 8 },
  { name: 'David Ruiz', unit: 'Oncology', shift: 'Evening', emp: 'Full-Time', burnout: 44, fatigue: 40, ot: 6, sat: 72, risk: 'Low', hire: '2020-04-10', exp: 5 },
  { name: 'Emma Harris', unit: 'Pediatrics', shift: 'Day', emp: 'Full-Time', burnout: 30, fatigue: 28, ot: 2, sat: 88, risk: 'Low', hire: '2022-01-15', exp: 3 },
  { name: 'Frank Torres', unit: 'Labor & Delivery', shift: 'Night', emp: 'Full-Time', burnout: 55, fatigue: 50, ot: 9, sat: 60, risk: 'Medium', hire: '2019-09-05', exp: 6 },
  { name: 'Grace Kim', unit: 'Step-Down', shift: 'Evening', emp: 'Full-Time', burnout: 48, fatigue: 44, ot: 7, sat: 67, risk: 'Medium', hire: '2020-12-01', exp: 5 },
  { name: 'Henry Wright', unit: 'Telemetry', shift: 'Day', emp: 'Full-Time', burnout: 32, fatigue: 30, ot: 3, sat: 84, risk: 'Low', hire: '2021-06-20', exp: 4 },
  { name: 'Isabella Martin', unit: 'ICU', shift: 'Night', emp: 'Full-Time', burnout: 80, fatigue: 76, ot: 18, sat: 33, risk: 'High', hire: '2017-05-14', exp: 9 },
  { name: 'James Liu', unit: 'Med-Surg', shift: 'Day', emp: 'Part-Time', burnout: 28, fatigue: 25, ot: 1, sat: 85, risk: 'Low', hire: '2023-02-01', exp: 2 },
  { name: 'Karen Scott', unit: 'ER', shift: 'Night', emp: 'Full-Time', burnout: 74, fatigue: 71, ot: 16, sat: 38, risk: 'High', hire: '2018-08-08', exp: 8 },
  { name: 'Leo Adams', unit: 'Oncology', shift: 'Day', emp: 'Full-Time', burnout: 41, fatigue: 37, ot: 5, sat: 75, risk: 'Low', hire: '2020-06-15', exp: 5 },
  { name: 'Megan Baker', unit: 'Pediatrics', shift: 'Evening', emp: 'Full-Time', burnout: 36, fatigue: 33, ot: 4, sat: 80, risk: 'Low', hire: '2021-09-10', exp: 4 },
  { name: 'Nathan Clark', unit: 'Labor & Delivery', shift: 'Day', emp: 'Full-Time', burnout: 52, fatigue: 48, ot: 8, sat: 63, risk: 'Medium', hire: '2019-12-01', exp: 6 },
  { name: 'Olivia Evans', unit: 'Step-Down', shift: 'Night', emp: 'Agency', burnout: 60, fatigue: 57, ot: 12, sat: 55, risk: 'Medium', hire: '2022-05-01', exp: 3 },
  { name: 'Patrick Green', unit: 'Telemetry', shift: 'Evening', emp: 'Full-Time', burnout: 45, fatigue: 41, ot: 6, sat: 70, risk: 'Low', hire: '2020-03-18', exp: 5 },
  { name: 'Quincy Hall', unit: 'ICU', shift: 'Day', emp: 'Full-Time', burnout: 69, fatigue: 65, ot: 13, sat: 47, risk: 'High', hire: '2018-01-22', exp: 8 },
  { name: 'Rachel Ingram', unit: 'Med-Surg', shift: 'Evening', emp: 'Full-Time', burnout: 34, fatigue: 31, ot: 3, sat: 81, risk: 'Low', hire: '2022-08-15', exp: 3 },
  { name: 'Steven Johnson', unit: 'ER', shift: 'Day', emp: 'Full-Time', burnout: 61, fatigue: 58, ot: 10, sat: 57, risk: 'Medium', hire: '2019-04-30', exp: 7 },
  { name: 'Teresa King', unit: 'Oncology', shift: 'Night', emp: 'Full-Time', burnout: 57, fatigue: 53, ot: 9, sat: 61, risk: 'Medium', hire: '2020-10-05', exp: 5 },
  { name: 'Ursula Lopez', unit: 'Pediatrics', shift: 'Day', emp: 'Float', burnout: 40, fatigue: 36, ot: 5, sat: 74, risk: 'Low', hire: '2021-03-22', exp: 4 },
  { name: 'Victor Morris', unit: 'Labor & Delivery', shift: 'Evening', emp: 'Full-Time', burnout: 50, fatigue: 46, ot: 7, sat: 65, risk: 'Medium', hire: '2020-07-14', exp: 5 },
  { name: 'Wendy Nelson', unit: 'Step-Down', shift: 'Day', emp: 'Full-Time', burnout: 42, fatigue: 38, ot: 5, sat: 73, risk: 'Low', hire: '2021-11-01', exp: 4 },
  { name: 'Xavier Owens', unit: 'Telemetry', shift: 'Night', emp: 'Part-Time', burnout: 33, fatigue: 30, ot: 2, sat: 83, risk: 'Low', hire: '2022-04-18', exp: 3 },
  { name: 'Yvonne Parker', unit: 'ICU', shift: 'Evening', emp: 'Full-Time', burnout: 76, fatigue: 73, ot: 17, sat: 36, risk: 'High', hire: '2017-10-01', exp: 9 },
  { name: 'Zachary Quinn', unit: 'Med-Surg', shift: 'Day', emp: 'Full-Time', burnout: 29, fatigue: 26, ot: 2, sat: 86, risk: 'Low', hire: '2023-01-10', exp: 2 },
  { name: 'Alice Reed', unit: 'ER', shift: 'Evening', emp: 'Agency', burnout: 66, fatigue: 62, ot: 11, sat: 50, risk: 'Medium', hire: '2022-06-01', exp: 3 },
  { name: 'Bob Stewart', unit: 'Oncology', shift: 'Day', emp: 'Full-Time', burnout: 39, fatigue: 35, ot: 4, sat: 77, risk: 'Low', hire: '2020-11-20', exp: 5 },
  { name: 'Carol Taylor', unit: 'Pediatrics', shift: 'Night', emp: 'Full-Time', burnout: 46, fatigue: 43, ot: 7, sat: 68, risk: 'Medium', hire: '2019-08-12', exp: 6 },
  { name: 'Donald Underwood', unit: 'Labor & Delivery', shift: 'Day', emp: 'Full-Time', burnout: 53, fatigue: 49, ot: 8, sat: 62, risk: 'Medium', hire: '2019-05-07', exp: 6 },
  { name: 'Elena Vargas', unit: 'Step-Down', shift: 'Evening', emp: 'Full-Time', burnout: 43, fatigue: 39, ot: 6, sat: 72, risk: 'Low', hire: '2020-09-01', exp: 5 },
  { name: 'Felix Wallace', unit: 'Telemetry', shift: 'Day', emp: 'Full-Time', burnout: 37, fatigue: 33, ot: 4, sat: 79, risk: 'Low', hire: '2021-02-15', exp: 4 },
  { name: 'Gina Xiong', unit: 'ICU', shift: 'Night', emp: 'Full-Time', burnout: 82, fatigue: 79, ot: 20, sat: 28, risk: 'High', hire: '2016-07-19', exp: 10 },
  { name: 'Harold Young', unit: 'Med-Surg', shift: 'Evening', emp: 'Part-Time', burnout: 31, fatigue: 28, ot: 2, sat: 84, risk: 'Low', hire: '2023-03-20', exp: 2 },
  { name: 'Iris Zhang', unit: 'ER', shift: 'Night', emp: 'Full-Time', burnout: 70, fatigue: 67, ot: 14, sat: 43, risk: 'High', hire: '2018-03-04', exp: 8 },
  { name: 'Jack Anderson', unit: 'Oncology', shift: 'Evening', emp: 'Full-Time', burnout: 43, fatigue: 39, ot: 6, sat: 72, risk: 'Low', hire: '2020-02-28', exp: 5 },
  { name: 'Kate Brown', unit: 'Pediatrics', shift: 'Day', emp: 'Full-Time', burnout: 27, fatigue: 24, ot: 1, sat: 90, risk: 'Low', hire: '2022-10-01', exp: 3 },
  { name: 'Liam Campbell', unit: 'Labor & Delivery', shift: 'Night', emp: 'Full-Time', burnout: 58, fatigue: 54, ot: 10, sat: 58, risk: 'Medium', hire: '2019-11-14', exp: 6 },
  { name: 'Maria Davis', unit: 'Step-Down', shift: 'Day', emp: 'Float', burnout: 44, fatigue: 40, ot: 6, sat: 70, risk: 'Low', hire: '2021-05-09', exp: 4 },
  { name: 'Noah Edwards', unit: 'Telemetry', shift: 'Evening', emp: 'Full-Time', burnout: 40, fatigue: 36, ot: 5, sat: 76, risk: 'Low', hire: '2020-08-25', exp: 5 },
  { name: 'Olivia Flores', unit: 'ICU', shift: 'Day', emp: 'Full-Time', burnout: 64, fatigue: 60, ot: 12, sat: 49, risk: 'High', hire: '2018-06-30', exp: 8 },
  { name: 'Peter Garcia', unit: 'Med-Surg', shift: 'Night', emp: 'Full-Time', burnout: 36, fatigue: 33, ot: 4, sat: 80, risk: 'Low', hire: '2022-07-11', exp: 3 },
  { name: 'Quinn Hill', unit: 'ER', shift: 'Day', emp: 'Agency', burnout: 62, fatigue: 59, ot: 11, sat: 54, risk: 'Medium', hire: '2023-01-01', exp: 2 },
  { name: 'Rosa Iglesias', unit: 'Oncology', shift: 'Night', emp: 'Full-Time', burnout: 54, fatigue: 50, ot: 8, sat: 64, risk: 'Medium', hire: '2020-05-18', exp: 5 },
  { name: 'Sam Jackson', unit: 'Pediatrics', shift: 'Evening', emp: 'Full-Time', burnout: 33, fatigue: 30, ot: 3, sat: 82, risk: 'Low', hire: '2021-12-05', exp: 4 },
  { name: 'Tina Kennedy', unit: 'Labor & Delivery', shift: 'Day', emp: 'Full-Time', burnout: 47, fatigue: 43, ot: 7, sat: 68, risk: 'Medium', hire: '2020-01-20', exp: 5 },
  { name: 'Uma Lynch', unit: 'Step-Down', shift: 'Night', emp: 'Full-Time', burnout: 49, fatigue: 45, ot: 7, sat: 67, risk: 'Medium', hire: '2020-10-30', exp: 5 },
  { name: 'Vincent Moore', unit: 'Telemetry', shift: 'Day', emp: 'Full-Time', burnout: 35, fatigue: 32, ot: 3, sat: 82, risk: 'Low', hire: '2021-08-15', exp: 4 },
  { name: 'Wanda Nelson', unit: 'ICU', shift: 'Evening', emp: 'Full-Time', burnout: 78, fatigue: 75, ot: 19, sat: 31, risk: 'High', hire: '2017-02-10', exp: 9 },
  { name: 'Xena Ortiz', unit: 'Med-Surg', shift: 'Day', emp: 'Full-Time', burnout: 26, fatigue: 23, ot: 1, sat: 88, risk: 'Low', hire: '2023-04-01', exp: 2 },
  { name: 'Yusuf Phillips', unit: 'ER', shift: 'Evening', emp: 'Full-Time', burnout: 58, fatigue: 54, ot: 9, sat: 60, risk: 'Medium', hire: '2019-10-16', exp: 6 },
  { name: 'Zoe Roberts', unit: 'Oncology', shift: 'Day', emp: 'Part-Time', burnout: 35, fatigue: 31, ot: 3, sat: 81, risk: 'Low', hire: '2022-03-07', exp: 3 },
  { name: 'Aaron Smith', unit: 'Pediatrics', shift: 'Night', emp: 'Full-Time', burnout: 42, fatigue: 38, ot: 6, sat: 73, risk: 'Low', hire: '2020-12-14', exp: 5 },
  { name: 'Beth Turner', unit: 'Labor & Delivery', shift: 'Evening', emp: 'Full-Time', burnout: 51, fatigue: 47, ot: 8, sat: 64, risk: 'Medium', hire: '2020-06-08', exp: 5 },
  { name: 'Carl Underhill', unit: 'Step-Down', shift: 'Day', emp: 'Float', burnout: 38, fatigue: 34, ot: 4, sat: 78, risk: 'Low', hire: '2021-09-22', exp: 4 },
  { name: 'Dana Vega', unit: 'Telemetry', shift: 'Night', emp: 'Full-Time', burnout: 44, fatigue: 40, ot: 6, sat: 71, risk: 'Low', hire: '2020-11-11', exp: 5 },
  { name: 'Eli Watts', unit: 'ICU', shift: 'Night', emp: 'Full-Time', burnout: 85, fatigue: 82, ot: 22, sat: 24, risk: 'High', hire: '2015-09-01', exp: 11 },
  { name: 'Faith Xu', unit: 'Med-Surg', shift: 'Evening', emp: 'Full-Time', burnout: 32, fatigue: 29, ot: 3, sat: 83, risk: 'Low', hire: '2022-11-01', exp: 3 },
  { name: 'Gabe Young', unit: 'ER', shift: 'Night', emp: 'Agency', burnout: 67, fatigue: 63, ot: 12, sat: 48, risk: 'High', hire: '2023-02-14', exp: 2 },
  { name: 'Hannah Zimmerman', unit: 'Oncology', shift: 'Evening', emp: 'Full-Time', burnout: 46, fatigue: 42, ot: 7, sat: 69, risk: 'Medium', hire: '2020-04-25', exp: 5 },
];

export const mockNurses: Nurse[] = nurseData.map((n, i) => ({
  id: `nrs-${String(i + 1).padStart(3, '0')}`,
  name: n.name,
  unit: n.unit,
  department: n.unit === 'ICU' || n.unit === 'Step-Down' ? 'Critical Care' : n.unit === 'ER' ? 'Emergency Services' : n.unit === 'Oncology' ? 'Cancer Center' : n.unit === 'Labor & Delivery' ? 'Women\'s Health' : n.unit === 'Pediatrics' ? 'Pediatric Services' : 'Medical-Surgical',
  shift: n.shift as 'Day' | 'Evening' | 'Night',
  employmentType: n.emp as 'Full-Time' | 'Part-Time' | 'Agency' | 'Float',
  burnoutScore: n.burnout,
  fatigueScore: n.fatigue,
  overtimeHours: n.ot,
  satisfactionScore: n.sat,
  attritionRisk: n.risk as 'Low' | 'Medium' | 'High',
  skills: nurseSkillsSets[n.unit] ?? [],
  certifications: certSets[n.unit] ?? [],
  hireDate: n.hire,
  yearsExp: n.exp,
  callOutRate: parseFloat((Math.random() * 0.12).toFixed(2)),
  patientRatio: n.unit === 'ICU' ? 2 : n.unit === 'ER' ? 4 : n.unit === 'Labor & Delivery' ? 2 : n.unit === 'Oncology' ? 4 : 5,
}));

// ─── Mock Schedules ──────────────────────────────────────────

function addDays(base: string, days: number): string {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

const baseDate = '2025-06-04';
const scheduleStatuses: Array<Schedule['status']> = ['scheduled', 'confirmed', 'swapped', 'called-out', 'filled'];
const scheduleTypes: Array<Schedule['type']> = ['Regular', 'Overtime', 'Agency', 'Float', 'On-Call'];

export const mockSchedules: Schedule[] = (() => {
  const result: Schedule[] = [];
  let idCounter = 1;
  mockNurses.forEach((nurse) => {
    const dayCount = 14;
    for (let d = 0; d < dayCount; d++) {
      const dateStr = addDays(baseDate, d);
      const typeIdx = Math.floor(Math.random() * scheduleTypes.length);
      const statusIdx = Math.floor(Math.random() * scheduleStatuses.length);
      result.push({
        id: `sch-${String(idCounter++).padStart(4, '0')}`,
        nurseId: nurse.id,
        nurseName: nurse.name,
        unit: nurse.unit,
        date: dateStr,
        shift: nurse.shift,
        type: scheduleTypes[typeIdx],
        status: scheduleStatuses[statusIdx],
      });
    }
  });
  return result;
})();

// ─── Mock Revenue ────────────────────────────────────────────

export const mockRevenue: RevenueMetric[] = [
  { month: 'Jul 2023', billed: 2180000, collected: 1614000, denied: 272000, appealed: 109000, netRevenue: 1580000, collectionRate: 72.5 },
  { month: 'Aug 2023', billed: 2240000, collected: 1680000, denied: 280000, appealed: 112000, netRevenue: 1640000, collectionRate: 73.2 },
  { month: 'Sep 2023', billed: 2190000, collected: 1641000, denied: 263000, appealed: 109500, netRevenue: 1600000, collectionRate: 73.1 },
  { month: 'Oct 2023', billed: 2350000, collected: 1786000, denied: 294000, appealed: 117500, netRevenue: 1740000, collectionRate: 74.0 },
  { month: 'Nov 2023', billed: 2420000, collected: 1816000, denied: 290000, appealed: 121000, netRevenue: 1770000, collectionRate: 73.8 },
  { month: 'Dec 2023', billed: 2510000, collected: 1910000, denied: 302000, appealed: 125500, netRevenue: 1860000, collectionRate: 74.5 },
  { month: 'Jan 2024', billed: 2380000, collected: 1810000, denied: 286000, appealed: 119000, netRevenue: 1770000, collectionRate: 74.4 },
  { month: 'Feb 2024', billed: 2290000, collected: 1740000, denied: 275000, appealed: 114500, netRevenue: 1695000, collectionRate: 74.2 },
  { month: 'Mar 2024', billed: 2560000, collected: 1971000, denied: 308000, appealed: 128000, netRevenue: 1920000, collectionRate: 75.0 },
  { month: 'Apr 2024', billed: 2640000, collected: 2035000, denied: 316000, appealed: 132000, netRevenue: 1985000, collectionRate: 75.2 },
  { month: 'May 2024', billed: 2710000, collected: 2088000, denied: 325000, appealed: 135500, netRevenue: 2038000, collectionRate: 75.6 },
  { month: 'Jun 2024', billed: 2780000, collected: 2141000, denied: 334000, appealed: 139000, netRevenue: 2090000, collectionRate: 75.9 },
  { month: 'Jul 2024', billed: 2850000, collected: 2196000, denied: 342000, appealed: 142500, netRevenue: 2145000, collectionRate: 76.4 },
  { month: 'Aug 2024', billed: 2920000, collected: 2249000, denied: 350000, appealed: 146000, netRevenue: 2195000, collectionRate: 76.7 },
  { month: 'Sep 2024', billed: 2990000, collected: 2302000, denied: 359000, appealed: 149500, netRevenue: 2250000, collectionRate: 76.9 },
  { month: 'Oct 2024', billed: 3080000, collected: 2375000, denied: 370000, appealed: 154000, netRevenue: 2320000, collectionRate: 77.2 },
  { month: 'Nov 2024', billed: 3150000, collected: 2425000, denied: 378000, appealed: 157500, netRevenue: 2370000, collectionRate: 77.5 },
  { month: 'Dec 2024', billed: 3240000, collected: 2499000, denied: 389000, appealed: 162000, netRevenue: 2440000, collectionRate: 77.8 },
  { month: 'Jan 2025', billed: 3190000, collected: 2464000, denied: 383000, appealed: 159500, netRevenue: 2408000, collectionRate: 77.6 },
  { month: 'Feb 2025', billed: 3120000, collected: 2415000, denied: 374000, appealed: 156000, netRevenue: 2360000, collectionRate: 77.4 },
  { month: 'Mar 2025', billed: 3360000, collected: 2612000, denied: 403000, appealed: 168000, netRevenue: 2556000, collectionRate: 78.0 },
  { month: 'Apr 2025', billed: 3450000, collected: 2690000, denied: 414000, appealed: 172500, netRevenue: 2633000, collectionRate: 78.3 },
  { month: 'May 2025', billed: 3580000, collected: 2795000, denied: 430000, appealed: 179000, netRevenue: 2736000, collectionRate: 78.7 },
  { month: 'Jun 2025', billed: 3690000, collected: 2884000, denied: 443000, appealed: 184500, netRevenue: 2822000, collectionRate: 79.1 },
];

// ─── Mock Forecasts ──────────────────────────────────────────

export const mockForecasts: ForecastData[] = [
  { week: 'Week of Jan 6', predictedCensus: 342, actualCensus: 338, predictedStaff: 68, actualStaff: 66, accuracy: 97.2 },
  { week: 'Week of Jan 13', predictedCensus: 358, actualCensus: 362, predictedStaff: 72, actualStaff: 73, accuracy: 96.8 },
  { week: 'Week of Jan 20', predictedCensus: 371, actualCensus: 368, predictedStaff: 74, actualStaff: 74, accuracy: 98.1 },
  { week: 'Week of Jan 27', predictedCensus: 364, actualCensus: 370, predictedStaff: 73, actualStaff: 74, accuracy: 95.6 },
  { week: 'Week of Feb 3', predictedCensus: 348, actualCensus: 345, predictedStaff: 70, actualStaff: 69, accuracy: 97.8 },
  { week: 'Week of Feb 10', predictedCensus: 355, actualCensus: 351, predictedStaff: 71, actualStaff: 71, accuracy: 97.1 },
  { week: 'Week of Feb 17', predictedCensus: 368, actualCensus: 374, predictedStaff: 74, actualStaff: 75, accuracy: 95.3 },
  { week: 'Week of Feb 24', predictedCensus: 380, actualCensus: 376, predictedStaff: 76, actualStaff: 76, accuracy: 96.9 },
  { week: 'Week of Mar 3', predictedCensus: 391, actualCensus: null, predictedStaff: 78, actualStaff: null, accuracy: 0 },
  { week: 'Week of Mar 10', predictedCensus: 405, actualCensus: null, predictedStaff: 81, actualStaff: null, accuracy: 0 },
  { week: 'Week of Mar 17', predictedCensus: 412, actualCensus: null, predictedStaff: 82, actualStaff: null, accuracy: 0 },
  { week: 'Week of Mar 24', predictedCensus: 398, actualCensus: null, predictedStaff: 80, actualStaff: null, accuracy: 0 },
];

// ─── Mock Notifications ──────────────────────────────────────

export const mockNotifications: Notification[] = [
  { id: 'notif-001', type: 'danger', title: 'High Burnout Alert', message: 'Eli Watts (ICU Night) has reached a burnout score of 85. Immediate intervention recommended.', timestamp: '2025-06-04T07:30:00Z', read: false, module: 'nurseops' },
  { id: 'notif-002', type: 'warning', title: 'Overtime Threshold Exceeded', message: 'Wanda Nelson has logged 19 OT hours this week. Review schedule to prevent fatigue risk.', timestamp: '2025-06-04T07:45:00Z', read: false, module: 'nurseops' },
  { id: 'notif-003', type: 'danger', title: 'Claim Denied — Action Required', message: 'Claim CLM-006 for Harold Preston denied (CO-16). Missing discharge summary. Follow up by Jun 5.', timestamp: '2025-06-04T08:00:00Z', read: false, module: 'claimpilot' },
  { id: 'notif-004', type: 'success', title: 'Claim Approved', message: 'Claim CLM-004 for Robert Fitzgerald ($32,000) approved by Medicare. Payment expected within 14 days.', timestamp: '2025-06-04T08:15:00Z', read: false, module: 'claimpilot' },
  { id: 'notif-005', type: 'warning', title: 'Coverage Gap Detected', message: 'ICU Night shift on June 7 is understaffed by 2 nurses. Open shifts need immediate coverage.', timestamp: '2025-06-04T08:30:00Z', read: false, module: 'nurseops' },
  { id: 'notif-006', type: 'info', title: 'AR Aging Alert', message: '12 claims have exceeded 90 days in AR. Total at-risk revenue: $412,000. Review recommended.', timestamp: '2025-06-04T09:00:00Z', read: false, module: 'claimpilot' },
  { id: 'notif-007', type: 'success', title: 'Appeal Won', message: 'Appeal for CLM-056 (Carl Stevenson, $41,000) has been approved by UnitedHealthcare. Posting payment.', timestamp: '2025-06-04T09:15:00Z', read: true, module: 'claimpilot' },
  { id: 'notif-008', type: 'warning', title: 'High Attrition Risk', message: '6 nurses currently rated High attrition risk. Review engagement programs for ICU and ER units.', timestamp: '2025-06-04T09:30:00Z', read: false, module: 'nurseops' },
  { id: 'notif-009', type: 'info', title: 'Monthly Revenue Summary', message: 'May 2025 net revenue: $2,736,000. Collection rate improved to 78.7% vs 78.3% in April.', timestamp: '2025-06-04T10:00:00Z', read: true, module: 'claimpilot' },
  { id: 'notif-010', type: 'danger', title: 'Claim Filing Deadline', message: 'CLM-074 (Dennis Walsh) filing deadline is in 3 days. Submit appeal immediately or risk write-off.', timestamp: '2025-06-04T10:30:00Z', read: false, module: 'claimpilot' },
  { id: 'notif-011', type: 'success', title: 'Staffing Forecast Accurate', message: 'Feb 24 census forecast was 98.7% accurate. AI staffing model performing above target.', timestamp: '2025-06-03T16:00:00Z', read: true, module: 'nurseops' },
  { id: 'notif-012', type: 'warning', title: 'Medicaid Denial Rate Spike', message: 'Medicaid denial rate rose to 22% this month, up from 18%. Review common denial codes for pattern.', timestamp: '2025-06-03T14:00:00Z', read: true, module: 'claimpilot' },
  { id: 'notif-013', type: 'info', title: 'New Nurse Onboarded', message: 'Hannah Zimmerman has been added to Oncology Evening shift. Schedule updated automatically.', timestamp: '2025-06-03T11:00:00Z', read: true, module: 'nurseops' },
  { id: 'notif-014', type: 'danger', title: 'System Alert: Batch Upload Failed', message: 'June 3 claim batch upload failed due to NPI validation error on 4 claims. Re-upload required.', timestamp: '2025-06-03T09:00:00Z', read: true, module: 'system' },
  { id: 'notif-015', type: 'success', title: 'Contract Rate Renewed', message: 'Blue Cross Blue Shield contract renewed at 82% reimbursement rate, effective July 1, 2025.', timestamp: '2025-06-02T15:00:00Z', read: true, module: 'system' },
];
