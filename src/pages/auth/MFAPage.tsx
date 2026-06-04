import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShieldCheck, AlertCircle, RefreshCw, Sparkles, ChevronLeft } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { toast } from 'sonner';

const MFAPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { verifyMFA, isLoading, user, logout, mfaPending } = useAuthStore();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [resending, setResending] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const redirectPath = location.state?.redirect || '/';
  const portalName = location.state?.portal;

  const portalKey = portalName === 'ClaimPilot' ? 'claimpilot' : 
                    portalName === 'NurseOps' ? 'nurseops' : 
                    portalName === 'Executive Command' ? 'executive' : 'generic';

  const portalConfig = {
    claimpilot: {
      name: 'ClaimPilot',
      logo: '/Claimpilot.png',
      brandColor: 'var(--claimpilot)',
      logoHeight: 'h-14',
    },
    nurseops: {
      name: 'NurseOps',
      logo: '/NursePilot.png',
      brandColor: 'var(--nurseops)',
      logoHeight: 'h-14',
    },
    executive: {
      name: 'Executive Command',
      logo: '/Hyphene.jpeg',
      brandColor: '#f59e0b',
      logoHeight: 'h-12',
    },
    generic: {
      name: 'HealthOS',
      logo: '/Hyphene.jpeg',
      brandColor: 'var(--hyphene-blue)',
      logoHeight: 'h-12',
    }
  };

  const currentConfig = portalConfig[portalKey];

  useEffect(() => {
    if (!mfaPending) {
      navigate('/auth/login');
    }
  }, [mfaPending, navigate]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((c) => (c > 0 ? c - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === 'Enter') {
      handleVerify();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length > 0) {
      const newCode = [...code];
      for (let i = 0; i < 6; i++) {
        newCode[i] = pasted[i] || '';
      }
      setCode(newCode);
      const nextEmpty = pasted.length < 6 ? pasted.length : 5;
      inputRefs.current[nextEmpty]?.focus();
    }
  };

  const handleVerify = async () => {
    const fullCode = code.join('');
    setError('');
    if (fullCode.length < 6) {
      setError('Please enter all 6 digits of your authentication code.');
      return;
    }
    try {
      await verifyMFA(fullCode);
      toast.success('Authentication successful. Welcome to HYPHENE HealthOS!');
      navigate(redirectPath, { replace: true });
    } catch (err: any) {
      setError(err.message || 'Invalid code. Please try again.');
      setCode(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    }
  };

  const handleResend = async () => {
    if (countdown > 0) return;
    setResending(true);
    await new Promise((r) => setTimeout(r, 1000));
    setResending(false);
    setCountdown(30);
    toast.success('A new code has been sent to your authenticator app.');
  };

  return (
    <div className="auth-bg min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md animate-slide-up">
        <div className="flex flex-col gap-2 mb-8 items-center justify-center">
          <div className="bg-white px-2.5 py-1.5 rounded-xl shadow-md flex items-center justify-center border border-white/10">
            <img src={currentConfig.logo} alt={currentConfig.name} className={`${currentConfig.logoHeight} object-contain`} />
          </div>
          <p className="text-[10px] tracking-widest pl-1" style={{ color: 'var(--text-muted)' }}>
            HEALTHOS PLATFORM
          </p>
        </div>

        <div className="auth-card p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{ 
                background: portalKey === 'executive' ? 'rgba(245,158,11,0.1)' : 'rgba(59,158,212,0.1)', 
                border: portalKey === 'executive' ? '1px solid rgba(245,158,11,0.25)' : '1px solid rgba(59,158,212,0.25)' 
              }}
            >
              <ShieldCheck size={28} style={{ color: currentConfig.brandColor }} />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Two-Factor Authentication</h2>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Enter the 6-digit code to access the <span className="font-semibold" style={{ color: currentConfig.brandColor }}>{currentConfig.name}</span> portal.
            </p>
            {user?.email && (
              <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
                Signing in as{' '}
                <span style={{ color: currentConfig.brandColor }}>{user.email}</span>
              </p>
            )}
          </div>

          {/* Demo hint */}
          <div
            className="mb-6 rounded-lg px-4 py-3 flex items-start gap-2"
            style={{ background: 'rgba(59,158,212,0.08)', border: '1px solid rgba(59,158,212,0.2)' }}
          >
            <Sparkles size={13} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              <strong className="text-blue-400">Demo:</strong> Enter any 6-digit code (e.g., 123456) to continue.
            </p>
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

          {/* OTP Input */}
          <div className="flex items-center justify-center gap-2 mb-6" onPaste={handlePaste}>
            {code.map((digit, i) => (
              <input
                key={i}
                ref={(el) => { inputRefs.current[i] = el; }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                className="otp-input"
              />
            ))}
          </div>

          {/* Verify button */}
          <button
            onClick={handleVerify}
            disabled={isLoading || code.join('').length < 6}
            className="btn-primary w-full justify-center py-2.5 mb-4"
            style={{
              background: portalKey === 'executive' ? 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)' : undefined,
              borderColor: portalKey === 'executive' ? '#d97706' : undefined,
            }}
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Verifying...
              </>
            ) : (
              <>
                <ShieldCheck size={16} />
                Verify & Sign In
              </>
            )}
          </button>

          {/* Resend */}
          <div className="text-center">
            <button
              onClick={handleResend}
              disabled={countdown > 0 || resending}
              className="text-xs flex items-center gap-1.5 mx-auto"
              style={{ color: countdown > 0 ? 'var(--text-muted)' : 'var(--hyphene-blue)' }}
            >
              <RefreshCw size={11} className={resending ? 'animate-spin' : ''} />
              {countdown > 0 ? `Resend code in ${countdown}s` : 'Resend code'}
            </button>
          </div>

          <div className="border-t mt-6 pt-4 text-center" style={{ borderColor: 'var(--surface-border)' }}>
            <button
              onClick={() => { 
                logout(); 
                navigate(`/auth/login?redirect=${encodeURIComponent(redirectPath)}${portalName ? `&portal=${encodeURIComponent(portalName)}` : ''}`); 
              }}
              className="text-xs flex items-center gap-1.5 mx-auto"
              style={{ color: 'var(--text-muted)' }}
            >
              <ChevronLeft size={11} />
              Back to sign in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MFAPage;
