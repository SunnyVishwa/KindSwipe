import { useState } from 'react';
import { Save, Info } from 'lucide-react';
import { BeneficiaryLayout } from './BeneficiaryLayout';
import { Card, CardBody, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { BENEFICIARY_PROFILE } from '@/data/mockData';
import type { BeneficiaryProfile } from '@/data/mockData';

function Toggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <div>
        <p className="text-sm font-medium text-slate-900">{label}</p>
        <p className="mt-0.5 text-xs text-slate-500">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 flex-shrink-0 rounded-full transition-colors ${
          checked ? 'bg-primary-600' : 'bg-slate-200'
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
            checked ? 'translate-x-[1.375rem]' : 'translate-x-0.5'
          }`}
        />
      </button>
    </div>
  );
}

export function BeneficiaryProfilePage() {
  const [profile, setProfile] = useState<BeneficiaryProfile>(BENEFICIARY_PROFILE);
  const [saved, setSaved] = useState(false);

  const update = (key: keyof BeneficiaryProfile, value: string | boolean) => {
    setProfile((p) => ({ ...p, [key]: value }));
    setSaved(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <BeneficiaryLayout title="My Profile">
      <div className="mx-auto max-w-2xl space-y-4">
        {/* Identity header */}
        <Card>
          <CardBody className="flex items-center gap-4 pt-6">
            <Avatar initials="AO" size="lg" />
            <div>
              <p className="text-lg font-bold text-slate-900">{profile.fullName}</p>
              <p className="text-sm text-slate-500">Beneficiary · {profile.city}</p>
              <p className="mt-1 text-xs text-slate-400">Preview profile — changes are not saved.</p>
            </div>
          </CardBody>
        </Card>

        <form onSubmit={handleSave}>
          <Card>
            <CardHeader>
              <CardTitle>Profile information</CardTitle>
            </CardHeader>
            <CardBody className="space-y-4">
              <Input
                label="Full name"
                value={profile.fullName}
                onChange={(e) => update('fullName', e.target.value)}
              />
              <Input
                label="Email address"
                type="email"
                value={profile.email}
                onChange={(e) => update('email', e.target.value)}
              />
              <Input
                label="Phone (optional)"
                type="tel"
                value={profile.phone}
                onChange={(e) => update('phone', e.target.value)}
              />
              <Input
                label="City"
                value={profile.city}
                onChange={(e) => update('city', e.target.value)}
              />
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">About you</label>
                <textarea
                  rows={3}
                  value={profile.bio}
                  onChange={(e) => update('bio', e.target.value)}
                  className="block w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 shadow-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>
            </CardBody>
          </Card>

          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Account settings</CardTitle>
            </CardHeader>
            <CardBody className="divide-y divide-slate-100 pt-0">
              <Toggle
                label="Email notifications"
                description="Receive general updates about KindSwipe."
                checked={profile.emailNotifications}
                onChange={(v) => update('emailNotifications', v)}
              />
              <Toggle
                label="Request updates"
                description="Get notified when your requests change status."
                checked={profile.requestUpdates}
                onChange={(v) => update('requestUpdates', v)}
              />
            </CardBody>
          </Card>

          <div className="mt-6 flex items-center justify-between gap-3">
            {saved ? (
              <p className="text-sm font-medium text-primary-600">Preview only — nothing was saved.</p>
            ) : (
              <p className="flex items-center gap-1.5 text-xs text-slate-400">
                <Info className="h-3.5 w-3.5" /> Prototype: edits stay on this screen.
              </p>
            )}
            <Button type="submit" icon={<Save className="h-4 w-4" />}>
              Save changes
            </Button>
          </div>
        </form>
      </div>
    </BeneficiaryLayout>
  );
}
