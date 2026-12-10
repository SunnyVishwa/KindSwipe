import {
  ArrowRight,
  ShieldCheck,
  Users,
  HandHeart,
  Sparkles,
  Lock,
  FileCheck,
  Quote,
  Mail,
} from 'lucide-react';
import { PublicNavbar } from '@/components/layout/PublicNavbar';
import { Footer } from '@/components/layout/Footer';
import { LinkButton } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Avatar } from '@/components/ui/Avatar';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import type { FaqItem } from '@/components/ui/FaqAccordion';

const HERO_IMG =
  'https://images.pexels.com/photos/6646977/pexels-photo-6646977.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const HOW_IT_WORKS = [
  {
    icon: FileCheck,
    title: 'Share your bill',
    description:
      'Tell the community what you need help with — rent, utilities, medical, or groceries — with a short, honest story.',
  },
  {
    icon: ShieldCheck,
    title: 'Review before listing',
    description:
      'Every request goes through a review step before it can appear in donor discovery. Nothing is auto-published.',
  },
  {
    icon: HandHeart,
    title: 'Donors choose to give',
    description:
      'Donors browse verified listings and choose the ones they want to support. Every contribution is voluntary.',
  },
];

const TRUST_POINTS = [
  { icon: ShieldCheck, label: 'Human review on every request' },
  { icon: Lock, label: 'Your personal details stay private' },
  { icon: Users, label: 'Community-funded, community-driven' },
];

const STORIES = [
  {
    name: 'Maria R.',
    role: 'Beneficiary, Austin TX',
    quote:
      'When my hours were cut, the community helped keep a roof over our heads. I never felt judged here.',
    initials: 'MR',
    tone: 'teal' as const,
  },
  {
    name: 'Daniel R.',
    role: 'Donor, Denver CO',
    quote:
      'I like that I can read the story behind each bill and give directly. It makes a small amount feel personal.',
    initials: 'DR',
    tone: 'blue' as const,
  },
  {
    name: 'James A.',
    role: 'Beneficiary, Columbus OH',
    quote:
      'Recovering from surgery was hard enough. This took one bill off my plate while I got back to work.',
    initials: 'JA',
    tone: 'teal' as const,
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is KindSwipe?',
    answer:
      'KindSwipe is a platform designed to connect people who need help paying genuine bills with people who are willing to support them.',
  },
  {
    question: 'Who can create an assistance request?',
    answer:
      'People who need help with eligible bills can register as beneficiaries and submit a request for review.',
  },
  {
    question: 'How can I help someone?',
    answer:
      'Register as a donor, browse requests that have been approved for visibility, and express interest in supporting a request.',
  },
  {
    question: 'Are all requests reviewed?',
    answer:
      'Requests are intended to go through human review before appearing in the donor discovery feed. This prototype does not include automated verification.',
  },
  {
    question: 'Are my personal details visible to everyone?',
    answer:
      'KindSwipe is designed to protect personal information. Private bills and sensitive details must not be publicly accessible.',
  },
  {
    question: 'Does KindSwipe process payments?',
    answer:
      'Payments are not configured in the current version. No donations or bill payments can be processed yet.',
  },
  {
    question: 'Can I track my requests or pledges?',
    answer:
      'Beneficiaries will be able to track their submitted requests, and donors will be able to view their expressed interest through their respective dashboards as those features are implemented.',
  },
];

const DEMO_REQUESTS = [
  { firstName: 'Maria', category: 'Rent', funded: 520, total: 850 },
  { firstName: 'James', category: 'Electricity', funded: 180, total: 240 },
  { firstName: 'Denise', category: 'Groceries', funded: 95, total: 180 },
];

export function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <PublicNavbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-primary-50/70 via-white to-white"
          />
          <div
            aria-hidden
            className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-primary-100/50 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute top-40 -left-24 h-80 w-80 rounded-full bg-secondary-100/40 blur-3xl"
          />
          <div className="container-app relative grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:items-center">
            <div className="animate-fade-in-up">
              <Badge tone="teal" icon={<Sparkles className="h-3.5 w-3.5" />}>
                Community-powered bill relief
              </Badge>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Real help for
                <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                  {' '}
                  real bills
                </span>
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600">
                KindSwipe connects people who need help paying genuine bills with donors who want
                to help — one honest story at a time.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <LinkButton to="/auth?mode=register" size="lg" icon={<HandHeart className="h-5 w-5" />}>
                  Get started
                </LinkButton>
                <LinkButton to="/how-it-works" variant="outline" size="lg" icon={<ArrowRight className="h-5 w-5" />}>
                  See how it works
                </LinkButton>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                {TRUST_POINTS.map((t) => (
                  <span key={t.label} className="flex items-center gap-2 text-sm text-slate-500">
                    <t.icon className="h-4 w-4 text-primary-600" />
                    {t.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative animate-fade-in-up [animation-delay:120ms]">
              <div className="overflow-hidden rounded-3xl shadow-card-hover">
                <img
                  src={HERO_IMG}
                  alt="A volunteer helping a smiling man in a wheelchair in his neighborhood"
                  className="h-72 w-full object-cover sm:h-96"
                  loading="eager"
                />
              </div>
              {/* Floating stat card */}
              <Card className="absolute -bottom-6 left-4 w-64 p-4 sm:left-8">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  Prototype preview
                </p>
                <div className="mt-2 space-y-3">
                  {DEMO_REQUESTS.map((r) => (
                    <div key={r.firstName}>
                      <div className="flex justify-between text-xs text-slate-600">
                        <span className="font-medium">{r.firstName} · {r.category}</span>
                        <span>${r.funded}/${r.total}</span>
                      </div>
                      <ProgressBar value={r.funded} max={r.total} className="mt-1 h-1.5" />
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="container-app py-20 pt-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How KindSwipe works</h2>
            <p className="mt-3 text-slate-600">
              A simple, transparent flow designed to keep giving safe and human.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {HOW_IT_WORKS.map((step, i) => (
              <Card key={step.title} hoverable className="relative p-6">
                <span className="absolute right-5 top-5 text-5xl font-extrabold text-slate-50 select-none">
                  {i + 1}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                  <step.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{step.description}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="container-app py-20">
          <div className="mx-auto max-w-2xl text-center">
            <Badge tone="teal">FAQ</Badge>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-slate-600">
              Everything you need to know about how KindSwipe works.
            </p>
          </div>
          <div className="mx-auto mt-12 max-w-3xl">
            <FaqAccordion items={FAQ_ITEMS} />

            <Card className="mt-8 flex flex-col items-center gap-4 p-6 text-center sm:flex-row sm:justify-between sm:text-left">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Still have a question?</p>
                  <p className="mt-0.5 text-sm text-slate-500">
                    Contact address coming soon — this prototype has no configured email yet.
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-slate-100 px-4 py-1.5 text-xs font-medium text-slate-500">
                Email to be configured
              </span>
            </Card>
          </div>
        </section>

        {/* Stories */}
        <section className="bg-slate-50 py-20">
          <div className="container-app">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Stories from the community
              </h2>
              <p className="mt-3 text-slate-600">
                Sample content only — these are illustrative examples, not real testimonials.
              </p>
              <Badge tone="slate" className="mt-4">
                Sample content
              </Badge>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {STORIES.map((s) => (
                <Card key={s.name} hoverable className="p-6">
                  <Quote className="h-6 w-6 text-primary-300" />
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">“{s.quote}”</p>
                  <div className="mt-5 flex items-center gap-3">
                    <Avatar initials={s.initials} tone={s.tone} />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{s.name}</p>
                      <p className="text-xs text-slate-500">{s.role}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="container-app py-20">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 to-primary-800 px-6 py-14 text-center sm:px-12">
            <div
              aria-hidden
              className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
            />
            <div
              aria-hidden
              className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-secondary-400/20 blur-2xl"
            />
            <h2 className="relative text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to make a difference?
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-primary-100">
              Join as a beneficiary or a donor. It takes less than a minute in this prototype.
            </p>
            <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <LinkButton
                to="/auth?mode=register"
                size="lg"
                className="bg-white !text-primary-700 hover:!bg-primary-50 active:!bg-primary-100 focus-visible:outline-white"
              >
                Create an account
              </LinkButton>
              <LinkButton
                to="/role-select"
                size="lg"
                variant="outline"
                className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:border-white/40"
              >
                Explore roles
              </LinkButton>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
