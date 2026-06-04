import React, { useState } from 'react';
import {
  FileText, Download, Calendar, Filter, Sparkles, RefreshCw,
  Search, Play, CheckCircle, Clock, Trash
} from 'lucide-react';
import PageHeader from '../../components/shared/PageHeader';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { toast } from 'sonner';

const REPORT_TEMPLATES = [
  { id: 'rep-001', name: 'Executive Operations Summary', desc: 'High-level C-Suite report compiling monthly revenue metrics, nursing staff levels, and forecast accuracy rates.', category: 'executive', lastRun: '2025-06-01' },
  { id: 'rep-002', name: 'Payer Denial Scorecard', desc: 'Breakdown of denials by insurer, highlighting underperforming contracts and appeal win rates.', category: 'revenue', lastRun: '2025-05-28' },
  { id: 'rep-003', name: 'Workforce Fatigue & Burnout', desc: 'Department-level analytics flagging high overtime thresholds, satisfaction logs, and retention estimates.', category: 'workforce', lastRun: '2025-06-03' },
  { id: 'rep-004', name: 'HIPAA Compliance Audit Log', desc: 'System-wide user session accesses, multi-factor logins, and EHR integration transaction logs.', category: 'compliance', lastRun: '2025-05-15' }
];

const ARCHIVE = [
  { name: 'May Executive Summary.pdf', date: '2025-06-01', size: '2.4 MB', type: 'PDF' },
  { name: 'Q1 Claims Breakdown.xlsx', date: '2025-04-15', size: '1.2 MB', type: 'EXCEL' },
  { name: 'ICU Shift Coverage Log.csv', date: '2025-05-20', size: '482 KB', type: 'CSV' }
];

const ReportsCenter: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'executive' | 'revenue' | 'workforce' | 'compliance'>('executive');
  const [generatingId, setGeneratingId] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [archive, setArchive] = useState(ARCHIVE);

  const handleGenerate = (reportId: string, name: string) => {
    setGeneratingId(reportId);
    setProgress(0);

    // Simulate progress bar increments
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 20;
      });
    }, 200);

    setTimeout(() => {
      setGeneratingId(null);
      toast.success(`Successfully generated "${name}"!`);
      // Trigger PDF or Excel export depending on report ID
      if (reportId === 'rep-002') {
        exportExcel(name);
      } else {
        exportPDF(name);
      }
      // Add to archive
      const fileExt = reportId === 'rep-002' ? 'xlsx' : 'pdf';
      const fileType = reportId === 'rep-002' ? 'EXCEL' : 'PDF';
      setArchive(prev => [
        { name: `${name}.${fileExt}`, date: new Date().toISOString().split('T')[0], size: '1.8 MB', type: fileType },
        ...prev
      ]);
    }, 1400);
  };

  const exportPDF = (title: string) => {
    try {
      const doc = new jsPDF();
      // Brand Watermark/Header
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(20);
      doc.setTextColor(27, 42, 74);
      doc.text('HYPHENE HealthOS', 14, 20);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(128, 128, 128);
      doc.text('Intelligent AI Operating System for Healthcare Operations', 14, 26);
      doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 32);

      // Divider line
      doc.setDrawColor(200, 200, 200);
      doc.line(14, 36, 196, 36);

      // Document Title
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(59, 158, 212);
      doc.text(title, 14, 46);

      // Sample Data table
      autoTable(doc, {
        startY: 54,
        head: [['Metric', 'Current Value', 'Target Value', 'Variance']],
        body: [
          ['Clean Claim Rate', '97.3%', '95.0%', '+2.3%'],
          ['Avg Days in AR', '28.4 days', '30.0 days', '-1.6 days'],
          ['Nursing Coverage Rate', '91.2%', '95.0%', '-3.8%'],
          ['Avg Burnout Index', '61.4/100', '50.0/100', '+11.4'],
          ['Forecast Accuracy', '94.2%', '90.0%', '+4.2%']
        ],
        theme: 'striped',
        headStyles: { fillColor: [27, 42, 74] }
      });

      // Footer
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text('Page 1 of 1 • Powered by HYPHENE Technologies', 14, 285);

      doc.save(`${title.replace(/\s+/g, '_')}.pdf`);
    } catch (e) {
      console.error(e);
      toast.error('Failed to generate PDF. Check browser compatibility.');
    }
  };

  const exportExcel = (title: string) => {
    try {
      const data = [
        ['Payer Name', 'Total Billed ($)', 'Total Paid ($)', 'Denial Rate (%)', 'Avg Payment (Days)'],
        ['Medicare', 12100000, 8200000, 8, 14],
        ['UnitedHealthcare', 6200000, 4820000, 12, 22],
        ['Blue Cross Blue Shield', 6900000, 5640000, 9, 18],
        ['Aetna', 4200000, 3150000, 15, 25],
        ['Cigna', 2850000, 2100000, 17, 28]
      ];
      const worksheet = XLSX.utils.aoa_to_sheet(data);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Payer Scorecard');
      XLSX.writeFile(workbook, `${title.replace(/\s+/g, '_')}.xlsx`);
    } catch (e) {
      console.error(e);
      toast.error('Failed to generate Excel sheet.');
    }
  };

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Reports Center"
        subtitle="Download operational summaries, billing tables, and workforce audits"
        module="executive"
      />

      {/* Tabs */}
      <div className="flex border-b border-white/10">
        {(['executive', 'revenue', 'workforce', 'compliance'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-all capitalize ${
              activeTab === cat
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            {cat} Reports
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Template List */}
        <div className="glass-card p-6 lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <FileText size={18} className="text-blue-400" />
            <h3 className="text-md font-semibold text-white">Available Templates</h3>
          </div>

          <div className="space-y-4">
            {REPORT_TEMPLATES.filter((r) => activeTab === 'executive' || r.category === activeTab).map((rep) => (
              <div key={rep.id} className="p-4 bg-white/3 border border-white/5 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1 space-y-1">
                  <h4 className="text-sm font-semibold text-white">{rep.name}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{rep.desc}</p>
                  <p className="text-[10px] text-gray-500">Last compiled: {rep.lastRun}</p>
                </div>

                <div className="flex-shrink-0 flex items-center gap-2">
                  {generatingId === rep.id ? (
                    <div className="flex flex-col items-end w-32 space-y-1">
                      <span className="text-[10px] text-blue-400">Compiling {progress}%</span>
                      <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-blue-400 h-full rounded-full transition-all duration-200" style={{ width: `${progress}%` }} />
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleGenerate(rep.id, rep.name)}
                      className="btn-primary py-2 px-3 text-xs flex items-center gap-1.5"
                    >
                      <Play size={11} />
                      Generate
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Archive Panel */}
        <div className="glass-card p-6 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Clock size={18} className="text-gray-400" />
            <h3 className="text-md font-semibold text-white">Recent Downloads</h3>
          </div>

          <div className="space-y-3">
            {archive.map((file, idx) => (
              <div key={idx} className="p-3 bg-white/3 border border-white/5 rounded-xl flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{file.name}</p>
                  <p className="text-[10px] text-gray-400">{file.date} • {file.size}</p>
                </div>
                <button
                  onClick={() => toast.success(`Re-downloading ${file.name}`)}
                  className="p-1.5 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white rounded-lg border border-white/10 transition-colors"
                >
                  <Download size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsCenter;
