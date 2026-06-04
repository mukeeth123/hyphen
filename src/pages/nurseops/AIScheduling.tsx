import React, { useState } from 'react';
import {
  Calendar, ChevronLeft, ChevronRight, Zap, Users, AlertTriangle,
  Download, Send, Filter, ChevronDown, Shuffle, Info, Check
} from 'lucide-react';

// ── Types ──────────────────────────────────────────────────────────────────
interface ShiftCell {
  nurses: string[];
  coverage: number;
  status: 'full' | 'low' | 'critical' | 'conflict';
  gap?: number;
}

interface Schedule {
  [day: string]: {
    Day: ShiftCell;
    Evening: ShiftCell;
    Night: ShiftCell;
  };
}

// ── Mock Data ──────────────────────────────────────────────────────────────
const DAYS = ['Mon 6/2', 'Tue 6/3', 'Wed 6/4', 'Thu 6/5', 'Fri 6/6', 'Sat 6/7', 'Sun 6/8'];
const SHIFTS = ['Day', 'Evening', 'Night'] as const;
type ShiftType = typeof SHIFTS[number];

const schedule: Schedule = {
  'Mon 6/2': {
    Day:     { nurses: ['A. Torres', 'K. Brown', 'M. Lee', 'J. Clark'],    coverage: 95, status: 'full' },
    Evening: { nurses: ['D. Kim', 'S. Nguyen', 'T. Walsh'],                coverage: 88, status: 'full' },
    Night:   { nurses: ['P. Adams', 'R. Singh'],                           coverage: 72, status: 'low', gap: 1 },
  },
  'Tue 6/3': {
    Day:     { nurses: ['A. Torres', 'K. Brown', 'L. Patel'],              coverage: 90, status: 'full' },
    Evening: { nurses: ['D. Kim', 'T. Walsh', 'F. Oliver'],                coverage: 85, status: 'full' },
    Night:   { nurses: ['R. Singh'],                                       coverage: 55, status: 'critical', gap: 2 },
  },
  'Wed 6/4': {
    Day:     { nurses: ['M. Lee', 'J. Clark', 'K. Brown', 'A. Torres'],   coverage: 92, status: 'full' },
    Evening: { nurses: ['S. Nguyen', 'F. Oliver'],                         coverage: 78, status: 'low', gap: 1 },
    Night:   { nurses: ['P. Adams', 'R. Singh', 'C. Reyes'],              coverage: 80, status: 'full' },
  },
  'Thu 6/5': {
    Day:     { nurses: ['L. Patel', 'M. Lee', 'K. Brown', 'J. Clark'],    coverage: 98, status: 'full' },
    Evening: { nurses: ['D. Kim', 'T. Walsh', 'S. Nguyen'],               coverage: 91, status: 'full' },
    Night:   { nurses: ['P. Adams', 'C. Reyes'],                          coverage: 76, status: 'low', gap: 1 },
  },
  'Fri 6/6': {
    Day:     { nurses: ['A. Torres', 'L. Patel', 'M. Lee'],               coverage: 88, status: 'full' },
    Evening: { nurses: ['F. Oliver', 'T. Walsh'],                          coverage: 75, status: 'low', gap: 1 },
    Night:   { nurses: ['R. Singh'],                                       coverage: 50, status: 'critical', gap: 2 },
  },
  'Sat 6/7': {
    Day:     { nurses: ['K. Brown', 'J. Clark'],                          coverage: 72, status: 'low', gap: 1 },
    Evening: { nurses: ['S. Nguyen', 'C. Reyes'],                         coverage: 78, status: 'low', gap: 1 },
    Night:   { nurses: ['P. Adams'],                                      coverage: 45, status: 'critical', gap: 3 },
  },
  'Sun 6/8': {
    Day:     { nurses: ['M. Lee', 'L. Patel'],                            coverage: 70, status: 'low', gap: 1 },
    Evening: { nurses: ['D. Kim'],                                         coverage: 60, status: 'critical', gap: 2 },
    Night:   { nurses: ['R. Singh', 'C. Reyes'],                          coverage: 65, status: 'low', gap: 1 },
  },
};

const floatPool = [
  { name: 'Grace Tan',     skills: ['ICU', 'ER'],        available: 'Mon–Fri' },
  { name: 'Leon Murphy',   skills: ['Med-Surg', 'OB'],   available: 'All week' },
  { name: 'Yuki Shimada',  skills: ['Peds', 'Neuro'],    available: 'Tue–Sat' },
  { name: 'Anita Ramos',   skills: ['ICU', 'Oncology'],  available: 'Wed–Sun' },
];

const aiSuggestions = [
  {
    id: 1, priority: 'High',
    text: 'Move Sarah J. from Mon Day to Tue Night — coverage improves from 55% → 82%.',
    day: 'Tue 6/3', shift: 'Night', nurse: 'Sarah J.',
  },
  {
    id: 2, priority: 'High',
    text: 'Assign float nurse Grace Tan to Sat Night shift — critical gap of 3 nurses.',
    day: 'Sat 6/7', shift: 'Night', nurse: 'Grace Tan',
  },
  {
    id: 3, priority: 'Medium',
    text: 'Extend Leon Murphy\'s Friday Evening shift by 4 hrs to cover Sun Evening gap.',
    day: 'Sun 6/8', shift: 'Evening', nurse: 'Leon Murphy',
  },
];

const departments = ['All Units', 'ICU', 'ER', 'Med-Surg', 'OB/GYN', 'Peds', 'Oncology'];

// ── Helpers ────────────────────────────────────────────────────────────────
const cellBg = (status: string) => {
  if (status === 'full')     return 'bg-green-500/15 border-green-500/30 hover:bg-green-500/25';
  if (status === 'low')      return 'bg-yellow-500/15 border-yellow-500/30 hover:bg-yellow-500/25';
  if (status === 'critical') return 'bg-red-500/15 border-red-500/30 hover:bg-red-500/25 animate-pulse-slow';
  if (status === 'conflict') return 'bg-orange-500/15 border-orange-500/40 hover:bg-orange-500/25';
  return 'bg-slate-700/30 border-slate-600/30';
};

const coverageColor = (pct: number) => {
  if (pct >= 85) return 'text-green-400';
  if (pct >= 70) return 'text-yellow-400';
  return 'text-red-400';
};

// ── Main Component ─────────────────────────────────────────────────────────
const AIScheduling: React.FC = () => {
  const [selectedCell, setSelectedCell] = useState<{ day: string; shift: ShiftType } | null>(null);
  const [unit, setUnit] = useState('All Units');
  const [autoScheduling, setAutoScheduling] = useState(false);
  const [applied, setApplied] = useState<number[]>([]);
  const [published, setPublished] = useState(false);
  const [weekOffset, setWeekOffset] = useState(0);

  const handleAutoSchedule = () => {
    setAutoScheduling(true);
    setTimeout(() => setAutoScheduling(false), 2500);
  };

  const handleApply = (id: number) => setApplied(prev => [...prev, id]);

  const selectedData = selectedCell ? schedule[selectedCell.day]?.[selectedCell.shift] : null;

  return (
    <div className="p-6 space-y-6 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Calendar size={24} className="text-blue-400" /> AI Scheduling
          </h1>
          <p className="text-slate-400 text-sm mt-1">Intelligent shift scheduling with real-time coverage optimization</p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <button onClick={handleAutoSchedule}
            className="btn-primary flex items-center gap-2 text-sm px-5 py-2">
            <Zap size={14} className={autoScheduling ? 'animate-spin text-yellow-300' : ''} />
            {autoScheduling ? 'AI Optimizing…' : 'Auto-Schedule'}
          </button>
          <button onClick={() => setPublished(true)}
            className={`flex items-center gap-2 text-sm px-4 py-2 rounded-xl border transition-all ${published ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-slate-700/60 text-slate-300 border-slate-600/40 hover:bg-slate-600/60'}`}>
            {published ? <><Check size={14} /> Published</> : <><Send size={14} /> Publish Schedule</>}
          </button>
          <button className="flex items-center gap-2 text-sm px-4 py-2 rounded-xl bg-slate-700/60 text-slate-300 hover:bg-slate-600/60 border border-slate-600/40 transition-all">
            <Download size={14} /> Export
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        {/* Week nav */}
        <div className="flex items-center gap-3">
          <button onClick={() => setWeekOffset(w => w - 1)}
            className="p-2 rounded-xl bg-slate-700/60 text-slate-300 hover:bg-slate-600/60 border border-slate-600/40 transition-all">
            <ChevronLeft size={16} />
          </button>
          <span className="text-white font-semibold text-sm">
            Week of June {2 + weekOffset * 7}, 2025
          </span>
          <button onClick={() => setWeekOffset(w => w + 1)}
            className="p-2 rounded-xl bg-slate-700/60 text-slate-300 hover:bg-slate-600/60 border border-slate-600/40 transition-all">
            <ChevronRight size={16} />
          </button>
        </div>
        {/* Filter */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400 flex items-center gap-1"><Filter size={12} /> Unit:</span>
          <div className="relative">
            <select value={unit} onChange={e => setUnit(e.target.value)}
              className="appearance-none bg-slate-700/60 border border-slate-600/40 rounded-xl text-xs text-slate-300 px-3 py-1.5 pr-7 cursor-pointer focus:outline-none focus:border-blue-500/50">
              {departments.map(d => <option key={d}>{d}</option>)}
            </select>
            <ChevronDown size={10} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 flex-wrap text-xs">
        {[['bg-green-500/40', 'Full Coverage (≥85%)'], ['bg-yellow-500/40', 'Low Coverage (70–84%)'],
          ['bg-red-500/40', 'Critical (<70%)'], ['bg-orange-500/40', 'Schedule Conflict']].map(([cls, label]) => (
          <div key={label} className="flex items-center gap-1.5 text-slate-400">
            <span className={`w-3 h-3 rounded-sm ${cls} border`} />
            {label}
          </div>
        ))}
        <div className="flex items-center gap-1.5 text-slate-400">
          <Shuffle size={11} className="text-blue-400" />
          Click cell to view nurses · Drag to suggest swap
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Calendar Grid */}
        <div className="xl:col-span-3">
          <div className="glass-card p-4 overflow-x-auto">
            <div className="min-w-[700px]">
              {/* Day Headers */}
              <div className="grid mb-2" style={{ gridTemplateColumns: '90px repeat(7, 1fr)', gap: '6px' }}>
                <div />
                {DAYS.map(d => (
                  <div key={d} className="text-center text-xs font-semibold text-slate-300 py-1.5 bg-slate-800/50 rounded-lg">{d}</div>
                ))}
              </div>
              {/* Shift rows */}
              {SHIFTS.map(shift => (
                <div key={shift} className="grid mb-2" style={{ gridTemplateColumns: '90px repeat(7, 1fr)', gap: '6px' }}>
                  <div className="flex items-center justify-end pr-2">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{shift}</span>
                  </div>
                  {DAYS.map(day => {
                    const cell = schedule[day]?.[shift];
                    const isSelected = selectedCell?.day === day && selectedCell?.shift === shift;
                    if (!cell) return <div key={day} className="rounded-xl border border-slate-700/30 bg-slate-800/20 min-h-[90px]" />;
                    return (
                      <div key={day}
                        className={`rounded-xl border p-2 cursor-pointer min-h-[90px] transition-all ${cellBg(cell.status)} ${isSelected ? 'ring-2 ring-blue-400/60 shadow-lg' : ''}`}
                        onClick={() => setSelectedCell(isSelected ? null : { day, shift })}>
                        {/* Coverage badge */}
                        <div className={`text-xs font-bold mb-1 ${coverageColor(cell.coverage)}`}>
                          {cell.coverage}%
                          {cell.gap && <span className="text-red-400 ml-1">−{cell.gap}</span>}
                        </div>
                        {/* Nurses */}
                        <div className="space-y-0.5">
                          {cell.nurses.slice(0, 3).map((n, i) => (
                            <div key={i} className="text-xs text-slate-300 truncate leading-tight">{n}</div>
                          ))}
                          {cell.nurses.length > 3 && (
                            <div className="text-xs text-slate-500">+{cell.nurses.length - 3} more</div>
                          )}
                        </div>
                        {/* Drag hint */}
                        {cell.gap && (
                          <div className="mt-1 text-xs text-yellow-400/70 flex items-center gap-0.5">
                            <Shuffle size={9} /> drag to fill
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Selected Cell Detail */}
          {selectedCell && selectedData && (
            <div className="glass-card p-4 mt-4 border border-blue-500/30">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-white font-semibold text-sm flex items-center gap-2">
                  <Info size={14} className="text-blue-400" />
                  {selectedCell.day} · {selectedCell.shift} Shift Detail
                </h4>
                <span className={`text-xs font-bold ${coverageColor(selectedData.coverage)}`}>
                  {selectedData.coverage}% Coverage
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedData.nurses.map((n, i) => (
                  <div key={i} className="flex items-center gap-2 bg-slate-700/50 rounded-xl px-3 py-1.5">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                      {n[0]}
                    </div>
                    <span className="text-xs text-slate-300">{n}</span>
                  </div>
                ))}
                {selectedData.gap && (
                  <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-xl px-3 py-1.5">
                    <AlertTriangle size={12} className="text-red-400" />
                    <span className="text-xs text-red-400">{selectedData.gap} open slot{selectedData.gap > 1 ? 's' : ''}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Panel */}
        <div className="space-y-5">
          {/* AI Suggestions */}
          <div className="glass-card p-4">
            <h4 className="text-white font-semibold text-sm mb-3 flex items-center gap-2">
              <Zap size={14} className="text-yellow-400" /> AI Recommendations
            </h4>
            <div className="space-y-3">
              {aiSuggestions.map(s => (
                <div key={s.id} className="p-3 rounded-xl border border-slate-700/50 bg-slate-800/40 hover:border-yellow-500/30 transition-all">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${s.priority === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                      {s.priority}
                    </span>
                    <span className="text-xs text-slate-500">{s.day} · {s.shift}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-2">{s.text}</p>
                  {applied.includes(s.id) ? (
                    <span className="text-xs text-green-400 flex items-center gap-1">
                      <Check size={11} /> Applied
                    </span>
                  ) : (
                    <button onClick={() => handleApply(s.id)}
                      className="text-xs text-blue-400 hover:text-blue-300 underline underline-offset-2">
                      Apply Suggestion
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Float Pool */}
          <div className="glass-card p-4">
            <h4 className="text-white font-semibold text-sm mb-3 flex items-center gap-2">
              <Users size={14} className="text-green-400" /> Float Pool Available
            </h4>
            <div className="space-y-2.5">
              {floatPool.map((f, i) => (
                <div key={i} className="p-2.5 rounded-xl border border-slate-700/50 bg-slate-800/30 hover:border-green-500/30 transition-all">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                      {f.name[0]}
                    </div>
                    <span className="text-xs text-white font-medium">{f.name}</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-1">
                    {f.skills.map(s => (
                      <span key={s} className="text-xs bg-blue-500/15 text-blue-400 px-1.5 py-0.5 rounded-full">{s}</span>
                    ))}
                  </div>
                  <p className="text-xs text-slate-500">{f.available}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Conflicts summary */}
          <div className="glass-card p-4 border border-orange-500/20">
            <h4 className="text-white font-semibold text-sm mb-3 flex items-center gap-2">
              <AlertTriangle size={14} className="text-orange-400" /> Conflicts This Week
            </h4>
            <ul className="space-y-2">
              {[
                'Tue Night: 2 open slots — critical',
                'Fri Night: 2 open slots — critical',
                'Sat Night: 3 open slots — critical',
                'Sun Evening: 2 open slots',
              ].map((c, i) => (
                <li key={i} className="text-xs text-slate-300 flex items-start gap-1.5">
                  <span className={`mt-0.5 flex-shrink-0 ${i < 3 ? 'text-red-400' : 'text-yellow-400'}`}>⚠</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="text-center py-2">
        <span className="text-xs text-slate-600">Powered by HYPHENE HealthOS · AI Scheduling Engine v3.0</span>
      </div>
    </div>
  );
};

export default AIScheduling;
