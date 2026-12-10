import { BarChart3, Info } from 'lucide-react';
import { AdminLayout } from './AdminLayout';
import { Card, CardBody, CardHeader, CardTitle } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';

export function AdminReports() {
  return (
    <AdminLayout title="Reports">
      <EmptyState
        icon={<BarChart3 className="h-7 w-7" />}
        title="Reports are coming later"
        description="In the finished product, this area would summarise request volumes, review times, and community activity. No reporting data exists in this prototype."
      />
      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Why it's empty</CardTitle>
        </CardHeader>
        <CardBody>
          <p className="flex items-start gap-2 text-sm leading-relaxed text-slate-500">
            <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-400" />
            This prototype deliberately avoids inventing platform statistics. Reports will be built
            once real, consented data exists behind proper admin permissions.
          </p>
        </CardBody>
      </Card>
    </AdminLayout>
  );
}
