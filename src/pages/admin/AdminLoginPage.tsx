import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Lock, Eye, EyeOff, Loader2, CheckCircle2, Info, AlertCircle, ShieldCheck } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { useApp } from '@/context/AppContext';

// Demo credentials only — placeholders for a real auth provider later.
const ADMIN_EMAIL = 'admin@kindswipe.demo';
const ADMIN_PASSWORD = 'demo1234';

export function AdminLoginPage() {
  const navigate = useNavigate();
  const { signIn } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!email.trim()) next.email = 'Please enter the admin email address.';
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'That does not look like a valid email address.';
    if (!password) next.password = 'Please enter your password.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus('loading');
    window.setTimeout(() => {
      if (email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        setStatus('success');
        signIn('admin', { email });
        window.setTimeout(() => navigate('/admin'), 900);
      } else {
        setStatus('idle');
        setErrors({
          form: `These details do not match the admin demo account. For this preview, use ${ADMIN_EMAIL} with the password ${ADMIN_PASSWORD}.`,
        });
      }
    }, 1200);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <div className="p-4 sm:p-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-slate-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
      </div>

      <div className="flex flex-1 items-center justify-center px-4 pb-16">
        <div className="w-full max-w-md animate-fade-in-up">
          <div className="mb-8 flex flex-col items-center text-center">
            <Logo size="lg" />
            <h1 className="mt-6 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Admin login
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              For platform moderators only — not part of public registration.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card sm:p-8">
            <div className="mb-6 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-200 text-slate-700">
                  <ShieldCheck className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Selected role</p>
                  <p className="text-sm font-bold text-slate-900">Administrator</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {errors.form && (
                <div className="flex items-start gap-2 rounded-xl bg-rose-50 px-4 py-3 text-xs leading-relaxed text-rose-700" role="alert">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
                  {errors.form}
                </div>
              )}

              <div>
                <Input
                  label="Email address"
                  type="email"
                  placeholder={ADMIN_EMAIL}
                  icon={<Mail className="h-4.5 w-4.5" />}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors((p) => ({ ...p, email: undefined, form: undefined }));
                  }}
                  autoComplete="email"
                  className={errors.email ? '[&>div>input]:border-rose-300' : ''}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <div className="relative">
                  <Input
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Your password"
                    icon={<Lock className="h-4.5 w-4.5" />}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setErrors((p) => ({ ...p, password: undefined, form: undefined }));
                    }}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="absolute right-3.5 top-[2.45rem] text-slate-400 transition-colors hover:text-slate-600"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600" role="alert">
                    {errors.password}
                  </p>
                )}
              </div>

              <Button type="submit" size="lg" fullWidth disabled={status !== 'idle'}>
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-4.5 w-4.5 animate-spin" /> Signing you in...
                  </>
                ) : status === 'success' ? (
                  <>
                    <CheckCircle2 className="h-4.5 w-4.5" /> Signed in
                  </>
                ) : (
                  'Log in as Admin'
                )}
              </Button>

              <p className="rounded-xl bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-500">
                Demo credentials for this preview — email{' '}
                <span className="font-semibold text-slate-700">{ADMIN_EMAIL}</span>, password{' '}
                <span className="font-semibold text-slate-700">{ADMIN_PASSWORD}</span>.
              </p>
            </form>
          </div>

          <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-white/60 p-4">
            <div className="flex items-start gap-3">
              <Badge tone="blue" className="mt-0.5 flex-shrink-0">
                Prototype
              </Badge>
              <p className="flex items-start gap-2 text-xs leading-relaxed text-slate-500">
                <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
                Admin access is separate from public Beneficiary and Donor registration. In the
                finished product this entry point would be gated by the backend with real
                permissions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
