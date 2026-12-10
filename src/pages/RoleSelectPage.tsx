import { useNavigate } from 'react-router-dom';
import { ArrowLeft, HeartHandshake, HandHeart, ArrowRight, ShieldCheck } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Badge } from '@/components/ui/Badge';

const ROLES = [
  {
    id: 'beneficiary' as const,
    icon: HeartHandshake,
    title: 'I need help with a bill',
    description:
      'Share a genuine bill with the community, get it reviewed, and receive voluntary support — no judgment, ever.',
    points: ['Create a bill request', 'Track support progress', 'Update donors on your story'],
    accent: 'teal' as const,
  },
  {
    id: 'donor' as const,
    icon: HandHeart,
    title: 'I want to help someone',
    description:
      'Browse reviewed bill requests and choose the people you want to support. Give what feels right, when it feels right.',
    points: ['Discover real stories', 'Choose who to help', 'Follow the impact you make'],
    accent: 'blue' as const,
  },
];

const accentStyles = {
  teal: {
    iconBg: 'bg-primary-50 text-primary-600',
    selected: 'border-primary-500 ring-2 ring-primary-500/20',
    button: 'bg-primary-600 hover:bg-primary-700 focus-visible:outline-primary-600',
    badge: 'bg-primary-50 text-primary-700',
  },
  blue: {
    iconBg: 'bg-secondary-50 text-secondary-600',
    selected: 'border-secondary-500 ring-2 ring-secondary-500/20',
    button: 'bg-secondary-600 hover:bg-secondary-700 focus-visible:outline-secondary-600',
    badge: 'bg-secondary-50 text-secondary-700',
  },
};

export function RoleSelectPage() {
  const navigate = useNavigate();

  const handleSelect = (role: 'beneficiary' | 'donor') => {
    navigate(`/auth?role=${role}`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <div className="p-4 sm:p-6">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-slate-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Go back
        </button>
      </div>

      <div className="flex flex-1 items-center justify-center px-4 pb-16">
        <div className="w-full max-w-4xl animate-fade-in-up">
          <div className="mb-10 flex flex-col items-center text-center">
            <Logo size="lg" />
            <Badge tone="teal" className="mt-6">
              Prototype · Demo login
            </Badge>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              How would you like to use KindSwipe?
            </h1>
            <p className="mt-3 max-w-md text-slate-600">
              Pick a role to continue to its login page. You can register a new account from there
              too — new sign-ups always go through authentication first.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {ROLES.map((role) => {
              const styles = accentStyles[role.accent];
              return (
                <div
                  key={role.id}
                  className={`group flex flex-col rounded-2xl border-2 border-slate-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-8 ${styles.selected}`}
                >
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${styles.iconBg}`}
                  >
                    <role.icon className="h-7 w-7" />
                  </span>
                  <h2 className="mt-5 text-xl font-bold text-slate-900">{role.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{role.description}</p>
                  <ul className="mt-5 flex-1 space-y-2.5">
                    {role.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 text-sm text-slate-600">
                        <span className={`flex h-5 w-5 items-center justify-center rounded-full ${styles.badge}`}>
                          <ShieldCheck className="h-3 w-3" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => handleSelect(role.id)}
                    className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${styles.button}`}
                  >
                    Continue to {role.id === 'donor' ? 'Donor' : 'Beneficiary'} login
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center text-xs text-slate-400">
            Frontend prototype only — no accounts, data, or verification are involved.
          </p>
        </div>
      </div>
    </div>
  );
}
