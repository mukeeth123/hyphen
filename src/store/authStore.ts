import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MockUser, mockUsers } from '../data/mockData';

export type { UserRole } from '../data/mockData';

export const getPermissionsForRole = (role: string): string[] => {
  switch (role) {
    case 'CEO':
      return ['executive:read', 'executive:write', 'analytics:read', 'reports:read', 'settings:write', 'claimpilot:read', 'nurseops:read'];
    case 'COO':
      return ['executive:read', 'analytics:read', 'reports:read', 'nurseops:read', 'nurseops:write', 'claimpilot:read', 'settings:read'];
    case 'CNO':
      return ['nurseops:read', 'nurseops:write', 'analytics:read', 'reports:read', 'executive:read'];
    case 'Revenue Director':
      return ['claimpilot:read', 'claimpilot:write', 'analytics:read', 'reports:read', 'executive:read'];
    case 'Billing Manager':
    case 'Claims Analyst':
      return ['claimpilot:read', 'claimpilot:write', 'reports:read'];
    case 'Nurse Manager':
      return ['nurseops:read', 'nurseops:write', 'reports:read'];
    case 'Workforce Planner':
      return ['nurseops:read', 'nurseops:write', 'analytics:read', 'reports:read'];
    case 'Medical Coder':
      return ['claimpilot:read', 'claimpilot:write'];
    case 'Staff Nurse':
      return ['nurseops:read'];
    default:
      return [];
  }
};

export const getDepartmentForRole = (role: string): string => {
  switch (role) {
    case 'CEO':
      return 'Executive Leadership';
    case 'COO':
      return 'Operations';
    case 'CNO':
      return 'Nursing Administration';
    case 'Revenue Director':
    case 'Claims Analyst':
      return 'Revenue Cycle Management';
    case 'Billing Manager':
    case 'Medical Coder':
      return 'Billing & Coding';
    case 'Nurse Manager':
      return 'Nursing Administration';
    case 'Workforce Planner':
      return 'Human Resources / Staffing';
    case 'Staff Nurse':
      return 'Nursing Staff';
    default:
      return 'Healthcare Staff';
  }
};

interface AuthState {
  user: MockUser | null;
  isAuthenticated: boolean;
  sessionToken: string | null;
  pendingUser: MockUser | null;
  mfaPending: boolean;
  isLoading: boolean;
  registeredUsers: MockUser[];

  login: (email: string, password: string) => Promise<void>;
  signup: (userData: Omit<MockUser, 'id' | 'avatar' | 'lastLogin' | 'status' | 'mfaEnabled' | 'mfaSecret' | 'permissions' | 'department'>) => Promise<void>;
  verifyMFA: (code: string) => Promise<void>;
  logout: () => void;
  clearPending: () => void;
  updateUser: (partial: Partial<MockUser>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      sessionToken: null,
      pendingUser: null,
      mfaPending: false,
      isLoading: false,
      registeredUsers: mockUsers,

      login: async (email, password) => {
        set({ isLoading: true });
        // Simulate a small network delay
        await new Promise((resolve) => setTimeout(resolve, 800));

        // Find user by email inside registeredUsers
        let foundUser = get().registeredUsers.find(
          (u) => u.email.toLowerCase() === email.toLowerCase()
        );

        if (!foundUser) {
          // Dynamic mock user for demo convenience if they use another email
          foundUser = {
            id: `usr-mock-${Date.now()}`,
            name: email.split('@')[0].replace('.', ' ').replace(/\b\w/g, c => c.toUpperCase()) || 'Demo User',
            email: email,
            password: password,
            role: 'CEO',
            avatar: 'DU',
            department: 'Executive Leadership',
            phone: '+1 (512) 555-0199',
            mfaEnabled: true,
            mfaSecret: '482916',
            lastLogin: new Date().toISOString(),
            status: 'active',
            permissions: getPermissionsForRole('CEO'),
          };
        }

        set({
          pendingUser: foundUser,
          mfaPending: true,
          isAuthenticated: false,
          user: null,
          isLoading: false,
        });
      },

      signup: async (userData) => {
        set({ isLoading: true });
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const avatar = userData.name
          .split(' ')
          .map((n) => n[0])
          .join('')
          .toUpperCase()
          .slice(0, 2) || 'US';

        const newUser: MockUser = {
          ...userData,
          id: `usr-new-${Date.now()}`,
          avatar,
          lastLogin: new Date().toISOString(),
          status: 'active',
          mfaEnabled: true,
          mfaSecret: '482916',
          department: getDepartmentForRole(userData.role),
          permissions: getPermissionsForRole(userData.role),
        };

        set((state) => ({
          registeredUsers: [newUser, ...state.registeredUsers],
          isLoading: false,
        }));
      },

      verifyMFA: async (code) => {
        set({ isLoading: true });
        await new Promise((resolve) => setTimeout(resolve, 600));

        const pending = get().pendingUser;
        if (!pending) {
          set({ isLoading: false });
          throw new Error('No pending authentication found.');
        }

        // Allow any 6-digit code for mock/demo purposes, or the actual secret
        if (code.length === 6) {
          set({
            user: pending,
            isAuthenticated: true,
            mfaPending: false,
            pendingUser: null,
            sessionToken: `hyphene_tok_${Date.now()}_${pending.id}`,
            isLoading: false,
          });
        } else {
          set({ isLoading: false });
          throw new Error('Invalid authentication code. Please try again.');
        }
      },

      clearPending: () =>
        set({
          pendingUser: null,
          mfaPending: false,
        }),

      logout: () =>
        set({
          user: null,
          isAuthenticated: false,
          sessionToken: null,
          pendingUser: null,
          mfaPending: false,
        }),

      updateUser: (partial) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...partial } : null,
        })),
    }),
    {
      name: 'hyphene-auth',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        sessionToken: state.sessionToken,
        registeredUsers: state.registeredUsers,
      }),
    }
  )
);
