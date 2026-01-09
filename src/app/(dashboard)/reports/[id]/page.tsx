'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  User,
  Calendar,
  Flag,
  CheckCircle,
  XCircle,
  Ban,
  Trash2,
  MessageSquare,
} from 'lucide-react';
import { PageHeader } from '@/components/layout';
import { Button, Card, CardHeader, CardTitle, CardContent, Avatar, Badge } from '@/components/ui';

interface PageProps {
  params: { id: string };
}

export default function ReportDetailPage({ params }: PageProps) {
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  const report = {
    id: params.id,
    reportedUser: {
      name: 'خالد سعيد المري',
      phone: '+974 5555 5678',
      status: 'active',
    },
    reporter: {
      name: 'محمد أحمد الشمري',
      phone: '+974 5555 1234',
    },
    type: 'تحرش',
    reason: 'إرسال رسائل مزعجة ومتكررة',
    description: 'قام المستخدم بإرسال رسائل متكررة ومزعجة عبر الفعاليات المشتركة. تم حظره من قبل المبلغ ولكنه استمر في المحاولة عبر فعاليات أخرى.',
    status: 'pending',
    date: '15 يناير 2024، 10:30 ص',
    evidence: [
      'صورة للمحادثة',
      'سجل الرسائل',
    ],
  };

  const handleAction = (action: string) => {
    setSelectedAction(action);
    setIsActionModalOpen(true);
  };

  return (
    <div>
      <PageHeader
        title="تفاصيل البلاغ"
        description={`بلاغ #${report.id}`}
        actions={
          <Link href="/reports">
            <Button variant="outline">
              <ArrowRight className="h-4 w-4 rtl-flip" />
              رجوع
            </Button>
          </Link>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Report Details */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>تفاصيل البلاغ</CardTitle>
                <Badge variant="warning">بانتظار المراجعة</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Report Type */}
              <div className="rounded-lg bg-danger-50 p-4">
                <div className="flex items-center gap-2">
                  <Flag className="h-5 w-5 text-danger-600" />
                  <span className="font-medium text-danger-600">نوع البلاغ: {report.type}</span>
                </div>
                <p className="mt-2 text-sm text-danger-700">{report.reason}</p>
              </div>

              {/* Description */}
              <div>
                <h4 className="mb-2 font-medium text-neutral-900">وصف المشكلة</h4>
                <p className="text-neutral-600">{report.description}</p>
              </div>

              {/* Evidence */}
              <div>
                <h4 className="mb-2 font-medium text-neutral-900">الأدلة المرفقة</h4>
                <div className="space-y-2">
                  {report.evidence.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 rounded-lg border border-neutral-200 p-3"
                    >
                      <MessageSquare className="h-4 w-4 text-neutral-400" />
                      <span className="text-sm text-neutral-600">{item}</span>
                      <Button variant="ghost" size="sm" className="mr-auto">
                        عرض
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div>
                <h4 className="mb-4 font-medium text-neutral-900">سجل البلاغ</h4>
                <div className="space-y-4">
                  <TimelineItem
                    icon={Flag}
                    title="تم إرسال البلاغ"
                    time={report.date}
                    iconColor="bg-warning-50 text-warning-600"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Reported User */}
          <Card>
            <CardHeader>
              <CardTitle>المُبلَّغ عنه</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <Avatar fallback={report.reportedUser.name} size="lg" />
                <div>
                  <p className="font-medium text-neutral-900">{report.reportedUser.name}</p>
                  <p className="text-sm text-neutral-500 ltr">{report.reportedUser.phone}</p>
                </div>
              </div>
              <div className="mt-4">
                <Link href="/users/1">
                  <Button variant="outline" size="sm" className="w-full">
                    <User className="h-4 w-4" />
                    عرض الملف الشخصي
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Reporter */}
          <Card>
            <CardHeader>
              <CardTitle>المُبلِّغ</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <Avatar fallback={report.reporter.name} size="lg" />
                <div>
                  <p className="font-medium text-neutral-900">{report.reporter.name}</p>
                  <p className="text-sm text-neutral-500 ltr">{report.reporter.phone}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <Card>
            <CardHeader>
              <CardTitle>إجراءات</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                variant="success"
                className="w-full"
                onClick={() => handleAction('resolve')}
              >
                <CheckCircle className="h-4 w-4" />
                تم الحل - تحذير المستخدم
              </Button>
              <Button
                variant="danger"
                className="w-full"
                onClick={() => handleAction('ban')}
              >
                <Ban className="h-4 w-4" />
                حظر المستخدم
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => handleAction('dismiss')}
              >
                <XCircle className="h-4 w-4" />
                رفض البلاغ
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Action Modal */}
      {isActionModalOpen && (
        <Modal onClose={() => setIsActionModalOpen(false)}>
          <h2 className="mb-4 text-lg font-semibold">
            {selectedAction === 'resolve' && 'تأكيد الحل'}
            {selectedAction === 'ban' && 'حظر المستخدم'}
            {selectedAction === 'dismiss' && 'رفض البلاغ'}
          </h2>
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-neutral-700">
                ملاحظات
              </label>
              <textarea
                rows={3}
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                placeholder="أضف ملاحظات حول القرار..."
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => setIsActionModalOpen(false)}
              >
                إلغاء
              </Button>
              <Button
                variant={selectedAction === 'ban' ? 'danger' : 'primary'}
                className="flex-1"
              >
                تأكيد
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function TimelineItem({
  icon: Icon,
  title,
  time,
  iconColor,
}: {
  icon: React.ElementType;
  title: string;
  time: string;
  iconColor: string;
}) {
  return (
    <div className="flex gap-3">
      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${iconColor}`}>
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <p className="text-sm text-neutral-900">{title}</p>
        <p className="text-xs text-neutral-500">{time}</p>
      </div>
    </div>
  );
}

function Modal({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        {children}
      </div>
    </div>
  );
}
