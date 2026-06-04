import React, { useEffect, useRef, useState } from 'react';
import { TrendingUp, TrendingDown, Minus, LucideIcon } from 'lucide-react';
import {
  LineChart,
  Line,
  ResponsiveContainer,
} from 'recharts';

type CardColor = 'blue' | 'purple' | 'green' | 'yellow' | 'red';

interface KPICardProps {
  title: string;
  value: number | string;
  prefix?: string;
  suffix?: string;
  trend?: number;
  trendLabel?: string;
  icon: LucideIcon;
  color?: CardColor;
  description?: string;
  sparkline?: number[];
}

const colorConfig: Record<CardColor, { bg: string; iconBg: string; iconColor: string; line: string; border: string }> = {
  blue:   { bg: 'rgba(59,158,212,0.08)',  iconBg: 'rgba(59,158,212,0.15)',  iconColor: '#3B9ED4', line: '#3B9ED4', border: 'rgba(59,158,212,0.25)'   },
  purple: { bg: 'rgba(124,58,237,0.08)',  iconBg: 'rgba(124,58,237,0.15)',  iconColor: '#A78BFA', line: '#A78BFA', border: 'rgba(124,58,237,0.25)'   },
  green:  { bg: 'rgba(34,197,94,0.08)',   iconBg: 'rgba(34,197,94,0.15)',   iconColor: '#22C55E', line: '#22C55E', border: 'rgba(34,197,94,0.25)'    },
  yellow: { bg: 'rgba(245,158,11,0.08)',  iconBg: 'rgba(245,158,11,0.15)',  iconColor: '#F59E0B', line: '#F59E0B', border: 'rgba(245,158,11,0.25)'   },
  red:    { bg: 'rgba(239,68,68,0.08)',   iconBg: 'rgba(239,68,68,0.15)',   iconColor: '#EF4444', line: '#EF4444', border: 'rgba(239,68,68,0.25)'    },
};

function useCountUp(target: number, duration = 1400, enabled = true) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) { setCount(target); return; }
    setCount(0);
    startRef.current = null;

    const step = (timestamp: number) => {
      if (startRef.current === null) startRef.current = timestamp;
      const elapsed = timestamp - startRef.current;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [target, duration, enabled]);

  return count;
}

const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  prefix = '',
  suffix = '',
  trend = 0,
  trendLabel = 'vs last period',
  icon: Icon,
  color = 'blue',
  description,
  sparkline,
}) => {
  const isNumeric = typeof value === 'number';
  const displayValue = useCountUp(isNumeric ? (value as number) : 0, 1400, isNumeric);
  const cfg = colorConfig[color];

  const TrendIcon = trend > 0 ? TrendingUp : trend < 0 ? TrendingDown : Minus;
  const trendClass = trend > 0 ? 'trend-up' : trend < 0 ? 'trend-down' : 'trend-neutral';

  const sparkData = sparkline?.map((v, i) => ({ i, v }));

  // Format the numeric display
  const formattedCount = isNumeric
    ? displayValue.toLocaleString()
    : String(value);

  return (
    <div
      className="kpi-card animate-slide-up"
      style={{ borderColor: cfg.border }}
    >
      {/* Top row: icon + trend */}
      <div className="flex items-start justify-between mb-3">
        <div
          className="flex items-center justify-center w-10 h-10 rounded-xl"
          style={{ background: cfg.iconBg }}
        >
          <Icon size={20} style={{ color: cfg.iconColor }} />
        </div>

        {trend !== 0 && (
          <div className={`flex items-center gap-1 text-xs font-semibold ${trendClass}`}>
            <TrendIcon size={13} />
            <span>{Math.abs(trend)}%</span>
          </div>
        )}
      </div>

      {/* Value */}
      <div className="mb-1">
        <span className="text-2xl font-bold text-white tracking-tight">
          {prefix}
          {formattedCount}
          {suffix}
        </span>
      </div>

      {/* Title */}
      <p className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
        {title}
      </p>

      {/* Trend label */}
      {trendLabel && (
        <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
          <span className={trendClass}>{trend > 0 ? '+' : ''}{trend}%</span>{' '}
          {trendLabel}
        </p>
      )}

      {/* Description */}
      {description && (
        <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
          {description}
        </p>
      )}

      {/* Sparkline */}
      {sparkData && sparkData.length > 0 && (
        <div className="mt-3 -mx-1">
          <ResponsiveContainer width="100%" height={40}>
            <LineChart data={sparkData}>
              <Line
                type="monotone"
                dataKey="v"
                stroke={cfg.line}
                strokeWidth={1.5}
                dot={false}
                isAnimationActive
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default KPICard;
