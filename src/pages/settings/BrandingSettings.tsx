import React, { useState } from 'react';
import {
  Sparkles, Save, CheckCircle, Upload, Eye, Palette
} from 'lucide-react';
import PageHeader from '../../components/shared/PageHeader';
import { toast } from 'sonner';

const THEMES = [
  { id: 'dark-navy', name: 'HYPHENE Midnight Navy', class: 'bg-[#1B2A4A] border-blue-500' },
  { id: 'dark-emerald', name: 'Clinical Emerald', class: 'bg-emerald-950 border-emerald-500' },
  { id: 'dark-royal', name: 'Royal Amethyst', class: 'bg-indigo-950 border-indigo-500' }
];

const BrandingSettings: React.FC = () => {
  const [saved, setSaved] = useState(false);
  const [activeTheme, setActiveTheme] = useState('dark-navy');
  const [systemTitle, setSystemTitle] = useState('HYPHENE HealthOS');
  const [primaryColor, setPrimaryColor] = useState('#3B9ED4');

  const handleSave = () => {
    setSaved(true);
    toast.success('Branding and layout custom settings saved.');
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Branding & Layout"
        subtitle="Customize theme colors, institutional logo overrides, and platform title configurations"
        module="executive"
        actions={
          <button
            onClick={handleSave}
            className="btn-primary flex items-center gap-2"
          >
            {saved ? <CheckCircle size={15} /> : <Save size={15} />}
            {saved ? 'Saved!' : 'Save Branding'}
          </button>
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Customization Details */}
        <div className="xl:col-span-2 space-y-6">
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <Palette size={18} className="text-blue-400" />
              <h3 className="text-md font-semibold text-white">Interface Customs</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1.5">Platform Header Title</label>
                <input
                  type="text"
                  value={systemTitle}
                  onChange={(e) => setSystemTitle(e.target.value)}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1.5">Primary Accent Color Code</label>
                <div className="flex gap-2">
                  <div
                    className="w-10 h-10 rounded-lg border border-white/10"
                    style={{ backgroundColor: primaryColor }}
                  />
                  <input
                    type="text"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="input-field font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Theme Preset */}
          <div className="glass-card p-6 space-y-4">
            <h3 className="text-sm font-semibold text-white">Preset Theme Configurations</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {THEMES.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => setActiveTheme(theme.id)}
                  className={`p-4 rounded-xl border text-left flex flex-col justify-between h-24 transition-all ${
                    activeTheme === theme.id ? 'border-2 border-blue-400 bg-white/5' : 'border-white/10 bg-white/2 hover:bg-white/4'
                  }`}
                >
                  <span className="text-xs font-semibold text-white">{theme.name}</span>
                  <div className="flex gap-1.5 mt-2">
                    <div className={`w-6 h-3.5 rounded-full ${theme.class}`} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Logo overrides */}
        <div className="space-y-6">
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <Upload size={18} className="text-purple-400" />
              <h3 className="text-md font-semibold text-white">Logo Custom Assets</h3>
            </div>

            <div className="flex flex-col items-center gap-4 text-center">
              <div className="w-24 h-24 rounded-2xl bg-white border border-white/5 flex items-center justify-center overflow-hidden p-2">
                <img src="/Hyphene.jpeg" alt="Logo" className="w-full h-full object-contain" />
              </div>
              <div className="w-full border border-dashed border-white/10 rounded-xl p-4 cursor-pointer hover:border-blue-500/20">
                <Upload size={18} className="text-gray-400 mx-auto mb-1" />
                <p className="text-xs text-gray-400">Upload custom brand mark</p>
                <p className="text-[10px] text-gray-500 mt-0.5">PNG / SVG up to 1MB</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandingSettings;
