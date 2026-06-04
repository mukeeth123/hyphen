import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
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
          background: module === 'claimpilot' ? 'rgba(59,158,212,0.08)' : 'rgba(124,58,237,0.08)',
          borderColor: module === 'claimpilot' ? 'rgba(59,158,212,0.2)' : 'rgba(124,58,237,0.2)'
        }}
      >
        <Sparkles size={20} className={module === 'claimpilot' ? 'text-blue-400' : 'text-purple-400'} />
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

  if (!isAuthenticated && !mfaPending) {
    return <Navigate to="/auth/login" replace />;
  }

  if (mfaPending) {
    return <Navigate to="/auth/mfa" replace />;
  }

  return <>{children}</>;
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

        {/* Home Route: Portal Selection Hub */}
        <Route
          path="/"
          element={
            <AuthGuard>
              <PortalHub />
            </AuthGuard>
          }
        />

        {/* Executive command center wrapped in AppShell */}
        <Route
          path="/executive"
          element={
            <AuthGuard>
              <AppShell>
                <ExecutiveDashboard />
              </AppShell>
            </AuthGuard>
          }
        />

        <Route
          path="/claimpilot"
          element={
            <AuthGuard>
              <AppShell>
                <ClaimPilotDashboard />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/claimpilot/coding"
          element={
            <AuthGuard>
              <AppShell>
                <CodingAssistant />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/claimpilot/scrubbing"
          element={
            <AuthGuard>
              <AppShell>
                <ClaimScrubbing />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/claimpilot/denial-prediction"
          element={
            <AuthGuard>
              <AppShell>
                <DenialPrediction />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/claimpilot/appeals"
          element={
            <AuthGuard>
              <AppShell>
                <AppealsGeneration />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/claimpilot/ar-followup"
          element={
            <AuthGuard>
              <AppShell>
                <ARFollowUp />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/claimpilot/revenue-analytics"
          element={
            <AuthGuard>
              <AppShell>
                <RevenueAnalytics />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/claimpilot/payer-intelligence"
          element={
            <AuthGuard>
              <AppShell>
                <PayerIntelligence />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/claimpilot/fraud-detection"
          element={
            <AuthGuard>
              <AppShell>
                <FraudDetection />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/claimpilot/coverage-verification"
          element={
            <AuthGuard>
              <AppShell>
                <CoverageVerification />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/claimpilot/patient-journey"
          element={
            <AuthGuard>
              <AppShell>
                <PatientJourney />
              </AppShell>
            </AuthGuard>
          }
        />

        {/* ClaimPilot other routes */}
        <Route
          path="/claimpilot/preauth"
          element={
            <AuthGuard>
              <AppShell>
                <PlaceholderPage
                  title="Pre-Authorization Monitoring"
                  description="Auto-verification of clinical coverage requirements prior to procedure booking"
                  module="claimpilot"
                />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/claimpilot/claim-lifecycle"
          element={
            <AuthGuard>
              <AppShell>
                <PlaceholderPage
                  title="Claim Lifecycle Tracking"
                  description="Real-time adjudication milestone auditing from submission to payment"
                  module="claimpilot"
                />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/claimpilot/underpayment"
          element={
            <AuthGuard>
              <AppShell>
                <PlaceholderPage
                  title="Underpayment Detection"
                  description="Payer contract auditing to identify and recover underpaid claims"
                  module="claimpilot"
                />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/claimpilot/leakage"
          element={
            <AuthGuard>
              <AppShell>
                <PlaceholderPage
                  title="Revenue Leakage Detection"
                  description="Machine learning auditing of unbilled procedures and clinical documentation gaps"
                  module="claimpilot"
                />
              </AppShell>
            </AuthGuard>
          }
        />

        {/* NurseOps routes */}
        <Route
          path="/nurseops"
          element={
            <AuthGuard>
              <AppShell>
                <NurseOpsDashboard />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/nurseops/scheduling"
          element={
            <AuthGuard>
              <AppShell>
                <AIScheduling />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/nurseops/forecasting"
          element={
            <AuthGuard>
              <AppShell>
                <DemandForecasting />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/nurseops/burnout"
          element={
            <AuthGuard>
              <AppShell>
                <BurnoutIntelligence />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/nurseops/coverage"
          element={
            <AuthGuard>
              <AppShell>
                <CoverageMonitoring />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/nurseops/analytics"
          element={
            <AuthGuard>
              <AppShell>
                <WorkforceAnalytics />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/nurseops/retention"
          element={
            <AuthGuard>
              <AppShell>
                <StaffRetention />
              </AppShell>
            </AuthGuard>
          }
        />

        {/* NurseOps other sub-routes */}
        <Route
          path="/nurseops/shift-swaps"
          element={
            <AuthGuard>
              <AppShell>
                <PlaceholderPage
                  title="Shift Swaps Management"
                  description="AI-recommended schedule swaps resolving scheduling friction"
                  module="nurseops"
                />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/nurseops/float-pool"
          element={
            <AuthGuard>
              <AppShell>
                <PlaceholderPage
                  title="Float Pool Optimization"
                  description="Real-time floating nurse allocation across clinical units"
                  module="nurseops"
                />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/nurseops/overtime"
          element={
            <AuthGuard>
              <AppShell>
                <PlaceholderPage
                  title="Overtime Reduction"
                  description="Fatigue indicators auditing to prevent excessive work hours"
                  module="nurseops"
                />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/nurseops/skill-mix"
          element={
            <AuthGuard>
              <AppShell>
                <PlaceholderPage
                  title="Skill Mix Optimization"
                  description="Aligning floor nurse specialties with real-time patient acuity"
                  module="nurseops"
                />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/nurseops/attrition"
          element={
            <AuthGuard>
              <AppShell>
                <PlaceholderPage
                  title="Attrition Prediction"
                  description="Predictive flight risk analytics and staffing replacement plans"
                  module="nurseops"
                />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/nurseops/fatigue"
          element={
            <AuthGuard>
              <AppShell>
                <PlaceholderPage
                  title="Fatigue Detection"
                  description="Wearable metrics integration mapping nurse exhaustion indicators"
                  module="nurseops"
                />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/nurseops/callout"
          element={
            <AuthGuard>
              <AppShell>
                <PlaceholderPage
                  title="Call-Out Prediction"
                  description="Historical trend mapping to forecast shift call-outs and schedule coverage"
                  module="nurseops"
                />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/nurseops/cost"
          element={
            <AuthGuard>
              <AppShell>
                <PlaceholderPage
                  title="Staffing Cost Analytics"
                  description="Financial audits mapping labor costs against patient census yields"
                  module="nurseops"
                />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/nurseops/satisfaction"
          element={
            <AuthGuard>
              <AppShell>
                <PlaceholderPage
                  title="Nurse Satisfaction"
                  description="Engagement logs mapping workplace happiness metrics"
                  module="nurseops"
                />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/nurseops/agency-spend"
          element={
            <AuthGuard>
              <AppShell>
                <PlaceholderPage
                  title="Agency Spend Reduction"
                  description="Cost analysis and routing rules to minimize agency usage"
                  module="nurseops"
                />
              </AppShell>
            </AuthGuard>
          }
        />
        <Route
          path="/nurseops/compliance"
          element={
            <AuthGuard>
              <AppShell>
                <PlaceholderPage
                  title="Workforce Compliance"
                  description="State-mandated nurse-to-patient ratio regulatory auditing"
                  module="nurseops"
                />
              </AppShell>
            </AuthGuard>
          }
        />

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
