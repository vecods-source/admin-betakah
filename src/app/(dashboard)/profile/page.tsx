'use client';

import { useState } from 'react';
import {
  User,
  Mail,
  Phone,
  Key,
  Shield,
  Camera,
  Save,
  Eye,
  EyeOff,
} from 'lucide-react';
import { PageHeader } from '@/components/layout';
import { Button, Card, CardHeader, CardTitle, CardContent, Avatar, Badge } from '@/components/ui';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'password' | 'security'>('profile');

  const admin = {
    name: 'أحمد محمد',
    email: 'ahmed@betakah.com',
    phone: '+974 5555 0000',
    role: 'مدير عام',
    avatar: null,
    twoFactorEnabled: true,
  };

  return (
    <div>
      <PageHeader
        title="الملف الشخصي"
        description="إدارة معلومات حسابك"
      />

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="relative mx-auto w-fit">
                  <Avatar fallback={admin.name} size="xl" />
                  <button className="absolute bottom-0 left-0 rounded-full bg-primary-600 p-2 text-white shadow-lg hover:bg-primary-700">
                    <Camera className="h-4 w-4" />
                  </button>
                </div>
                <h2 className="mt-4 text-xl font-bold text-neutral-900">{admin.name}</h2>
                <Badge variant="danger" className="mt-2">
                  <Shield className="mr-1 h-3 w-3" />
                  {admin.role}
                </Badge>
              </div>

              <nav className="mt-6 space-y-1 border-t border-neutral-200 pt-6">
                <TabButton
                  active={activeTab === 'profile'}
                  onClick={() => setActiveTab('profile')}
                  icon={User}
                >
                  المعلومات الشخصية
                </TabButton>
                <TabButton
                  active={activeTab === 'password'}
                  onClick={() => setActiveTab('password')}
                  icon={Key}
                >
                  كلمة المرور
                </TabButton>
                <TabButton
                  active={activeTab === 'security'}
                  onClick={() => setActiveTab('security')}
                  icon={Shield}
                >
                  الأمان
                </TabButton>
              </nav>
            </CardContent>
          </Card>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === 'profile' && <ProfileForm admin={admin} />}
          {activeTab === 'password' && <PasswordForm />}
          {activeTab === 'security' && <SecurityForm twoFactorEnabled={admin.twoFactorEnabled} />}
        </div>
      </div>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon: Icon,
  children,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
        active
          ? 'bg-primary-50 text-primary-700'
          : 'text-neutral-600 hover:bg-neutral-100'
      }`}
    >
      <Icon className="h-5 w-5" />
      {children}
    </button>
  );
}

function ProfileForm({ admin }: { admin: { name: string; email: string; phone: string } }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>المعلومات الشخصية</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-neutral-700">
            الاسم الكامل
          </label>
          <input
            type="text"
            defaultValue={admin.name}
            className="h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-neutral-700">
            البريد الإلكتروني
          </label>
          <input
            type="email"
            dir="ltr"
            defaultValue={admin.email}
            className="h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm text-left focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-neutral-700">
            رقم الهاتف
          </label>
          <input
            type="tel"
            dir="ltr"
            defaultValue={admin.phone}
            className="h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm text-left focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
          />
        </div>

        <div className="flex justify-end border-t border-neutral-200 pt-6">
          <Button>
            <Save className="h-4 w-4" />
            حفظ التغييرات
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function PasswordForm() {
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>تغيير كلمة المرور</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-neutral-700">
            كلمة المرور الحالية
          </label>
          <div className="relative">
            <input
              type={showPasswords.current ? 'text' : 'password'}
              dir="ltr"
              className="h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 pl-10 text-sm text-left focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            />
            <button
              type="button"
              onClick={() => setShowPasswords({ ...showPasswords, current: !showPasswords.current })}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
            >
              {showPasswords.current ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-neutral-700">
            كلمة المرور الجديدة
          </label>
          <div className="relative">
            <input
              type={showPasswords.new ? 'text' : 'password'}
              dir="ltr"
              className="h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 pl-10 text-sm text-left focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            />
            <button
              type="button"
              onClick={() => setShowPasswords({ ...showPasswords, new: !showPasswords.new })}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
            >
              {showPasswords.new ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <p className="mt-1.5 text-xs text-neutral-500">
            يجب أن تحتوي على 8 أحرف على الأقل، حرف كبير، ورقم
          </p>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-neutral-700">
            تأكيد كلمة المرور الجديدة
          </label>
          <div className="relative">
            <input
              type={showPasswords.confirm ? 'text' : 'password'}
              dir="ltr"
              className="h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 pl-10 text-sm text-left focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            />
            <button
              type="button"
              onClick={() => setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
            >
              {showPasswords.confirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="flex justify-end border-t border-neutral-200 pt-6">
          <Button>
            <Key className="h-4 w-4" />
            تغيير كلمة المرور
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function SecurityForm({ twoFactorEnabled }: { twoFactorEnabled: boolean }) {
  const [is2FAEnabled, setIs2FAEnabled] = useState(twoFactorEnabled);

  return (
    <Card>
      <CardHeader>
        <CardTitle>إعدادات الأمان</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="rounded-lg border border-neutral-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-neutral-900">المصادقة الثنائية</h4>
              <p className="text-sm text-neutral-500">
                أضف طبقة حماية إضافية لحسابك
              </p>
            </div>
            <button
              onClick={() => setIs2FAEnabled(!is2FAEnabled)}
              className={`relative h-6 w-11 rounded-full transition-colors ${
                is2FAEnabled ? 'bg-primary-600' : 'bg-neutral-300'
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                  is2FAEnabled ? 'right-0.5' : 'right-5'
                }`}
              />
            </button>
          </div>

          {is2FAEnabled && (
            <div className="mt-4 rounded-lg bg-success-50 p-3 text-sm text-success-700">
              المصادقة الثنائية مفعّلة. سيُطلب منك رمز التحقق عند تسجيل الدخول.
            </div>
          )}
        </div>

        <div>
          <h4 className="mb-4 font-medium text-neutral-900">الجلسات النشطة</h4>
          <div className="space-y-3">
            {sessions.map((session, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg border border-neutral-200 p-3"
              >
                <div>
                  <p className="font-medium text-neutral-900">{session.device}</p>
                  <p className="text-sm text-neutral-500">
                    {session.location} • {session.time}
                  </p>
                </div>
                {session.current ? (
                  <Badge variant="success">الجلسة الحالية</Badge>
                ) : (
                  <Button variant="ghost" size="sm" className="text-danger-600">
                    إنهاء
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end border-t border-neutral-200 pt-6">
          <Button variant="danger">
            إنهاء جميع الجلسات الأخرى
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

const sessions = [
  {
    device: 'Chrome على Windows',
    location: 'الدوحة، قطر',
    time: 'الآن',
    current: true,
  },
  {
    device: 'Safari على iPhone',
    location: 'الدوحة، قطر',
    time: 'منذ ساعتين',
    current: false,
  },
  {
    device: 'Firefox على MacBook',
    location: 'الدوحة، قطر',
    time: 'منذ يوم',
    current: false,
  },
];
