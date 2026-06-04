import React, { useState } from 'react';
import {
  FileText, Sparkles, Download, Copy, Mail, Plus, CheckCircle,
  Clock, AlertCircle, Play, X, ChevronRight, Check
} from 'lucide-react';
import PageHeader from '../../components/shared/PageHeader';
import { toast } from 'sonner';

const STATS = [
  { label: 'Active Appeals', value: '47' },
  { label: 'Total Value in Appeal', value: '$892,400' },
  { label: 'AI Success Rate', value: '68.4%' },
  { label: 'Revenue Recovered YTD', value: '$604,200' }
];

const MOCK_DENIED_CLAIMS = [
  { id: 'clm-006', patient: 'Harold Preston', payer: 'Medicare', code: 'CO-16', reason: 'Missing clinical notes/document attachment', amount: 18900, prob: 85 },
  { id: 'clm-028', patient: 'Dennis Walsh', payer: 'UnitedHealthcare', code: 'PR-204', reason: 'Experimental or investigational treatment exclusion', amount: 41000, prob: 48 },
  { id: 'clm-048', patient: 'Franklin Ross', payer: 'Medicare', code: 'CO-50', reason: 'Medical necessity criteria not met', amount: 35000, prob: 72 },
  { id: 'clm-072', patient: 'Carl Stevenson', payer: 'Aetna', code: 'CO-97', reason: 'Duplicate claim submission', amount: 12400, prob: 95 }
];

const ONGOING_APPEALS = [
  { id: 'APP-102', patient: 'Carl Stevenson', payer: 'Aetna', amount: 28400, prob: 74, status: 'Submitted', date: '2025-06-02' },
  { id: 'APP-098', patient: 'William Simmons', payer: 'UnitedHealthcare', amount: 21000, prob: 80, status: 'Under Review', date: '2025-05-28' },
  { id: 'APP-094', patient: 'Dorothy Hawkins', payer: 'Medicare', amount: 14200, prob: 88, status: 'Responded (Won)', date: '2025-05-20' }
];

const AppealsGeneration: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedClaimId, setSelectedClaimId] = useState(MOCK_DENIED_CLAIMS[0].id);
  const [isGenerating, setIsGenerating] = useState(false);
  const [letterText, setLetterText] = useState('');
  const [copied, setCopied] = useState(false);
  const [appealsList, setAppealsList] = useState(ONGOING_APPEALS);

  const selectedClaim = MOCK_DENIED_CLAIMS.find(c => c.id === selectedClaimId) || MOCK_DENIED_CLAIMS[0];

  const handleOpenGenerate = (claimId: string) => {
    setSelectedClaimId(claimId);
    setLetterText('');
    setModalOpen(true);
  };

  const handleGenerateLetter = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
      setLetterText(
`HYPHENE Health System
1200 Medical Center Drive, Suite 400
Nashville, TN 37203

Date: ${today}

To: ${selectedClaim.payer} Claims Appeals Department
Re: Letter of Appeal for Claim Denial
Patient Name: ${selectedClaim.patient}
Claim ID: ${selectedClaim.id.toUpperCase()}
Date of Service: May 10, 2025
Denial Code: ${selectedClaim.code} (${selectedClaim.reason})
Total Claim Amount: $${selectedClaim.amount.toLocaleString()}

To Whom It May Concern,

We are writing on behalf of HYPHENE Health System to formally appeal the denial of the above-referenced claim. The claim was denied under code ${selectedClaim.code} stating: "${selectedClaim.reason}".

We respectfully dispute this denial. A thorough clinical review of the patient record demonstrates that the services provided were medically necessary, appropriate, and met all standard care guidelines. Patient ${selectedClaim.patient} was admitted with acute indicators that required direct clinical intervention, which is documented in detail in the attached discharge summary and laboratory reports.

Furthermore, code ${selectedClaim.code} does not accurately represent the clinical encounter. Based on the documentation, the primary diagnosis code was ${selectedClaim.code === 'CO-16' ? 'J18.9 (Pneumonia)' : 'M48.06 (Spinal Stenosis)'}, which is a fully covered service under the patient\'s insurance policy schedule.

Please re-evaluate this claim along with the attached supporting clinical charts. If you require any additional information or have further questions, please contact our Revenue Cycle Management department at (615) 555-0100.

Thank you for your prompt attention to this matter.

Sincerely,

Angela Russo
Billing Manager, HYPHENE Health System
Email: angela@hyphene.health`
      );
      toast.success('AI appeal letter generated successfully!');
    }, 1200);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(letterText);
    setCopied(true);
    toast.success('Letter copied to clipboard.');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    toast.success('Downloading appeal packet as PDF...');
  };

  const handleSendEmail = () => {
    // Add to ongoing list
    const newAppeal = {
      id: `APP-${Date.now().toString().slice(-3)}`,
      patient: selectedClaim.patient,
      payer: selectedClaim.payer,
      amount: selectedClaim.amount,
      prob: selectedClaim.prob,
      status: 'Submitted',
      date: new Date().toISOString().split('T')[0]
    };
    setAppealsList([newAppeal, ...appealsList]);
    setModalOpen(false);
    toast.success(`Appeal letter sent to ${selectedClaim.payer} successfully.`);
  };

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Appeals Generation"
        subtitle="AI-automated claims appeal writing and submission pipeline"
        module="claimpilot"
      />

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {STATS.map((s, idx) => (
          <div key={idx} className="glass-card p-6">
            <p className="text-sm text-gray-400 font-medium">{s.label}</p>
            <p className="text-2xl font-bold text-white mt-2">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Claims Eligible for Appeal */}
        <div className="glass-card p-6 lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle size={18} className="text-red-400" />
            <h3 className="text-md font-semibold text-white">Denials Eligible for Appeal</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 font-medium">
                  <th className="py-2.5 px-3">Patient</th>
                  <th className="py-2.5 px-3">Payer</th>
                  <th className="py-2.5 px-3">Reason</th>
                  <th className="py-2.5 px-3">Value</th>
                  <th className="py-2.5 px-3">AI Success Probability</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_DENIED_CLAIMS.map((c) => (
                  <tr key={c.id} className="border-b border-white/5 hover:bg-white/2 transition-all">
                    <td className="py-3 px-3 text-white font-medium">
                      <p>{c.patient}</p>
                      <span className="text-[10px] text-gray-500 font-mono">{c.id.toUpperCase()}</span>
                    </td>
                    <td className="py-3 px-3 text-gray-300">{c.payer}</td>
                    <td className="py-3 px-3">
                      <p className="text-xs text-white">{c.code}</p>
                      <p className="text-[11px] text-gray-400 line-clamp-1">{c.reason}</p>
                    </td>
                    <td className="py-3 px-3 text-white font-semibold">${c.amount.toLocaleString()}</td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-white/5 h-1.5 rounded-full overflow-hidden">
                          <div
                            className="bg-green-500 h-full rounded-full"
                            style={{
                              width: `${c.prob}%`,
                              backgroundColor: c.prob > 80 ? '#22C55E' : c.prob > 60 ? '#3B82F6' : '#F59E0B'
                            }}
                          />
                        </div>
                        <span className="text-xs text-gray-400">{c.prob}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button
                        onClick={() => handleOpenGenerate(c.id)}
                        className="px-2.5 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 text-xs font-semibold rounded-lg border border-blue-500/20 flex items-center gap-1.5 ml-auto transition-all"
                      >
                        <Sparkles size={11} />
                        Appeal
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side: Ongoing Appeals Pipeline */}
        <div className="glass-card p-6 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Clock size={18} className="text-blue-400" />
            <h3 className="text-md font-semibold text-white">Active Appeals Tracker</h3>
          </div>

          <div className="space-y-3">
            {appealsList.map((app) => (
              <div key={app.id} className="p-3 bg-white/3 rounded-xl border border-white/5 space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-xs font-semibold text-white">{app.patient}</h4>
                    <p className="text-[10px] text-gray-400">{app.payer} • {app.id}</p>
                  </div>
                  <span
                    className={`badge text-[9px] px-1.5 py-0.5 ${
                      app.status.startsWith('Responded') ? 'badge-success' :
                      app.status === 'Under Review' ? 'badge-info' : 'badge-warning'
                    }`}
                  >
                    {app.status}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-gray-400">Value: <strong className="text-white">${app.amount.toLocaleString()}</strong></span>
                  <span className="text-gray-400">Submitted: {app.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Generate Appeal Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="glass-card w-full max-w-3xl flex flex-col max-h-[90vh] overflow-hidden shadow-2xl animate-scale-up">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 flex-shrink-0">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-blue-400 animate-pulse" />
                <h3 className="text-lg font-semibold text-white">Generate Appeal Document</h3>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white/3 p-4 rounded-xl border border-white/5">
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">Patient Name</p>
                  <p className="text-sm font-semibold text-white mt-0.5">{selectedClaim.patient}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">Insurance Carrier</p>
                  <p className="text-sm font-semibold text-white mt-0.5">{selectedClaim.payer}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">Claim Amount</p>
                  <p className="text-sm font-semibold text-white mt-0.5">${selectedClaim.amount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">Denial Code / Reason</p>
                  <p className="text-xs font-semibold text-red-300 mt-0.5">
                    {selectedClaim.code}: {selectedClaim.reason}
                  </p>
                </div>
              </div>

              {!letterText ? (
                <div className="py-12 text-center space-y-4">
                  <FileText size={48} className="text-gray-500 mx-auto" />
                  <p className="text-sm text-gray-400">Click below to let HYPHENE AI analyze details and draft the appeal letter.</p>
                  <button
                    onClick={handleGenerateLetter}
                    disabled={isGenerating}
                    className="btn-primary flex items-center gap-2 mx-auto"
                  >
                    {isGenerating ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Analyzing Documentation & Writing...
                      </>
                    ) : (
                      <>
                        <Sparkles size={14} />
                        Draft Appeal Letter
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-400">Generated Draft Appeal Document</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleCopy}
                        className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-lg border border-white/10 text-xs flex items-center gap-1.5 transition-colors"
                      >
                        {copied ? <Check size={13} className="text-green-400" /> : <Copy size={13} />}
                        {copied ? 'Copied!' : 'Copy'}
                      </button>
                      <button
                        onClick={handleDownload}
                        className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-lg border border-white/10 text-xs flex items-center gap-1.5 transition-colors"
                      >
                        <Download size={13} />
                        PDF
                      </button>
                    </div>
                  </div>
                  <textarea
                    value={letterText}
                    onChange={(e) => setLetterText(e.target.value)}
                    className="w-full h-80 bg-white/3 border border-white/10 rounded-xl p-4 text-white text-xs font-mono outline-none focus:border-blue-500/30 focus:bg-white/5"
                  />
                </div>
              )}
            </div>

            {/* Footer */}
            {letterText && (
              <div className="px-6 py-4 border-t border-white/10 flex justify-end gap-3 flex-shrink-0">
                <button
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-white font-semibold rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendEmail}
                  className="btn-primary py-2 px-4 text-xs flex items-center gap-2"
                >
                  <Mail size={13} />
                  Submit Appeal
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AppealsGeneration;
