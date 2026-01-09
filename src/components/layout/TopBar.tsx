'use client';

import { useState } from 'react';
import { Menu, Search, Bell, Settings, ChevronDown, LogOut, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar } from '@/components/ui/Avatar';
import { Input } from '@/components/ui/Input';

interface TopBarProps {
  onMenuClick: () => void;
}

function TopBar({ onMenuClick }: TopBarProps) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <header className="z-30 flex h-16 shrink-0 items-center justify-between border-b border-neutral-200 bg-white px-4 lg:px-6">
      {/* Left side - Menu button and Search */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 hover:bg-neutral-100 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden w-80 md:block">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="بحث..."
              className="h-10 w-full rounded-lg border border-neutral-200 bg-neutral-50 pr-10 pl-4 text-sm placeholder:text-neutral-400 focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            />
          </div>
        </div>
      </div>

      {/* Right side - Actions and Profile */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <button className="relative rounded-lg p-2 hover:bg-neutral-100">
          <Bell className="h-5 w-5 text-neutral-600" />
          <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-danger-500 text-[10px] font-bold text-white">
            3
          </span>
        </button>

        {/* Settings */}
        <button className="rounded-lg p-2 hover:bg-neutral-100">
          <Settings className="h-5 w-5 text-neutral-600" />
        </button>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-neutral-100"
          >
            <Avatar fallback="أحمد المدير" size="sm" />
            <span className="hidden text-sm font-medium md:block">أحمد المدير</span>
            <ChevronDown className="h-4 w-4 text-neutral-400" />
          </button>

          {isProfileOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setIsProfileOpen(false)}
              />
              <div className="absolute left-0 top-full z-50 mt-2 w-48 rounded-lg border border-neutral-200 bg-white py-1 shadow-lg">
                <a
                  href="/profile"
                  className="flex items-center gap-2 px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50"
                >
                  <User className="h-4 w-4" />
                  الملف الشخصي
                </a>
                <a
                  href="/settings"
                  className="flex items-center gap-2 px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50"
                >
                  <Settings className="h-4 w-4" />
                  الإعدادات
                </a>
                <div className="my-1 border-t border-neutral-200" />
                <button className="flex w-full items-center gap-2 px-4 py-2 text-sm text-danger-600 hover:bg-neutral-50">
                  <LogOut className="h-4 w-4" />
                  تسجيل الخروج
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export { TopBar };
