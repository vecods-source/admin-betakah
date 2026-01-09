'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, AlertTriangle, CheckCircle, Clock, Eye, Flag } from 'lucide-react';
import { PageHeader } from '@/components/layout';
import { Button, Card, Badge } from '@/components/ui';
import { cn } from '@/lib/utils';

type FilterStatus = 'all' | 'pending' | 'reviewed' | 'resolved' | 'dismissed';

const filterOptions: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: 'الكل' },
  { value: 'pending', label: 'بانتظار' },
  { value: 'reviewed', label: 'قيد المراجعة' },
  { value: 'resolved', label: 'تم الحل' },
  { value: 'dismissed', label: 'مرفوض' },
];

const statusConfig: Record<string, { label: string; variant: 'default' | 'primary' | 'success' | 'warning' | 'danger' }> = {
  pending: { label: 'بانتظار', variant: 'warning' },
  reviewed: { label: 'قيد المراجعة', variant: 'primary' },
  resolved: { label: 'تم الحل', variant: 'success' },
  dismissed: { label: 'مرفوض', variant: 'default' },
};

const typeConfig: Record<string, { label: string; color: string }> = {
  spam: { label: 'محتوى مزعج', color: 'bg-yellow-100 text-yellow-800' },
  inappropriate: { label: 'محتوى غير لائق', color: 'bg-red-100 text-red-800' },
  harassment: { label: 'تحرش', color: 'bg-purple-100 text-purple-800' },
  fake: { label: 'حساب وهمي', color: 'bg-blue-100 text-blue-800' },
  other: { label: 'أخرى', color: 'bg-gray-100 text-gray-800' },
};

export default function ReportsPage() {
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredReports = mockReports.filter((r) => {
    if (filter !== 'all' && r.status !== filter) return false;
    if (searchQuery && !r.reportedUser.includes(searchQuery) && !r.reporter.includes(searchQuery)) {
      return false;
    }
    return true;
  });

  return (
    <div>
      <PageHeader
        title="البلاغات"
        description="مراجعة وإدارة بلاغات المستخدمين"
      />

      {/* Stats */}
      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-warning-50 p-2">
              <Clock className="h-5 w-5 text-warning-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-neutral-900">8</p>
              <p className="text-sm text-neutral-500">بانتظار المراجعة</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary-50 p-2">
              <AlertTriangle className="h-5 w-5 text-primary-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-neutral-900">3</p>
              <p className="text-sm text-neutral-500">قيد المراجعة</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-success-50 p-2">
              <CheckCircle className="h-5 w-5 text-success-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-neutral-900">156</p>
              <p className="text-sm text-neutral-500">تم الحل</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-neutral-100 p-2">
              <Flag className="h-5 w-5 text-neutral-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-neutral-900">45</p>
              <p className="text-sm text-neutral-500">مرفوض</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6 p-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:w-80">
            <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="بحث بالاسم..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 w-full rounded-lg border border-neutral-200 bg-white pr-10 pl-4 text-sm placeholder:text-neutral-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {filterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setFilter(option.value)}
                className={cn(
                  'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                  filter === option.value
                    ? 'bg-primary-600 text-white'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Reports List */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50">
                <th className="px-4 py-3 text-right text-sm font-medium text-neutral-500">
                  المُبلَّغ عنه
                </th>
                <th className="px-4 py-3 text-right text-sm font-medium text-neutral-500">
                  المُبلِّغ
                </th>
                <th className="px-4 py-3 text-right text-sm font-medium text-neutral-500">
                  نوع البلاغ
                </th>
                <th className="px-4 py-3 text-right text-sm font-medium text-neutral-500">
                  التاريخ
                </th>
                <th className="px-4 py-3 text-right text-sm font-medium text-neutral-500">
                  الحالة
                </th>
                <th className="px-4 py-3 text-right text-sm font-medium text-neutral-500">
                  إجراءات
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((report) => (
                <tr
                  key={report.id}
                  className="border-b border-neutral-100 hover:bg-neutral-50"
                >
                  <td className="px-4 py-3">
                    <p className="font-medium text-neutral-900">{report.reportedUser}</p>
                    <p className="text-sm text-neutral-500">{report.reportedType}</p>
                  </td>
                  <td className="px-4 py-3 text-neutral-600">
                    {report.reporter}
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn('rounded-full px-2 py-1 text-xs font-medium', typeConfig[report.type].color)}>
                      {typeConfig[report.type].label}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-neutral-600">
                    {report.date}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={statusConfig[report.status].variant}>
                      {statusConfig[report.status].label}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/reports/${report.id}`}>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                        عرض
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredReports.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-neutral-500">لا توجد نتائج</p>
          </div>
        )}
      </Card>
    </div>
  );
}

const mockReports = [
  {
    id: '1',
    reportedUser: 'خالد سعيد',
    reportedType: 'مستخدم',
    reporter: 'محمد أحمد',
    type: 'harassment',
    date: 'منذ ساعة',
    status: 'pending',
  },
  {
    id: '2',
    reportedUser: 'حفل خاص',
    reportedType: 'فعالية',
    reporter: 'سارة علي',
    type: 'inappropriate',
    date: 'منذ 3 ساعات',
    status: 'pending',
  },
  {
    id: '3',
    reportedUser: 'مستخدم جديد',
    reportedType: 'مستخدم',
    reporter: 'فاطمة محمود',
    type: 'fake',
    date: 'منذ يوم',
    status: 'reviewed',
  },
  {
    id: '4',
    reportedUser: 'تعليق مسيء',
    reportedType: 'محتوى',
    reporter: 'عبدالله خالد',
    type: 'spam',
    date: 'منذ يومين',
    status: 'resolved',
  },
  {
    id: '5',
    reportedUser: 'صورة غير لائقة',
    reportedType: 'وسائط',
    reporter: 'نورة فهد',
    type: 'inappropriate',
    date: 'منذ 3 أيام',
    status: 'dismissed',
  },
];
