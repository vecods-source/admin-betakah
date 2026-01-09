'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  User,
  Phone,
  Mail,
  Calendar,
  MapPin,
  Shield,
  UserX,
  Ban,
  Trash2,
  Clock,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import { PageHeader } from '@/components/layout';
import { Button, Card, CardHeader, CardTitle, CardContent, Avatar, Badge } from '@/components/ui';
import { StatusBadge } from '@/components/data-display';

interface PageProps {
  params: { id: string };
}

export default function UserDetailPage({ params }: PageProps) {
  const [activeTab, setActiveTab] = useState<'events' | 'activity'>('events');

  const user = {
    id: params.id,
    name: 'محمد أحمد الشمري',
    email: 'mohammed@example.com',
    phone: '+974 5555 1234',
    gender: 'ذكر',
    dateOfBirth: '15 مارس 1990',
    location: 'الدوحة، قطر',
    status: 'active',
    verificationStatus: 'verified',
    joinedAt: '10 يناير 2024',
    lastActive: 'منذ 5 دقائق',
    eventsHosted: 5,
    eventsAttended: 7,
  };

  return (
    <div>
      <PageHeader
        title="تفاصيل المستخدم"
        actions={
          <Link href="/users">
            <Button variant="outline">
              <ArrowRight className="h-4 w-4 rtl-flip" />
              رجوع
            </Button>
          </Link>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* User Profile Card */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <Avatar fallback={user.name} size="xl" className="mx-auto" />
                <h2 className="mt-4 text-xl font-bold text-neutral-900">{user.name}</h2>
                <div className="mt-2 flex items-center justify-center gap-2">
                  <StatusBadge status={user.status as any} />
                  {user.verificationStatus === 'verified' && (
                    <Badge variant="success">
                      <Shield className="mr-1 h-3 w-3" />
                      موثق
                    </Badge>
                  )}
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-neutral-200 pt-6">
                <InfoRow icon={Mail} label="البريد الإلكتروني">
                  <span className="ltr">{user.email}</span>
                </InfoRow>
                <InfoRow icon={Phone} label="رقم الهاتف">
                  <span className="ltr">{user.phone}</span>
                </InfoRow>
                <InfoRow icon={User} label="الجنس">
                  {user.gender}
                </InfoRow>
                <InfoRow icon={Calendar} label="تاريخ الميلاد">
                  {user.dateOfBirth}
                </InfoRow>
                <InfoRow icon={MapPin} label="الموقع">
                  {user.location}
                </InfoRow>
                <InfoRow icon={Clock} label="تاريخ التسجيل">
                  {user.joinedAt}
                </InfoRow>
                <InfoRow icon={Clock} label="آخر نشاط">
                  {user.lastActive}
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
                <UserX className="h-4 w-4" />
                تعليق الحساب
              </Button>
              <Button variant="outline" className="w-full justify-start text-danger-600 hover:bg-danger-50">
                <Ban className="h-4 w-4" />
                حظر المستخدم
              </Button>
              <Button variant="outline" className="w-full justify-start text-danger-600 hover:bg-danger-50">
                <Trash2 className="h-4 w-4" />
                حذف الحساب
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Stats & Activity */}
        <div className="lg:col-span-2">
          {/* Stats */}
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="p-4 text-center">
              <p className="text-3xl font-bold text-primary-600">{user.eventsHosted + user.eventsAttended}</p>
              <p className="text-sm text-neutral-500">إجمالي الفعاليات</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-3xl font-bold text-success-600">{user.eventsHosted}</p>
              <p className="text-sm text-neutral-500">فعالية مستضافة</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-3xl font-bold text-warning-600">{user.eventsAttended}</p>
              <p className="text-sm text-neutral-500">فعالية حضرها</p>
            </Card>
          </div>

          {/* Tabs */}
          <Card className="mt-6">
            <div className="border-b border-neutral-200">
              <div className="flex gap-4 px-6">
                <button
                  onClick={() => setActiveTab('events')}
                  className={`border-b-2 py-4 text-sm font-medium transition-colors ${
                    activeTab === 'events'
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-neutral-500 hover:text-neutral-700'
                  }`}
                >
                  الفعاليات
                </button>
                <button
                  onClick={() => setActiveTab('activity')}
                  className={`border-b-2 py-4 text-sm font-medium transition-colors ${
                    activeTab === 'activity'
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-neutral-500 hover:text-neutral-700'
                  }`}
                >
                  سجل النشاط
                </button>
              </div>
            </div>

            <CardContent className="pt-6">
              {activeTab === 'events' ? (
                <div className="space-y-4">
                  {userEvents.map((event) => (
                    <div
                      key={event.id}
                      className="flex items-center justify-between rounded-lg border border-neutral-200 p-4"
                    >
                      <div>
                        <h4 className="font-medium text-neutral-900">{event.title}</h4>
                        <p className="text-sm text-neutral-500">{event.date}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={event.role === 'host' ? 'primary' : 'default'}>
                          {event.role === 'host' ? 'مستضيف' : 'ضيف'}
                        </Badge>
                        <Badge variant={event.status === 'completed' ? 'success' : 'warning'}>
                          {event.status === 'completed' ? 'منتهية' : 'قادمة'}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {userActivity.map((activity, index) => (
                    <div key={index} className="flex gap-3">
                      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                        activity.type === 'success' ? 'bg-success-50' :
                        activity.type === 'warning' ? 'bg-warning-50' : 'bg-neutral-100'
                      }`}>
                        <activity.icon className={`h-4 w-4 ${
                          activity.type === 'success' ? 'text-success-600' :
                          activity.type === 'warning' ? 'text-warning-600' : 'text-neutral-500'
                        }`} />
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

const userEvents = [
  { id: '1', title: 'حفل تخرج 2024', date: '20 يناير 2024', role: 'host', status: 'upcoming' },
  { id: '2', title: 'عيد ميلاد سعيد', date: '15 يناير 2024', role: 'guest', status: 'completed' },
  { id: '3', title: 'اجتماع العائلة', date: '10 يناير 2024', role: 'host', status: 'completed' },
  { id: '4', title: 'حفل زفاف', date: '5 يناير 2024', role: 'guest', status: 'completed' },
];

const userActivity = [
  { icon: Calendar, message: 'أنشأ فعالية جديدة: حفل تخرج 2024', time: 'منذ ساعة', type: 'success' },
  { icon: CheckCircle, message: 'قبل دعوة لفعالية: عيد ميلاد سعيد', time: 'منذ يوم', type: 'success' },
  { icon: User, message: 'حدث معلومات الملف الشخصي', time: 'منذ 3 أيام', type: 'default' },
  { icon: XCircle, message: 'رفض دعوة لفعالية: اجتماع عمل', time: 'منذ أسبوع', type: 'warning' },
];
