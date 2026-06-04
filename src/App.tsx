import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import AppShell from './components/layout/AppShell';
import { useAuthStore } from './store/authStore';
import { useUIStore } from './store/uiStore';

// ─── Static Page Imports ──────────────────────────────────────────────────────
import LoginPage from './pages/auth/LoginPage';
import SignupPage from './pages/auth/SignupPage';
import MFAPage from './pages/auth/MFAPage';

import ExecutiveDashboard from './pages/executive/ExecutiveDashboard';
import PortalHub from './pages/executive/PortalHub';

import ClaimPilotDashboard from './pages/claimpilot/ClaimPilotDashboard';
import CodingAssistant from './pages/claimpilot/CodingAssistant';
import ClaimScrubbing from './pages/claimpilot/ClaimScrubbing';
import DenialPrediction from './pages/claimpilot/DenialPrediction';
import AppealsGeneration from './pages/claimpilot/AppealsGeneration';
import ARFollowUp from './pages/claimpilot/ARFollowUp';
import RevenueAnalytics from './pages/claimpilot/RevenueAnalytics';
import PayerIntelligence from './pages/claimpilot/PayerIntelligence';
import FraudDetection from './pages/claimpilot/FraudDetection';
import CoverageVerification from './pages/claimpilot/CoverageVerification';
import PatientJourney from './pages/claimpilot/PatientJourney';

import NurseOpsDashboard from './pages/nurseops/NurseOpsDashboard';
import AIScheduling from './pages/nurseops/AIScheduling';
import DemandForecasting from './pages/nurseops/DemandForecasting';
import BurnoutIntelligence from './pages/nurseops/BurnoutIntelligence';
import CoverageMonitoring from './pages/nurseops/CoverageMonitoring';
import WorkforceAnalytics from './pages/nurseops/WorkforceAnalytics';
import StaffRetention from './pages/nurseops/StaffRetention';

import AnalyticsHub from './pages/analytics/AnalyticsHub';
import ReportsCenter from './pages/reports/ReportsCenter';

import OrgSettings from './pages/settings/OrgSettings';
import UsersSettings from './pages/settings/UsersSettings';
import RolesSettings from './pages/settings/RolesSettings';
import AuditLogs from './pages/settings/AuditLogs';
import NotificationSettings from './pages/settings/NotificationSettings';
import BrandingSettings from './pages/settings/BrandingSettings';

// ─── Inline Premium Placeholder for Sub-pages ────────────────────────────────
import { Sparkles, Calendar, TrendingUp } from 'lucide-react';
import PageHeader from './components/shared/PageHeader';

interface PlaceholderProps {
  title: string;
  description: string;
  module: 'claimpilot' | 'nurseops';
}

const PlaceholderPage: React.FC<PlaceholderProps> = ({ title, description, module }) => {
  return (
    <div className="p-6 space-y-6">
      <PageHeader title={title} subtitle={description} module={module} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex flex-col justify-between">
          <p className="text-sm text-gray-400 font-medium">Optimization Score</p>
          <div className="flex items-baseline justify-between mt-3">
            <span className="text-2xl font-bold text-white">98.4%</span>
            <span className="text-xs text-green-400 font-semibold">Live status</span>
          </div>
        </div>
        <div className="glass-card p-6 flex flex-col justify-between">
          <p className="text-sm text-gray-400 font-medium">Flagged Items</p>
          <div className="flex items-baseline justify-between mt-3">
            <span className="text-2xl font-bold text-white">0</span>
            <span className="text-xs text-gray-400">All clear</span>
          </div>
        </div>
        <div className="glass-card p-6 flex flex-col justify-between">
          <p className="text-sm text-gray-400 font-medium">AI Agent Status</p>
          <div className="flex items-baseline justify-between mt-3">
            <span className="text-2xl font-bold text-white">Active</span>
            <span className="text-xs text-blue-400 font-semibold">Continuous Audit</span>
          </div>
        </div>
      </div>

      <div
        className="rounded-xl p-6 flex items-start gap-4 border"
        style={{
          background: 'rgba(59,158,212,0.08)',
          borderColor: 'rgba(59,158,212,0.2)'
        }}
      >
        <Sparkles size={20} className="text-blue-400" />
        <div>
          <h4 className="text-md font-semibold text-white">AI Automation Enabled</h4>
          <p className="text-sm text-gray-400 mt-1">
            HYPHENE HealthOS is auditing this segment dynamically. No actions are currently required from your department.
          </p>
        </div>
      </div>
    </div>
  );
};

// ─── Guard Components ────────────────────────────────────────────────────────
const AuthGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, mfaPending } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated && !mfaPending) {
    const path = location.pathname + location.search;
    let portalName = '';
    if (path.startsWith('/claimpilot')) portalName = 'ClaimPilot';
    else if (path.startsWith('/nurseops')) portalName = 'NurseOps';
    else if (path.startsWith('/executive')) portalName = 'Executive Command';

    const loginUrl = `/auth/login?redirect=${encodeURIComponent(path)}${portalName ? `&portal=${encodeURIComponent(portalName)}` : ''}`;
    return <Navigate to={loginUrl} replace />;
  }

  if (mfaPending) {
    return <Navigate to="/auth/mfa" replace />;
  }

  return <>{children}</>;
};

const RoleGuard: React.FC<{ requiredPermission: string }> = ({ requiredPermission }) => {
  const { user } = useAuthStore();

  if (!user || !user.permissions?.includes(requiredPermission)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

const App: React.FC = () => {
  const { theme } = useUIStore();

  React.useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
  }, [theme]);

  return (
    <BrowserRouter>
      <Toaster position="top-right" theme={theme} closeButton />
      <Routes>
        {/* Auth routes (unprotected) */}
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/signup" element={<SignupPage />} />
        <Route path="/auth/mfa" element={<MFAPage />} />

        {/* Home Route: Portal Selection Hub (Unprotected) */}
        <Route path="/" element={<PortalHub />} />

        {/* Executive command center wrapped in RoleGuard */}
        <Route
          element={
            <AuthGuard>
              <RoleGuard requiredPermission="executive:read" />
            </AuthGuard>
          }
        >
          <Route
            path="/executive"
            element={
              <AppShell>
                <ExecutiveDashboard />
              </AppShell>
            }
          />
        </Route>

        {/* ClaimPilot routes wrapped in RoleGuard */}
        <Route
          element={
            <AuthGuard>
              <RoleGuard requiredPermission="claimpilot:read" />
            </AuthGuard>
          }
        >
          <Route
            path="/claimpilot"
            element={
              <AppShell>
                <ClaimPilotDashboard />
              </AppShell>
            }
          />
          <Route
            path="/claimpilot/coding"
            element={
              <AppShell>
                <CodingAssistant />
              </AppShell>
            }
          />
          <Route
            path="/claimpilot/scrubbing"
            element={
              <AppShell>
                <ClaimScrubbing />
              </AppShell>
            }
          />
          <Route
            path="/claimpilot/denial-prediction"
            element={
              <AppShell>
                <DenialPrediction />
              </AppShell>
            }
          />
          <Route
            path="/claimpilot/appeals"
            element={
              <AppShell>
                <AppealsGeneration />
              </AppShell>
            }
          />
          <Route
            path="/claimpilot/ar-followup"
            element={
              <AppShell>
                <ARFollowUp />
              </AppShell>
            }
          />
          <Route
            path="/claimpilot/revenue-analytics"
            element={
              <AppShell>
                <RevenueAnalytics />
              </AppShell>
            }
          />
          <Route
            path="/claimpilot/payer-intelligence"
            element={
              <AppShell>
                <PayerIntelligence />
              </AppShell>
            }
          />
          <Route
            path="/claimpilot/fraud-detection"
            element={
              <AppShell>
                <FraudDetection />
              </AppShell>
            }
          />
          <Route
            path="/claimpilot/coverage-verification"
            element={
              <AppShell>
                <CoverageVerification />
              </AppShell>
            }
          />
          <Route
            path="/claimpilot/patient-journey"
            element={
              <AppShell>
                <PatientJourney />
              </AppShell>
            }
          />
          <Route
            path="/claimpilot/preauth"
            element={
              <AppShell>
                <PlaceholderPage
                  title="Pre-Authorization Monitoring"
                  description="Auto-verification of clinical coverage requirements prior to procedure booking"
                  module="claimpilot"
                />
              </AppShell>
            }
          />
          <Route
            path="/claimpilot/claim-lifecycle"
            element={
              <AppShell>
                <PlaceholderPage
                  title="Claim Lifecycle Tracking"
                  description="Real-time adjudication milestone auditing from submission to payment"
                  module="claimpilot"
                />
              </AppShell>
            }
          />
          <Route
            path="/claimpilot/underpayment"
            element={
              <AppShell>
                <PlaceholderPage
                  title="Underpayment Detection"
                  description="Payer contract auditing to identify and recover underpaid claims"
                  module="claimpilot"
                />
              </AppShell>
            }
          />
          <Route
            path="/claimpilot/leakage"
            element={
              <AppShell>
                <PlaceholderPage
                  title="Revenue Leakage Detection"
                  description="Machine learning auditing of unbilled procedures and clinical documentation gaps"
                  module="claimpilot"
                />
              </AppShell>
            }
          />
        </Route>

        {/* NurseOps routes wrapped in RoleGuard */}
        <Route
          element={
            <AuthGuard>
              <RoleGuard requiredPermission="nurseops:read" />
            </AuthGuard>
          }
        >
          <Route
            path="/nurseops"
            element={
              <AppShell>
                <NurseOpsDashboard />
              </AppShell>
            }
          />
          <Route
            path="/nurseops/scheduling"
            element={
              <AppShell>
                <AIScheduling />
              </AppShell>
            }
          />
          <Route
            path="/nurseops/forecasting"
            element={
              <AppShell>
                <DemandForecasting />
              </AppShell>
            }
          />
          <Route
            path="/nurseops/burnout"
            element={
              <AppShell>
                <BurnoutIntelligence />
              </AppShell>
            }
          />
          <Route
            path="/nurseops/coverage"
            element={
              <AppShell>
                <CoverageMonitoring />
              </AppShell>
            }
          />
          <Route
            path="/nurseops/analytics"
            element={
              <AppShell>
                <WorkforceAnalytics />
              </AppShell>
            }
          />
          <Route
            path="/nurseops/retention"
            element={
              <AppShell>
                <StaffRetention />
              </AppShell>
            }
          />
          <Route
            path="/nurseops/shift-swaps"
            element={
              <AppShell>
                <PlaceholderPage
                  title="Shift Swaps Management"
                  description="AI-recommended schedule swaps resolving scheduling friction"
                  module="nurseops"
                />
              </AppShell>
            }
          />
          <Route
            path="/nurseops/float-pool"
            element={
              <AppShell>
                <PlaceholderPage
                  title="Float Pool Optimization"
                  description="Real-time floating nurse allocation across clinical units"
                  module="nurseops"
                />
              </AppShell>
            }
          />
          <Route
            path="/nurseops/overtime"
            element={
              <AppShell>
                <PlaceholderPage
                  title="Overtime Reduction"
                  description="Fatigue indicators auditing to prevent excessive work hours"
                  module="nurseops"
                />
              </AppShell>
            }
          />
          <Route
            path="/nurseops/skill-mix"
            element={
              <AppShell>
                <PlaceholderPage
                  title="Skill Mix Optimization"
                  description="Aligning floor nurse specialties with real-time patient acuity"
                  module="nurseops"
                />
              </AppShell>
            }
          />
          <Route
            path="/nurseops/attrition"
            element={
              <AppShell>
                <PlaceholderPage
                  title="Attrition Prediction"
                  description="Predictive flight risk analytics and staffing replacement plans"
                  module="nurseops"
                />
              </AppShell>
            }
          />
          <Route
            path="/nurseops/fatigue"
            element={
              <AppShell>
                <PlaceholderPage
                  title="Fatigue Detection"
                  description="Wearable metrics integration mapping nurse exhaustion indicators"
                  module="nurseops"
                />
              </AppShell>
            }
          />
          <Route
            path="/nurseops/callout"
            element={
              <AppShell>
                <PlaceholderPage
                  title="Call-Out Prediction"
                  description="Historical trend mapping to forecast shift call-outs and schedule coverage"
                  module="nurseops"
                />
              </AppShell>
            }
          />
          <Route
            path="/nurseops/cost"
            element={
              <AppShell>
                <PlaceholderPage
                  title="Staffing Cost Analytics"
                  description="Financial audits mapping labor costs against patient census yields"
                  module="nurseops"
                />
              </AppShell>
            }
          />
          <Route
            path="/nurseops/satisfaction"
            element={
              <AppShell>
                <PlaceholderPage
                  title="Nurse Satisfaction"
                  description="Engagement logs mapping workplace happiness metrics"
                  module="nurseops"
                />
              </AppShell>
            }
          />
          <Route
            path="/nurseops/agency-spend"
            element={
              <AppShell>
                <PlaceholderPage
                  title="Agency Spend Reduction"
                  description="Cost analysis and routing rules to minimize agency usage"
                  module="nurseops"
                />
              </AppShell>
            }
          />
          <Route
            path="/nurseops/compliance"
            element={
              <AppShell>
                <PlaceholderPage
                  title="Workforce Compliance"
                  description="State-mandated nurse-to-patient ratio regulatory auditing"
                  module="nurseops"
                />
              </AppShell>
            }
          />
        </Route>

        {/* Platform routes */}
        <Route
          path="/analytics"
          element={
            <AuthGuard>
              <AppShell>
                <AnalyticsHub />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/reports"
          element={
            <AuthGuard>
              <AppShell>
                <ReportsCenter />
              </AppShell>
            </AuthGuard>
          }
        />

        {/* Settings routes */}
        <Route
          path="/settings/organization"
          element={
            <AuthGuard>
              <AppShell>
                <OrgSettings />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/settings/users"
          element={
            <AuthGuard>
              <AppShell>
                <UsersSettings />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/settings/roles"
          element={
            <AuthGuard>
              <AppShell>
                <RolesSettings />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/settings/audit"
          element={
            <AuthGuard>
              <AppShell>
                <AuditLogs />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/settings/notifications"
          element={
            <AuthGuard>
              <AppShell>
                <NotificationSettings />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/settings/branding"
          element={
            <AuthGuard>
              <AppShell>
                <BrandingSettings />
              </AppShell>
            </AuthGuard>
          }
        />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
