import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Building2, Phone, ChevronLeft, CheckCircle, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    role: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name) e.name = 'Full name is required';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.organization) e.organization = 'Organization name is required';
    if (!form.role) e.role = 'Please select your role';
    if (!form.password || form.password.length < 8) e.password = 'Password must be at least 8 characters';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setIsLoading(false);
    setSubmitted(true);
    toast.success('Access request submitted! Our team will review within 1 business day.');
  };

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  if (submitted) {
    return (
      <div className="auth-bg min-h-screen flex items-center justify-center p-6">
        <div className="text-center max-w-md animate-slide-up">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.25)' }}
          >
            <CheckCircle size={36} className="text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">Request Received!</h2>
          <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
            Thank you, {form.name.split(' ')[0]}. Your access request for{' '}
            <strong className="text-white">{form.organization}</strong> has been submitted.
            Our enterprise team will review and provision your account within 1 business day.
          </p>
          <p className="text-xs mb-6" style={{ color: 'var(--text-muted)' }}>
            A confirmation has been sent to <strong style={{ color: 'var(--hyphene-blue)' }}>{form.email}</strong>
          </p>
          <button onClick={() => navigate('/auth/login')} className="btn-primary">
            Back to Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-bg min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-lg animate-slide-up">
        <div className="flex flex-col gap-2 mb-6 items-start">
          <div className="bg-white px-2.5 py-1 rounded-xl shadow-md flex items-center justify-center border border-white/10">
            <img src="/Hyphene.jpeg" alt="HYPHENE" className="h-12 object-contain" />
          </div>
          <p className="text-[10px] tracking-widest pl-1" style={{ color: 'var(--text-muted)' }}>
            HEALTHOS PLATFORM
          </p>
        </div>

        <div className="auth-card p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white mb-1">Request Enterprise Access</h2>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              HYPHENE HealthOS is provisioned for healthcare organizations. Fill in your details and our team will activate your account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
                  Full Name *
                </label>
                <div className="relative">
                  <User size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    className={`input-field pl-8 ${errors.name ? 'border-red-500' : ''}`}
                    placeholder="Dr. Jane Smith"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                  />
                </div>
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
                  Work Email *
                </label>
                <div className="relative">
                  <Mail size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type="email"
                    className={`input-field pl-8 ${errors.email ? 'border-red-500' : ''}`}
                    placeholder="jane@hospital.org"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                  />
                </div>
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
                  Organization *
                </label>
                <div className="relative">
                  <Building2 size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    className={`input-field pl-8 ${errors.organization ? 'border-red-500' : ''}`}
                    placeholder="City General Hospital"
                    value={form.organization}
                    onChange={(e) => handleChange('organization', e.target.value)}
                  />
                </div>
                {errors.organization && <p className="text-red-400 text-xs mt-1">{errors.organization}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
                  Phone
                </label>
                <div className="relative">
                  <Phone size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type="tel"
                    className="input-field pl-8"
                    placeholder="+1 (415) 555-0100"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
                Your Role *
              </label>
              <select
                className={`input-field ${errors.role ? 'border-red-500' : ''}`}
                value={form.role}
                onChange={(e) => handleChange('role', e.target.value)}
                style={{ background: 'var(--surface-raised)' }}
              >
                <option value="">Select your role...</option>
                <option value="cfo">CFO / Finance Leader</option>
                <option value="cno">CNO / Nursing Leader</option>
                <option value="rcm_director">Revenue Cycle Director</option>
                <option value="billing_manager">Billing Manager</option>
                <option value="nurse_manager">Nurse Manager / Supervisor</option>
                <option value="analyst">Revenue Cycle Analyst</option>
                <option value="it_admin">IT Administrator</option>
                <option value="other">Other</option>
              </select>
              {errors.role && <p className="text-red-400 text-xs mt-1">{errors.role}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
                  Password *
                </label>
                <div className="relative">
                  <Lock size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className={`input-field pl-8 pr-8 ${errors.password ? 'border-red-500' : ''}`}
                    placeholder="Min. 8 characters"
                    value={form.password}
                    onChange={(e) => handleChange('password', e.target.value)}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                    style={{ color: 'var(--text-muted)' }}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={12} /> : <Eye size={12} />}
                  </button>
                </div>
                {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
                  Confirm Password *
                </label>
                <div className="relative">
                  <Lock size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className={`input-field pl-8 ${errors.confirmPassword ? 'border-red-500' : ''}`}
                    placeholder="Repeat password"
                    value={form.confirmPassword}
                    onChange={(e) => handleChange('confirmPassword', e.target.value)}
                  />
                </div>
                {errors.confirmPassword && <p className="text-red-400 text-xs mt-1">{errors.confirmPassword}</p>}
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full justify-center py-2.5 mt-2"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Submitting Request...
                </>
              ) : (
                'Request Enterprise Access'
              )}
            </button>
          </form>

          <p className="text-center text-xs mt-5" style={{ color: 'var(--text-muted)' }}>
            Already have an account?{' '}
            <Link to="/auth/login" style={{ color: 'var(--hyphene-blue)' }}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
