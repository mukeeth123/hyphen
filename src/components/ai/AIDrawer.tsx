import React, { useState, useRef, useEffect } from 'react';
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
} from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const QUICK_ACTIONS = [
  { id: 'explain', label: 'Explain Dashboard', icon: BarChart3, color: 'text-blue-400' },
  { id: 'appeal', label: 'Generate Claim Appeal', icon: FileText, color: 'text-green-400' },
  { id: 'staffing', label: 'Staffing Report', icon: Users, color: 'text-purple-400' },
  { id: 'executive', label: 'Executive Summary', icon: Zap, color: 'text-yellow-400' },
  { id: 'email', label: 'Generate Email', icon: Mail, color: 'text-pink-400' },
];

const MOCK_RESPONSES: Record<string, string> = {
  explain: `**Dashboard Overview — HYPHENE HealthOS Executive Command Center**

Your current platform is performing at **94.2% efficiency** across all monitored revenue cycle and workforce operations. Here's what the key metrics are telling us:

**Revenue Cycle (ClaimPilot):**
- Clean claim rate is at **97.3%**, up 2.1% from last month — this means fewer rejections on first submission, directly reducing AR days.
- First-pass resolution rate is **89.4%**, driven by the AI coding assistant's 99.1% ICD-10 accuracy.
- Denial rate dropped to **4.2%** (industry avg is 9.5%), saving approximately **$1.2M/month** in rework costs.
- 47 claims are currently in the appeals pipeline, with an estimated recovery of **$342,000**.

**Workforce (NurseOps):**
- Current nurse utilization sits at **87.3%** — within optimal range. ICU is slightly overstaffed (+12%), while Med-Surg is -8% for tomorrow's morning shift.
- Burnout risk flags: 3 nurses at HIGH risk, 12 at MEDIUM. Recommend reviewing schedules to cap weekly hours at 48.
- Agency spend this month: **$234,000** — on track to reduce by 18% vs. last quarter through optimized float pool deployment.

**Action Recommendations:**
1. Review the 47 open appeals — 83% have strong approval probability per AI analysis.
2. Reassign 2 ICU nurses to Med-Surg for tomorrow 06:00–14:00 shift.
3. Run the Aetna underpayment analysis — AI estimates **$2.3M** in recoverable underpayments.

Would you like me to drill into any of these areas?`,

  appeal: `**AI-Generated Claim Appeal — Sample**

---
**Claim ID:** CLM-2026-048291
**Patient:** [REDACTED]
**Service Date:** May 14, 2026
**Billed Amount:** $18,420.00
**Denied Amount:** $18,420.00
**Denial Reason Code:** CO-50 (Services not deemed medically necessary)
**Payer:** Aetna Commercial PPO

---

**To:** Aetna Appeals Department
**From:** City General Hospital — Revenue Cycle Department
**Date:** June 4, 2026
**Re:** Formal Appeal — Claim CLM-2026-048291

Dear Aetna Appeals Committee,

We are writing to formally appeal the denial of Claim CLM-2026-048291, billed for services rendered on May 14, 2026, at City General Hospital.

**Clinical Justification:**

The patient presented with acute exacerbation of chronic obstructive pulmonary disease (COPD, ICD-10: J44.1) with secondary pneumonia (J18.9) requiring inpatient admission. The attending pulmonologist, Dr. Sarah K. Brennan, MD, documented the following clinical indicators necessitating inpatient-level care:

- SpO2 on admission: 84% on room air
- PaCO2: 58 mmHg (hypercapnia requiring BiPAP initiation)
- CURB-65 Score: 3 (high mortality risk — inpatient care mandated)
- Failed outpatient antibiotic therapy (Amoxicillin-Clavulanate) within the prior 7 days

**Applicable Coverage Criteria:**

Per Aetna Clinical Policy Bulletin #0006 (Inpatient Hospitalization), inpatient admission is medically necessary when: (1) the patient requires continuous monitoring, (2) outpatient treatment has failed, and (3) the patient's condition presents a significant risk of deterioration. All three criteria are met in this case.

**Supporting Documentation Attached:**
- H&P dated May 14, 2026
- ABG results confirming hypercapnia
- Nursing flow sheets demonstrating continuous monitoring
- Prior outpatient treatment records
- InterQual criteria checklist — Level of Care: Inpatient MET

We respectfully request reconsideration and approval of this claim. If additional information is required, please contact our Appeals Coordinator at ext. 4421.

Sincerely,
Revenue Cycle Management — City General Hospital

---
*This appeal was drafted with assistance from HYPHENE AI. All clinical data has been verified against the patient record before submission.*`,

  staffing: `**Nursing Workforce Report — City General Hospital**
*Generated: June 4, 2026 | Period: May 2026*

---

**EXECUTIVE SUMMARY**

Overall nurse staffing efficiency this month: **87.3%**
Agency utilization: **12.4%** (Target: <10%)
Overtime hours: **1,842 hours** (↓ 14.2% vs. April)
Staff satisfaction score: **8.1/10**

---

**UNIT-BY-UNIT BREAKDOWN**

| Unit | FTE Budgeted | FTE Actual | Utilization | Agency Used | OT Hours |
|------|-------------|------------|-------------|-------------|----------|
| ICU | 42 | 47 | 112% | 0% | 234 |
| Med-Surg A | 36 | 31 | 86% | 8% | 312 |
| Med-Surg B | 34 | 33 | 97% | 3% | 198 |
| ED | 28 | 26 | 93% | 12% | 421 |
| NICU | 18 | 17 | 94% | 6% | 156 |
| Oncology | 22 | 19 | 86% | 14% | 289 |
| Orthopedics | 16 | 15 | 94% | 0% | 132 |
| Float Pool | 14 | 14 | 100% | — | 100 |

---

**TOP INSIGHTS FROM AI ANALYSIS:**

1. **ICU Overstaffing:** ICU is running 12% over budget. With current census at 78% capacity, recommend temporarily redeploying 3 ICU nurses to Oncology and Med-Surg A for June.

2. **ED Agency Dependency:** Emergency Department is using 12% agency staff — the highest in the hospital. Root cause: 3 open FTE positions unfilled for 60+ days. Recommend activating recruiting pipeline immediately.

3. **Burnout Hotspot:** Oncology floor has 2 nurses who have worked 6 consecutive shifts with <8 hours off between shifts. This violates the hospital's fatigue policy and triggers mandatory scheduling review.

4. **Float Pool Optimization:** Float pool is at 100% utilization. Consider adding 2 FTEs to float pool to reduce agency spend by an estimated **$41,000/month**.

5. **Turnover Risk:** AI predicts 4 nurses have HIGH attrition probability within the next 90 days based on schedule patterns, overtime load, and survey sentiment. Recommend proactive retention conversations.

---

*Powered by HYPHENE NurseOps AI | Data sourced from HR, scheduling, and payroll systems*`,

  executive: `**Executive Summary — City General Hospital**
*HYPHENE HealthOS | Month: May 2026*

---

**FINANCIAL PERFORMANCE**

| Metric | May 2026 | Apr 2026 | Change |
|--------|----------|----------|--------|
| Gross Revenue | $48.2M | $46.8M | ↑ 3.0% |
| Net Collections | $38.7M | $37.1M | ↑ 4.3% |
| Collection Rate | 94.8% | 92.6% | ↑ 2.2pp |
| AR Days | 34.2 | 37.8 | ↓ 9.5% |
| Denial Rate | 4.2% | 6.1% | ↓ 1.9pp |
| Clean Claim Rate | 97.3% | 95.4% | ↑ 1.9pp |

**WORKFORCE PERFORMANCE**

| Metric | May 2026 | Apr 2026 | Change |
|--------|----------|----------|--------|
| Nurse Utilization | 87.3% | 83.1% | ↑ 4.2pp |
| Agency Spend | $234K | $312K | ↓ 25.0% |
| Overtime Hours | 1,842h | 2,148h | ↓ 14.2% |
| Turnover Rate | 8.2% | 9.7% | ↓ 1.5pp |
| Staff Satisfaction | 8.1/10 | 7.8/10 | ↑ 3.8% |

**TOP 3 WINS THIS MONTH:**
1. AI-generated appeals recovered **$1.4M** in previously denied claims (142 claims approved).
2. Predictive scheduling reduced agency spend by **$78,000** month-over-month.
3. Fraud detection module flagged 3 suspicious billing patterns — potential **$240,000** in avoided losses.

**TOP 3 FOCUS AREAS:**
1. ED agency dependency at 12% — need 3 open FTEs filled within 30 days.
2. Aetna underpayment investigation — **$2.3M** potential recovery identified by AI.
3. Oncology unit burnout risk — 2 nurses require immediate schedule adjustment.

**AI CONFIDENCE SCORE:** 97.4%
**Data Freshness:** Real-time (as of 15:31 IST, June 4, 2026)

*This summary was automatically generated by HYPHENE AI. Review with your CFO and CNO before board presentation.*`,

  email: `**AI-Generated Professional Email**

---
**To:** Dr. Jennifer Walsh, Chief Nursing Officer
**From:** Revenue Cycle Management
**Subject:** May 2026 Performance Summary & June Action Plan

Dear Dr. Walsh,

I hope this message finds you well. I'm writing to share our May 2026 performance highlights and propose a collaborative action plan for June.

**Revenue Cycle Highlights:**
Our ClaimPilot module delivered exceptional results this month. Clean claim rate improved to 97.3% (up from 95.4% in April), and our denial rate has dropped to 4.2% — well below the national average of 9.5%. The AI-powered appeals system recovered $1.4M in previously denied claims, representing a 34% improvement over the prior quarter.

**Nursing Operations:**
NurseOps analytics indicate strong overall staffing efficiency at 87.3%. However, I wanted to flag two areas for your attention:

1. **ED Staffing Gap:** The Emergency Department is currently relying on 12% agency staff due to 3 unfilled FTE positions. This is contributing to elevated overtime costs and potential burnout risk. I recommend expediting the recruiting pipeline for ED RN positions.

2. **Oncology Burnout Risk:** AI models have flagged 2 Oncology nurses with HIGH burnout probability based on consecutive shift data. A proactive scheduling intervention this week could prevent turnover.

**Proposed June Priorities:**
- Rebalance ICU surplus nurses to Med-Surg and Oncology
- Activate ED nurse recruiting (target: hire by June 30)
- Launch retention conversations with the 4 high-attrition-risk nurses identified by AI
- Investigate the $2.3M Aetna underpayment opportunity

I'd be happy to schedule a 30-minute sync this week to review the full dashboard together. Please let me know your availability.

Best regards,
Marcus Chen
Revenue Cycle Management | City General Hospital
📧 marcus.chen@citygeneralhospital.com | 📞 (415) 555-0182

*Drafted with HYPHENE AI — reviewed and approved by sender*`,
};

const GENERIC_RESPONSES = [
  `I've analyzed your request using HYPHENE's real-time data pipeline. Based on current hospital performance metrics:

Your revenue cycle efficiency is trending **2.3% above** the 90-day baseline. The ClaimPilot AI has processed **4,291 claims** in the last 7 days with a 97.3% clean claim rate.

Key areas I'd recommend exploring:
- The Aetna underpayment analysis shows $2.3M in recoverable revenue
- 3 nurses are approaching burnout thresholds — scheduling adjustment recommended
- 47 appeals in queue have >80% approval probability

Would you like me to generate a detailed report or take an action on any of these?`,

  `That's a great question. Let me pull the relevant data from your connected systems.

Based on HYPHENE's analysis of **City General Hospital's** operational data:

The metric you're asking about aligns with our Q2 2026 performance targets. Your current trajectory suggests you'll exceed quarterly goals by approximately **$2.1M** if current trends continue.

I can generate a detailed breakdown, create an executive report, or draft a memo for your leadership team. What would be most helpful?`,

  `I've processed your request using HYPHENE's clinical and financial intelligence models.

Here's what the data tells us:

**ClaimPilot Status:** 
- 1,247 claims pending review
- 89 high-priority denials requiring immediate action
- AI confidence in denial appeals: 87.3%

**NurseOps Status:**
- Tomorrow's coverage gap: Med-Surg needs 2 additional nurses for morning shift
- Float pool has 3 qualified nurses available for reassignment

Would you like me to take any automated actions, such as sending scheduling alerts or preparing appeal documentation?`,
];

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

const WELCOME_MESSAGE: Message = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hello! I'm **HYPHENE AI**, your intelligent healthcare operations assistant. I have real-time access to your revenue cycle, workforce, and clinical data. How can I help you today?\n\nTry one of the quick actions below, or ask me anything about your hospital's performance.",
  timestamp: new Date(),
};

const AIDrawer: React.FC = () => {
  const { aiDrawerOpen, closeAIDrawer } = useUIStore();
  const { user } = useAuthStore();
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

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

    const userMessage: Message = {
      id: 'msg_' + Date.now(),
      role: 'user',
      content: content.trim() || QUICK_ACTIONS.find((a) => a.id === quickActionId)?.label || content,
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
        : GENERIC_RESPONSES[Math.floor(Math.random() * GENERIC_RESPONSES.length)];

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
              <Sparkles size={16} className="text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white leading-tight">HYPHENE AI Assistant</p>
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
          {QUICK_ACTIONS.map((action) => {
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
                        background: 'rgba(21,30,45,0.9)',
                        border: '1px solid rgba(30,45,69,0.8)',
                        color: 'var(--text-secondary)',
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
                style={{ background: 'rgba(21,30,45,0.9)', border: '1px solid rgba(30,45,69,0.8)' }}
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
          style={{ borderColor: 'var(--surface-border)', background: 'rgba(15,22,35,0.5)' }}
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
            style={{ background: 'rgba(26,36,56,0.8)', borderColor: 'rgba(30,45,69,0.8)' }}
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask HYPHENE AI anything..."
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
