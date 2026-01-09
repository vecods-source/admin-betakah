'use client';

import { useRouter } from 'next/navigation';
import { type ColumnDef } from '@tanstack/react-table';
import { Users, CheckCircle, Calendar, AlertTriangle } from 'lucide-react';
import { Card, DataTable } from '@/components/ui';
import { StatusBadge } from '@/components/data-display';

type Verification = {
  id: string;
  name: string;
  date: string;
  status: string;
};

const columns: ColumnDef<Verification>[] = [
  {
    accessorKey: 'name',
    header: 'الاسم',
    cell: ({ row }) => (
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-50 text-sm font-semibold text-primary-700">
          {row.original.name.charAt(0)}
        </div>
        <span className="font-medium text-neutral-900">{row.original.name}</span>
      </div>
    ),
  },
  {
    accessorKey: 'date',
    header: 'الوقت',
    cell: ({ row }) => <span className="text-neutral-500">{row.original.date}</span>,
  },
  {
    accessorKey: 'status',
    header: 'الحالة',
    cell: ({ row }) => <StatusBadge status={row.original.status as any} />,
  },
];

const stats = [
  { label: 'طلبات التحقق', value: '45', icon: CheckCircle },
  { label: 'المستخدمين', value: '1,234', icon: Users },
  { label: 'الفعاليات', value: '89', icon: Calendar },
  { label: 'البلاغات', value: '8', icon: AlertTriangle },
];

const recentVerifications: Verification[] = [
  { id: '1', name: 'محمد أحمد', date: 'منذ 5 دقائق', status: 'pending' },
  { id: '2', name: 'سارة علي', date: 'منذ 15 دقيقة', status: 'pending' },
  { id: '3', name: 'عبدالله خالد', date: 'منذ 30 دقيقة', status: 'approved' },
  { id: '4', name: 'فاطمة محمود', date: 'منذ ساعة', status: 'rejected' },
  { id: '5', name: 'أحمد سعيد', date: 'منذ ساعتين', status: 'approved' },
];

export default function DashboardPage() {
  const router = useRouter();

  return (
    <div className="flex h-full flex-col gap-6">
      <h1 className="text-2xl font-bold text-neutral-900">لوحة التحكم</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="flex items-center gap-3 p-4">
            <div className="rounded-lg bg-primary-50 p-2">
              <stat.icon className="h-5 w-5 text-primary-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-neutral-900">{stat.value}</p>
              <p className="text-sm text-neutral-500">{stat.label}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Verifications */}
      <Card className="flex min-h-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-3">
          <span className="font-semibold text-neutral-900">آخر طلبات التحقق</span>
          <a href="/verifications" className="text-sm text-primary-600 hover:underline">عرض الكل</a>
        </div>
        <DataTable
          columns={columns}
          data={recentVerifications}
          onRowClick={(row) => router.push(`/verifications/${row.id}`)}
        />
      </Card>
    </div>
  );
}
