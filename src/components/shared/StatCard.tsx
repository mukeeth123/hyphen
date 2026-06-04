import React from 'react';
import { LucideIcon } from 'lucide-react';

type StatColor = 'blue' | 'purple' | 'green' | 'yellow' | 'red' | 'gray';

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  color?: StatColor;
  icon?: LucideIcon;
}

const colorMap: Record<StatColor, { text: string; iconBg: string; iconColor: string }> = {
  blue:   { text: '#3B9ED4', iconBg: 'rgba(59,158,212,0.15)',  iconColor: '#3B9ED4' },
  purple: { text: '#A78BFA', iconBg: 'rgba(124,58,237,0.15)',  iconColor: '#A78BFA' },
  green:  { text: '#22C55E', iconBg: 'rgba(34,197,94,0.15)',   iconColor: '#22C55E' },
  yellow: { text: '#F59E0B', iconBg: 'rgba(245,158,11,0.15)',  iconColor: '#F59E0B' },
  red:    { text: '#EF4444', iconBg: 'rgba(239,68,68,0.15)',   iconColor: '#EF4444' },
  gray:   { text: '#8A9BC0', iconBg: 'rgba(138,155,192,0.15)', iconColor: '#8A9BC0' },
};

const StatCard: React.FC<StatCardProps> = ({ label, value, sub, color = 'blue', icon: Icon }) => {
  const cfg = colorMap[color];

  return (
    <div className="glass-card glass-card-hover p-4 flex items-center gap-4">
      {Icon && (
        <div
          className="flex items-center justify-center w-10 h-10 rounded-xl flex-shrink-0"
          style={{ background: cfg.iconBg }}
        >
          <Icon size={18} style={{ color: cfg.iconColor }} />
        </div>
      )}
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wider truncate" style={{ color: 'var(--text-muted)' }}>
          {label}
        </p>
        <p className="text-xl font-bold mt-0.5" style={{ color: cfg.text }}>
          {typeof value === 'number' ? value.toLocaleString() : value}
        </p>
        {sub && (
          <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--text-secondary)' }}>
            {sub}
          </p>
        )}
      </div>
    </div>
  );
};

export default StatCard;
