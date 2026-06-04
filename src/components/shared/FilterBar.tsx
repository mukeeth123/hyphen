import React from 'react';
import { RotateCcw, Download } from 'lucide-react';

export interface FilterOption {
  key: string;
  label: string;
  options: string[];
}

interface FilterBarProps {
  filters: FilterOption[];
  values: Record<string, string>;
  onChange: (key: string, value: string) => void;
  onReset: () => void;
  onExport?: () => void;
}

const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  values,
  onChange,
  onReset,
  onExport,
}) => {
  const hasActiveFilters = Object.values(values).some((v) => v !== '' && v !== 'All');

  return (
    <div
      className="flex items-center flex-wrap gap-3 px-4 py-3 rounded-xl"
      style={{
        background: 'rgba(21,30,45,0.7)',
        border: '1px solid rgba(30,45,69,0.8)',
      }}
    >
      {filters.map((filter) => (
        <div key={filter.key} className="flex flex-col gap-0.5">
          <label
            htmlFor={`filter-${filter.key}`}
            className="text-xs font-medium"
            style={{ color: 'var(--text-muted)' }}
          >
            {filter.label}
          </label>
          <select
            id={`filter-${filter.key}`}
            value={values[filter.key] ?? 'All'}
            onChange={(e) => onChange(filter.key, e.target.value)}
            className="input-field"
            style={{ padding: '6px 10px', fontSize: '13px', width: 'auto', minWidth: '140px' }}
          >
            <option value="All">All</option>
            {filter.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      ))}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Reset button */}
      <button
        onClick={onReset}
        className="btn-secondary"
        style={{ padding: '7px 14px', fontSize: '12.5px', opacity: hasActiveFilters ? 1 : 0.5 }}
        disabled={!hasActiveFilters}
        title="Reset all filters"
      >
        <RotateCcw size={13} />
        Reset
      </button>

      {/* Export button */}
      {onExport && (
        <button onClick={onExport} className="btn-primary" style={{ padding: '7px 14px', fontSize: '12.5px' }}>
          <Download size={13} />
          Export
        </button>
      )}
    </div>
  );
};

export default FilterBar;
