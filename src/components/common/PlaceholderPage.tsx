import React from 'react';
import { Construction } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface PlaceholderPageProps {
  title: string;
  subtitle?: string;
  module?: 'claimpilot' | 'nurseops' | 'platform';
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({
  title,
  subtitle,
  module = 'platform',
}) => {
  const navigate = useNavigate();
  const isClaimPilot = module === 'claimpilot';
  const isNurseOps = module === 'nurseops';

  const accentColor = isClaimPilot
    ? 'var(--claimpilot)'
    : isNurseOps
    ? 'var(--nurseops)'
    : 'var(--hyphene-blue)';

  const gradientBg = isClaimPilot
    ? 'rgba(59,158,212,0.05)'
    : isNurseOps
    ? 'rgba(59,158,212,0.05)'
    : 'rgba(59,158,212,0.05)';

  return (
    <div className="p-8 min-h-screen flex items-center justify-center">
      <div className="text-center max-w-md animate-slide-up">
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
          style={{ background: gradientBg, border: `1px solid ${accentColor}30` }}
        >
          <Construction size={36} style={{ color: accentColor }} />
        </div>
        <h1 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
          {title}
        </h1>
        <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
          {subtitle || 'This module is being built by the HYPHENE engineering team. Check back soon for the full feature set.'}
        </p>
        <div
          className="glass-card p-4 mb-6 text-left"
          style={{ borderColor: `${accentColor}20` }}
        >
          <p className="text-xs font-semibold mb-2" style={{ color: accentColor }}>
            COMING SOON
          </p>
          <ul className="space-y-1">
            {['Real-time AI analytics', 'Interactive dashboards', 'Export & reporting tools', 'Integration with EHR/PMS systems'].map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: accentColor }} />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <button
          onClick={() => navigate('/')}
          className="btn-primary"
          style={isNurseOps ? { background: 'linear-gradient(135deg, #2980B9, #3B9ED4)' } : {}}
        >
          Return to Dashboard
        </button>
      </div>
    </div>
  );
};

export default PlaceholderPage;
