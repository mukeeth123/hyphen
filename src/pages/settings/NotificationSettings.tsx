import React, { useState } from 'react';
import {
  Bell, Save, CheckCircle, ShieldAlert, Sparkles, Activity, CreditCard
} from 'lucide-react';
import PageHeader from '../../components/shared/PageHeader';
import { toast } from 'sonner';

const NotificationSettings: React.FC = () => {
  const [saved, setSaved] = useState(false);
  const [channels, setChannels] = useState({
    email: true,
    sms: false,
    push: true,
    slack: true
  });
  const [alerts, setAlerts] = useState({
    denials: true,
    understaffing: true,
    swapRequests: false,
    aiInsights: true,
    systemLogs: false
  });

  const handleSave = () => {
    setSaved(true);
    toast.success('Notification preferences saved.');
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Notification Settings"
        subtitle="Manage alerts, reminders, and delivery channel configurations"
        module="executive"
        actions={
          <button
            onClick={handleSave}
            className="btn-primary flex items-center gap-2"
          >
            {saved ? <CheckCircle size={15} /> : <Save size={15} />}
            {saved ? 'Saved!' : 'Save Preferences'}
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Delivery Channels */}
        <div className="glass-card p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-white/5 pb-3">
            <Bell size={18} className="text-blue-400" />
            <h3 className="text-md font-semibold text-white">Alert Delivery Channels</h3>
          </div>

          <div className="space-y-4">
            {[
              { key: 'email', label: 'Email Notifications', desc: 'Send daily digests and critical alerts to my work email.' },
              { key: 'sms', label: 'SMS / Text Messages', desc: 'Send urgent shift-coverage alerts to my mobile phone.' },
              { key: 'push', label: 'In-App Desktop Push', desc: 'Display real-time desktop popups for critical claims alerts.' },
              { key: 'slack', label: 'Slack Integration', desc: 'Push daily executive metrics to the leadership Slack channel.' }
            ].map((ch) => (
              <div key={ch.key} className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-white">{ch.label}</h4>
                  <p className="text-xs text-gray-400">{ch.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setChannels(prev => ({ ...prev, [ch.key]: !prev[ch.key as keyof typeof channels] }))}
                  className={`relative w-10 h-5.5 rounded-full transition-colors flex-shrink-0 ml-4 ${
                    channels[ch.key as keyof typeof channels] ? 'bg-blue-500' : 'bg-white/10'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 rounded-full bg-white transition-transform ${
                      channels[ch.key as keyof typeof channels] ? 'translate-x-4.5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts Preferences */}
        <div className="glass-card p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-white/5 pb-3">
            <ShieldAlert size={18} className="text-purple-400" />
            <h3 className="text-md font-semibold text-white">System Alert Events</h3>
          </div>

          <div className="space-y-4">
            {[
              { key: 'denials', label: 'ClaimPilot Denials', desc: 'Notify immediately if denial rate exceeds 15% on any payer.' },
              { key: 'understaffing', label: 'NurseOps Gaps', desc: 'Flag if floor coverage drops below 90% for upcoming shifts.' },
              { key: 'swapRequests', label: 'Shift Swap Actions', desc: 'Send alerts when nurse schedule swaps require manager signoff.' },
              { key: 'aiInsights', label: 'AI Revenue Optimizations', desc: 'Digest new suggestions regarding leakage or underpayment gaps.' },
              { key: 'systemLogs', label: 'Access Audit Logs', desc: 'Email weekly audit logs and failed login login summaries.' }
            ].map((al) => (
              <div key={al.key} className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-white">{al.label}</h4>
                  <p className="text-xs text-gray-400">{al.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setAlerts(prev => ({ ...prev, [al.key]: !prev[al.key as keyof typeof alerts] }))}
                  className={`relative w-10 h-5.5 rounded-full transition-colors flex-shrink-0 ml-4 ${
                    alerts[al.key as keyof typeof alerts] ? 'bg-purple-500' : 'bg-white/10'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 rounded-full bg-white transition-transform ${
                      alerts[al.key as keyof typeof alerts] ? 'translate-x-4.5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationSettings;
