'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  Users,
  Eye,
  Ban,
  Trash2,
  CheckCircle,
  XCircle,
  HelpCircle,
  Image,
} from 'lucide-react';
import { PageHeader } from '@/components/layout';
import { Button, Card, CardHeader, CardTitle, CardContent, Avatar, Badge } from '@/components/ui';

interface PageProps {
  params: { id: string };
}

export default function EventDetailPage({ params }: PageProps) {
  const [activeTab, setActiveTab] = useState<'guests' | 'media' | 'activity'>('guests');

  const event = {
    id: params.id,
    title: 'حفل تخرج 2024',
    type: 'حفل تخرج',
    description: 'حفل تخرج دفعة 2024 من جامعة قطر - كلية الهندسة',
    host: {
      name: 'محمد أحمد الشمري',
      phone: '+974 5555 1234',
    },
    date: '25 يناير 2024',
    time: '7:00 مساءً',
    location: 'فندق الريتز كارلتون، الدوحة',
    status: 'upcoming',
    genderSection: 'رجال فقط',
    guestsStats: {
      total: 150,
      accepted: 120,
      pending: 20,
      rejected: 10,
    },
    createdAt: '10 يناير 2024',
  };

  return (
    <div>
      <PageHeader
        title="تفاصيل الفعالية"
        actions={
          <Link href="/events">
            <Button variant="outline">
              <ArrowRight className="h-4 w-4 rtl-flip" />
              رجوع
            </Button>
          </Link>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Event Info */}
        <div className="lg:col-span-1">
          <Card>
            <div className="h-40 bg-gradient-to-br from-primary-500 to-primary-700" />
            <CardContent className="pt-4">
              <Badge variant="primary" className="mb-2">{event.type}</Badge>
              <h2 className="text-xl font-bold text-neutral-900">{event.title}</h2>
              <p className="mt-2 text-sm text-neutral-600">{event.description}</p>

              <div className="mt-6 space-y-3 border-t border-neutral-200 pt-6">
                <InfoRow icon={Users} label="المستضيف">
                  {event.host.name}
                </InfoRow>
                <InfoRow icon={Calendar} label="التاريخ">
                  {event.date}
                </InfoRow>
                <InfoRow icon={Clock} label="الوقت">
                  {event.time}
                </InfoRow>
                <InfoRow icon={MapPin} label="الموقع">
                  {event.location}
                </InfoRow>
                <InfoRow icon={Users} label="القسم">
                  {event.genderSection}
                </InfoRow>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>إجراءات</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Eye className="h-4 w-4" />
                عرض صفحة الفعالية
              </Button>
              <Button variant="outline" className="w-full justify-start text-warning-600 hover:bg-warning-50">
                <Ban className="h-4 w-4" />
                إيقاف الفعالية
              </Button>
              <Button variant="outline" className="w-full justify-start text-danger-600 hover:bg-danger-50">
                <Trash2 className="h-4 w-4" />
                حذف الفعالية
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Stats & Tabs */}
        <div className="lg:col-span-2">
          {/* Guest Stats */}
          <div className="grid gap-4 sm:grid-cols-4">
            <Card className="p-4 text-center">
              <p className="text-3xl font-bold text-neutral-900">{event.guestsStats.total}</p>
              <p className="text-sm text-neutral-500">إجمالي الدعوات</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-3xl font-bold text-success-600">{event.guestsStats.accepted}</p>
              <p className="text-sm text-neutral-500">مقبول</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-3xl font-bold text-warning-600">{event.guestsStats.pending}</p>
              <p className="text-sm text-neutral-500">بانتظار</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-3xl font-bold text-danger-600">{event.guestsStats.rejected}</p>
              <p className="text-sm text-neutral-500">مرفوض</p>
            </Card>
          </div>

          {/* Tabs */}
          <Card className="mt-6">
            <div className="border-b border-neutral-200">
              <div className="flex gap-4 px-6">
                <TabButton
                  active={activeTab === 'guests'}
                  onClick={() => setActiveTab('guests')}
                >
                  الضيوف
                </TabButton>
                <TabButton
                  active={activeTab === 'media'}
                  onClick={() => setActiveTab('media')}
                >
                  الوسائط
                </TabButton>
                <TabButton
                  active={activeTab === 'activity'}
                  onClick={() => setActiveTab('activity')}
                >
                  السجل
                </TabButton>
              </div>
            </div>

            <CardContent className="pt-6">
              {activeTab === 'guests' && (
                <div className="space-y-3">
                  {eventGuests.map((guest) => (
                    <div
                      key={guest.id}
                      className="flex items-center justify-between rounded-lg border border-neutral-200 p-3"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar fallback={guest.name} size="sm" />
                        <div>
                          <p className="font-medium text-neutral-900">{guest.name}</p>
                          <p className="text-sm text-neutral-500 ltr">{guest.phone}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {guest.status === 'accepted' && (
                          <Badge variant="success">
                            <CheckCircle className="mr-1 h-3 w-3" />
                            مقبول
                          </Badge>
                        )}
                        {guest.status === 'pending' && (
                          <Badge variant="warning">
                            <HelpCircle className="mr-1 h-3 w-3" />
                            بانتظار
                          </Badge>
                        )}
                        {guest.status === 'rejected' && (
                          <Badge variant="danger">
                            <XCircle className="mr-1 h-3 w-3" />
                            مرفوض
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'media' && (
                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                      key={i}
                      className="flex aspect-square items-center justify-center rounded-lg bg-neutral-100"
                    >
                      <Image className="h-8 w-8 text-neutral-400" />
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'activity' && (
                <div className="space-y-4">
                  {eventActivity.map((activity, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-100">
                        <activity.icon className="h-4 w-4 text-neutral-500" />
                      </div>
                      <div>
                        <p className="text-sm text-neutral-900">{activity.message}</p>
                        <p className="text-xs text-neutral-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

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

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`border-b-2 py-4 text-sm font-medium transition-colors ${
        active
          ? 'border-primary-600 text-primary-600'
          : 'border-transparent text-neutral-500 hover:text-neutral-700'
      }`}
    >
      {children}
    </button>
  );
}

const eventGuests = [
  { id: '1', name: 'سارة علي', phone: '+974 5555 2345', status: 'accepted' },
  { id: '2', name: 'عبدالله خالد', phone: '+974 5555 3456', status: 'accepted' },
  { id: '3', name: 'فاطمة محمود', phone: '+974 5555 4567', status: 'pending' },
  { id: '4', name: 'خالد سعيد', phone: '+974 5555 5678', status: 'rejected' },
  { id: '5', name: 'نورة فهد', phone: '+974 5555 6789', status: 'accepted' },
];

const eventActivity = [
  { icon: Users, message: 'نورة فهد قبلت الدعوة', time: 'منذ ساعة' },
  { icon: XCircle, message: 'خالد سعيد رفض الدعوة', time: 'منذ ساعتين' },
  { icon: Users, message: 'تم إرسال 150 دعوة', time: 'منذ يوم' },
  { icon: Calendar, message: 'تم إنشاء الفعالية', time: '10 يناير 2024' },
];
