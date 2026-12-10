import { FileCheck, ShieldCheck, HandHeart, ArrowRight, Lock, HeartHandshake } from 'lucide-react';
import { PublicNavbar } from '@/components/layout/PublicNavbar';
import { Footer } from '@/components/layout/Footer';
import { LinkButton } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

const STEPS = [
  {
    icon: FileCheck,
    title: '1. Create a request',
    body: 'A beneficiary describes the bill they need help with — the amount, the category, and an honest story about their situation.',
  },
  {
    icon: ShieldCheck,
    title: '2. Review',
    body: 'Before anything is visible to donors, our review team checks the request. Only approved requests appear in discovery.',
  },
  {
    icon: HandHeart,
    title: '3. Donors pledge',
    body: 'Donors browse reviewed requests and pledge whatever amount feels right. Pledges are always voluntary and never guaranteed.',
  },
  {
    icon: HeartHandshake,
    title: '4. Impact',
    body: 'Beneficiaries and donors can follow progress together. The community stays in the loop from story to support.',
  },
];

export function HowItWorksPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <PublicNavbar />
      <main className="flex-1">
        <section className="container-app py-16 text-center sm:py-20">
          <Badge tone="teal">Trust first</Badge>
          <h1 className="mx-auto mt-4 max-w-2xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            How KindSwipe works
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">
            A transparent flow that keeps giving safe, human, and free from pressure.
          </p>
        </section>

        <section className="container-app pb-16">
          <div className="grid gap-6 md:grid-cols-2">
            {STEPS.map((s) => (
              <Card key={s.title} hoverable className="p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                  <s.icon className="h-6 w-6" />
                </span>
                <h2 className="mt-4 text-lg font-bold">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.body}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="container-app pb-20">
          <Card className="mx-auto max-w-3xl p-8 text-center">
            <Lock className="mx-auto h-8 w-8 text-primary-600" />
            <h2 className="mt-4 text-2xl font-bold">Our commitment</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-500">
              KindSwipe is built around dignity and transparency. Personal details stay private,
              every request goes through human review, and giving is always a choice — never an
              obligation. This page describes the intended design of the product.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <LinkButton to="/auth?mode=register" icon={<ArrowRight className="h-5 w-5" />}>
                Get started
              </LinkButton>
              <LinkButton to="/" variant="outline">
                Back to home
              </LinkButton>
            </div>
          </Card>
        </section>
      </main>
      <Footer />
    </div>
  );
}
