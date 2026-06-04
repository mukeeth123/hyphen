import React, { useState } from 'react';
import {
  Building2, Upload, Globe, Calendar, Plug, Save, CheckCircle,
  AlertCircle, ChevronDown
} from 'lucide-react';

const EHR_SYSTEMS = [
  { id: 'epic', name: 'Epic', description: 'Epic Systems EHR integration', logo: '🏥' },
  { id: 'cerner', name: 'Cerner (Oracle Health)', description: 'Cerner Millennium integration', logo: '🔵' },
  { id: 'meditech', name: 'MEDITECH', description: 'MEDITECH Expanse integration', logo: '🟢' },
  { id: 'allscripts', name: 'Allscripts', description: 'Allscripts Touchworks integration', logo: '🟡' },
  { id: 'athena', name: 'athenahealth', description: 'athenaOne integration', logo: '🔷' },
  { id: 'nextgen', name: 'NextGen', description: 'NextGen Enterprise integration', logo: '🔴' },
];

const TIMEZONES = [
  'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles',
  'America/Phoenix', 'America/Anchorage', 'Pacific/Honolulu',
];

const OrgSettings: React.FC = () => {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    orgName: 'HYPHENE Health System',
    address: '1200 Medical Center Drive, Suite 400',
    city: 'Nashville',
    state: 'TN',
    zip: '37203',
    npi: '1234567890',
    taxId: '12-3456789',
    timezone: 'America/Chicago',
    locale: 'en-US',
    fiscalYearStart: '01',
    fiscalYearEnd: '12',
    phone: '(615) 555-0100',
    website: 'https://hyphenehealth.com',
  });
  const [integrations, setIntegrations] = useState<Record<string, boolean>>({
    epic: true,
    cerner: false,
    meditech: false,
    allscripts: false,
    athena: true,
    nextgen: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const toggleIntegration = (id: string) => {
    setIntegrations(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const months = [
    { value: '01', label: 'January' }, { value: '02', label: 'February' },
    { value: '03', label: 'March' }, { value: '04', label: 'April' },
    { value: '05', label: 'May' }, { value: '06', label: 'June' },
    { value: '07', label: 'July' }, { value: '08', label: 'August' },
    { value: '09', label: 'September' }, { value: '10', label: 'October' },
    { value: '11', label: 'November' }, { value: '12', label: 'December' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Organization Settings</h1>
          <p className="text-gray-400 text-sm mt-1">Manage your organization profile and system-wide configurations</p>
        </div>
        <button
          onClick={handleSave}
          className="btn-primary flex items-center gap-2"
        >
          {saved ? <CheckCircle size={16} className="text-green-400" /> : <Save size={16} />}
          {saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      {saved && (
        <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 rounded-xl px-4 py-3">
          <CheckCircle size={18} className="text-green-400" />
          <span className="text-green-300 text-sm">Organization settings saved successfully.</span>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Organization Profile */}
        <div className="xl:col-span-2 space-y-6">
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Building2 size={18} className="text-blue-400" />
              </div>
              <h2 className="text-lg font-semibold text-white">Organization Profile</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm text-gray-400 mb-1.5">Organization Name</label>
                <input
                  type="text"
                  name="orgName"
                  value={form.orgName}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50 focus:bg-white/8"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm text-gray-400 mb-1.5">Street Address</label>
                <input
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">City</label>
                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">State</label>
                  <input
                    type="text"
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">ZIP</label>
                  <input
                    type="text"
                    name="zip"
                    value={form.zip}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">NPI Number</label>
                <input
                  type="text"
                  name="npi"
                  value={form.npi}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Tax ID (EIN)</label>
                <input
                  type="text"
                  name="taxId"
                  value={form.taxId}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Website</label>
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50"
                />
              </div>
            </div>
          </div>

          {/* Timezone & Locale */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Globe size={18} className="text-purple-400" />
              </div>
              <h2 className="text-lg font-semibold text-white">Regional Settings</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Timezone</label>
                <div className="relative">
                  <select
                    name="timezone"
                    value={form.timezone}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50 appearance-none pr-8"
                  >
                    {TIMEZONES.map(tz => (
                      <option key={tz} value={tz} className="bg-gray-900">{tz}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Locale</label>
                <div className="relative">
                  <select
                    name="locale"
                    value={form.locale}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50 appearance-none pr-8"
                  >
                    <option value="en-US" className="bg-gray-900">English (US)</option>
                    <option value="en-GB" className="bg-gray-900">English (UK)</option>
                    <option value="es-US" className="bg-gray-900">Spanish (US)</option>
                    <option value="fr-CA" className="bg-gray-900">French (Canada)</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Fiscal Year */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-lg bg-green-500/20 flex items-center justify-center">
                <Calendar size={18} className="text-green-400" />
              </div>
              <h2 className="text-lg font-semibold text-white">Fiscal Year Configuration</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Fiscal Year Start</label>
                <div className="relative">
                  <select
                    name="fiscalYearStart"
                    value={form.fiscalYearStart}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50 appearance-none pr-8"
                  >
                    {months.map(m => (
                      <option key={m.value} value={m.value} className="bg-gray-900">{m.label}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Fiscal Year End</label>
                <div className="relative">
                  <select
                    name="fiscalYearEnd"
                    value={form.fiscalYearEnd}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/50 appearance-none pr-8"
                  >
                    {months.map(m => (
                      <option key={m.value} value={m.value} className="bg-gray-900">{m.label}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
            <div className="mt-3 p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
              <p className="text-xs text-blue-300">
                Current fiscal year: {months.find(m => m.value === form.fiscalYearStart)?.label} 1 –{' '}
                {months.find(m => m.value === form.fiscalYearEnd)?.label} 31, 2025
              </p>
            </div>
          </div>

          {/* EHR Integrations */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-lg bg-orange-500/20 flex items-center justify-center">
                <Plug size={18} className="text-orange-400" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">EHR Integrations</h2>
                <p className="text-xs text-gray-400 mt-0.5">Connect HYPHENE with your EHR systems</p>
              </div>
            </div>
            <div className="space-y-3">
              {EHR_SYSTEMS.map(sys => (
                <div
                  key={sys.id}
                  className="flex items-center justify-between p-4 bg-white/3 rounded-xl border border-white/8 hover:border-white/15 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{sys.logo}</span>
                    <div>
                      <p className="text-white text-sm font-medium">{sys.name}</p>
                      <p className="text-gray-400 text-xs">{sys.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {integrations[sys.id] && (
                      <span className="badge-success text-xs">Connected</span>
                    )}
                    <button
                      onClick={() => toggleIntegration(sys.id)}
                      className={`relative w-11 h-6 rounded-full transition-colors ${integrations[sys.id] ? 'bg-blue-500' : 'bg-white/10'}`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${integrations[sys.id] ? 'translate-x-5' : 'translate-x-0'}`}
                      />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Logo Upload */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-lg bg-pink-500/20 flex items-center justify-center">
                <Upload size={18} className="text-pink-400" />
              </div>
              <h2 className="text-lg font-semibold text-white">Organization Logo</h2>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 rounded-2xl bg-white border border-white/10 flex items-center justify-center overflow-hidden p-2">
                <img src="/Hyphene.jpeg" alt="Logo" className="w-full h-full object-contain" />
              </div>
              <div className="w-full border-2 border-dashed border-white/15 rounded-xl p-5 text-center hover:border-blue-500/40 transition-colors cursor-pointer">
                <Upload size={20} className="text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-400">Drop your logo here</p>
                <p className="text-xs text-gray-500 mt-1">PNG, JPG, SVG • Max 2MB</p>
                <button className="mt-3 text-xs text-blue-400 hover:text-blue-300 underline">Browse Files</button>
              </div>
              <p className="text-xs text-gray-500 text-center">
                Recommended: 256×256px or larger, transparent background
              </p>
            </div>
          </div>

          {/* System Info */}
          <div className="glass-card p-6">
            <h2 className="text-sm font-semibold text-white mb-4">System Information</h2>
            <div className="space-y-3 text-sm">
              {[
                { label: 'Version', value: 'v2.4.1' },
                { label: 'Instance ID', value: 'HYP-PROD-001' },
                { label: 'Data Region', value: 'US-East' },
                { label: 'Last Backup', value: 'Today, 2:00 AM' },
                { label: 'Storage Used', value: '14.2 GB / 50 GB' },
                { label: 'Support Tier', value: 'Enterprise' },
              ].map(item => (
                <div key={item.label} className="flex justify-between">
                  <span className="text-gray-400">{item.label}</span>
                  <span className="text-white font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Compliance */}
          <div className="glass-card p-6">
            <h2 className="text-sm font-semibold text-white mb-4">Compliance Status</h2>
            <div className="space-y-2">
              {[
                { name: 'HIPAA', status: 'Compliant' },
                { name: 'SOC 2 Type II', status: 'Certified' },
                { name: 'HITRUST', status: 'Certified' },
                { name: 'ONC Certified', status: 'Compliant' },
              ].map(c => (
                <div key={c.name} className="flex items-center justify-between p-2 rounded-lg bg-white/3">
                  <span className="text-gray-300 text-sm">{c.name}</span>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle size={13} className="text-green-400" />
                    <span className="text-green-400 text-xs">{c.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Danger Zone */}
          <div className="glass-card p-6 border border-red-500/20">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle size={16} className="text-red-400" />
              <h2 className="text-sm font-semibold text-red-400">Danger Zone</h2>
            </div>
            <div className="space-y-2">
              <button className="w-full text-left p-3 rounded-lg bg-red-500/5 border border-red-500/20 text-red-400 text-sm hover:bg-red-500/10 transition-colors">
                Reset All Settings
              </button>
              <button className="w-full text-left p-3 rounded-lg bg-red-500/5 border border-red-500/20 text-red-400 text-sm hover:bg-red-500/10 transition-colors">
                Export Organization Data
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrgSettings;
