import React, { useState, useMemo, useCallback } from 'react';
import {
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  Search,
  ChevronLeft,
  ChevronRight,
  FileText,
  Table2,
  FileSpreadsheet,
  Printer,
  AlertCircle,
} from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

export interface Column<T = Record<string, unknown>> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  render?: (value: unknown, row: T) => React.ReactNode;
  width?: string;
}

interface DataTableProps<T extends Record<string, unknown>> {
  columns: Column<T>[];
  data: T[];
  searchable?: boolean;
  exportable?: boolean;
  title?: string;
  pageSize?: number;
  loading?: boolean;
  onRowClick?: (row: T) => void;
  rowClassName?: (row: T) => string;
}

type SortDir = 'asc' | 'desc' | null;

const PAGE_SIZE_DEFAULT = 10;

function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  searchable = true,
  exportable = true,
  title,
  pageSize = PAGE_SIZE_DEFAULT,
  loading = false,
  onRowClick,
  rowClassName,
}: DataTableProps<T>) {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<SortDir>(null);
  const [page, setPage] = useState(1);

  /* ─── Search filter ─── */
  const filtered = useMemo(() => {
    if (!search.trim()) return data;
    const q = search.toLowerCase();
    return data.filter((row) =>
      columns.some((col) => {
        const val = row[col.key as keyof T];
        return String(val ?? '').toLowerCase().includes(q);
      })
    );
  }, [data, search, columns]);

  /* ─── Sort ─── */
  const sorted = useMemo(() => {
    if (!sortKey || !sortDir) return filtered;
    return [...filtered].sort((a, b) => {
      const av = a[sortKey as keyof T];
      const bv = b[sortKey as keyof T];
      if (av == null) return 1;
      if (bv == null) return -1;
      const cmp = String(av).localeCompare(String(bv), undefined, { numeric: true, sensitivity: 'base' });
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [filtered, sortKey, sortDir]);

  /* ─── Pagination ─── */
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paged = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSort = useCallback(
    (key: string) => {
      if (sortKey !== key) {
        setSortKey(key);
        setSortDir('asc');
      } else if (sortDir === 'asc') {
        setSortDir('desc');
      } else if (sortDir === 'desc') {
        setSortKey(null);
        setSortDir(null);
      }
      setPage(1);
    },
    [sortKey, sortDir]
  );

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1);
  };

  /* ─── Export helpers ─── */
  const rawData = sorted.map((row) =>
    Object.fromEntries(columns.map((col) => [col.label, String(row[col.key as keyof T] ?? '')]))
  );

  const exportCSV = () => {
    const header = columns.map((c) => c.label).join(',');
    const rows = rawData.map((r) =>
      columns.map((c) => `"${String(r[c.label] ?? '').replace(/"/g, '""')}"`).join(',')
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${title ?? 'export'}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const exportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(rawData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Data');
    XLSX.writeFile(wb, `${title ?? 'export'}.xlsx`);
  };

  const exportPDF = () => {
    const doc = new jsPDF({ orientation: 'landscape' });
    doc.setFontSize(12);
    doc.text(title ?? 'Export', 14, 14);
    autoTable(doc, {
      head: [columns.map((c) => c.label)],
      body: sorted.map((row) => columns.map((col) => String(row[col.key as keyof T] ?? ''))),
      startY: 20,
      styles: { fontSize: 8 },
      headStyles: { fillColor: [59, 158, 212] },
    });
    doc.save(`${title ?? 'export'}.pdf`);
  };

  const handlePrint = () => window.print();

  /* ─── Sort icon helper ─── */
  const SortIcon = ({ col }: { col: Column<T> }) => {
    if (!col.sortable) return null;
    if (sortKey !== col.key)
      return <ChevronsUpDown size={12} className="ml-1 opacity-30" />;
    return sortDir === 'asc'
      ? <ChevronUp size={12} className="ml-1" style={{ color: 'var(--hyphene-blue)' }} />
      : <ChevronDown size={12} className="ml-1" style={{ color: 'var(--hyphene-blue)' }} />;
  };

  /* ─── Skeleton rows ─── */
  if (loading) {
    return (
      <div className="glass-card overflow-hidden animate-fade-in">
        {title && (
          <div className="px-5 py-4" style={{ borderBottom: '1px solid rgba(30,45,69,0.6)' }}>
            <div className="skeleton h-5 w-40 rounded" />
          </div>
        )}
        <div className="p-4 space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="skeleton h-10 rounded" style={{ opacity: 1 - i * 0.12 }} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card overflow-hidden animate-fade-in">
      {/* ─── Table header bar ─── */}
      <div
        className="flex items-center justify-between px-5 py-3 flex-wrap gap-3"
        style={{ borderBottom: '1px solid rgba(30,45,69,0.6)' }}
      >
        {/* Left: title + count */}
        <div className="flex items-center gap-3">
          {title && (
            <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              {title}
            </h3>
          )}
          <span
            className="badge badge-gray"
            style={{ fontSize: '10.5px' }}
          >
            {sorted.length.toLocaleString()} records
          </span>
        </div>

        {/* Right: search + export */}
        <div className="flex items-center gap-2">
          {searchable && (
            <div className="relative">
              <Search
                size={14}
                className="absolute left-2.5 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--text-muted)' }}
              />
              <input
                type="text"
                placeholder="Search…"
                value={search}
                onChange={handleSearch}
                className="input-field"
                style={{ paddingLeft: '30px', width: '200px', fontSize: '13px', padding: '7px 10px 7px 28px' }}
              />
            </div>
          )}

          {exportable && (
            <>
              <button onClick={exportCSV} className="btn-secondary" title="Export CSV" style={{ padding: '6px 10px' }}>
                <FileText size={13} />
              </button>
              <button onClick={exportExcel} className="btn-secondary" title="Export Excel" style={{ padding: '6px 10px' }}>
                <FileSpreadsheet size={13} />
              </button>
              <button onClick={exportPDF} className="btn-secondary" title="Export PDF" style={{ padding: '6px 10px' }}>
                <Table2 size={13} />
              </button>
              <button onClick={handlePrint} className="btn-secondary" title="Print" style={{ padding: '6px 10px' }}>
                <Printer size={13} />
              </button>
            </>
          )}
        </div>
      </div>

      {/* ─── Table ─── */}
      <div className="overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={String(col.key)}
                  onClick={() => col.sortable && handleSort(String(col.key))}
                  style={{
                    cursor: col.sortable ? 'pointer' : 'default',
                    width: col.width,
                    userSelect: 'none',
                  }}
                >
                  <div className="flex items-center">
                    {col.label}
                    <SortIcon col={col} />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paged.length === 0 ? (
              <tr>
                <td colSpan={columns.length}>
                  <div
                    className="flex flex-col items-center justify-center py-14 gap-3"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <AlertCircle size={28} style={{ opacity: 0.4 }} />
                    <p className="text-sm">No records found</p>
                    {search && (
                      <button
                        onClick={() => setSearch('')}
                        className="btn-secondary"
                        style={{ fontSize: '12px', padding: '5px 12px' }}
                      >
                        Clear search
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              paged.map((row, ri) => (
                <tr
                  key={ri}
                  onClick={() => onRowClick?.(row)}
                  style={{ cursor: onRowClick ? 'pointer' : 'default' }}
                  className={rowClassName?.(row) ?? ''}
                >
                  {columns.map((col) => (
                    <td key={String(col.key)}>
                      {col.render
                        ? col.render(row[col.key as keyof T], row)
                        : String(row[col.key as keyof T] ?? '—')}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ─── Pagination ─── */}
      {totalPages > 1 && (
        <div
          className="flex items-center justify-between px-5 py-3"
          style={{ borderTop: '1px solid rgba(30,45,69,0.6)' }}
        >
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Showing{' '}
            <span style={{ color: 'var(--text-secondary)' }}>
              {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, sorted.length)}
            </span>{' '}
            of{' '}
            <span style={{ color: 'var(--text-secondary)' }}>{sorted.length.toLocaleString()}</span>
          </p>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="btn-secondary"
              style={{ padding: '5px 9px', opacity: currentPage === 1 ? 0.4 : 1 }}
            >
              <ChevronLeft size={13} />
            </button>

            {/* Page numbers */}
            {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
              let p: number;
              if (totalPages <= 7) {
                p = i + 1;
              } else if (currentPage <= 4) {
                p = i + 1;
              } else if (currentPage >= totalPages - 3) {
                p = totalPages - 6 + i;
              } else {
                p = currentPage - 3 + i;
              }
              return (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={currentPage === p ? 'btn-primary' : 'btn-secondary'}
                  style={{ padding: '5px 10px', fontSize: '12px', minWidth: '32px' }}
                >
                  {p}
                </button>
              );
            })}

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="btn-secondary"
              style={{ padding: '5px 9px', opacity: currentPage === totalPages ? 0.4 : 1 }}
            >
              <ChevronRight size={13} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default DataTable;
