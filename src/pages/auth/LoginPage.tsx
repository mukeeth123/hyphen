import React, { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, AlertCircle, Sparkles, Shield, TrendingUp, Activity } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { toast } from 'sonner';

const FEATURES = [
  { icon: TrendingUp, label: 'Revenue Cycle AI', desc: 'ClaimPilot: 97.3% clean claim rate' },
  { icon: Activity, label: 'Workforce Intelligence', desc: 'NurseOps: 87% staffing efficiency' },
  { icon: Shield, label: 'Enterprise Security', desc: 'HIPAA/HITRUST compliant platform' },
];

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, isLoading } = useAuthStore();
  const [email, setEmail] = useState('marcus.chen@citygeneralhospital.com');
  const [password, setPassword] = useState('demo1234');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }
    try {
      await login(email, password);
      toast.success('Verification code sent to your authenticator app.');
      navigate('/auth/mfa');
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
            background: 'radial-gradient(ellipse at 30% 40%, rgba(59,158,212,0.3) 0%, transparent 60%)',
          }}
        />
        <div>
          <div className="flex flex-col gap-2 mb-16 items-start">
            <div className="bg-white px-2.5 py-1 rounded-xl shadow-md flex items-center justify-center border border-white/10">
              <img src="/Hyphene.jpeg" alt="HYPHENE" className="h-12 object-contain" />
            </div>
            <p className="text-[10px] tracking-widest pl-1" style={{ color: 'var(--text-muted)' }}>
              HEALTHOS PLATFORM
            </p>
          </div>

          <h1 className="text-4xl font-bold text-white leading-tight mb-4">
            The Future of{' '}
            <span className="gradient-text">Healthcare Operations</span>
          </h1>
          <p className="text-lg mb-12" style={{ color: 'var(--text-secondary)' }}>
            AI-powered revenue cycle management and nursing workforce intelligence for enterprise health systems.
          </p>

          <div className="space-y-4">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className="flex items-center gap-4 glass-card p-4 animate-slide-up"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(59,158,212,0.15)', border: '1px solid rgba(59,158,212,0.25)' }}
                  >
                    <Icon size={18} style={{ color: 'var(--hyphene-blue)' }} />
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
                <Shield size={12} style={{ color: 'var(--hyphene-blue)' }} />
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
            <div className="bg-white px-2.5 py-1 rounded-xl shadow-md flex items-center justify-center border border-white/10">
              <img src="/Hyphene.jpeg" alt="HYPHENE" className="h-12 object-contain" />
            </div>
            <p className="text-[10px] tracking-widest pl-1" style={{ color: 'var(--text-muted)' }}>
              HEALTHOS PLATFORM
            </p>
          </div>

          <div className="auth-card p-8 animate-slide-up">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-1">Welcome back</h2>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Sign in to your HYPHENE HealthOS account
              </p>
            </div>

            {/* Demo credentials hint */}
            <div
              className="mb-6 rounded-lg px-4 py-3 flex items-start gap-2"
              style={{ background: 'rgba(59,158,212,0.08)', border: '1px solid rgba(59,158,212,0.2)' }}
            >
              <Sparkles size={13} className="text-blue-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs font-semibold text-blue-400">Demo Access</p>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  Use any email / password. MFA accepts any 6-digit code.
                </p>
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
                  <Mail
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2"
                    style={{ color: 'var(--text-muted)' }}
                  />
                  <input
                    type="email"
                    className="input-field pl-9"
                    placeholder="name@hospital.com"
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
                    style={{ color: 'var(--hyphene-blue)' }}
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2"
                    style={{ color: 'var(--text-muted)' }}
                  />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="input-field pl-9 pr-10"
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
              <Link to="/auth/signup" style={{ color: 'var(--hyphene-blue)' }}>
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
