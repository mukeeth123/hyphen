import React from 'react';

type BadgeClass = 'badge-success' | 'badge-danger' | 'badge-warning' | 'badge-info' | 'badge-purple' | 'badge-gray';

interface StatusBadgeProps {
  status: string;
  colorMap?: Record<string, BadgeClass>;
  size?: 'sm' | 'md';
}

// Default status → badge class mapping
const defaultColorMap: Record<string, BadgeClass> = {
  // Claim statuses
  approved: 'badge-success',
  paid: 'badge-success',
  clean: 'badge-success',
  submitted: 'badge-info',
  'in review': 'badge-info',
  'under review': 'badge-info',
  processing: 'badge-info',
  pending: 'badge-warning',
  queued: 'badge-warning',
  'needs info': 'badge-warning',
  flagged: 'badge-warning',
  denied: 'badge-danger',
  rejected: 'badge-danger',
  'write-off': 'badge-danger',
  voided: 'badge-gray',
  closed: 'badge-gray',
  cancelled: 'badge-gray',
  draft: 'badge-gray',

  // Nurse / patient risk
  critical: 'badge-danger',
  high: 'badge-danger',
  medium: 'badge-warning',
  moderate: 'badge-warning',
  low: 'badge-success',
  stable: 'badge-success',
  improving: 'badge-success',
  deteriorating: 'badge-danger',
  discharged: 'badge-gray',
  admitted: 'badge-info',
  'on leave': 'badge-gray',
  active: 'badge-success',
  inactive: 'badge-gray',

  // Auth statuses
  authorized: 'badge-success',
  'pre-auth required': 'badge-warning',
  'pre-auth denied': 'badge-danger',
  waived: 'badge-info',

  // Audit / compliance
  compliant: 'badge-success',
  'non-compliant': 'badge-danger',
  'under audit': 'badge-warning',
  escalated: 'badge-purple',
  resolved: 'badge-success',
  open: 'badge-info',
  'in progress': 'badge-info',
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, colorMap, size = 'md' }) => {
  const map = colorMap ?? defaultColorMap;
  const key = status.toLowerCase().trim();
  const badgeClass: BadgeClass = map[key] ?? 'badge-gray';

  const sizeStyle: React.CSSProperties =
    size === 'sm' ? { fontSize: '10px', padding: '1px 6px' } : {};

  return (
    <span className={`badge ${badgeClass}`} style={sizeStyle}>
      {status}
    </span>
  );
};

export default StatusBadge;
