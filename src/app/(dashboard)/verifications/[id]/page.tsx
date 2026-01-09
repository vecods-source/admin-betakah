'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle,
  XCircle,
  RotateCcw,
  User,
  Phone,
  Mail,
  Calendar,
  FileText,
  ZoomIn,
} from 'lucide-react';
import { PageHeader } from '@/components/layout';
import { Button, Card, CardHeader, CardTitle, CardContent, Badge } from '@/components/ui';
import { StatusBadge } from '@/components/data-display';
import { cn } from '@/lib/utils';

interface PageProps {
  params: { id: string };
}

export default function VerificationDetailPage({ params }: PageProps) {
  const router = useRouter();
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [isResubmitModalOpen, setIsResubmitModalOpen] = useState(false);
  const [isImageZoomed, setIsImageZoomed] = useState(false);

  // Mock data - in real app, fetch from API
  const verification = {
    id: params.id,
    name: 'محمد أحمد الشمري',
    email: 'mohammed@example.com',
    phone: '+974 5555 1234',
    gender: 'ذكر',
    dateOfBirth: '15 مارس 1990',
    status: 'pending',
    submittedAt: '15 يناير 2024، 10:30 ص',
    idPhotoUrl: '/placeholder-id.jpg',
    selfieUrl: '/placeholder-selfie.jpg',
    notes: '',
  };

  const handleApprove = () => {
    // TODO: API call
    alert('تم قبول الطلب');
    router.push('/verifications');
  };

  return (
    <div>
      <PageHeader
        title="تفاصيل طلب التحقق"
        description={`طلب #${verification.id}`}
        actions={
          <Link href="/verifications">
            <Button variant="outline">
              <ArrowRight className="h-4 w-4 rtl-flip" />
              رجوع
            </Button>
          </Link>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* User Info */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>معلومات المستخدم</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-200 text-2xl font-bold text-neutral-600">
                  {verification.name.charAt(0)}
                </div>
                <div>
                  <p className="text-lg font-semibold text-neutral-900">
                    {verification.name}
                  </p>
                  <StatusBadge status={verification.status as any} />
                </div>
              </div>

              <div className="space-y-3 border-t border-neutral-200 pt-4">
                <InfoRow icon={Mail} label="البريد الإلكتروني">
                  <span className="ltr">{verification.email}</span>
                </InfoRow>
                <InfoRow icon={Phone} label="رقم الهاتف">
                  <span className="ltr">{verification.phone}</span>
                </InfoRow>
                <InfoRow icon={User} label="الجنس">
                  {verification.gender}
                </InfoRow>
                <InfoRow icon={Calendar} label="تاريخ الميلاد">
                  {verification.dateOfBirth}
                </InfoRow>
                <InfoRow icon={FileText} label="تاريخ الطلب">
                  {verification.submittedAt}
                </InfoRow>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          {verification.status === 'pending' && (
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>إجراءات</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant="success"
                  className="w-full"
                  onClick={handleApprove}
                >
                  <CheckCircle className="h-4 w-4" />
                  قبول الطلب
                </Button>
                <Button
                  variant="danger"
                  className="w-full"
                  onClick={() => setIsRejectModalOpen(true)}
                >
                  <XCircle className="h-4 w-4" />
                  رفض الطلب
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setIsResubmitModalOpen(true)}
                >
                  <RotateCcw className="h-4 w-4" />
                  طلب إعادة الإرسال
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* ID Photo Section */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>صورة الهوية</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                {/* ID Photo */}
                <div>
                  <p className="mb-2 text-sm font-medium text-neutral-500">
                    صورة البطاقة الشخصية
                  </p>
                  <div
                    className="group relative cursor-pointer overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100"
                    onClick={() => setIsImageZoomed(true)}
                  >
                    <div className="flex aspect-[4/3] items-center justify-center">
                      <div className="text-center text-neutral-400">
                        <FileText className="mx-auto h-12 w-12" />
                        <p className="mt-2 text-sm">صورة الهوية</p>
                      </div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-8 w-8 text-white" />
                    </div>
                  </div>
                </div>

                {/* Selfie */}
                <div>
                  <p className="mb-2 text-sm font-medium text-neutral-500">
                    صورة المستخدم
                  </p>
                  <div
                    className="group relative cursor-pointer overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100"
                    onClick={() => setIsImageZoomed(true)}
                  >
                    <div className="flex aspect-[4/3] items-center justify-center">
                      <div className="text-center text-neutral-400">
                        <User className="mx-auto h-12 w-12" />
                        <p className="mt-2 text-sm">صورة شخصية</p>
                      </div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-8 w-8 text-white" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Verification Guidelines */}
              <div className="mt-6 rounded-lg bg-neutral-50 p-4">
                <p className="mb-2 font-medium text-neutral-900">
                  إرشادات التحقق:
                </p>
                <ul className="space-y-1 text-sm text-neutral-600">
                  <li>• تأكد من وضوح صورة الهوية وقراءة جميع البيانات</li>
                  <li>• تحقق من تطابق الاسم مع البيانات المدخلة</li>
                  <li>• تأكد من أن صورة المستخدم تطابق صورة الهوية</li>
                  <li>• تحقق من صلاحية الهوية (غير منتهية)</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Activity Log */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>سجل النشاط</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <ActivityItem
                  title="تم إرسال طلب التحقق"
                  time="15 يناير 2024، 10:30 ص"
                  icon={FileText}
                />
                <ActivityItem
                  title="المستخدم سجل في التطبيق"
                  time="15 يناير 2024، 10:25 ص"
                  icon={User}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Reject Modal */}
      {isRejectModalOpen && (
        <Modal onClose={() => setIsRejectModalOpen(false)}>
          <h2 className="mb-4 text-lg font-semibold">رفض طلب التحقق</h2>
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-neutral-700">
                سبب الرفض
              </label>
              <select className="h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20">
                <option value="">اختر السبب</option>
                <option value="unclear_photo">صورة غير واضحة</option>
                <option value="mismatch">عدم تطابق البيانات</option>
                <option value="expired_id">هوية منتهية الصلاحية</option>
                <option value="invalid_document">مستند غير صالح</option>
                <option value="other">سبب آخر</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-neutral-700">
                ملاحظات إضافية
              </label>
              <textarea
                rows={3}
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                placeholder="أضف ملاحظات..."
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => setIsRejectModalOpen(false)}
              >
                إلغاء
              </Button>
              <Button variant="danger" className="flex-1">
                تأكيد الرفض
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Resubmit Modal */}
      {isResubmitModalOpen && (
        <Modal onClose={() => setIsResubmitModalOpen(false)}>
          <h2 className="mb-4 text-lg font-semibold">طلب إعادة الإرسال</h2>
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-neutral-700">
                السبب
              </label>
              <select className="h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20">
                <option value="">اختر السبب</option>
                <option value="unclear_photo">صورة غير واضحة</option>
                <option value="partial_photo">صورة غير كاملة</option>
                <option value="wrong_document">مستند خاطئ</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-neutral-700">
                رسالة للمستخدم
              </label>
              <textarea
                rows={3}
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                placeholder="اكتب رسالة توضيحية للمستخدم..."
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => setIsResubmitModalOpen(false)}
              >
                إلغاء
              </Button>
              <Button variant="primary" className="flex-1">
                إرسال الطلب
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

// Helper Components
function InfoRow({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ElementType;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="mt-0.5 h-4 w-4 text-neutral-400" />
      <div>
        <p className="text-xs text-neutral-500">{label}</p>
        <p className="text-sm text-neutral-900">{children}</p>
      </div>
    </div>
  );
}

function ActivityItem({
  title,
  time,
  icon: Icon,
}: {
  title: string;
  time: string;
  icon: React.ElementType;
}) {
  return (
    <div className="flex gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-100">
        <Icon className="h-4 w-4 text-neutral-500" />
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
