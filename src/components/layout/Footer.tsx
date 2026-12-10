import { Link } from 'react-router-dom';
import { HeartHandshake, Mail, Github, Twitter, Linkedin } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';

const COLUMNS = [
  {
    title: 'Platform',
    links: [
      { label: 'How it works', to: '/how-it-works' },
      { label: 'Become a donor', to: '/role-select' },
      { label: 'Request help', to: '/role-select' },
      { label: 'Sign in', to: '/auth' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="container-app py-12">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              A community where people who need help with genuine bills meet donors who want to
              help. This is a design prototype with fictional content only.
            </p>
            <div className="mt-5 flex gap-2">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <span
                  key={i}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-primary-50 hover:text-primary-600"
                >
                  <Icon className="h-4 w-4" />
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-16">
            <div>
              <h4 className="text-sm font-semibold text-slate-900">{COLUMNS[0].title}</h4>
              <ul className="mt-4 space-y-2.5">
                {COLUMNS[0].links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-sm text-slate-500 transition-colors hover:text-primary-600"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">Trust &amp; safety</h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-500">
                <li className="flex items-start gap-2">
                  <HeartHandshake className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-500" />
                  Prototype demo — no real requests, payments, or verification
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-500" />
                  hello@kindswipe.example
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 KindSwipe. A frontend prototype. All content is fictional.</p>
          <p>No payments are processed and no request is verified or funded.</p>
        </div>
      </div>
    </footer>
  );
}
