import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MockUser, mockUsers } from '../data/mockData';

export type { UserRole } from '../data/mockData';

interface AuthState {
  user: MockUser | null;
  isAuthenticated: boolean;
  sessionToken: string | null;
  pendingUser: MockUser | null;
  mfaPending: boolean;
  isLoading: boolean;

  login: (email: string, password: string) => Promise<void>;
  verifyMFA: (code: string) => Promise<void>;
  logout: () => void;
  clearPending: () => void;
  updateUser: (partial: Partial<MockUser>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: mockUsers[0],
      isAuthenticated: true,
      sessionToken: `hyphene_tok_default_${mockUsers[0].id}`,
      pendingUser: null,
      mfaPending: false,
      isLoading: false,

      login: async (email, password) => {
        set({ isLoading: true });
        // Simulate a small network delay
        await new Promise((resolve) => setTimeout(resolve, 800));

        // Find user by email (or default to James if any email is used for easy demo)
        let foundUser = mockUsers.find(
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
            permissions: ['executive:read', 'executive:write', 'analytics:read', 'reports:read', 'settings:write', 'claimpilot:read', 'nurseops:read'],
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
      }),
    }
  )
);
