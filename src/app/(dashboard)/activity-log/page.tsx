'use client';

import { useState } from 'react';
import { Search, Filter, Download, Clock, User, Shield, FileText, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { PageHeader } from '@/components/layout';
import { Button, Card, Badge, Avatar } from '@/components/ui';
import { cn } from '@/lib/utils';

type FilterType = 'all' | 'verification' | 'user' | 'report' | 'admin' | 'system';

const filterOptions: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'الكل' },
  { value: 'verification', label: 'التحقق' },
  { value: 'user', label: 'المستخدمين' },
  { value: 'report', label: 'البلاغات' },
  { value: 'admin', label: 'المشرفين' },
  { value: 'system', label: 'النظام' },
];

const actionTypeConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  verification_approved: { label: 'قبول تحقق', color: 'bg-success-50 text-success-700', icon: CheckCircle },
  verification_rejected: { label: 'رفض تحقق', color: 'bg-danger-50 text-danger-700', icon: XCircle },
  user_suspended: { label: 'تعليق مستخدم', color: 'bg-warning-50 text-warning-700', icon: User },
  user_banned: { label: 'حظر مستخدم', color: 'bg-danger-50 text-danger-700', icon: User },
  report_resolved: { label: 'حل بلاغ', color: 'bg-success-50 text-success-700', icon: AlertTriangle },
  admin_login: { label: 'تسجيل دخول', color: 'bg-primary-50 text-primary-700', icon: Shield },
  settings_updated: { label: 'تحديث إعدادات', color: 'bg-neutral-100 text-neutral-700', icon: FileText },
};

export default function ActivityLogPage() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLogs = mockActivityLogs.filter((log) => {
    if (filter !== 'all' && log.category !== filter) return false;
    if (searchQuery && !log.admin.includes(searchQuery) && !log.description.includes(searchQuery)) {
      return false;
    }
    return true;
  });

  return (
    <div>
      <PageHeader
        title="سجل النشاط"
        description="عرض جميع الأنشطة والإجراءات في النظام"
        actions={
          <Button variant="outline">
            <Download className="h-4 w-4" />
            تصدير
          </Button>
        }
      />

      {/* Filters */}
      <Card className="mb-6 p-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:w-80">
            <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="بحث في السجل..."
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

      {/* Activity Log */}
      <Card>
        <div className="divide-y divide-neutral-200">
          {filteredLogs.map((log) => {
            const config = actionTypeConfig[log.actionType];
            const Icon = config?.icon || FileText;
            return (
              <div key={log.id} className="flex items-start gap-4 p-4">
                <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-full', config?.color || 'bg-neutral-100')}>
                  <Icon className="h-5 w-5" />
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-neutral-900">{log.description}</p>
                      <div className="mt-1 flex items-center gap-2 text-sm text-neutral-500">
                        <span>{log.admin}</span>
                        <span>•</span>
                        <span>{log.time}</span>
                      </div>
                    </div>
                    <Badge variant="default" className={config?.color}>
                      {config?.label || log.actionType}
                    </Badge>
                  </div>

                  {log.details && (
                    <div className="mt-2 rounded-lg bg-neutral-50 p-3 text-sm text-neutral-600">
                      {log.details}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {filteredLogs.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-neutral-500">لا توجد نتائج</p>
          </div>
        )}

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-neutral-200 p-4">
          <p className="text-sm text-neutral-500">عرض 1-10 من 156 نتيجة</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>
              السابق
            </Button>
            <Button variant="outline" size="sm">
              التالي
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

const mockActivityLogs = [
  {
    id: '1',
    admin: 'أحمد محمد',
    actionType: 'verification_approved',
    description: 'قبول طلب تحقق للمستخدم محمد أحمد الشمري',
    category: 'verification',
    time: 'منذ 5 دقائق',
    details: null,
  },
  {
    id: '2',
    admin: 'سارة علي',
    actionType: 'verification_rejected',
    description: 'رفض طلب تحقق للمستخدم خالد سعيد',
    category: 'verification',
    time: 'منذ 15 دقيقة',
    details: 'السبب: صورة الهوية غير واضحة',
  },
  {
    id: '3',
    admin: 'أحمد محمد',
    actionType: 'user_suspended',
    description: 'تعليق حساب المستخدم عبدالله خالد',
    category: 'user',
    time: 'منذ ساعة',
    details: 'السبب: مخالفة شروط الاستخدام',
  },
  {
    id: '4',
    admin: 'محمد خالد',
    actionType: 'report_resolved',
    description: 'معالجة البلاغ #123 - تم تحذير المستخدم',
    category: 'report',
    time: 'منذ ساعتين',
    details: null,
  },
  {
    id: '5',
    admin: 'أحمد محمد',
    actionType: 'admin_login',
    description: 'تسجيل دخول من جهاز جديد',
    category: 'admin',
    time: 'منذ 3 ساعات',
    details: 'IP: 192.168.1.100 - الموقع: الدوحة، قطر',
  },
  {
    id: '6',
    admin: 'سارة علي',
    actionType: 'settings_updated',
    description: 'تحديث إعدادات الإشعارات',
    category: 'system',
    time: 'منذ يوم',
    details: null,
  },
  {
    id: '7',
    admin: 'أحمد محمد',
    actionType: 'user_banned',
    description: 'حظر حساب المستخدم فلان الفلاني',
    category: 'user',
    time: 'منذ يومين',
    details: 'السبب: محتوى مسيء متكرر',
  },
];
