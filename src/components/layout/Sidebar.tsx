'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  CheckCircle,
  Users,
  Calendar,
  Tag,
  AlertTriangle,
  Settings,
  Activity,
  ChevronLeft,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: number;
  adminOnly?: boolean;
}

const navItems: NavItem[] = [
  { label: 'لوحة التحكم', href: '/', icon: LayoutDashboard },
  { label: 'طلبات التحقق', href: '/verifications', icon: CheckCircle, badge: 45 },
  { label: 'المستخدمين', href: '/users', icon: Users },
  { label: 'الفعاليات', href: '/events', icon: Calendar },
  { label: 'أنواع الفعاليات', href: '/event-types', icon: Tag },
  { label: 'البلاغات', href: '/reports', icon: AlertTriangle, badge: 8 },
];

const adminNavItems: NavItem[] = [
  { label: 'الإعدادات', href: '/settings', icon: Settings },
  { label: 'سجل النشاط', href: '/activity-log', icon: Activity },
];

function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 right-0 z-50 w-[260px] bg-neutral-900 text-white transition-transform duration-300 lg:translate-x-0',
          isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b border-neutral-800 px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 font-bold">
              ب
            </div>
            <span className="text-lg font-bold">بطاقة</span>
          </Link>
          <button
            onClick={onClose}
            className="rounded-lg p-1 hover:bg-neutral-800 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-1 p-4">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              isActive={pathname === item.href}
            />
          ))}

          <div className="my-4 border-t border-neutral-800" />

          {adminNavItems.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              isActive={pathname === item.href}
            />
          ))}
        </nav>
      </aside>
    </>
  );
}

interface NavLinkProps {
  item: NavItem;
  isActive: boolean;
}

function NavLink({ item, isActive }: NavLinkProps) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      className={cn(
        'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
        isActive
          ? 'bg-primary-600 text-white'
          : 'text-neutral-300 hover:bg-neutral-800 hover:text-white'
      )}
    >
      <Icon className="h-5 w-5 shrink-0" />
      <span className="flex-1">{item.label}</span>
      {item.badge && (
        <span
          className={cn(
            'flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-xs font-bold',
            isActive ? 'bg-white text-primary-600' : 'bg-primary-600 text-white'
          )}
        >
          {item.badge}
        </span>
      )}
      <ChevronLeft className="h-4 w-4 shrink-0 opacity-50" />
    </Link>
  );
}

export { Sidebar };
