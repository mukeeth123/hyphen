import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Sparkles,
  X,
  Send,
  Zap,
  FileText,
  Users,
  BarChart3,
  Mail,
  Bot,
  ChevronRight,
  AlertTriangle,
  DollarSign,
  Briefcase,
  TrendingDown,
  UserCheck,
} from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const QUICK_ACTIONS: Record<'executive' | 'claimpilot' | 'nurseops', { id: string; label: string; icon: React.ElementType; color: string }[]> = {
  executive: [
    { id: 'exec_summary', label: 'Executive Summary', icon: Zap, color: 'text-yellow-400' },
    { id: 'explain_kpis', label: 'Explain System KPIs', icon: BarChart3, color: 'text-blue-400' },
    { id: 'system_alerts', label: 'System Alerts Audit', icon: AlertTriangle, color: 'text-red-400' },
    { id: 'underpayment_opp', label: 'Underpayment Analytics', icon: DollarSign, color: 'text-emerald-400' },
    { id: 'board_email', label: 'Draft Board Email', icon: Mail, color: 'text-pink-400' },
  ],
  claimpilot: [
    { id: 'denial_trends', label: 'Analyze Denial Trends', icon: BarChart3, color: 'text-red-400' },
    { id: 'claim_appeal', label: 'Generate Appeal Letter', icon: FileText, color: 'text-green-400' },
    { id: 'coding_audit', label: 'Coding Audit Review', icon: Users, color: 'text-blue-400' },
    { id: 'payer_rules', label: 'Payer Rules Audit', icon: Briefcase, color: 'text-purple-400' },
    { id: 'scrub_failures', label: 'Scrubbing Diagnostics', icon: Zap, color: 'text-yellow-400' },
  ],
  nurseops: [
    { id: 'optimize_roster', label: 'Optimize Roster Shifts', icon: Zap, color: 'text-yellow-400' },
    { id: 'burnout_summary', label: 'Burnout Risk Summary', icon: Users, color: 'text-red-400' },
    { id: 'float_pool_alloc', label: 'Float Pool Allocation', icon: BarChart3, color: 'text-blue-400' },
    { id: 'agency_spend', label: 'Agency Spend Audit', icon: TrendingDown, color: 'text-blue-400' },
    { id: 'retention_plan', label: 'Predictive Attrition Plan', icon: UserCheck, color: 'text-green-400' },
  ],
};

const MOCK_RESPONSES: Record<string, string> = {
  // Executive Responses
  exec_summary: `**HYPHENE HealthOS Executive Summary**
*Reporting Period: May 2026 | System Status: Active*

Here is the high-level operational summary for Meridian Health System:

**1. Financial Health (ClaimPilot Integration):**
- Gross Revenue is at **$48.2M** (↑ 3.0% month-over-month).
- Net Collections reached **$38.7M** (↑ 4.3% MoM) with a collection rate of **94.8%**.
- Average AR Days reduced to **34.2** (a 9.5% improvement).
- Clean Claim Rate is **97.3%**, resulting in a record-low Denial Rate of **4.2%**.

**2. Workforce Operations (NurseOps Integration):**
- Nurse Utilization stands at **87.3%** across all inpatient units.
- Agency Spend was reduced by 25.0% to **$234,000** through predictive scheduling.
- Overtime hours dropped by 14.2% to **1,842 hours** total.
- Staff Satisfaction Index rose to **8.1/10**.

**Action Recommendations:**
- Rebalance the ICU nurse surplus (+12%) to cover the Med-Surg deficiency (-8%).
- Direct recruiting resources to resolve the 3 open FTE positions in the ED (ED currently has 12% agency spend).
- Initiate audit on the **$2.3M** in underpayments flagged in commercial contract accounts.`,

  explain_kpis: `**HYPHENE HealthOS KPI Explainer**
*Operational Targets vs. Current Performance:*

1. **Clean Claim Rate (97.3%):**
   - *Target: >95%*. Our current rate of 97.3% is excellent, driven by the AI Coding Assistant scrubbing claims prior to submission. This has prevented approximately 420 rejections.

2. **Denial Rate (4.2%):**
   - *Target: <5%*. Current performance is well below the national average of 9.5%. Lower denials mean we save an estimated **$1.2M/month** in billing rework.

3. **AR Days (34.2 days):**
   - *Target: <35 days*. We have successfully beaten the target. Billing cycles have speeded up due to cleaner submissions and auto-adjudication.

4. **Nurse Coverage Index (91.2%):**
   - *Target: >90%*. Staffing ratios are compliant with state mandates. ED night shifts remain the primary vulnerability.

5. **Agency Spend ($234K):**
   - *Target: <$200K*. Although down 25% this month, ED and Oncology agency dependencies remain high due to vacant positions.`,

  board_email: `**Draft Board Email — May 2026 Performance Update**

**To:** Meridian Health System Board of Directors
**Subject:** HYPHENE HealthOS Implementation — May 2026 Operations & Financial Review

Dear Members of the Board,

I am pleased to present the operational highlights for May 2026, marking the second full month of our HYPHENE HealthOS integration.

**Key Achievements:**
1. **Financial Recovery:** Our collection rate rose to **94.8%**, resulting in **$38.7M** net collections. The ClaimPilot AI appeals engine recovered **$1.4M** in previously denied claims.
2. **Billing Efficiency:** Average AR days dropped to **34.2** (down from 37.8), and clean claim rates hit **97.3%**, bringing denials to **4.2%**.
3. **Labor Savings:** NurseOps automated scheduling lowered monthly agency spend by 25% to **$234K** and overtime by 14.2%, while nurse satisfaction increased to **8.1/10**.

**Priority Initiatives for June:**
- Resolve ED vacancies to eliminate remaining agency premiums.
- Recover **$2.3M** in underpaid claims flagged in contract audits.
- Scale the scheduling engine to our ambulatory facilities.

I look forward to discussing these metrics in detail at our upcoming quarterly meeting on June 15.

Sincerely,
[Executive Name]
CEO, Meridian Health System`,

  // ClaimPilot Responses
  denial_trends: `**ClaimPilot Denial Trends Report**
*Top Denial Categories & Recovery Opportunities:*

1. **Missing Prior Authorization (Code CO-197):**
   - **Volume:** 342 claims | **Value:** $287,400
   - **Payer Impact:** Primarily Medicare (38%) and Medicaid (22%).
   - **Root Cause:** Authorization not logged prior to schedule confirmation.
   - **Recommendation:** Implement our auto-verification trigger on patient booking.

2. **Coding Errors (Code CO-97):**
   - **Volume:** 218 claims | **Value:** $182,600
   - **Root Cause:** Diagnosis-procedure mismatch.
   - **Recommendation:** Auto-route flagged charts to the Coding Assistant tool.

3. **Timely Filing (Code CO-29):**
   - **Volume:** 134 claims | **Value:** $112,800
   - **Root Cause:** Physician sign-off delay.
   - **Recommendation:** Enable auto-alert escalations for charts unsigned >48 hours.

**Immediate Appeal Potential:**
- ClaimPilot has flagged 23 denials totaling **$127,400** with an appeal success probability of **>80%**. I have prepared the letters.`,

  claim_appeal: `**ClaimPilot AI-Generated Appeal Letter**
*Drafted for Claim CLM-2026-048291 (Medicare Denial)*

---
**CLAIM INFORMATION:**
- **Payer:** Medicare (Novitas Solutions)
- **Billed Amount:** $32,400.00
- **Denial Reason:** Medical Necessity (M17.11 - Knee Osteoarthritis)
- **Patient:** [REDACTED]

---

**LETTER BODY:**

To: Medicare Appeals Department
Date: June 4, 2026
Re: Reconsideration of Denied Claim CLM-2026-048291

To Whom It May Concern,

We are writing to appeal the denial of payment for the total knee arthroplasty (CPT 27447) performed on May 25, 2026, at Meridian Orthopedics. The claim was denied citing "lack of medical necessity."

**Clinical Justification:**
The patient has severe, bone-on-bone osteoarthritis of the right knee (ICD-10 M17.11). Conservational treatment therapies, including corticosteroid injections and 6 months of supervised physical therapy, have failed to manage pain or improve mobility. Dr. Brennan's pre-operative notes confirm:
1. Radiographic evidence of joint space narrowing and osteophytes.
2. Clinical score (Knee Society Score) of 42, indicating severe functional impairment.

Inpatient admission was clinically required due to post-operative oxygen desaturation (SpO2 88%) requiring overnight observation.

We request full approval of this claim. Relevant physician logs and surgical reports are attached.

Sincerely,
Billing Director, Meridian Health System`,

  coding_audit: `**ClaimPilot Coding Audit Summary**
*Undercoding & ICD-10 Correction Opportunities:*

1. **Undercoded Procedures (ICD-10 Specificity):**
   - **Identified cases:** 14 charts this month.
   - **Financial Impact:** Estimated **$48,200** in unbilled reimbursement.
   - **Issue:** Using unspecified codes (e.g., E11.9 for Diabetes) instead of diabetic manifestation codes (e.g., E11.40).
   - **Action:** Click "Review Codes" in the dashboard to apply corrections.

2. **Modifier Mismatches:**
   - **Identified cases:** 8 claims.
   - **Risk:** Auto-rejection due to incorrect use of Modifier -25.
   - **Action:** ClaimPilot has auto-fixed and queued these for re-scrubbing.`,

  // NurseOps Responses
  optimize_roster: `**NurseOps Roster Optimization Recommendations**
*Roster Auditing & Shift Gap Analysis:*

1. **ICU Surplus to Med-Surg Gap (Tomorrow 07:00):**
   - **Roster Issue:** ICU has 3 nurses above target ratio; Med-Surg A is short staffed by 2 nurses.
   - **AI Solution:** Temporary float assignment of 2 ICU nurses (A. Torres, K. Brown) to Med-Surg.
   - **Impact:** raises Med-Surg coverage from 86% to 98% while keeping ICU fully compliant.

2. **ED Night Shift Deficit (June 5 19:00):**
   - **Roster Issue:** 2 open positions unfilled.
   - **AI Solution:** Deploy float pool nurses or offer internal overtime incentive. Predicted agency cost avoided: **$3,200**.

**Action:** Click 'Apply Roster Optimization' in your scheduling tab to alert affected staff.`,

  burnout_summary: `**NurseOps Nurse Burnout Risk Analysis**
*Fatigue and Retentions Heatmap:*

1. **Critical Burnout Flag — Sarah Johnson (ICU):**
   - **Burnout Score:** 84 | Attrition Risk: 72%
   - **Root Cause:** Worked 6 consecutive shifts; overtime exceeded 20 hours this week.
   - **Action:** Schedule mandatory PTO for next week. Our scheduling model has already sourced K. Thompson as coverage.

2. **High Burnout Flag — Marcus Williams (ER):**
   - **Burnout Score:** 78 | Attrition Risk: 65%
   - **Root Cause:** Excess night shifts (4 consecutive).
   - **Action:** Recommend rotation to Day shift for next week.

3. **High Burnout Flag — Robert Davis (Oncology):**
   - **Burnout Score:** 82 | Attrition Risk: 69%
   - **Root Cause:** High acuity patient load.
   - **Action:** Reassign to lower-acuity units for next 3 shifts.`,

  float_pool_alloc: `**NurseOps Float Pool Optimization**
*Live Allocation Metrics:*

- **Current Float Pool Staff on Shift:** 14 nurses (100% utilized).
- **Recommended Actions:**
  - Allocate 2 float pool nurses to ED Night shift. This will raise ED shift coverage from **64% to 91%** and eliminate the need for last-minute agency cover.
  - Adding **2 FTEs** to the float pool next month is projected to reduce contract agency premiums by **$41,000/month**.

Would you like to trigger float pool dispatch alerts?`,

  // New Executive Responses
  system_alerts: `**HYPHENE Executive Command — System Alerts Audit**
*Active Warning & Critical Logs:*

- **ClaimPilot (Critical):** Claim CLM-2026-08833 denied by Medicare due to missing prior authorization. Value: **$32,400**. Auto-generation of appeal letter completed.
- **NurseOps (Warning):** ICU night shift on June 5 is understaffed by 2 nurses. Acuity indicators suggest a coverage risk. Recommend float pool activation.
- **Finance (Warning):** Oncology department accounts receivable is at **38.2 days**, exceeding the target threshold of 35 days.

Would you like to view detailed resolution workflows for any of these alerts?`,

  underpayment_opp: `**HYPHENE Executive Command — Contract Underpayment Analytics**
*Payer Contract Adjudication Review:*

ClaimPilot auditing algorithms have flagged **$2.3M** in estimated underpayments on commercial contracts. Breakdown by payer:

1. **Aetna PPO Contract:** **$1,120,000** flagged (primarily underpaid surgical bundles).
2. **Blue Cross Commercial:** **$745,000** flagged (incorrect modifier calculations on emergency services).
3. **UnitedHealth PPO:** **$435,000** flagged (out-of-network outpatient scaling mismatches).

**Recommended Action:**
- Run batch contract compliance appeals. These have a **91.4% recovery rate** based on contract terms.`,

  // New ClaimPilot Responses
  payer_rules: `**ClaimPilot Payer Performance Scorecard**
*Live Claims Lifecycle Adjudication Audit:*

- **Medicare:** 412 claims processed. Approval rate: **89.2%**. Average pay days: **22**. Denial rate: **10.8%**.
- **Medicaid:** 287 claims processed. Approval rate: **74.6%**. Average pay days: **35**. Denial rate: **25.4%**.
- **Blue Cross:** 224 claims processed. Approval rate: **82.1%**. Average pay days: **18**. Denial rate: **17.9%**.
- **Aetna:** 198 claims processed. Approval rate: **77.3%**. Average pay days: **21**. Denial rate: **22.7%**.

*Insight: Medicaid remains our slowest payer with the highest denial rate. Recommending stricter pre-submission verification for all Medicaid charts.*`,

  scrub_failures: `**ClaimPilot Pre-Submission Scrubbing Diagnostic**
*Failed Validation Metrics:*

A total of **8 claims** have failed the clinical scrubbing filters and require human review:
- **3 Claims:** Modifier -25 mismatch (ED visit on same day as outpatient procedure).
- **5 Claims:** Patient eligibility mismatch (policy expired or inactive at service date).

**Impact:** Correcting these manually prior to submission avoids an estimated **$118,500** in immediate denials and saves 14–30 days in reprocessing delay.`,

  // New NurseOps Responses
  agency_spend: `**NurseOps Labor Cost & Agency Spend Analysis**
*Workforce Acuity Optimization:*

- **YTD Agency Labor Cost:** **$312,000**.
- **Current Monthly Premium:** **$47,200**.
- **Primary Driver:** Vacant ED nursing FTE positions (3 open roles).
- **AI Recommendation:**
  - Fast-track recruitment for the 3 ED positions.
  - Temporarily expand float pool by **2 FTEs** to absorb ED shifts.
  - This is projected to save **$12,000/week** in agency labor premiums.`,

  retention_plan: `**NurseOps Attrition Prevention & Staff Retention Report**
*Predictive Attrition Risk Ratings:*

- **Sarah Johnson RN (ICU):** Tenure 4 yrs. Burnout score: **84**. Attrition risk: **72%** (Critical). *Trigger: consecutive overtime shifts*. Recommended: Mandatory PTO.
- **Robert Davis RN (Oncology):** Tenure 3 yrs. Burnout score: **82**. Attrition risk: **69%** (High). *Trigger: high patient acuity load*. Recommended: Unit rotation.
- **Marcus Williams RN (ER):** Tenure 2 yrs. Burnout score: **78**. Attrition risk: **65%** (High). *Trigger: consecutive night shifts*. Recommended: Move to day rotation.

Would you like me to compile retention proposals for these staff members?`,
};

const GENERIC_RESPONSES: Record<'executive' | 'claimpilot' | 'nurseops', string[]> = {
  executive: [
    `I have analyzed your request using the HYPHENE Executive data pipeline. Hospital-wide KPIs show that collections are up 4.3% at $38.7M, clean claim rate is at 97.3%, and nurse utilization sits at 87.3%. How can I help you compile this into reports or drill down into ClaimPilot or NurseOps metrics?`,
    `Meridian Health System's financial and workforce metrics are currently in optimal range. Q2 targets suggest we will exceed collection goals by $2.1M. If you need any specific data points for board meetings, let me know.`,
  ],
  claimpilot: [
    `ClaimPilot AI has analyzed your billing records. We currently have 1,247 claims pending review, and 89 high-priority denials. The Coding Assistant has scrubbed these with 99.1% accuracy. How would you like to proceed?`,
    `I can help you review CPT modifiers, draft appeal letters, or audit contract compliance. Our appeals system estimates a recoverable value of $342,000 from current denials.`,
  ],
  nurseops: [
    `NurseOps AI is auditing floor rosters. Tomorrow's Med-Surg morning shift requires 2 additional nurses, and ICU has a surplus of 3. We can resolve this using the float pool. How would you like me to coordinate schedules?`,
    `Burnout and fatigue indicators are active. Sarah Johnson (ICU) and Marcus Williams (ER) are flagged as high risk. I recommend scheduling mandatory rest shifts.`,
  ],
};

const TypingIndicator: React.FC = () => (
  <div className="flex items-center gap-1 px-4 py-3">
    <div
      className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"
      style={{ animationDelay: '0ms' }}
    />
    <div
      className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"
      style={{ animationDelay: '150ms' }}
    />
    <div
      className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"
      style={{ animationDelay: '300ms' }}
    />
  </div>
);

const getWelcomeMessage = (module: 'executive' | 'claimpilot' | 'nurseops'): Message => {
  const messages = {
    executive: "Hello! I'm **HYPHENE AI**, your executive healthcare operations assistant. I have cross-platform access to revenue metrics, patient census, and workforce utilization. How can I assist you with hospital-wide intelligence today?\n\nTry one of the quick actions below, or ask me anything about your hospital's performance.",
    claimpilot: "Hello! I'm **ClaimPilot AI**, your revenue cycle intelligence assistant. I can help you validate clinical coding, analyze denial reasons, draft appeal letters, or audit contract compliance. What claims operations can I help you with today?\n\nTry one of the quick actions below, or ask me about claims and denial metrics.",
    nurseops: "Hello! I'm **NurseOps AI**, your clinical workforce operations assistant. I can help you optimize shift schedules, forecast staffing demand, monitor nurse burnout levels, or manage float pool assignments. How can I help you support your team today?\n\nTry one of the quick actions below, or ask me about roster schedules and fatigue alerts.",
  };
  return {
    id: 'welcome_' + module,
    role: 'assistant',
    content: messages[module],
    timestamp: new Date(),
  };
};

const AIDrawer: React.FC = () => {
  const { aiDrawerOpen, closeAIDrawer } = useUIStore();
  const { user } = useAuthStore();
  const location = useLocation();

  const getActiveModule = (): 'claimpilot' | 'nurseops' | 'executive' => {
    if (location.pathname.startsWith('/claimpilot')) return 'claimpilot';
    if (location.pathname.startsWith('/nurseops')) return 'nurseops';
    return 'executive';
  };
  const activeModule = getActiveModule();

  const [messages, setMessages] = useState<Message[]>([getWelcomeMessage(activeModule)]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync messages when user switches platforms
  useEffect(() => {
    setMessages([getWelcomeMessage(activeModule)]);
  }, [activeModule]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (aiDrawerOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [aiDrawerOpen]);

  const sendMessage = async (content: string, quickActionId?: string) => {
    if (!content.trim() && !quickActionId) return;

    const moduleActions = QUICK_ACTIONS[activeModule];
    const userMessage: Message = {
      id: 'msg_' + Date.now(),
      role: 'user',
      content: content.trim() || moduleActions.find((a) => a.id === quickActionId)?.label || content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev.slice(-19), userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking time
    await new Promise((r) => setTimeout(r, 1200 + Math.random() * 600));

    const responseContent =
      quickActionId && MOCK_RESPONSES[quickActionId]
        ? MOCK_RESPONSES[quickActionId]
        : GENERIC_RESPONSES[activeModule][Math.floor(Math.random() * GENERIC_RESPONSES[activeModule].length)];

    const aiMessage: Message = {
      id: 'msg_' + Date.now(),
      role: 'assistant',
      content: responseContent,
      timestamp: new Date(),
    };

    setIsTyping(false);
    setMessages((prev) => [...prev.slice(-19), aiMessage]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(inputValue);
    }
  };

  const formatContent = (content: string) => {
    // Simple markdown-like rendering
    return content
      .split('\n')
      .map((line, i) => {
        if (line.startsWith('**') && line.endsWith('**') && line.length > 4) {
          return (
            <p key={i} className="font-bold text-white mt-1">
              {line.replace(/\*\*/g, '')}
            </p>
          );
        }
        if (line.startsWith('- ')) {
          return (
            <li key={i} className="ml-4 list-disc">
              <span
                dangerouslySetInnerHTML={{
                  __html: line.slice(2).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'),
                }}
              />
            </li>
          );
        }
        if (line.startsWith('#')) {
          const level = line.match(/^#+/)?.[0].length || 1;
          const text = line.replace(/^#+\s/, '');
          return (
            <p
              key={i}
              className={`font-bold text-white mt-2 ${level === 1 ? 'text-base' : 'text-sm'}`}
            >
              {text}
            </p>
          );
        }
        if (line.startsWith('---')) {
          return <hr key={i} className="border-white/10 my-2" />;
        }
        if (line.trim() === '') return <br key={i} />;
        return (
          <p
            key={i}
            className="leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: line.replace(/\*\*(.+?)\*\*/g, '<strong class="text-white">$1</strong>'),
            }}
          />
        );
      });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {/* Backdrop */}
      {aiDrawerOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
          onClick={closeAIDrawer}
        />
      )}

      {/* Drawer */}
      <div className={`ai-drawer ${aiDrawerOpen ? 'open' : ''}`}>
        {/* Header */}
        <div
          className="flex items-center justify-between px-4 py-3 border-b flex-shrink-0"
          style={{ borderColor: 'var(--surface-border)' }}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center">
              <Sparkles size={16} className={activeModule === 'claimpilot' || activeModule === 'nurseops' ? 'text-blue-400' : 'text-yellow-400'} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white leading-tight">
                {activeModule === 'claimpilot' ? 'ClaimPilot AI Assistant' : activeModule === 'nurseops' ? 'NurseOps AI Assistant' : 'HYPHENE AI Assistant'}
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Online
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="badge badge-info text-[10px]">GPT-4 Powered</span>
            <button
              onClick={closeAIDrawer}
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-white/10"
              style={{ color: 'var(--text-muted)' }}
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div
          className="flex gap-1.5 px-3 py-2 border-b overflow-x-auto flex-shrink-0"
          style={{ borderColor: 'var(--surface-border)' }}
        >
          {QUICK_ACTIONS[activeModule].map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={() => sendMessage('', action.id)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap transition-all hover:scale-105 flex-shrink-0"
                style={{
                  background: 'rgba(59,158,212,0.05)',
                  borderColor: 'rgba(59,158,212,0.2)',
                  color: 'var(--text-secondary)',
                }}
              >
                <Icon size={11} className={action.color} />
                {action.label}
              </button>
            );
          })}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}
            >
              {message.role === 'assistant' && (
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/20 flex items-center justify-center mr-2 flex-shrink-0 mt-1">
                  <Bot size={13} className="text-blue-400" />
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-xl px-3 py-2.5 text-xs leading-relaxed ${
                  message.role === 'user'
                    ? 'bg-blue-600/80 text-white rounded-tr-sm'
                    : 'rounded-tl-sm'
                }`}
                style={
                  message.role === 'assistant'
                    ? {
                        background: 'var(--surface-raised)',
                        border: '1px solid var(--surface-border)',
                        color: 'var(--text-primary)',
                      }
                    : {}
                }
              >
                {message.role === 'assistant' ? (
                  <div className="space-y-0.5">{formatContent(message.content)}</div>
                ) : (
                  <p>{message.content}</p>
                )}
                <p
                  className="mt-1.5 text-right"
                  style={{ fontSize: '10px', color: message.role === 'user' ? 'rgba(255,255,255,0.6)' : 'var(--text-muted)' }}
                >
                  {formatTime(message.timestamp)}
                </p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start animate-slide-up">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/20 flex items-center justify-center mr-2 flex-shrink-0">
                <Bot size={13} className="text-blue-400" />
              </div>
              <div
                className="rounded-xl rounded-tl-sm px-3"
                style={{ background: 'var(--surface-raised)', border: '1px solid var(--surface-border)' }}
              >
                <TypingIndicator />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Context hint */}
        <div
          className="px-3 py-1.5 flex items-center gap-1.5 border-t flex-shrink-0"
          style={{ borderColor: 'var(--surface-border)', background: 'var(--surface-raised)' }}
        >
          <ChevronRight size={10} style={{ color: 'var(--text-muted)' }} />
          <p style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
            Context:{' '}
            <span style={{ color: 'var(--text-secondary)' }}>
              {user?.organization || 'City General Hospital'} • Real-time data • June 2026
            </span>
          </p>
        </div>

        {/* Input */}
        <div
          className="px-3 py-3 border-t flex-shrink-0"
          style={{ borderColor: 'var(--surface-border)' }}
        >
          <div
            className="flex items-center gap-2 rounded-xl border px-3 py-2.5"
            style={{ background: 'var(--surface)', borderColor: 'var(--surface-border)' }}
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={`Ask ${activeModule === 'claimpilot' ? 'ClaimPilot AI' : activeModule === 'nurseops' ? 'NurseOps AI' : 'HYPHENE AI'} anything...`}
              className="flex-1 bg-transparent text-sm outline-none"
              style={{ color: 'var(--text-primary)' }}
              disabled={isTyping}
            />
            <button
              onClick={() => sendMessage(inputValue)}
              disabled={!inputValue.trim() || isTyping}
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-all"
              style={{
                background:
                  inputValue.trim() && !isTyping
                    ? 'linear-gradient(135deg, #2980B9, #3B9ED4)'
                    : 'rgba(59,158,212,0.1)',
                color: inputValue.trim() && !isTyping ? 'white' : 'var(--text-muted)',
              }}
            >
              <Send size={13} />
            </button>
          </div>
          <p className="text-center mt-1.5" style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
            AI responses are advisory — always verify critical decisions
          </p>
        </div>
      </div>
    </>
  );
};

export default AIDrawer;
