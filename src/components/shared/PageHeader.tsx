import React, { ReactNode } from 'react';

type Module = 'claimpilot' | 'nurseops' | 'executive' | 'analytics' | 'reports';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  logo?: string;
  module?: Module;
  actions?: ReactNode;
}

interface ModuleConfig {
  label: string;
  badgeClass: string;
  gradientClass: string;
}

const moduleConfig: Record<Module, ModuleConfig> = {
  claimpilot: {
    label: 'ClaimPilot AI',
    badgeClass: 'badge-info',
    gradientClass: 'gradient-text',
  },
  nurseops: {
    label: 'NurseOps AI',
    badgeClass: 'badge-purple',
    gradientClass: 'gradient-text-nurseops',
  },
  executive: {
    label: 'Executive Dashboard',
    badgeClass: 'badge-info',
    gradientClass: 'gradient-text',
  },
  analytics: {
    label: 'Analytics',
    badgeClass: 'badge-success',
    gradientClass: 'gradient-text',
  },
  reports: {
    label: 'Reports & Export',
    badgeClass: 'badge-gray',
    gradientClass: 'gradient-text',
  },
};

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, logo, module, actions }) => {
  const cfg = module ? moduleConfig[module] : null;

  return (
    <div className="module-header animate-fade-in">
      <div className="flex items-center justify-between flex-wrap gap-3">
        {/* Left: logo + text */}
        <div className="flex items-center gap-3">
          {logo && (
            <img
              src={logo}
              alt="module logo"
              className="h-8 w-auto object-contain rounded-lg"
              style={{ filter: 'drop-shadow(0 0 8px rgba(59,158,212,0.3))' }}
            />
          )}
          <div>
            {/* Module badge */}
            {cfg && (
              <span className={`badge ${cfg.badgeClass} mb-1`}>
                {cfg.label}
              </span>
            )}

            {/* Title */}
            <h1 className={`text-xl font-bold leading-tight ${cfg ? cfg.gradientClass : 'text-white'}`}>
              {title}
            </h1>

            {/* Subtitle */}
            {subtitle && (
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Right: action buttons */}
        {actions && (
          <div className="flex items-center gap-2 flex-wrap">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};

export default PageHeader;
