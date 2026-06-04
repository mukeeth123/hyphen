import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle, Sparkles, Shield, TrendingUp, Activity, BarChart3, Clock, AlertTriangle, FileText, Heart, Calendar } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { toast } from 'sonner';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isLoading, registeredUsers } = useAuthStore();
  
  const queryParams = new URLSearchParams(location.search);
  const redirectPath = queryParams.get('redirect') || '/';
  const portalName = queryParams.get('portal');

  const portalKey = portalName === 'ClaimPilot' ? 'claimpilot' : 
                    portalName === 'NurseOps' ? 'nurseops' : 
                    portalName === 'Executive Command' ? 'executive' : 'generic';

  const portalConfig = {
    claimpilot: {
      name: 'ClaimPilot',
      logo: '/Claimpilot.png',
      themeClass: 'from-[#3B9ED4]/20 to-[#3B9ED4]/10 border-[#3B9ED4]/30',
      brandColor: 'var(--claimpilot)',
      logoHeight: 'h-14',
      title: 'ClaimPilot',
      subtitle: 'Revenue Cycle Intelligence Platform',
      features: [
        { icon: BarChart3, label: 'Claim Scrubbing & Rules Engine', desc: '97.3% clean claim submission rate' },
        { icon: AlertTriangle, label: 'AI Denial Prediction', desc: 'Predict and prevent clinical and technical denials' },
        { icon: FileText, label: 'Automated Appeal Generation', desc: 'One-click clinical appeal letters powered by AI' },
      ],
      allowedRoles: ['CEO', 'COO', 'Revenue Director', 'Billing Manager', 'Claims Analyst', 'Medical Coder'],
      demoUsers: [
        { name: 'James (CEO)', role: 'Full Access', email: 'james@hyphen.com' },
        { name: 'Sandra (COO)', role: 'Operations', email: 'sandra@hyphen.com' },
        { name: 'Michael (RCM Dir)', role: 'ClaimPilot + Exec', email: 'michael@hyphen.com' },
        { name: 'Angela (Billing)', role: 'Billing Manager', email: 'angela@hyphen.com' },
        { name: 'Brian (Analyst)', role: 'Claims Analyst', email: 'brian@hyphen.com' },
        { name: 'Lydia (Coder)', role: 'Medical Coder', email: 'lydia@hyphen.com' },
      ]
    },
    nurseops: {
      name: 'NurseOps',
      logo: '/NursePilot.png',
      themeClass: 'from-[#3B9ED4]/20 to-[#3B9ED4]/10 border-[#3B9ED4]/30', // Blue theme, matching claimpilot theme as requested!
      brandColor: 'var(--nurseops)',
      logoHeight: 'h-14',
      title: 'NurseOps',
      subtitle: 'Nursing Workforce Intelligence Platform',
      features: [
        { icon: Calendar, label: 'AI Shift Scheduling', desc: 'Predictive staffing with automated float pool allocation' },
        { icon: Activity, label: 'Demand Forecasting', desc: '87% staffing efficiency across clinical departments' },
        { icon: Heart, label: 'Burnout & Fatigue Audits', desc: 'Continuous wellness monitoring and flight risk warnings' },
      ],
      allowedRoles: ['CEO', 'COO', 'CNO', 'Nurse Manager', 'Workforce Planner', 'Staff Nurse'],
      demoUsers: [
        { name: 'James (CEO)', role: 'Full Access', email: 'james@hyphen.com' },
        { name: 'Sandra (COO)', role: 'Operations', email: 'sandra@hyphen.com' },
        { name: 'Patricia (CNO)', role: 'NurseOps + Exec', email: 'patricia@hyphen.com' },
        { name: 'Derek (Manager)', role: 'Nurse Manager', email: 'derek@hyphen.com' },
        { name: 'Renee (Planner)', role: 'Workforce Planner', email: 'renee@hyphen.com' },
        { name: 'Carlos (Nurse)', role: 'NurseOps Only', email: 'carlos@hyphen.com' },
      ]
    },
    executive: {
      name: 'Executive Command',
      logo: '/Hyphene.jpeg',
      themeClass: 'from-[#f59e0b]/20 to-[#f59e0b]/10 border-[#f59e0b]/30',
      brandColor: '#f59e0b',
      logoHeight: 'h-12',
      title: 'Executive Command',
      subtitle: 'HealthOS Command Center Dashboard',
      features: [
        { icon: TrendingUp, label: 'Financial Performance Hub', desc: 'Live total revenue and AR days monitoring' },
        { icon: Activity, label: 'Patient Census Streams', desc: 'Aggregate occupancy trends and clinical volumes' },
        { icon: Shield, label: 'Enterprise Security Console', desc: 'Compliance status and security logs audit' },
      ],
      allowedRoles: ['CEO', 'COO', 'CNO', 'Revenue Director'],
      demoUsers: [
        { name: 'James (CEO)', role: 'Full Access', email: 'james@hyphen.com' },
        { name: 'Sandra (COO)', role: 'Operations', email: 'sandra@hyphen.com' },
        { name: 'Patricia (CNO)', role: 'NurseOps + Exec', email: 'patricia@hyphen.com' },
        { name: 'Michael (RCM Dir)', role: 'ClaimPilot + Exec', email: 'michael@hyphen.com' },
      ]
    },
    generic: {
      name: 'HealthOS',
      logo: '/Hyphene.jpeg',
      themeClass: 'from-[#3B9ED4]/20 to-[#3B9ED4]/10 border-[#3B9ED4]/30',
      brandColor: 'var(--hyphene-blue)',
      logoHeight: 'h-12',
      title: 'HYPHENE HealthOS',
      subtitle: 'Intelligent Healthcare Infrastructure Platform',
      features: [
        { icon: TrendingUp, label: 'Revenue Cycle AI', desc: 'ClaimPilot: 97.3% clean claim rate' },
        { icon: Activity, label: 'Workforce Intelligence', desc: 'NurseOps: 87% staffing efficiency' },
        { icon: Shield, label: 'Enterprise Security', desc: 'HIPAA/HITRUST compliant platform' },
      ],
      allowedRoles: ['CEO', 'COO', 'CNO', 'Revenue Director', 'Billing Manager', 'Nurse Manager', 'Workforce Planner', 'Claims Analyst', 'Medical Coder', 'Staff Nurse'],
      demoUsers: [
        { name: 'James (CEO)', role: 'Full Access', email: 'james@hyphen.com' },
        { name: 'Patricia (CNO)', role: 'NurseOps + Exec', email: 'patricia@hyphen.com' },
        { name: 'Michael (RCM Dir)', role: 'ClaimPilot + Exec', email: 'michael@hyphen.com' },
        { name: 'Carlos (Nurse)', role: 'NurseOps Only', email: 'carlos@hyphen.com' },
      ]
    }
  };

  // Auto-detect portalName from redirect if missing
  let detectedPortal = portalName;
  if (!detectedPortal && redirectPath) {
    if (redirectPath.startsWith('/claimpilot')) detectedPortal = 'ClaimPilot';
    else if (redirectPath.startsWith('/nurseops')) detectedPortal = 'NurseOps';
    else if (redirectPath.startsWith('/executive')) detectedPortal = 'Executive Command';
  }

  React.useEffect(() => {
    if (!detectedPortal) {
      navigate('/', { replace: true });
    }
  }, [detectedPortal, navigate]);

  const currentConfig = portalConfig[portalKey];

  const [email, setEmail] = useState('james@hyphen.com');
  const [password, setPassword] = useState('Demo@1234');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }

    // Role-based access validation before authenticating for the target portal
    let foundUser = registeredUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    // Handle default Marcus Chen fallback mapping to hyphen.com
    if (!foundUser && email.toLowerCase() === 'marcus.chen@hyphen.com') {
      foundUser = {
        id: 'usr-default',
        name: 'Marcus Chen',
        email: 'marcus.chen@hyphen.com',
        role: 'CEO',
        organization: 'City General Hospital',
        avatar: 'MC',
        lastLogin: new Date().toISOString(),
        status: 'active',
        mfaEnabled: true,
        mfaSecret: '482916',
        department: 'Executive Leadership',
        phone: '+1 (512) 904-2200',
        permissions: ['executive:read', 'executive:write', 'analytics:read', 'reports:read', 'settings:write', 'claimpilot:read', 'nurseops:read'],
        password: 'Demo@1234'
      };
    }

    if (foundUser) {
      let requiredPermission = null;
      if (portalName === 'ClaimPilot') requiredPermission = 'claimpilot:read';
      else if (portalName === 'NurseOps') requiredPermission = 'nurseops:read';
      else if (portalName === 'Executive Command') requiredPermission = 'executive:read';

      if (!requiredPermission) {
        requiredPermission = 
          redirectPath.startsWith('/claimpilot') ? 'claimpilot:read' :
          redirectPath.startsWith('/nurseops') ? 'nurseops:read' :
          redirectPath.startsWith('/executive') ? 'executive:read' : null;
      }

      if (requiredPermission && !foundUser.permissions?.includes(requiredPermission)) {
        setError(`Access Denied: Your role (${foundUser.role}) does not have permission to access ${portalName || 'this workspace'}. Authorized roles: ${currentConfig.allowedRoles.join(', ')}`);
        return;
      }
    }

    try {
      await login(email, password);
      toast.success('Verification code sent to your authenticator app.');
      navigate('/auth/mfa', { state: { redirect: redirectPath, portal: portalName } });
    } catch (err: any) {
      setError(err.message || 'Login failed. Please try again.');
    }
  };

  return (
    <div className="auth-bg min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative overflow-hidden">
        {/* Background decoration */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(ellipse at 30% 40%, ${portalKey === 'executive' ? 'rgba(245,158,11,0.2)' : 'rgba(59,158,212,0.3)'} 0%, transparent 60%)`,
          }}
        />
        <div>
          <div className="flex flex-col gap-2 mb-16 items-start">
            <div className="bg-white px-2.5 py-1.5 rounded-xl shadow-md flex items-center justify-center border border-white/10">
              <img src={currentConfig.logo} alt={currentConfig.name} className={`${currentConfig.logoHeight} object-contain`} />
            </div>
            <p className="text-[10px] tracking-widest pl-1" style={{ color: 'var(--text-muted)' }}>
              HEALTHOS PLATFORM
            </p>
          </div>

          <h1 className="text-4xl font-bold text-white leading-tight mb-2">
            The Future of{' '}
            <span 
              className="gradient-text"
              style={{
                backgroundImage: portalKey === 'executive' 
                  ? 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)' 
                  : 'linear-gradient(135deg, #3B9ED4 0%, #2563eb 100%)'
              }}
            >
              {currentConfig.title}
            </span>
          </h1>
          <p className="text-lg mb-12" style={{ color: 'var(--text-secondary)' }}>
            {currentConfig.subtitle}
          </p>

          <div className="space-y-4">
            {currentConfig.features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className="flex items-center gap-4 glass-card p-4 animate-slide-up"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ 
                      background: portalKey === 'executive' ? 'rgba(245,158,11,0.15)' : 'rgba(59,158,212,0.15)', 
                      border: portalKey === 'executive' ? '1px solid rgba(245,158,11,0.25)' : '1px solid rgba(59,158,212,0.25)' 
                    }}
                  >
                    <Icon size={18} style={{ color: portalKey === 'executive' ? '#f59e0b' : 'var(--hyphene-blue)' }} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{f.label}</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{f.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-6">
            {['HIPAA Compliant', 'SOC 2 Type II', 'HITRUST CSF'].map((badge) => (
              <div key={badge} className="flex items-center gap-1.5">
                <Shield size={12} style={{ color: portalKey === 'executive' ? '#f59e0b' : 'var(--hyphene-blue)' }} />
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{badge}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs" style={{ color: 'var(--text-muted)' }}>
            © 2026 HYPHENE Technologies, Inc. All rights reserved.
          </p>
        </div>
      </div>

      {/* Right Panel: Form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex flex-col gap-2 mb-8 lg:hidden items-start">
            <div className="bg-white px-2.5 py-1.5 rounded-xl shadow-md flex items-center justify-center border border-white/10">
              <img src={currentConfig.logo} alt={currentConfig.name} className={`${currentConfig.logoHeight} object-contain`} />
            </div>
            <p className="text-[10px] tracking-widest pl-1" style={{ color: 'var(--text-muted)' }}>
              HEALTHOS PLATFORM
            </p>
          </div>

          <div className="auth-card p-8 animate-slide-up">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-1">Welcome back</h2>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Sign in to your {currentConfig.name} workspace
              </p>
            </div>

            {/* Portal contextual banner */}
            {portalName && (
              <div 
                className="mb-6 rounded-xl p-4 border flex items-start gap-3 transition-all"
                style={{
                  background: portalKey === 'executive' ? 'rgba(245,158,11,0.08)' : 'rgba(59, 158, 212, 0.08)',
                  borderColor: portalKey === 'executive' ? 'rgba(245, 158, 11, 0.25)' : 'rgba(59, 158, 212, 0.25)',
                }}
              >
                <Sparkles size={16} style={{ color: portalKey === 'executive' ? '#f59e0b' : 'var(--hyphene-blue)' }} className="mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Authentication Required</h4>
                  <p className="text-[11px] text-slate-300 mt-1">
                    Please sign in to access the <span className="font-semibold" style={{ color: portalKey === 'executive' ? '#f59e0b' : '#3B9ED4' }}>{currentConfig.name}</span> portal.
                  </p>
                </div>
              </div>
            )}

            {/* Quick Demo Access */}
            <div className="mb-6">
              <p className="text-xs font-semibold text-[#8a9bc0] uppercase tracking-wider mb-2.5 flex items-center gap-1">
                <Sparkles size={12} className="text-blue-400" /> Quick-Login Demo Accounts
              </p>
              <div className="grid grid-cols-2 gap-2">
                {currentConfig.demoUsers.map((demo) => (
                  <button
                    key={demo.email}
                    type="button"
                    onClick={() => {
                      setEmail(demo.email);
                      setPassword('Demo@1234');
                      toast.success(`Autofilled credentials for ${demo.name}`);
                    }}
                    className="flex flex-col text-left p-2.5 rounded-xl border border-white/5 bg-white/5 hover:bg-[#3B9ED4]/15 hover:border-[#3B9ED4]/40 hover:scale-[1.02] active:scale-95 transition-all text-xs"
                  >
                    <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{demo.name}</span>
                    <span className="text-[10px] text-slate-400 mt-0.5">{demo.role}</span>
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div
                className="mb-4 rounded-lg px-4 py-3 flex items-center gap-2"
                style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)' }}
              >
                <AlertCircle size={14} className="text-red-400 flex-shrink-0" />
                <p className="text-xs text-red-400">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  className="block text-xs font-semibold mb-1.5"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Work Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    className="input-field"
                    placeholder="name@hyphen.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                    Password
                  </label>
                  <button
                    type="button"
                    className="text-xs"
                    style={{ color: portalKey === 'executive' ? '#f59e0b' : 'var(--hyphene-blue)' }}
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="input-field"
                    style={{ paddingRight: '40px' }}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                    style={{ color: 'var(--text-muted)' }}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary w-full justify-center py-2.5"
                style={{
                  background: portalKey === 'executive' ? 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)' : undefined,
                  borderColor: portalKey === 'executive' ? '#d97706' : undefined,
                }}
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            <p className="text-center text-xs mt-6" style={{ color: 'var(--text-muted)' }}>
              Don't have an account?{' '}
              <Link to="/auth/signup" style={{ color: portalKey === 'executive' ? '#f59e0b' : 'var(--hyphene-blue)' }}>
                Request access
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
