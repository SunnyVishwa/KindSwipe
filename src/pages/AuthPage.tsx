import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Lock,
  User,
  Phone,
  Eye,
  EyeOff,
  Loader2,
  CheckCircle2,
  HeartHandshake,
  HandHeart,
  Check,
  Info,
  AlertCircle,
} from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { useApp } from '@/context/AppContext';

type Mode = 'login' | 'register';
type Role = 'beneficiary' | 'donor';

const ROLE_QUERY = 'role';

function isRole(v: string | null): v is Role {
  return v === 'beneficiary' || v === 'donor';
}

// Demo credentials for the prototype. These are placeholders for a real
// auth provider later — no account, password, or session is ever stored.
const DEMO_CREDENTIALS: Record<Role, { email: string; password: string }> = {
  beneficiary: { email: 'beneficiary@kindswipe.demo', password: 'demo1234' },
  donor: { email: 'donor@kindswipe.demo', password: 'demo1234' },
};

function FieldError({ message }: { message: string }) {
  return (
    <p className="mt-1.5 text-xs font-medium text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Checkbox({
  checked,
  onChange,
  children,
  id,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  children: React.ReactNode;
  id: string;
}) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-600">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500/30"
      />
      <span>{children}</span>
    </label>
  );
}

function RoleBanner({ role, onSwitchRole }: { role: Role; onSwitchRole: () => void }) {
  const isBeneficiary = role === 'beneficiary';
  const Icon = isBeneficiary ? HeartHandshake : HandHeart;
  return (
    <div
      className={`mb-6 flex items-center justify-between rounded-xl border px-4 py-3 ${
        isBeneficiary ? 'border-primary-100 bg-primary-50' : 'border-secondary-100 bg-secondary-50'
      }`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-lg ${
            isBeneficiary ? 'bg-primary-100 text-primary-700' : 'bg-secondary-100 text-secondary-700'
          }`}
        >
          <Icon className="h-4.5 w-4.5" />
        </span>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Selected role</p>
          <p className="text-sm font-bold text-slate-900">{isBeneficiary ? 'Beneficiary' : 'Donor'}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onSwitchRole}
        className="text-xs font-semibold text-primary-600 transition-colors hover:text-primary-700"
      >
        Switch role
      </button>
    </div>
  );
}

function LoginScreen({
  role,
  onSwitch,
  onSwitchRole,
}: {
  role: Role;
  onSwitch: () => void;
  onSwitchRole: () => void;
}) {
  const navigate = useNavigate();
  const { signIn } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [forgotNote, setForgotNote] = useState(false);

  useEffect(() => {
    setErrors({});
    setStatus('idle');
  }, [role]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!email.trim()) next.email = 'Please enter the email address you registered with.';
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'That does not look like a valid email address.';
    if (!password) next.password = 'Please enter your password.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus('loading');
    window.setTimeout(() => {
      const expected = DEMO_CREDENTIALS[role];
      if (email.trim().toLowerCase() === expected.email && password === expected.password) {
        setStatus('success');
        signIn(role, { email });
        window.setTimeout(() => navigate(`/${role}`), 900);
      } else {
        setStatus('idle');
        setErrors({
          form: `These details do not match the ${role} demo account. For this preview, use ${expected.email} with the password ${expected.password}.`,
        });
      }
    }, 1200);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <RoleBanner role={role} onSwitchRole={onSwitchRole} />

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
          placeholder={DEMO_CREDENTIALS[role].email}
          icon={<Mail className="h-4.5 w-4.5" />}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setErrors((p) => ({ ...p, email: undefined, form: undefined }));
          }}
          autoComplete="email"
          className={errors.email ? '[&>div>input]:border-rose-300' : ''}
        />
        {errors.email && <FieldError message={errors.email} />}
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
        {errors.password && <FieldError message={errors.password} />}
      </div>

      <div className="flex items-center justify-between">
        <Checkbox id="remember" checked={remember} onChange={setRemember}>
          Remember me
        </Checkbox>
        <button
          type="button"
          onClick={() => setForgotNote((f) => !f)}
          className="text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700"
        >
          Forgot password?
        </button>
      </div>

      {forgotNote && (
        <p className="flex items-start gap-2 rounded-xl bg-primary-50 px-4 py-3 text-xs leading-relaxed text-primary-800">
          <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
          Password reset is not available in this prototype — no accounts are stored. In the
          finished product, a reset link would be emailed to you here.
        </p>
      )}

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
          `Log in as ${role === 'beneficiary' ? 'Beneficiary' : 'Donor'}`
        )}
      </Button>

      <p className="text-center text-sm text-slate-500">
        New to KindSwipe?{' '}
        <button
          type="button"
          onClick={onSwitch}
          className="font-semibold text-primary-600 transition-colors hover:text-primary-700"
        >
          Create an account
        </button>
      </p>

      <p className="rounded-xl bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-500">
        Demo credentials for this preview — email{' '}
        <span className="font-semibold text-slate-700">{DEMO_CREDENTIALS[role].email}</span>, password{' '}
        <span className="font-semibold text-slate-700">{DEMO_CREDENTIALS[role].password}</span>. Any other
        details will show an error, as real authentication is not wired up yet.
      </p>
    </form>
  );
}

interface RegisterFormState {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirm: string;
  terms: boolean;
}

function RegisterScreen({
  role,
  onSwitch,
  onSwitchRole,
}: {
  role: Role;
  onSwitch: () => void;
  onSwitchRole: () => void;
}) {
  const navigate = useNavigate();
  const { signIn } = useApp();
  const [form, setForm] = useState<RegisterFormState>({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirm: '',
    terms: false,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterFormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const update = (key: keyof RegisterFormState, value: string | boolean) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((p) => ({ ...p, [key]: undefined }));
  };

  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<keyof RegisterFormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Please tell us your full name.';
    if (!form.email.trim()) next.email = 'Please enter an email address.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'That does not look like a valid email address.';
    if (!form.phone.trim()) next.phone = 'Please enter a mobile number.';
    else if (!/^[\d\s()+-]{7,}$/.test(form.phone)) next.phone = 'Please enter a valid mobile number.';
    if (form.password.length < 8) next.password = 'Your password needs at least 8 characters.';
    if (!form.confirm) next.confirm = 'Please confirm your password.';
    else if (form.confirm !== form.password) next.confirm = 'The passwords do not match.';
    if (!form.terms) next.terms = 'Please accept the terms and conditions to continue.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus('loading');
    window.setTimeout(() => {
      signIn(role, { name: form.fullName, email: form.email });
      setStatus('success');
    }, 1200);
  };

  if (status === 'success') {
    const isBeneficiary = role === 'beneficiary';
    const RoleIcon = isBeneficiary ? HeartHandshake : HandHeart;
    return (
      <div className="animate-scale-in text-center">
        <span
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${
            isBeneficiary ? 'bg-primary-50 text-primary-600' : 'bg-secondary-50 text-secondary-600'
          }`}
        >
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h2 className="mt-4 text-xl font-bold text-slate-900 sm:text-2xl">Your account is ready!</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
          Welcome to KindSwipe, {form.fullName.trim()}. Your {isBeneficiary ? 'Beneficiary' : 'Donor'}{' '}
          preview session is open and you can continue to your dashboard now.
        </p>

        <div className="mt-6 space-y-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-5 text-left">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Account role</p>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                isBeneficiary ? 'bg-primary-50 text-primary-700' : 'bg-secondary-50 text-secondary-700'
              }`}
            >
              <RoleIcon className="h-3.5 w-3.5" />
              {isBeneficiary ? 'Beneficiary' : 'Donor'}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Name</p>
            <p className="truncate text-sm font-semibold text-slate-900">{form.fullName.trim()}</p>
          </div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Email</p>
            <p className="truncate text-sm font-semibold text-slate-900">{form.email.trim()}</p>
          </div>
        </div>

        <div className="mt-6">
          <Button size="lg" fullWidth onClick={() => navigate(`/${role}`)}>
            Continue to Dashboard <ArrowRight className="h-4.5 w-4.5" />
          </Button>
          <Link
            to="/"
            className="mt-3 inline-block text-sm font-semibold text-slate-500 transition-colors hover:text-slate-700"
          >
            Back to home
          </Link>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-slate-400">
          Preview only — no account was stored and nothing was verified. In the finished product,
          your details would be saved securely before reaching this screen.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleCreateAccount} className="space-y-4" noValidate>
      <RoleBanner role={role} onSwitchRole={onSwitchRole} />

      <div>
        <Input
          label="Full name"
          placeholder="Jordan Smith"
          icon={<User className="h-4.5 w-4.5" />}
          value={form.fullName}
          onChange={(e) => update('fullName', e.target.value)}
          autoComplete="name"
          className={errors.fullName ? '[&>div>input]:border-rose-300' : ''}
        />
        {errors.fullName && <FieldError message={errors.fullName} />}
      </div>
      <div>
        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
          icon={<Mail className="h-4.5 w-4.5" />}
          value={form.email}
          onChange={(e) => update('email', e.target.value)}
          autoComplete="email"
          className={errors.email ? '[&>div>input]:border-rose-300' : ''}
        />
        {errors.email && <FieldError message={errors.email} />}
      </div>
      <div>
        <Input
          label="Mobile number"
          type="tel"
          placeholder="(555) 000-0000"
          icon={<Phone className="h-4.5 w-4.5" />}
          value={form.phone}
          onChange={(e) => update('phone', e.target.value)}
          autoComplete="tel"
          className={errors.phone ? '[&>div>input]:border-rose-300' : ''}
        />
        {errors.phone && <FieldError message={errors.phone} />}
      </div>
      <div>
        <Input
          label="Password"
          type="password"
          placeholder="At least 8 characters"
          icon={<Lock className="h-4.5 w-4.5" />}
          value={form.password}
          onChange={(e) => update('password', e.target.value)}
          autoComplete="new-password"
          className={errors.password ? '[&>div>input]:border-rose-300' : ''}
        />
        {errors.password && <FieldError message={errors.password} />}
      </div>
      <div>
        <Input
          label="Confirm password"
          type="password"
          placeholder="Repeat your password"
          icon={<Lock className="h-4.5 w-4.5" />}
          value={form.confirm}
          onChange={(e) => update('confirm', e.target.value)}
          autoComplete="new-password"
          className={errors.confirm ? '[&>div>input]:border-rose-300' : ''}
        />
        {errors.confirm && <FieldError message={errors.confirm} />}
      </div>

      <div>
        <Checkbox id="terms" checked={form.terms} onChange={(v) => update('terms', v)}>
          I agree to the Terms and Conditions
        </Checkbox>
        {errors.terms && <FieldError message={errors.terms} />}
      </div>

      <Button type="submit" size="lg" fullWidth disabled={status !== 'idle'}>
        {status === 'loading' ? (
          <>
            <Loader2 className="h-4.5 w-4.5 animate-spin" /> Creating your account...
          </>
        ) : (
          <>
            Create Account <ArrowRight className="h-4.5 w-4.5" />
          </>
        )}
      </Button>

      <p className="text-center text-xs text-slate-400">
        Prototype only — no account is created and no details are stored.
      </p>

      <p className="text-center text-sm text-slate-500">
        Already have an account?{' '}
        <button
          type="button"
          onClick={onSwitch}
          className="font-semibold text-primary-600 transition-colors hover:text-primary-700"
        >
          Log in
        </button>
      </p>
    </form>
  );
}

export function AuthPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const roleParamValue = searchParams.get('role');
  const role: Role = isRole(roleParamValue) ? roleParamValue : 'beneficiary';
  const mode: Mode = searchParams.get('mode') === 'register' ? 'register' : 'login';
  const isRegister = mode === 'register';
  const guardReason =
    location.state && typeof location.state === 'object' && 'reason' in location.state
      ? String((location.state as { reason?: string }).reason)
      : null;

  const switchMode = () => {
    setSearchParams(isRegister ? { [ROLE_QUERY]: role } : { mode: 'register', [ROLE_QUERY]: role });
  };

  const switchRole = () => {
    const next: Role = role === 'beneficiary' ? 'donor' : 'beneficiary';
    setSearchParams({ [ROLE_QUERY]: next, ...(isRegister ? { mode: 'register' } : {}) });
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
              {isRegister
                ? role === 'donor'
                  ? 'Create a Donor account'
                  : 'Create a Beneficiary account'
                : role === 'donor'
                  ? 'Donor login'
                  : 'Beneficiary login'}
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              {isRegister
                ? 'Join a community that helps with genuine bills.'
                : 'Log in to continue to your dashboard.'}
            </p>
            {guardReason && (
              <p className="mt-3 flex items-center gap-1.5 rounded-xl bg-primary-50 px-4 py-2 text-xs font-medium text-primary-800" role="alert">
                <Info className="h-3.5 w-3.5 flex-shrink-0" />
                {guardReason}
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card sm:p-8">
            {/* Tabs */}
            <div className="mb-6 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
              {(['login', 'register'] as Mode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => m !== mode && setSearchParams(m === 'register' ? { mode: 'register', [ROLE_QUERY]: role } : { [ROLE_QUERY]: role })}
                  className={`rounded-lg py-2 text-sm font-semibold transition-all ${
                    mode === m
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {m === 'login' ? 'Log in' : 'Register'}
                </button>
              ))}
            </div>

            {isRegister ? (
              <RegisterScreen role={role} onSwitch={switchMode} onSwitchRole={switchRole} />
            ) : (
              <LoginScreen role={role} onSwitch={switchMode} onSwitchRole={switchRole} />
            )}
          </div>

          <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-white/60 p-4">
            <div className="flex items-start gap-3">
              <Badge tone="blue" className="mt-0.5 flex-shrink-0">
                Prototype
              </Badge>
              <p className="text-xs leading-relaxed text-slate-500">
                This is a design prototype. No account is created, nothing is stored, and no email
                or password is checked against a real system. Any details you type simply unlock the
                demo experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
