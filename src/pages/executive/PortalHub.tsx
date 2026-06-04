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
  Lock,
} from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';
import { toast } from 'sonner';

const PortalHub: React.FC = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useUIStore();
  const { user } = useAuthStore();

  const hasClaimPilotAccess = !user || (user.permissions?.includes('claimpilot:read') ?? false);
  const hasNurseOpsAccess = !user || (user.permissions?.includes('nurseops:read') ?? false);
  const hasExecutiveAccess = !user || (user.permissions?.includes('executive:read') ?? false);

  const handlePortalNavigate = (path: string, hasAccess: boolean, portalName: string) => {
    if (!user) {
      navigate(`/auth/login?redirect=${path}&portal=${portalName}`);
      return;
    }
    if (!hasAccess) {
      toast.error(`Access Denied: Your role (${user.role}) does not have permission to access ${portalName}.`);
      return;
    }
    navigate(path);
  };

  const isLight = theme === 'light';

  return (
    <div className={`min-h-screen flex flex-col justify-between relative overflow-hidden font-sans transition-colors duration-300 ${
      isLight ? 'bg-[#f4f6fa] text-slate-800' : 'bg-[#080d16] text-[#f0f4ff]'
    }`}>
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute w-[500px] h-[500px] rounded-full blur-[120px] opacity-15"
          style={{
            top: '-10%',
            left: '-10%',
            background: isLight
              ? 'radial-gradient(circle, rgba(59,158,212,0.15) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(59,158,212,0.4) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute w-[600px] h-[600px] rounded-full blur-[150px] opacity-10"
          style={{
            bottom: '-20%',
            right: '-10%',
            background: isLight
              ? 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(124,58,237,0.35) 0%, transparent 70%)',
          }}
        />
        {/* Grid Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02]" 
          style={{ 
            backgroundImage: isLight 
              ? 'radial-gradient(rgba(15,22,35,0.1) 1px, transparent 0)'
              : 'radial-gradient(rgba(240,244,255,0.15) 1px, transparent 0)', 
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
          <div className="flex flex-col border-l border-slate-200/20 ml-2 pl-2">
            <span className="text-[10px] tracking-widest text-[#8a9bc0] font-semibold py-0.5">
              HEALTHOS PLATFORM
            </span>
            {user && (
              <span className="text-[9px] text-[#3B9ED4] font-medium">
                Signed in as: {user.name} ({user.role})
              </span>
            )}
          </div>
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
          <button
            onClick={() => {
              useAuthStore.getState().logout();
              toast.success('Logged out successfully.');
            }}
            className="text-xs px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all"
          >
            Logout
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
            onClick={() => handlePortalNavigate('/claimpilot', hasClaimPilotAccess, 'ClaimPilot')}
            className={`group relative rounded-2xl border p-8 cursor-pointer overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-2xl flex flex-col justify-between min-h-[380px] ${
              isLight
                ? hasClaimPilotAccess
                  ? 'border-slate-200/85 bg-white hover:border-[#3B9ED4]/40 hover:bg-slate-50/50 hover:shadow-lg'
                  : 'border-red-100 bg-slate-50/80 opacity-60'
                : hasClaimPilotAccess
                  ? 'border-white/5 bg-[#0f1623]/80 hover:border-[#3B9ED4]/30 hover:bg-[#151e2d]/90'
                  : 'border-red-500/10 bg-[#0f1623]/40 opacity-60 hover:border-red-500/20'
            }`}
          >
            {/* Hover Glow Effect */}
            {hasClaimPilotAccess && !isLight && (
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 50% 0%, rgba(59,158,212,0.08) 0%, transparent 60%)',
                }}
              />
            )}
            
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="bg-white p-2.5 rounded-xl border border-slate-200/10 shadow-md">
                  <img src="/Claimpilot.png" alt="ClaimPilot" className="h-14 object-contain" />
                </div>
                {hasClaimPilotAccess ? (
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#3B9ED4]/10 text-[#3B9ED4] border border-[#3B9ED4]/20">
                    Revenue AI
                  </span>
                ) : (
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-red-500/15 text-red-500 border border-red-500/25 flex items-center gap-1">
                    <Lock size={10} /> Locked
                  </span>
                )}
              </div>
              
              <h2 className={`text-2xl font-bold mb-3 transition-colors ${
                isLight ? 'text-slate-900 group-hover:text-[#3B9ED4]' : 'text-white group-hover:text-[#3B9ED4]'
              }`}>
                ClaimPilot
              </h2>
              
              <p className={`text-sm leading-relaxed mb-6 ${
                isLight ? 'text-slate-600' : 'text-[#8a9bc0]'
              }`}>
                Automated clinical coding validation, real-time denial prediction, and AI-driven appeal disputes.
              </p>
            </div>

            <div>
              <div className="border-t border-slate-200/10 pt-4 mb-6 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">Clean Claim Rate</p>
                  <p className={`text-md font-bold mt-0.5 ${isLight ? 'text-slate-900' : 'text-white'}`}>97.3%</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">Appeals Success</p>
                  <p className={`text-md font-bold mt-0.5 ${isLight ? 'text-slate-900' : 'text-white'}`}>68%</p>
                </div>
              </div>

              {hasClaimPilotAccess ? (
                <button className="w-full py-3 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#3B9ED4]/20 to-[#3B9ED4]/10 hover:from-[#3B9ED4] hover:to-[#2b8cc2] hover:text-white border border-[#3B9ED4]/30 hover:border-[#3B9ED4] transition-all flex items-center justify-center gap-2 group-hover:shadow-[0_0_20px_rgba(59,158,212,0.25)] text-[#3B9ED4]">
                  Enter Platform
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <button className="w-full py-3 px-4 rounded-xl font-semibold text-sm bg-slate-200/50 border border-slate-200 text-slate-400 cursor-not-allowed flex items-center justify-center gap-2">
                  <Lock size={13} /> Access Restricted
                </button>
              )}
            </div>
          </div>

          {/* NurseOps Card */}
          <div 
            onClick={() => handlePortalNavigate('/nurseops', hasNurseOpsAccess, 'NurseOps')}
            className={`group relative rounded-2xl border p-8 cursor-pointer overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-2xl flex flex-col justify-between min-h-[380px] ${
              isLight
                ? hasNurseOpsAccess
                  ? 'border-slate-200/85 bg-white hover:border-[#3B9ED4]/40 hover:bg-slate-50/50 hover:shadow-lg'
                  : 'border-red-100 bg-slate-50/80 opacity-60'
                : hasNurseOpsAccess
                  ? 'border-white/5 bg-[#0f1623]/80 hover:border-[#3B9ED4]/30 hover:bg-[#151e2d]/90'
                  : 'border-red-500/10 bg-[#0f1623]/40 opacity-60 hover:border-red-500/20'
            }`}
          >
            {/* Hover Glow Effect */}
            {hasNurseOpsAccess && !isLight && (
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 50% 0%, rgba(59,158,212,0.08) 0%, transparent 60%)',
                }}
              />
            )}
            
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="bg-white p-2.5 rounded-xl border border-slate-200/10 shadow-md">
                  <img src="/NursePilot.png" alt="NurseOps" className="h-14 object-contain" />
                </div>
                {hasNurseOpsAccess ? (
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#3B9ED4]/10 text-[#3B9ED4] border border-[#3B9ED4]/20">
                    Workforce AI
                  </span>
                ) : (
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-red-500/15 text-red-500 border border-red-500/25 flex items-center gap-1">
                    <Lock size={10} /> Locked
                  </span>
                )}
              </div>
              
              <h2 className={`text-2xl font-bold mb-3 transition-colors ${
                isLight ? 'text-slate-900 group-hover:text-[#3B9ED4]' : 'text-white group-hover:text-[#3B9ED4]'
              }`}>
                NurseOps
              </h2>
              
              <p className={`text-sm leading-relaxed mb-6 ${
                isLight ? 'text-slate-600' : 'text-[#8a9bc0]'
              }`}>
                AI workforce scheduling, census forecasting, nurse fatigue alerts, and automated float pool assignment.
              </p>
            </div>

            <div>
              <div className="border-t border-slate-200/10 pt-4 mb-6 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">Coverage Index</p>
                  <p className={`text-md font-bold mt-0.5 ${isLight ? 'text-slate-900' : 'text-white'}`}>91.2%</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">Staff Satisfaction</p>
                  <p className={`text-md font-bold mt-0.5 ${isLight ? 'text-slate-900' : 'text-white'}`}>4.2 / 5</p>
                </div>
              </div>

              {hasNurseOpsAccess ? (
                <button className="w-full py-3 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#3B9ED4]/20 to-[#3B9ED4]/10 hover:from-[#3B9ED4] hover:to-[#2b8cc2] hover:text-white border border-[#3B9ED4]/30 hover:border-[#3B9ED4] transition-all flex items-center justify-center gap-2 group-hover:shadow-[0_0_20px_rgba(59,158,212,0.25)] text-[#3B9ED4]">
                  Enter Platform
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <button className="w-full py-3 px-4 rounded-xl font-semibold text-sm bg-slate-200/50 border border-slate-200 text-slate-400 cursor-not-allowed flex items-center justify-center gap-2">
                  <Lock size={13} /> Access Restricted
                </button>
              )}
            </div>
          </div>

          {/* Executive Dashboard Card */}
          <div 
            onClick={() => handlePortalNavigate('/executive', hasExecutiveAccess, 'Executive Command')}
            className={`group relative rounded-2xl border p-8 cursor-pointer overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-2xl flex flex-col justify-between min-h-[380px] ${
              isLight
                ? hasExecutiveAccess
                  ? 'border-slate-200/85 bg-white hover:border-[#f59e0b]/40 hover:bg-slate-50/50 hover:shadow-lg'
                  : 'border-red-100 bg-slate-50/80 opacity-60'
                : hasExecutiveAccess
                  ? 'border-white/5 bg-[#0f1623]/80 hover:border-[#f59e0b]/30 hover:bg-[#151e2d]/90'
                  : 'border-red-500/10 bg-[#0f1623]/40 opacity-60 hover:border-red-500/20'
            }`}
          >
            {/* Hover Glow Effect */}
            {hasExecutiveAccess && !isLight && (
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 50% 0%, rgba(245,158,11,0.06) 0%, transparent 60%)',
                }}
              />
            )}
            
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="bg-white p-2.5 rounded-xl border border-slate-200/10 shadow-md">
                  <img src="/Hyphene.jpeg" alt="HYPHENE" className="h-14 object-contain" />
                </div>
                {hasExecutiveAccess ? (
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/20">
                    Command Hub
                  </span>
                ) : (
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-red-500/15 text-red-500 border border-red-500/25 flex items-center gap-1">
                    <Lock size={10} /> Locked
                  </span>
                )}
              </div>
              
              <h2 className={`text-2xl font-bold mb-3 transition-colors ${
                isLight ? 'text-slate-900 group-hover:text-[#f59e0b]' : 'text-white group-hover:text-[#f59e0b]'
              }`}>
                Executive Command
              </h2>
              
              <p className={`text-sm leading-relaxed mb-6 ${
                isLight ? 'text-slate-600' : 'text-[#8a9bc0]'
              }`}>
                Centralized dashboard containing aggregate financial performance, occupancy levels, and operational metrics.
              </p>
            </div>

            <div>
              <div className="border-t border-slate-200/10 pt-4 mb-6 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">Total Revenue</p>
                  <p className={`text-md font-bold mt-0.5 ${isLight ? 'text-slate-900' : 'text-white'}`}>$24.8M</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">Active Patient Census</p>
                  <p className={`text-md font-bold mt-0.5 ${isLight ? 'text-slate-900' : 'text-white'}`}>342</p>
                </div>
              </div>

              {hasExecutiveAccess ? (
                <button className="w-full py-3 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#f59e0b]/20 to-[#f59e0b]/10 hover:from-[#f59e0b] hover:to-[#d97706] hover:text-white border border-[#f59e0b]/30 hover:border-[#f59e0b] transition-all flex items-center justify-center gap-2 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.2)] text-[#f59e0b]">
                  Enter command
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <button className="w-full py-3 px-4 rounded-xl font-semibold text-sm bg-slate-200/50 border border-slate-200 text-slate-400 cursor-not-allowed flex items-center justify-center gap-2">
                  <Lock size={13} /> Access Restricted
                </button>
              )}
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
