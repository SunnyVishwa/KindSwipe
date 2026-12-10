import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Send,
  Save,
  X,
  CheckCircle2,
  UploadCloud,
  FileText,
  Trash2,
  Info,
  Loader2,
} from 'lucide-react';
import { BeneficiaryLayout } from './BeneficiaryLayout';
import { useBeneficiaryRequests } from './BeneficiaryRequestContext';
import { Card, CardBody, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';

const CATEGORIES = [
  'Medical',
  'Education',
  'Electricity/Utility',
  'Emergency',
  'Other',
] as const;

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ACCEPTED_TYPES = '.pdf,.png,.jpg,.jpeg';
const MIN_DESCRIPTION = 40;

interface Fields {
  title: string;
  category: (typeof CATEGORIES)[number];
  amount: string;
  description: string;
  city: string;
}

interface FileEntry {
  name: string;
  size: number;
}

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

function FieldError({ message }: { message: string }) {
  return (
    <p className="mt-1.5 text-xs font-medium text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function BeneficiaryCreateRequest() {
  const navigate = useNavigate();
  const { createRequest } = useBeneficiaryRequests();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fields, setFields] = useState<Fields>({
    title: '',
    category: 'Medical',
    amount: '',
    description: '',
    city: '',
  });
  const [files, setFiles] = useState<FileEntry[]>([]);
  const [fileError, setFileError] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof Fields | 'documents', string>>>({});
  const [status, setStatus] = useState<'idle' | 'loading'>('idle');
  const [savedAs, setSavedAs] = useState<'draft' | 'review' | null>(null);

  const update = (key: keyof Fields, value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((p) => ({ ...p, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: typeof errors = {};
    if (!fields.title.trim()) next.title = 'Please give your request a short title.';
    else if (fields.title.trim().length < 8) next.title = 'The title needs at least 8 characters so reviewers can identify the bill.';
    if (!fields.amount.trim()) next.amount = 'Please enter the amount you need.';
    else if (Number.isNaN(Number(fields.amount)) || Number(fields.amount) <= 0) next.amount = 'The amount must be greater than zero.';
    if (!fields.description.trim()) next.description = 'Please explain why you need assistance.';
    else if (fields.description.trim().length < MIN_DESCRIPTION) next.description = `Please describe your situation in at least ${MIN_DESCRIPTION} characters — reviewers need context.`;
    if (!fields.city.trim()) next.city = 'Please enter your city (general area only).';
    if (files.length === 0) next.documents = 'Please attach at least one supporting document, such as the bill or invoice.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (asDraft: boolean) => {
    if (!asDraft && !validate()) return;
    if (asDraft && !fields.title.trim()) {
      setErrors((p) => ({ ...p, title: 'Please add a title before saving a draft.' }));
      return;
    }
    setStatus('loading');
    window.setTimeout(() => {
      createRequest({
        title: fields.title,
        category: fields.category,
        amount: Math.max(1, Math.round(Number(fields.amount) || 1)),
        story: fields.description.trim() || 'Draft — description to be added.',
        city: fields.city,
        documents: files.map((f) => ({ name: f.name, status: 'received' as const })),
        asDraft,
      });
      setSavedAs(asDraft ? 'draft' : 'review');
      setStatus('idle');
    }, 900);
  };

  const handleFiles = (list: FileList | null) => {
    setFileError('');
    if (!list || list.length === 0) return;
    const incoming: FileEntry[] = [];
    for (const f of Array.from(list)) {
      if (f.size > MAX_FILE_BYTES) {
        setFileError(`“${f.name}” is larger than 5 MB. Please choose a smaller file.`);
        continue;
      }
      incoming.push({ name: f.name, size: f.size });
    }
    setFiles((prev) => [...prev, ...incoming.filter((i) => !prev.some((p) => p.name === i.name))]);
  };

  if (savedAs) {
    const wasDraft = savedAs === 'draft';
    return (
      <BeneficiaryLayout>
        <Card className="mx-auto max-w-lg p-8 text-center animate-scale-in">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
            <CheckCircle2 className="h-7 w-7" />
          </span>
          <h2 className="mt-4 text-xl font-bold text-slate-900">
            {wasDraft ? 'Draft saved (preview)' : 'Request submitted (preview)'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            {wasDraft
              ? 'Your draft is listed under My Requests with a Draft status. Nothing is stored — reloading the app resets this preview.'
              : 'In the finished product your request would now be queued for human review. This prototype does not store anything, and no request is reviewed, verified, or funded here.'}
          </p>
          <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
            <Button onClick={() => navigate('/beneficiary/requests')}>Go to My Requests</Button>
            <Button
              variant="outline"
              onClick={() => {
                setSavedAs(null);
                setFields({ title: '', category: 'Medical', amount: '', description: '', city: '' });
                setFiles([]);
              }}
            >
              Create another
            </Button>
          </div>
        </Card>
      </BeneficiaryLayout>
    );
  }

  return (
    <BeneficiaryLayout title="Create Request">
      <div className="mx-auto max-w-2xl space-y-4">
        <button
          onClick={() => navigate('/beneficiary/requests')}
          className="inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-slate-800"
        >
          <ArrowLeft className="h-4 w-4" /> Back to My Requests
        </button>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">New bill request</CardTitle>
            <p className="mt-1 text-sm text-slate-500">
              Tell the community what you need help with. Every request goes through human review
              before it can be seen by donors.
            </p>
          </CardHeader>
          <CardBody className="space-y-4">
            <div>
              <Input
                label="Request title"
                placeholder="e.g. December electricity bill"
                value={fields.title}
                onChange={(e) => update('title', e.target.value)}
              />
              {errors.title && <FieldError message={errors.title} />}
            </div>

            <div>
              <p className="mb-2 text-sm font-medium text-slate-700">Request category</p>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => update('category', c)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      fields.category === c
                        ? 'bg-primary-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Input
                  label="Amount requested (₹)"
                  type="number"
                  min="1"
                  placeholder="2500"
                  value={fields.amount}
                  onChange={(e) => update('amount', e.target.value)}
                />
                {errors.amount && <FieldError message={errors.amount} />}
              </div>
              <div>
                <Input
                  label="General location (city)"
                  placeholder="e.g. Mumbai"
                  value={fields.city}
                  onChange={(e) => update('city', e.target.value)}
                  hint="City only — never share your full address."
                />
                {errors.city && <FieldError message={errors.city} />}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Why do you need assistance?
              </label>
              <textarea
                rows={5}
                placeholder={`Describe your situation in at least ${MIN_DESCRIPTION} characters — what the bill is for, and why you need help right now...`}
                value={fields.description}
                onChange={(e) => update('description', e.target.value)}
                className={`block w-full resize-none rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 shadow-sm transition-colors focus:outline-none focus:ring-2 ${
                  errors.description
                    ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-300 focus:border-primary-500 focus:ring-primary-500/20'
                }`}
              />
              <p className="mt-1 text-xs text-slate-400">
                {fields.description.trim().length}/{MIN_DESCRIPTION} characters minimum
              </p>
              {errors.description && <FieldError message={errors.description} />}
            </div>

            {/* Document upload */}
            <div
              className={`rounded-xl border-2 border-dashed p-5 text-center transition-colors ${
                errors.documents ? 'border-rose-200 bg-rose-50/40' : 'border-slate-200 bg-slate-50/60'
              }`}
            >
              <UploadCloud className={`mx-auto h-7 w-7 ${errors.documents ? 'text-rose-400' : 'text-slate-400'}`} />
              <p className="mt-2 text-sm font-medium text-slate-700">Supporting documents</p>
              <p className="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-slate-500">
                Attach the bill or invoice that shows the amount. Accepted types: PDF, PNG, JPG —
                up to 5 MB per file. Files are never shared publicly and are only visible to you
                and authorised reviewers.
              </p>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept={ACCEPTED_TYPES}
                className="hidden"
                onChange={(e) => {
                  handleFiles(e.target.files);
                  e.target.value = '';
                }}
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={() => fileInputRef.current?.click()}
              >
                Choose files
              </Button>
              {errors.documents && <FieldError message={errors.documents} />}
              {fileError && <FieldError message={fileError} />}

              {files.length > 0 && (
                <ul className="mt-4 space-y-2 text-left">
                  {files.map((f) => (
                    <li
                      key={f.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <FileText className="h-4 w-4 flex-shrink-0 text-primary-600" />
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-medium text-slate-800">{f.name}</span>
                          <span className="block text-xs text-slate-400">
                            {formatSize(f.size)} · <span className="font-medium text-emerald-600">Ready to attach</span> (demo — no upload)
                          </span>
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setFiles((prev) => prev.filter((p) => p.name !== f.name));
                          if (files.length - 1 === 0) setErrors((p) => ({ ...p, documents: undefined }));
                        }}
                        className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                        aria-label={`Remove ${f.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex flex-col gap-2 border-t border-slate-100 pt-4 sm:flex-row">
              <Button
                size="md"
                fullWidth
                icon={<Send className="h-4 w-4" />}
                disabled={status !== 'idle'}
                onClick={() => submit(false)}
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
                  </>
                ) : (
                  'Submit for Review'
                )}
              </Button>
              <Button
                size="md"
                variant="outline"
                fullWidth
                icon={<Save className="h-4 w-4" />}
                disabled={status !== 'idle'}
                onClick={() => submit(true)}
              >
                Save as Draft
              </Button>
              <Button size="md" variant="ghost" fullWidth icon={<X className="h-4 w-4" />} onClick={() => navigate('/beneficiary/requests')}>
                Cancel
              </Button>
            </div>
            <p className="flex items-start gap-2 text-xs text-slate-400">
              <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
              Prototype only — nothing is uploaded, stored, reviewed, verified, or funded.
              <Badge tone="slate" className="ml-1">Preview</Badge>
            </p>
          </CardBody>
        </Card>
      </div>
    </BeneficiaryLayout>
  );
}
