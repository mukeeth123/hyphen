import React, { useState, useRef, useEffect } from 'react';
import {
  Download,
  FileText,
  FileSpreadsheet,
  Printer,
  Table2,
  ChevronDown,
} from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

interface ExportButtonProps {
  data: Record<string, unknown>[];
  filename?: string;
  title?: string;
  columns?: { key: string; label: string }[];
}

const ExportButton: React.FC<ExportButtonProps> = ({
  data,
  filename = 'export',
  title = 'Export',
  columns,
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const getHeaders = () => columns?.map((c) => c.label) ?? (data.length > 0 ? Object.keys(data[0]) : []);
  const getKeys = () => columns?.map((c) => c.key) ?? (data.length > 0 ? Object.keys(data[0]) : []);

  const getRows = () => {
    const keys = getKeys();
    return data.map((row) => keys.map((k) => String(row[k] ?? '')));
  };

  const exportCSV = () => {
    const headers = getHeaders();
    const rows = getRows();
    const csv = [headers.join(','), ...rows.map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setOpen(false);
  };

  const exportExcel = () => {
    const headers = getHeaders();
    const rows = getRows();
    const wsData = [headers, ...rows];
    const ws = XLSX.utils.aoa_to_sheet(wsData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    XLSX.writeFile(wb, `${filename}.xlsx`);
    setOpen(false);
  };

  const exportPDF = () => {
    const doc = new jsPDF({ orientation: 'landscape' });
    doc.setFontSize(13);
    doc.setTextColor(240, 244, 255);
    doc.text(title, 14, 14);
    autoTable(doc, {
      head: [getHeaders()],
      body: getRows(),
      startY: 20,
      styles: { fontSize: 8, textColor: [240, 244, 255], fillColor: [21, 30, 45] },
      headStyles: { fillColor: [59, 158, 212], textColor: [255, 255, 255], fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [26, 36, 56] },
    });
    doc.save(`${filename}.pdf`);
    setOpen(false);
  };

  const handlePrint = () => {
    window.print();
    setOpen(false);
  };

  return (
    <div className="relative inline-block" ref={ref}>
      <button
        className="btn-primary"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="true"
        aria-expanded={open}
      >
        <Download size={14} />
        Export
        <ChevronDown
          size={13}
          style={{
            marginLeft: 2,
            transition: 'transform 0.2s',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        />
      </button>

      {open && (
        <div
          className="dropdown-menu absolute right-0 mt-2 animate-slide-up"
          style={{ zIndex: 200, minWidth: '190px' }}
        >
          <button className="dropdown-item w-full text-left" onClick={exportPDF}>
            <FileText size={14} style={{ color: '#EF4444' }} />
            Download PDF
          </button>
          <button className="dropdown-item w-full text-left" onClick={exportExcel}>
            <FileSpreadsheet size={14} style={{ color: '#22C55E' }} />
            Download Excel
          </button>
          <button className="dropdown-item w-full text-left" onClick={exportCSV}>
            <Table2 size={14} style={{ color: '#3B9ED4' }} />
            Download CSV
          </button>
          <div style={{ borderTop: '1px solid rgba(30,45,69,0.6)', margin: '4px 0' }} />
          <button className="dropdown-item w-full text-left" onClick={handlePrint}>
            <Printer size={14} style={{ color: 'var(--text-secondary)' }} />
            Print
          </button>
        </div>
      )}
    </div>
  );
};

export default ExportButton;
