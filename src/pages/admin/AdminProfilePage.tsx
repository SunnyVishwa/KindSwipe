import { useState } from 'react';
import { Save, Info } from 'lucide-react';
import { AdminLayout } from './AdminLayout';
import { Card, CardBody, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';

interface AdminProfile {
  fullName: string;
  email: string;
  title: string;
  reviewAlerts: boolean;
  weeklyDigest: boolean;
}

const INITIAL: AdminProfile = {
  fullName: 'Priya Nair',
  email: 'priya.nair@kindswipe.example',
  title: 'Platform Administrator',
  reviewAlerts: true,
  weeklyDigest: false,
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
          checked ? 'bg-slate-900' : 'bg-slate-200'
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

export function AdminProfilePage() {
  const [profile, setProfile] = useState<AdminProfile>(INITIAL);
  const [saved, setSaved] = useState(false);

  const update = (key: keyof AdminProfile, value: string | boolean) => {
    setProfile((p) => ({ ...p, [key]: value }));
    setSaved(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <AdminLayout title="Admin Profile">
      <div className="mx-auto max-w-2xl space-y-4">
        <Card>
          <CardBody className="flex items-center gap-4 pt-6">
            <Avatar initials="PN" size="lg" tone="blue" />
            <div>
              <p className="text-lg font-bold text-slate-900">{profile.fullName}</p>
              <p className="text-sm text-slate-500">{profile.title}</p>
              <Badge tone="slate" className="mt-1.5">
                Admin access · prototype
              </Badge>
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
              <Input label="Title" value={profile.title} onChange={(e) => update('title', e.target.value)} />
            </CardBody>
          </Card>

          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Account settings</CardTitle>
            </CardHeader>
            <CardBody className="divide-y divide-slate-100 pt-0">
              <Toggle
                label="Review queue alerts"
                description="Notify when requests enter the pending queue."
                checked={profile.reviewAlerts}
                onChange={(v) => update('reviewAlerts', v)}
              />
              <Toggle
                label="Weekly digest"
                description="A summary of platform activity (sample setting)."
                checked={profile.weeklyDigest}
                onChange={(v) => update('weeklyDigest', v)}
              />
            </CardBody>
          </Card>

          <div className="mt-6 flex items-center justify-between gap-3">
            {saved ? (
              <p className="text-sm font-medium text-slate-700">Preview only — nothing was saved.</p>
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

        <p className="text-center text-xs text-slate-400">
          Admin permissions will be implemented securely on the backend in a later phase; this
          screen is a visual preview only.
        </p>
      </div>
    </AdminLayout>
  );
}
