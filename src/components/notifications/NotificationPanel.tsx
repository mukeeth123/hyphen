import React, { useEffect, useRef } from 'react';
import {
  Bell,
  AlertTriangle,
  CheckCircle2,
  Info,
  AlertCircle,
  FileText,
  Clock,
  X,
  CheckCheck,
  ExternalLink,
} from 'lucide-react';
import { create } from 'zustand';
import { formatDistanceToNow } from 'date-fns';

/* ─────────────────────────────────────────────
   Notification Store (Zustand)
   ───────────────────────────────────────────── */
export type NotificationType = 'alert' | 'success' | 'info' | 'warning' | 'claim' | 'system';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  link?: string;
}

interface NotificationStore {
  notifications: Notification[];
  markAllRead: () => void;
  markRead: (id: string) => void;
  dismiss: (id: string) => void;
  addNotification: (n: Omit<Notification, 'id' | 'read'>) => void;
}

// Seed with realistic healthcare notifications
const seedNotifications: Notification[] = [
  {
    id: '1',
    type: 'alert',
    title: 'High-Risk Patient Alert',
    message: 'Patient #PT-8821 (Maria Torres) — LACE score elevated to 14. Immediate review recommended.',
    timestamp: new Date(Date.now() - 4 * 60 * 1000),
    read: false,
    link: '/nurseops/patients',
  },
  {
    id: '2',
    type: 'claim',
    title: 'Claim Denied — Action Required',
    message: 'Claim #CLM-20491 denied by BlueCross. CO-4 remark code. Attach missing modifier 25.',
    timestamp: new Date(Date.now() - 12 * 60 * 1000),
    read: false,
    link: '/claimpilot/claims',
  },
  {
    id: '3',
    type: 'success',
    title: 'Batch Claims Submitted',
    message: '142 claims totalling $284,500 successfully submitted to CMS payer portal.',
    timestamp: new Date(Date.now() - 28 * 60 * 1000),
    read: false,
    link: '/claimpilot/claims',
  },
  {
    id: '4',
    type: 'warning',
    title: 'Authorization Expiring',
    message: 'Pre-auth for patient #PT-6610 (James Webb) expires in 48 hours. Renewal required.',
    timestamp: new Date(Date.now() - 55 * 60 * 1000),
    read: true,
    link: '/claimpilot/authorizations',
  },
  {
    id: '5',
    type: 'info',
    title: 'AI Model Update',
    message: 'ClaimPilot denial prediction model retrained on Q1 data. Accuracy improved to 94.2%.',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    read: true,
  },
  {
    id: '6',
    type: 'alert',
    title: 'Staff Shortage — ICU',
    message: 'ICU nurse-to-patient ratio below threshold (1:4) on night shift. 2 additional staff needed.',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    read: true,
    link: '/nurseops/scheduling',
  },
  {
    id: '7',
    type: 'success',
    title: 'Payment Posted',
    message: 'ERA received from Aetna. $142,300 posted across 89 claims.',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    read: true,
    link: '/claimpilot/payments',
  },
  {
    id: '8',
    type: 'system',
    title: 'Report Ready',
    message: 'Monthly Revenue Cycle report for May 2026 is ready for download.',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    read: true,
    link: '/reports',
  },
];

export const useNotificationStore = create<NotificationStore>((set) => ({
  notifications: seedNotifications,
  markAllRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    })),
  markRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    })),
  dismiss: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),
  addNotification: (n) =>
    set((state) => ({
      notifications: [
        { ...n, id: String(Date.now()), read: false },
        ...state.notifications,
      ],
    })),
}));

/* ─────────────────────────────────────────────
   Type Icon + Color
   ───────────────────────────────────────────── */
const typeConfig: Record<
  NotificationType,
  { icon: React.ElementType; color: string; bg: string }
> = {
  alert:   { icon: AlertTriangle,  color: '#EF4444', bg: 'rgba(239,68,68,0.15)'   },
  warning: { icon: AlertCircle,    color: '#F59E0B', bg: 'rgba(245,158,11,0.15)'  },
  success: { icon: CheckCircle2,   color: '#22C55E', bg: 'rgba(34,197,94,0.15)'   },
  info:    { icon: Info,           color: '#3B9ED4', bg: 'rgba(59,158,212,0.15)'  },
  claim:   { icon: FileText,       color: '#A78BFA', bg: 'rgba(124,58,237,0.15)'  },
  system:  { icon: Bell,           color: '#8A9BC0', bg: 'rgba(138,155,192,0.15)' },
};

/* ─────────────────────────────────────────────
   Notification Panel Component
   ───────────────────────────────────────────── */
interface NotificationPanelProps {
  onClose: () => void;
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({ onClose }) => {
  const { notifications, markAllRead, markRead, dismiss } = useNotificationStore();
  const panelRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  return (
    <div
      ref={panelRef}
      className="animate-slide-up"
      style={{
        position: 'absolute',
        top: '100%',
        right: 0,
        marginTop: '8px',
        width: '380px',
        maxHeight: '520px',
        background: 'var(--surface-card)',
        border: '1px solid var(--surface-border)',
        borderRadius: '12px',
        boxShadow: '0 24px 64px rgba(0,0,0,0.6), 0 0 24px rgba(59,158,212,0.08)',
        zIndex: 200,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* ─── Header ─── */}
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ borderBottom: '1px solid rgba(30,45,69,0.7)', flexShrink: 0 }}
      >
        <div className="flex items-center gap-2">
          <Bell size={15} style={{ color: 'var(--hyphene-blue)' }} />
          <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            Notifications
          </span>
          {unreadCount > 0 && (
            <span
              className="badge badge-info"
              style={{ fontSize: '10px', padding: '1px 6px' }}
            >
              {unreadCount} new
            </span>
          )}
        </div>

        <div className="flex items-center gap-1">
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="btn-secondary"
              style={{ padding: '4px 8px', fontSize: '11px', gap: '4px' }}
              title="Mark all as read"
            >
              <CheckCheck size={12} />
              Mark all read
            </button>
          )}
          <button
            onClick={onClose}
            className="btn-secondary"
            style={{ padding: '5px', border: 'none', background: 'transparent' }}
            title="Close"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* ─── Notification list ─── */}
      <div
        style={{
          overflowY: 'auto',
          flexGrow: 1,
          maxHeight: '400px',
        }}
      >
        {notifications.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-12 gap-3"
            style={{ color: 'var(--text-muted)' }}
          >
            <Bell size={28} style={{ opacity: 0.3 }} />
            <p className="text-sm">No notifications</p>
          </div>
        ) : (
          notifications.map((n) => {
            const cfg = typeConfig[n.type];
            const TypeIcon = cfg.icon;
            return (
              <div
                key={n.id}
                className={`notification-item ${!n.read ? 'unread' : ''}`}
                onClick={() => markRead(n.id)}
              >
                <div className="flex items-start gap-3">
                  {/* Icon */}
                  <div
                    className="flex items-center justify-center w-8 h-8 rounded-lg flex-shrink-0 mt-0.5"
                    style={{ background: cfg.bg }}
                  >
                    <TypeIcon size={14} style={{ color: cfg.color }} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p
                        className="text-xs font-semibold leading-snug"
                        style={{ color: n.read ? 'var(--text-secondary)' : 'var(--text-primary)' }}
                      >
                        {n.title}
                      </p>
                      <button
                        onClick={(e) => { e.stopPropagation(); dismiss(n.id); }}
                        style={{
                          color: 'var(--text-muted)',
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '2px',
                          flexShrink: 0,
                        }}
                        title="Dismiss"
                      >
                        <X size={11} />
                      </button>
                    </div>

                    <p
                      className="text-xs mt-0.5 leading-relaxed line-clamp-2"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {n.message}
                    </p>

                    <div className="flex items-center justify-between mt-1.5">
                      <div className="flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                        <Clock size={10} />
                        <span className="text-xs">
                          {formatDistanceToNow(n.timestamp, { addSuffix: true })}
                        </span>
                      </div>

                      {n.link && (
                        <a
                          href={n.link}
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1 text-xs"
                          style={{ color: 'var(--hyphene-blue)', textDecoration: 'none' }}
                        >
                          View <ExternalLink size={10} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* ─── Footer ─── */}
      <div
        className="flex items-center justify-center py-2.5 px-4"
        style={{ borderTop: '1px solid rgba(30,45,69,0.7)', flexShrink: 0 }}
      >
        <a
          href="/notifications"
          className="text-xs font-medium"
          style={{ color: 'var(--hyphene-blue)', textDecoration: 'none' }}
        >
          View all notifications →
        </a>
      </div>
    </div>
  );
};

export default NotificationPanel;
