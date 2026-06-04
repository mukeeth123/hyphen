import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'danger' | 'ai';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  module?: 'claimpilot' | 'nurseops' | 'platform';
  action?: { label: string; href: string };
}

interface UIState {
  sidebarCollapsed: boolean;
  aiDrawerOpen: boolean;
  notificationPanelOpen: boolean;
  notifications: Notification[];
  unreadCount: number;
  searchQuery: string;
  searchOpen: boolean;
  mobileMenuOpen: boolean;
  theme: 'dark' | 'light';

  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleAIDrawer: () => void;
  closeAIDrawer: () => void;
  openAIDrawer: () => void;
  toggleNotificationPanel: () => void;
  closeNotificationPanel: () => void;
  markNotificationRead: (id: string) => void;
  markAllRead: () => void;
  addNotification: (n: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  setSearchQuery: (q: string) => void;
  setSearchOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  toggleTheme: () => void;
  setTheme: (theme: 'dark' | 'light') => void;
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    type: 'danger',
    title: 'High Denial Rate Alert',
    message: 'UnitedHealth claims showing 23% denial rate — 47% above threshold. Immediate review recommended.',
    timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
    read: false,
    module: 'claimpilot',
    action: { label: 'View Denials', href: '/claimpilot/denial-prediction' },
  },
  {
    id: 'n2',
    type: 'warning',
    title: 'Nurse Staffing Gap Detected',
    message: 'ICU Unit 3 is 34% understaffed for tomorrow morning shift (06:00–14:00). Float pool has 2 available nurses.',
    timestamp: new Date(Date.now() - 18 * 60000).toISOString(),
    read: false,
    module: 'nurseops',
    action: { label: 'View Scheduling', href: '/nurseops/scheduling' },
  },
  {
    id: 'n3',
    type: 'ai',
    title: 'AI Revenue Insight',
    message: 'HYPHENE AI detected $2.3M in potential underpayments from Aetna over the past 90 days. Review recommended.',
    timestamp: new Date(Date.now() - 45 * 60000).toISOString(),
    read: false,
    module: 'claimpilot',
    action: { label: 'Review', href: '/claimpilot/underpayment' },
  },
  {
    id: 'n4',
    type: 'success',
    title: 'Appeals Approved',
    message: '12 previously denied claims totaling $148,200 were approved following AI-generated appeal submissions.',
    timestamp: new Date(Date.now() - 2 * 3600000).toISOString(),
    read: true,
    module: 'claimpilot',
  },
  {
    id: 'n5',
    type: 'warning',
    title: 'Burnout Risk Flag',
    message: '3 nurses on Med-Surg floor have exceeded 56 hours/week for 3 consecutive weeks. Burnout risk: HIGH.',
    timestamp: new Date(Date.now() - 4 * 3600000).toISOString(),
    read: true,
    module: 'nurseops',
    action: { label: 'View Burnout Report', href: '/nurseops/burnout' },
  },
  {
    id: 'n6',
    type: 'info',
    title: 'Monthly Report Ready',
    message: 'Executive KPI summary for May 2026 is available for download in Reports Center.',
    timestamp: new Date(Date.now() - 24 * 3600000).toISOString(),
    read: true,
    module: 'platform',
    action: { label: 'Download Report', href: '/reports' },
  },
];

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      aiDrawerOpen: false,
      notificationPanelOpen: false,
      notifications: INITIAL_NOTIFICATIONS,
      unreadCount: INITIAL_NOTIFICATIONS.filter((n) => !n.read).length,
      searchQuery: '',
      searchOpen: false,
      mobileMenuOpen: false,
      theme: 'dark',

      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),

      toggleAIDrawer: () =>
        set((state) => ({
          aiDrawerOpen: !state.aiDrawerOpen,
          notificationPanelOpen: false,
        })),
      closeAIDrawer: () => set({ aiDrawerOpen: false }),
      openAIDrawer: () =>
        set({ aiDrawerOpen: true, notificationPanelOpen: false }),

      toggleNotificationPanel: () =>
        set((state) => ({
          notificationPanelOpen: !state.notificationPanelOpen,
          aiDrawerOpen: false,
        })),
      closeNotificationPanel: () => set({ notificationPanelOpen: false }),

      markNotificationRead: (id) =>
        set((state) => {
          const notifications = state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          );
          return {
            notifications,
            unreadCount: notifications.filter((n) => !n.read).length,
          };
        }),

      markAllRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
          unreadCount: 0,
        })),

      addNotification: (n) =>
        set((state) => {
          const newNotification: Notification = {
            ...n,
            id: 'n_' + Date.now(),
            timestamp: new Date().toISOString(),
            read: false,
          };
          const notifications = [newNotification, ...state.notifications].slice(0, 50);
          return {
            notifications,
            unreadCount: notifications.filter((x) => !x.read).length,
          };
        }),

      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setSearchOpen: (searchOpen) => set({ searchOpen }),
      toggleMobileMenu: () =>
        set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'hyphene-ui',
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed,
        theme: state.theme,
      }),
    }
  )
);
