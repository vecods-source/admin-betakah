'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Lock, Eye, EyeOff, CheckCircle, ArrowRight } from 'lucide-react';
import { Button, Card } from '@/components/ui';

export default function ResetPasswordPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate password reset
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="w-full max-w-md">
      {/* Logo */}
      <div className="mb-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-600 text-3xl font-bold text-white">
          ب
        </div>
        <h1 className="mt-4 text-2xl font-bold text-neutral-900">بطاقة</h1>
        <p className="mt-1 text-neutral-500">لوحة التحكم</p>
      </div>

      <Card className="p-6">
        {isSubmitted ? (
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success-50">
              <CheckCircle className="h-6 w-6 text-success-600" />
            </div>
            <h2 className="mt-4 text-xl font-semibold text-neutral-900">تم التغيير بنجاح!</h2>
            <p className="mt-2 text-sm text-neutral-500">
              تم تغيير كلمة المرور بنجاح. يمكنك الآن تسجيل الدخول باستخدام كلمة المرور الجديدة.
            </p>
            <Link href="/login">
              <Button className="mt-6 w-full">
                تسجيل الدخول
              </Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-6 text-center">
              <h2 className="text-xl font-semibold text-neutral-900">إعادة تعيين كلمة المرور</h2>
              <p className="mt-1 text-sm text-neutral-500">
                أدخل كلمة المرور الجديدة
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-neutral-700">
                  كلمة المرور الجديدة
                </label>
                <div className="relative">
                  <Lock className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    dir="ltr"
                    required
                    className="h-10 w-full rounded-lg border border-neutral-300 bg-white pr-10 pl-10 text-sm text-left focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <p className="mt-1.5 text-xs text-neutral-500">
                  يجب أن تحتوي على 8 أحرف على الأقل، حرف كبير، ورقم
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-neutral-700">
                  تأكيد كلمة المرور
                </label>
                <div className="relative">
                  <Lock className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    dir="ltr"
                    required
                    className="h-10 w-full rounded-lg border border-neutral-300 bg-white pr-10 pl-10 text-sm text-left focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full"
                isLoading={isLoading}
              >
                تغيير كلمة المرور
              </Button>
            </form>

            <div className="mt-6 text-center">
              <Link
                href="/login"
                className="text-sm text-primary-600 hover:text-primary-700"
              >
                <ArrowRight className="ml-1 inline-block h-4 w-4 rtl-flip" />
                العودة لتسجيل الدخول
              </Link>
            </div>
          </>
        )}
      </Card>

      <p className="mt-6 text-center text-sm text-neutral-500">
        © 2024 بطاقة. جميع الحقوق محفوظة.
      </p>
    </div>
  );
}
