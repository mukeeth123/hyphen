import React, { useState, useCallback } from 'react';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts';
import {
  Shield, AlertTriangle, CheckCircle, XCircle,
  TrendingDown, Filter, RefreshCw, Eye, ChevronDown,
  Sparkles, DollarSign, Clock, Activity, AlertCircle,
} from 'lucide-react';
import KPICard from '../../components/shared/KPICard';
import ChartCard from '../../components/shared/ChartCard';

// ─── Types ────────────────────────────────────────────────────────────────────
type RiskLevel = 'low' | 'medium' | 'high';
type Payer = 'Medicare' | 'Medicaid' | 'Blue Cross' | 'Aetna' | 'Cigna' | 'UnitedHealth' | 'All';

interface ClaimRisk {
  id: string;
  patient: string;
  payer: Exclude<Payer, 'All'>;
  amount: number;
  icdCode: string;
  icdDesc: string;
  riskLevel: RiskLevel;
  denialProbability: number;
  recommendedAction: string;
  serviceDate: string;
}

// ─── Risk Distribution data ───────────────────────────────────────────────────
const riskDist = [
  { name: 'Low Risk', value: 68, color: '#22C55E' },
  { name: 'Medium Risk', value: 20, color: '#F59E0B' },
  { name: 'High Risk', value: 12, color: '#EF4444' },
];

// ─── Risk Factors ─────────────────────────────────────────────────────────────
const riskFactors = [
  { factor: 'Missing Prior Authorization', impact: 34, color: '#EF4444' },
  { factor: 'Non-covered Service', impact: 22, color: '#F59E0B' },
  { factor: 'Coding Specificity Gap', impact: 18, color: '#F59E0B' },
  { factor: 'Timely Filing Risk', impact: 14, color: '#3B9ED4' },
  { factor: 'Eligibility Mismatch', impact: 11, color: '#A78BFA' },
  { factor: 'Bundling Conflict', impact: 8, color: '#8A9BC0' },
  { factor: 'Duplicate Claim Flag', impact: 6, color: '#8A9BC0' },
];

// ─── Payer risk profiles ──────────────────────────────────────────────────────
const payerRiskProfiles = [
  { payer: 'Medicare', denialRisk: 18, avgDenialDays: 28, topReason: 'Missing Auth', claimsAtRisk: 74 },
  { payer: 'Medicaid', denialRisk: 31, avgDenialDays: 42, topReason: 'Eligibility', claimsAtRisk: 89 },
  { payer: 'Blue Cross', denialRisk: 14, avgDenialDays: 18, topReason: 'Coding Error', claimsAtRisk: 31 },
  { payer: 'Aetna', denialRisk: 22, avgDenialDays: 24, topReason: 'Prior Auth', claimsAtRisk: 44 },
  { payer: 'Cigna', denialRisk: 17, avgDenialDays: 21, topReason: 'Bundling', claimsAtRisk: 24 },
  { payer: 'UnitedHealth', denialRisk: 28, avgDenialDays: 32, topReason: 'Med. Necessity', claimsAtRisk: 25 },
];

// ─── Generate 20 claim risks ──────────────────────────────────────────────────
const generateClaims = (): ClaimRisk[] => [
  { id: 'CLM-08831', patient: 'Robert Harrington', payer: 'Medicare', amount: 4280, icdCode: 'E11.65', icdDesc: 'Type 2 DM w/ Hyperglycemia', riskLevel: 'low', denialProbability: 8, recommendedAction: 'Submit as-is', serviceDate: '2026-05-28' },
  { id: 'CLM-08832', patient: 'Diana Flores', payer: 'Blue Cross', amount: 18750, icdCode: 'I25.10', icdDesc: 'CAD – Native Artery', riskLevel: 'medium', denialProbability: 42, recommendedAction: 'Verify auth status', serviceDate: '2026-05-29' },
  { id: 'CLM-08833', patient: 'Samuel Okonkwo', payer: 'Medicare', amount: 32400, icdCode: 'M17.11', icdDesc: 'OA – Right Knee', riskLevel: 'high', denialProbability: 87, recommendedAction: 'Obtain prior auth NOW', serviceDate: '2026-05-25' },
  { id: 'CLM-08834', patient: 'Maria Gutierrez', payer: 'Medicaid', amount: 2850, icdCode: 'Z34.32', icdDesc: '32 Wks Gestation', riskLevel: 'low', denialProbability: 12, recommendedAction: 'Submit as-is', serviceDate: '2026-05-30' },
  { id: 'CLM-08835', patient: 'David Kim', payer: 'Aetna', amount: 1920, icdCode: 'G43.909', icdDesc: 'Migraine Unspecified', riskLevel: 'medium', denialProbability: 38, recommendedAction: 'Add specificity to code', serviceDate: '2026-05-26' },
  { id: 'CLM-08836', patient: 'Angela Torres', payer: 'Cigna', amount: 7640, icdCode: 'J18.9', icdDesc: 'Pneumonia Unspecified', riskLevel: 'low', denialProbability: 15, recommendedAction: 'Verify coding', serviceDate: '2026-06-01' },
  { id: 'CLM-08837', patient: 'Mark Patterson', payer: 'Medicare', amount: 11200, icdCode: 'N18.5', icdDesc: 'CKD Stage 5', riskLevel: 'high', denialProbability: 74, recommendedAction: 'Add medical necessity docs', serviceDate: '2026-05-20' },
  { id: 'CLM-08838', patient: 'Linda Chen', payer: 'UnitedHealth', amount: 5480, icdCode: 'F32.9', icdDesc: 'Major Depressive Disorder', riskLevel: 'high', denialProbability: 81, recommendedAction: 'Verify eligibility first', serviceDate: '2026-05-27' },
  { id: 'CLM-08839', patient: 'James Mitchell', payer: 'Blue Cross', amount: 3920, icdCode: 'K57.30', icdDesc: 'Diverticulosis', riskLevel: 'low', denialProbability: 11, recommendedAction: 'Submit as-is', serviceDate: '2026-06-02' },
  { id: 'CLM-08840', patient: 'Sarah Williams', payer: 'Aetna', amount: 24600, icdCode: 'C34.10', icdDesc: 'Lung Cancer – Upper Lobe', riskLevel: 'medium', denialProbability: 45, recommendedAction: 'Obtain PA for chemo', serviceDate: '2026-05-31' },
  { id: 'CLM-08841', patient: 'Thomas Brady', payer: 'Medicare', amount: 9800, icdCode: 'I50.9', icdDesc: 'Heart Failure Unspecified', riskLevel: 'medium', denialProbability: 55, recommendedAction: 'Add specificity – systolic vs diastolic', serviceDate: '2026-05-30' },
  { id: 'CLM-08842', patient: 'Helen Park', payer: 'Medicaid', amount: 1640, icdCode: 'Z00.00', icdDesc: 'Adult Preventive Visit', riskLevel: 'low', denialProbability: 6, recommendedAction: 'Submit as-is', serviceDate: '2026-06-01' },
  { id: 'CLM-08843', patient: 'Carlos Rivera', payer: 'Cigna', amount: 4290, icdCode: 'M54.5', icdDesc: 'Low Back Pain', riskLevel: 'high', denialProbability: 68, recommendedAction: 'Medical necessity letter required', serviceDate: '2026-05-28' },
  { id: 'CLM-08844', patient: 'Patricia Lee', payer: 'Blue Cross', amount: 6150, icdCode: 'E11.649', icdDesc: 'T2DM w/ Hypoglycemia', riskLevel: 'medium', denialProbability: 39, recommendedAction: 'Ensure lab results attached', serviceDate: '2026-05-27' },
  { id: 'CLM-08845', patient: 'George Adams', payer: 'Medicare', amount: 28700, icdCode: 'Z96.641', icdDesc: 'Right Hip Arthroplasty', riskLevel: 'high', denialProbability: 76, recommendedAction: 'Prior auth expired – renew', serviceDate: '2026-05-24' },
  { id: 'CLM-08846', patient: 'Nancy White', payer: 'UnitedHealth', amount: 2100, icdCode: 'J30.9', icdDesc: 'Allergic Rhinitis', riskLevel: 'low', denialProbability: 14, recommendedAction: 'Submit as-is', serviceDate: '2026-06-02' },
  { id: 'CLM-08847', patient: 'Frank Thompson', payer: 'Aetna', amount: 8920, icdCode: 'G35', icdDesc: 'Multiple Sclerosis', riskLevel: 'medium', denialProbability: 47, recommendedAction: 'Attach neuro eval', serviceDate: '2026-05-29' },
  { id: 'CLM-08848', patient: 'Emma Davis', payer: 'Medicaid', amount: 3640, icdCode: 'Z51.11', icdDesc: 'Chemo Admin Encounter', riskLevel: 'medium', denialProbability: 52, recommendedAction: 'Auth for each infusion session', serviceDate: '2026-05-31' },
  { id: 'CLM-08849', patient: 'Michael Brown', payer: 'Medicare', amount: 14200, icdCode: 'S72.001A', icdDesc: 'Hip Fracture – Initial', riskLevel: 'low', denialProbability: 9, recommendedAction: 'Submit as-is', serviceDate: '2026-06-01' },
  { id: 'CLM-08850', patient: 'Rachel Green', payer: 'Cigna', amount: 5580, icdCode: 'K74.60', icdDesc: 'Unspecified Cirrhosis', riskLevel: 'high', denialProbability: 72, recommendedAction: 'Add etiology code + liver function labs', serviceDate: '2026-05-26' },
];

const allClaims = generateClaims();

// ─── Risk badge ───────────────────────────────────────────────────────────────
const RiskBadge: React.FC<{ level: RiskLevel }> = ({ level }) => {
  const map: Record<RiskLevel, { cls: string; label: string }> = {
    low: { cls: 'badge-success', label: 'Low Risk' },
    medium: { cls: 'badge-warning', label: 'Medium Risk' },
    high: { cls: 'badge-danger', label: 'High Risk' },
  };
  return <span className={`badge ${map[level].cls}`}>{map[level].label}</span>;
};

// ─── Denial probability bar ───────────────────────────────────────────────────
const DenialBar: React.FC<{ value: number }> = ({ value }) => {
  const color = value >= 70 ? '#EF4444' : value >= 40 ? '#F59E0B' : '#22C55E';
  return (
    <div className="flex items-center gap-2">
      <div className="progress-bar flex-1" style={{ minWidth: 60 }}>
        <div style={{ height: '100%', width: `${value}%`, borderRadius: 99, background: color, transition: 'width 0.8s ease' }} />
      </div>
      <span className="text-xs font-bold w-8 text-right" style={{ color }}>{value}%</span>
    </div>
  );
};

// ─── Component ────────────────────────────────────────────────────────────────
const DenialPrediction: React.FC = () => {
  const [claims, setClaims] = useState<ClaimRisk[]>(allClaims);
  const [riskFilter, setRiskFilter] = useState<RiskLevel | 'all'>('all');
  const [payerFilter, setPayerFilter] = useState<Payer>('All');
  const [isRunning, setIsRunning] = useState(false);
  const [viewingClaim, setViewingClaim] = useState<ClaimRisk | null>(null);

  const handleRunPrediction = useCallback(() => {
    setIsRunning(true);
    setTimeout(() => {
      // Slightly randomize denial probabilities to simulate model refresh
      setClaims((prev) =>
        prev.map((c) => ({
          ...c,
          denialProbability: Math.min(100, Math.max(1,
            c.denialProbability + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 5)
          )),
        }))
      );
      setIsRunning(false);
    }, 2200);
  }, []);

  const filteredClaims = claims.filter((c) => {
    const matchRisk = riskFilter === 'all' || c.riskLevel === riskFilter;
    const matchPayer = payerFilter === 'All' || c.payer === payerFilter;
    return matchRisk && matchPayer;
  });

  const highRiskClaims = claims.filter((c) => c.riskLevel === 'high');
  const highRiskAmount = highRiskClaims.reduce((sum, c) => sum + c.amount, 0);
  const addressableAmount = highRiskClaims.slice(0, 5).reduce((sum, c) => sum + c.amount, 0);

  const rowStyle = (level: RiskLevel) => ({
    borderLeft: `2px solid ${level === 'high' ? '#EF444440' : level === 'medium' ? '#F59E0B40' : 'transparent'}`,
  });

  return (
    <div className="p-6 space-y-6 animate-slide-up">

      {/* ── Page Header ───────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-white px-2 py-1 rounded-xl shadow-md flex items-center justify-center border border-white/10">
            <img src="/Claimpilot.png" alt="ClaimPilot" className="h-11 object-contain" />
          </div>
          <div>
            <h1 className="text-xl font-bold" style={{ color: 'var(--hyphene-blue)' }}>Denial Prediction</h1>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              AI-powered claim denial risk analysis — HYPHENE Prediction Engine v3.1
            </p>
          </div>
        </div>
        <button
          onClick={handleRunPrediction}
          disabled={isRunning}
          className="btn-primary gap-2"
        >
          {isRunning ? (
            <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Running Prediction...</>
          ) : (
            <><Sparkles size={15} /> Run Prediction</>
          )}
        </button>
      </div>

      {/* ── Header Metrics ────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Claims Analyzed" value={847} trend={14.2} trendLabel="this batch" icon={Activity} color="blue" />
        <KPICard title="Predicted Denial Rate" value={12.4} suffix="%" trend={-1.8} trendLabel="vs last run" icon={TrendingDown} color="red" />
        <KPICard title="Model Accuracy" value={94} suffix="%" trend={0.8} trendLabel="F1 score" icon={Shield} color="green" />
        <KPICard title="Revenue at Risk" value={2100000} prefix="$" trend={8.4} trendLabel="vs last month" icon={DollarSign} color="yellow" />
      </div>

      {/* ── Charts Row ────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">

        {/* Risk Distribution Pie */}
        <div className="xl:col-span-2">
          <ChartCard title="Risk Distribution" subtitle="Current claim batch" height={320}>
            <div className="flex flex-col items-center h-full justify-center gap-4">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={riskDist} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                    {riskDist.map((e, i) => (
                      <Cell key={i} fill={e.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => [`${v}%`, 'Share']} contentStyle={{ background: 'var(--surface-card)', border: '1px solid var(--surface-border)', borderRadius: 8, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-3 gap-3 w-full">
                {riskDist.map((r) => (
                  <div key={r.name} className="text-center p-2 rounded-lg" style={{ background: `${r.color}12`, border: `1px solid ${r.color}30` }}>
                    <div className="text-lg font-bold" style={{ color: r.color }}>{r.value}%</div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{r.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </ChartCard>
        </div>

        {/* Risk Factors Bar */}
        <div className="xl:col-span-3">
          <ChartCard title="Top Denial Risk Factors" subtitle="Impact score by factor" height={320}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={riskFactors}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,45,69,0.6)" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} domain={[0, 40]} />
                <YAxis type="category" dataKey="factor" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} width={130} />
                <Tooltip contentStyle={{ background: 'var(--surface-card)', border: '1px solid var(--surface-border)', borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="impact" name="Impact Score" radius={[0, 4, 4, 0]}>
                  {riskFactors.map((f, i) => (
                    <Cell key={i} fill={f.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

      {/* ── Predictive Insight Banner ─────────────────────────────────────── */}
      <div className="p-4 rounded-xl flex items-start gap-4" style={{ background: 'rgba(59,158,212,0.08)', border: '1px solid rgba(59,158,212,0.2)' }}>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(59,158,212,0.15)' }}>
          <Sparkles size={18} style={{ color: 'var(--hyphene-blue)' }} />
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            AI Prediction: Address {highRiskClaims.slice(0, 5).length} high-risk claims to save ${addressableAmount.toLocaleString()}
          </p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
            HYPHENE identified {highRiskClaims.length} claims with denial probability above 70%. The top 5 alone represent $
            {addressableAmount.toLocaleString()} in at-risk revenue. Recommended: obtain prior authorizations immediately and add
            specificity to vague diagnosis codes before submission.
          </p>
        </div>
        <button className="btn-primary text-xs flex-shrink-0">Resolve All →</button>
      </div>

      {/* ── Payer Risk Profiles ───────────────────────────────────────────── */}
      <div className="glass-card overflow-hidden">
        <div className="px-5 py-4" style={{ borderBottom: '1px solid rgba(30,45,69,0.6)' }}>
          <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Payer-Specific Risk Profiles</h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Denial risk by payer — current period</p>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Payer</th>
                <th>Denial Risk</th>
                <th>Avg Denial Days</th>
                <th>Top Denial Reason</th>
                <th>Claims at Risk</th>
              </tr>
            </thead>
            <tbody>
              {payerRiskProfiles.map((p) => (
                <tr key={p.payer}>
                  <td className="font-semibold">{p.payer}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="progress-bar" style={{ width: 80 }}>
                        <div style={{
                          height: '100%', width: `${p.denialRisk}%`, borderRadius: 99,
                          background: p.denialRisk > 25 ? '#EF4444' : p.denialRisk > 15 ? '#F59E0B' : '#22C55E'
                        }} />
                      </div>
                      <span className="text-xs font-semibold" style={{
                        color: p.denialRisk > 25 ? '#EF4444' : p.denialRisk > 15 ? '#F59E0B' : '#22C55E'
                      }}>{p.denialRisk}%</span>
                    </div>
                  </td>
                  <td style={{ color: p.avgDenialDays > 35 ? '#EF4444' : 'var(--text-primary)' }}>{p.avgDenialDays}d</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{p.topReason}</td>
                  <td>
                    <span className={`badge ${p.claimsAtRisk > 70 ? 'badge-danger' : p.claimsAtRisk > 35 ? 'badge-warning' : 'badge-info'}`}>
                      {p.claimsAtRisk} claims
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Claims Risk Table ─────────────────────────────────────────────── */}
      <div className="glass-card overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-4 gap-3"
          style={{ borderBottom: '1px solid rgba(30,45,69,0.6)' }}>
          <div>
            <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Claim Risk Analysis</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Showing {filteredClaims.length} of {claims.length} claims
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Filter size={12} style={{ color: 'var(--text-muted)' }} />
            <select
              className="input-field text-xs py-1.5"
              style={{ width: 130 }}
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value as RiskLevel | 'all')}
            >
              <option value="all">All Risk Levels</option>
              <option value="high">High Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="low">Low Risk</option>
            </select>
            <select
              className="input-field text-xs py-1.5"
              style={{ width: 130 }}
              value={payerFilter}
              onChange={(e) => setPayerFilter(e.target.value as Payer)}
            >
              <option value="All">All Payers</option>
              <option value="Medicare">Medicare</option>
              <option value="Medicaid">Medicaid</option>
              <option value="Blue Cross">Blue Cross</option>
              <option value="Aetna">Aetna</option>
              <option value="Cigna">Cigna</option>
              <option value="UnitedHealth">UnitedHealth</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Payer</th>
                <th>Amount</th>
                <th>ICD Code</th>
                <th>Risk Level</th>
                <th>Denial Probability</th>
                <th>Recommended Action</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredClaims.map((c) => (
                <tr key={c.id} style={rowStyle(c.riskLevel)}>
                  <td>
                    <div className="font-medium text-xs">{c.patient}</div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{c.id}</div>
                  </td>
                  <td style={{ color: 'var(--text-secondary)' }}>{c.payer}</td>
                  <td className="font-semibold">${c.amount.toLocaleString()}</td>
                  <td>
                    <div className="font-mono text-xs px-1.5 py-0.5 rounded inline-block"
                      style={{ background: 'rgba(59,158,212,0.1)', color: 'var(--hyphene-blue)' }}>
                      {c.icdCode}
                    </div>
                    <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{c.icdDesc}</div>
                  </td>
                  <td><RiskBadge level={c.riskLevel} /></td>
                  <td style={{ minWidth: 120 }}><DenialBar value={c.denialProbability} /></td>
                  <td>
                    <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{c.recommendedAction}</span>
                  </td>
                  <td>
                    <button
                      onClick={() => setViewingClaim(c)}
                      className="flex items-center gap-1 text-xs btn-secondary py-1 px-2"
                    >
                      <Eye size={11} /> Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Detail Modal ──────────────────────────────────────────────────── */}
      {viewingClaim && (
        <div className="modal-overlay" onClick={() => setViewingClaim(null)}>
          <div className="modal-content p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>Claim Risk Details</h2>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{viewingClaim.id}</p>
              </div>
              <button onClick={() => setViewingClaim(null)} className="btn-secondary py-1 px-3 text-xs">
                <XCircle size={12} /> Close
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              {[
                { label: 'Patient', value: viewingClaim.patient },
                { label: 'Payer', value: viewingClaim.payer },
                { label: 'Claim Amount', value: `$${viewingClaim.amount.toLocaleString()}` },
                { label: 'Service Date', value: viewingClaim.serviceDate },
                { label: 'ICD-10 Code', value: viewingClaim.icdCode },
                { label: 'Diagnosis', value: viewingClaim.icdDesc },
              ].map((f) => (
                <div key={f.label} className="p-3 rounded-lg" style={{ background: 'var(--surface-raised)' }}>
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{f.label}</div>
                  <div className="text-sm font-semibold mt-0.5" style={{ color: 'var(--text-primary)' }}>{f.value}</div>
                </div>
              ))}
            </div>
            <div className="p-4 rounded-xl mb-4" style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold" style={{ color: '#EF4444' }}>Denial Probability</span>
                <span className="text-lg font-bold" style={{ color: '#EF4444' }}>{viewingClaim.denialProbability}%</span>
              </div>
              <DenialBar value={viewingClaim.denialProbability} />
            </div>
            <div className="p-4 rounded-xl" style={{ background: 'rgba(59,158,212,0.08)', border: '1px solid rgba(59,158,212,0.2)' }}>
              <p className="text-xs font-semibold mb-1" style={{ color: 'var(--hyphene-blue)' }}>AI Recommendation</p>
              <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{viewingClaim.recommendedAction}</p>
            </div>
          </div>
        </div>
      )}


    </div>
  );
};

export default DenialPrediction;
