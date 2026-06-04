import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TrendingUp,
  Users,
  LayoutDashboard,
  Shield,
  Activity,
  ArrowRight,
  Database,
  Sun,
  Moon,
} from 'lucide-react';
import { useUIStore } from '../../store/uiStore';

const PortalHub: React.FC = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useUIStore();

  return (
    <div className="min-h-screen bg-[#080d16] text-[#f0f4ff] flex flex-col justify-between relative overflow-hidden font-sans">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute w-[500px] h-[500px] rounded-full blur-[120px] opacity-15"
          style={{
            top: '-10%',
            left: '-10%',
            background: 'radial-gradient(circle, rgba(59,158,212,0.4) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute w-[600px] h-[600px] rounded-full blur-[150px] opacity-10"
          style={{
            bottom: '-20%',
            right: '-10%',
            background: 'radial-gradient(circle, rgba(124,58,237,0.35) 0%, transparent 70%)',
          }}
        />
        {/* Grid Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02]" 
          style={{ 
            backgroundImage: 'radial-gradient(rgba(240,244,255,0.15) 1px, transparent 0)', 
            backgroundSize: '24px 24px' 
          }} 
        />
      </div>

      {/* Header */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between z-10 relative">
        <div className="flex items-center gap-3">
          <div className="bg-white p-2 rounded-xl shadow-lg border border-white/10 flex items-center justify-center">
            <img src="/Hyphene.jpeg" alt="HYPHENE" className="h-11 object-contain" />
          </div>
          <span className="text-[10px] tracking-widest pl-1 text-[#8a9bc0] font-semibold border-l border-white/10 ml-2 py-0.5">
            HEALTHOS PLATFORM
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-lg flex items-center justify-center transition-all bg-white/5 border border-white/10 hover:bg-white/10 hover:scale-105"
            style={{ color: 'var(--text-secondary)' }}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <span className="flex items-center gap-1.5 text-xs text-green-400 bg-green-500/10 border border-green-500/20 rounded-full px-3 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            V2.5 Live
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col justify-center items-center px-6 py-12 z-10 relative max-w-6xl mx-auto w-full">
        <div className="text-center max-w-2xl mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-none text-white mb-4">
            HYPHENE <span className="text-[#3B9ED4]">HealthOS</span>
          </h1>
          <p className="text-lg text-[#8a9bc0] font-medium leading-relaxed">
            Intelligent AI Infrastructure for Healthcare Operations. Choose a platform module below to enter your workspace.
          </p>
        </div>

        {/* Portal Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-4">
          
          {/* ClaimPilot Card */}
          <div 
            onClick={() => navigate('/claimpilot')}
            className="group relative rounded-2xl border border-white/5 bg-[#0f1623]/80 p-8 cursor-pointer overflow-hidden transition-all duration-300 hover:border-[#3B9ED4]/30 hover:bg-[#151e2d]/90 hover:-translate-y-1 shadow-2xl flex flex-col justify-between min-h-[380px]"
          >
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{
                background: 'radial-gradient(circle at 50% 0%, rgba(59,158,212,0.08) 0%, transparent 60%)',
              }}
            />
            
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="bg-white p-2.5 rounded-xl border border-white/10 shadow-md">
                  <img src="/Claimpilot.png" alt="ClaimPilot" className="h-14 object-contain" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#3B9ED4]/10 text-[#3B9ED4] border border-[#3B9ED4]/20">
                  Revenue AI
                </span>
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-[#3B9ED4] transition-colors">
                ClaimPilot
              </h2>
              
              <p className="text-sm text-[#8a9bc0] leading-relaxed mb-6">
                Automated clinical coding validation, real-time denial prediction, and AI-driven appeal disputes.
              </p>
            </div>

            <div>
              <div className="border-t border-white/5 pt-4 mb-6 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider">Clean Claim Rate</p>
                  <p className="text-md font-bold text-white mt-0.5">97.3%</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider">Appeals Success</p>
                  <p className="text-md font-bold text-white mt-0.5">68%</p>
                </div>
              </div>

              <button className="w-full py-3 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#3B9ED4]/20 to-[#3B9ED4]/10 hover:from-[#3B9ED4] hover:to-[#2b8cc2] hover:text-white border border-[#3B9ED4]/30 hover:border-[#3B9ED4] transition-all flex items-center justify-center gap-2 group-hover:shadow-[0_0_20px_rgba(59,158,212,0.25)] text-[#3B9ED4]">
                Enter Platform
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* NurseOps Card */}
          <div 
            onClick={() => navigate('/nurseops')}
            className="group relative rounded-2xl border border-white/5 bg-[#0f1623]/80 p-8 cursor-pointer overflow-hidden transition-all duration-300 hover:border-[#3B9ED4]/30 hover:bg-[#151e2d]/90 hover:-translate-y-1 shadow-2xl flex flex-col justify-between min-h-[380px]"
          >
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{
                background: 'radial-gradient(circle at 50% 0%, rgba(59,158,212,0.08) 0%, transparent 60%)',
              }}
            />
            
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="bg-white p-2.5 rounded-xl border border-white/10 shadow-md">
                  <img src="/NursePilot.png" alt="NurseOps" className="h-14 object-contain" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#3B9ED4]/10 text-[#3B9ED4] border border-[#3B9ED4]/20">
                  Workforce AI
                </span>
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-[#3B9ED4] transition-colors">
                NurseOps
              </h2>
              
              <p className="text-sm text-[#8a9bc0] leading-relaxed mb-6">
                AI workforce scheduling, census forecasting, nurse fatigue alerts, and automated float pool assignment.
              </p>
            </div>

            <div>
              <div className="border-t border-white/5 pt-4 mb-6 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider">Coverage Index</p>
                  <p className="text-md font-bold text-white mt-0.5">91.2%</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider">Staff Satisfaction</p>
                  <p className="text-md font-bold text-white mt-0.5">4.2 / 5</p>
                </div>
              </div>

              <button className="w-full py-3 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#3B9ED4]/20 to-[#3B9ED4]/10 hover:from-[#3B9ED4] hover:to-[#2b8cc2] hover:text-white border border-[#3B9ED4]/30 hover:border-[#3B9ED4] transition-all flex items-center justify-center gap-2 group-hover:shadow-[0_0_20px_rgba(59,158,212,0.25)] text-[#3B9ED4]">
                Enter Platform
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Executive Dashboard Card */}
          <div 
            onClick={() => navigate('/executive')}
            className="group relative rounded-2xl border border-white/5 bg-[#0f1623]/80 p-8 cursor-pointer overflow-hidden transition-all duration-300 hover:border-[#f59e0b]/30 hover:bg-[#151e2d]/90 hover:-translate-y-1 shadow-2xl flex flex-col justify-between min-h-[380px]"
          >
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{
                background: 'radial-gradient(circle at 50% 0%, rgba(245,158,11,0.06) 0%, transparent 60%)',
              }}
            />
            
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="bg-white p-2.5 rounded-xl border border-white/10 shadow-md">
                  <img src="/Hyphene.jpeg" alt="HYPHENE" className="h-14 object-contain" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/20">
                  Command Hub
                </span>
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-[#f59e0b] transition-colors">
                Executive Command
              </h2>
              
              <p className="text-sm text-[#8a9bc0] leading-relaxed mb-6">
                Centralized dashboard containing aggregate financial performance, occupancy levels, and operational metrics.
              </p>
            </div>

            <div>
              <div className="border-t border-white/5 pt-4 mb-6 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider">Total Revenue</p>
                  <p className="text-md font-bold text-white mt-0.5">$24.8M</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider">Active Patient Census</p>
                  <p className="text-md font-bold text-white mt-0.5">342</p>
                </div>
              </div>

              <button className="w-full py-3 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#f59e0b]/20 to-[#f59e0b]/10 hover:from-[#f59e0b] hover:to-[#d97706] hover:text-white border border-[#f59e0b]/30 hover:border-[#f59e0b] transition-all flex items-center justify-center gap-2 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.2)] text-[#f59e0b]">
                Enter command
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-white/5 py-5 text-center text-xs text-gray-500 z-10 relative">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} HYPHENE Technologies, Inc. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[10px] tracking-wider uppercase font-semibold text-gray-500">
            <span className="flex items-center gap-1"><Shield size={12} /> HIPAA Compliant</span>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
            <span className="flex items-center gap-1"><Database size={12} /> SOC 2 Type II</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PortalHub;
