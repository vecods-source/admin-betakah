'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { type ColumnDef } from '@tanstack/react-table';
import { Search } from 'lucide-react';
import { Card, DataTable } from '@/components/ui';
import { StatusBadge } from '@/components/data-display';
import { cn } from '@/lib/utils';

type Verification = {
  id: string;
  name: string;
  phone: string;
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
    accessorKey: 'phone',
    header: 'الهاتف',
    cell: ({ row }) => <span className="ltr text-neutral-500">{row.original.phone}</span>,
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

const filters = ['all', 'pending', 'approved', 'rejected'] as const;
const filterLabels = { all: 'الكل', pending: 'بانتظار', approved: 'مقبول', rejected: 'مرفوض' };

const data: Verification[] = [
  { id: '1', name: 'محمد أحمد', phone: '+974 5555 1234', date: 'منذ 5 دقائق', status: 'pending' },
  { id: '2', name: 'سارة علي', phone: '+974 5555 2345', date: 'منذ 15 دقيقة', status: 'pending' },
  { id: '3', name: 'عبدالله خالد', phone: '+974 5555 3456', date: 'منذ 30 دقيقة', status: 'approved' },
  { id: '4', name: 'فاطمة محمود', phone: '+974 5555 4567', date: 'منذ ساعة', status: 'rejected' },
  { id: '5', name: 'خالد سعيد', phone: '+974 5555 5678', date: 'منذ ساعتين', status: 'pending' },
  { id: '6', name: 'نورة فهد', phone: '+974 5555 6789', date: 'منذ 3 ساعات', status: 'approved' },
];

export default function VerificationsPage() {
  const router = useRouter();
  const [filter, setFilter] = useState<typeof filters[number]>('all');
  const [search, setSearch] = useState('');

  const filtered = data.filter((v) => {
    if (filter !== 'all' && v.status !== filter) return false;
    if (search && !v.name.includes(search) && !v.phone.includes(search)) return false;
    return true;
  });

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-neutral-900">طلبات التحقق</h1>
        <div className="relative w-64">
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="بحث..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 w-full rounded-lg border border-neutral-200 bg-white pr-9 pl-3 text-sm focus:border-primary-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex gap-1 rounded-lg bg-neutral-100 p-1">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              'flex-1 rounded-md py-1.5 text-sm font-medium transition-colors',
              filter === f ? 'bg-white shadow-sm' : 'text-neutral-600 hover:text-neutral-900'
            )}
          >
            {filterLabels[f]}
          </button>
        ))}
      </div>

      <Card className="min-h-0 flex-1">
        <DataTable
          columns={columns}
          data={filtered}
          onRowClick={(row) => router.push(`/verifications/${row.id}`)}
        />
      </Card>
    </div>
  );
}
