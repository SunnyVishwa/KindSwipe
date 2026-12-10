import { useState } from 'react';
import { Save, Info } from 'lucide-react';
import { DonorLayout } from './DonorLayout';
import { Card, CardBody, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';

interface DonorProfile {
  fullName: string;
  email: string;
  city: string;
  bio: string;
  monthlyUpdates: boolean;
  newRequestsNearby: boolean;
}

const INITIAL: DonorProfile = {
  fullName: 'Daniel Reyes',
  email: 'daniel.reyes@example.com',
  city: 'Denver, CO',
  bio: 'Quiet supporter who likes reading the story behind each bill and helping where I can.',
  monthlyUpdates: true,
  newRequestsNearby: false,
};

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
          checked ? 'bg-secondary-600' : 'bg-slate-200'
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

export function DonorProfilePage() {
  const [profile, setProfile] = useState<DonorProfile>(INITIAL);
  const [saved, setSaved] = useState(false);

  const update = (key: keyof DonorProfile, value: string | boolean) => {
    setProfile((p) => ({ ...p, [key]: value }));
    setSaved(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <DonorLayout title="My Profile">
      <div className="mx-auto max-w-2xl space-y-4">
        <Card>
          <CardBody className="flex items-center gap-4 pt-6">
            <Avatar initials="DR" size="lg" tone="blue" />
            <div>
              <p className="text-lg font-bold text-slate-900">{profile.fullName}</p>
              <p className="text-sm text-slate-500">Donor · {profile.city}</p>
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
              <Input label="City" value={profile.city} onChange={(e) => update('city', e.target.value)} />
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">About you</label>
                <textarea
                  rows={3}
                  value={profile.bio}
                  onChange={(e) => update('bio', e.target.value)}
                  className="block w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 shadow-sm transition-colors focus:border-secondary-500 focus:outline-none focus:ring-2 focus:ring-secondary-500/20"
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
                label="Monthly impact updates"
                description="Receive a general roundup of platform news."
                checked={profile.monthlyUpdates}
                onChange={(v) => update('monthlyUpdates', v)}
              />
              <Toggle
                label="New requests in my area"
                description="Get notified when new preview requests appear near you."
                checked={profile.newRequestsNearby}
                onChange={(v) => update('newRequestsNearby', v)}
              />
            </CardBody>
          </Card>

          <div className="mt-6 flex items-center justify-between gap-3">
            {saved ? (
              <p className="text-sm font-medium text-secondary-600">Preview only — nothing was saved.</p>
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
    </DonorLayout>
  );
}
