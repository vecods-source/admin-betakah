'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Eye, MoreVertical, UserX, Ban } from 'lucide-react';
import { PageHeader } from '@/components/layout';
import { Card, Avatar } from '@/components/ui';
import { StatusBadge } from '@/components/data-display';
import { cn } from '@/lib/utils';

type FilterStatus = 'all' | 'active' | 'suspended' | 'banned';

const filterOptions: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: 'الكل' },
  { value: 'active', label: 'نشط' },
  { value: 'suspended', label: 'معلق' },
  { value: 'banned', label: 'محظور' },
];

export default function UsersPage() {
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const filteredUsers = mockUsers.filter((u) => {
    if (filter !== 'all' && u.status !== filter) return false;
    if (searchQuery && !u.name.includes(searchQuery) && !u.phone.includes(searchQuery)) {
      return false;
    }
    return true;
  });

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="المستخدمين"
        description="إدارة ومراقبة حسابات المستخدمين"
        className="shrink-0"
      />

      {/* Filters - Fixed at top */}
      <Card className="mb-4 shrink-0 p-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:w-72">
            <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="بحث بالاسم أو رقم الهاتف..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 w-full rounded-lg border border-neutral-200 bg-white pr-9 pl-3 text-sm placeholder:text-neutral-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {filterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setFilter(option.value)}
                className={cn(
                  'rounded-lg px-2.5 py-1 text-sm font-medium transition-colors',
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

      {/* Users Grid - Scrollable */}
      <div className="min-h-0 flex-1 overflow-auto">
        <div className="grid gap-3 pb-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredUsers.map((user) => (
            <Card key={user.id} className="p-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <Avatar fallback={user.name} size="md" />
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-neutral-900">{user.name}</h3>
                    <p className="text-xs text-neutral-500 ltr">{user.phone}</p>
                  </div>
                </div>
                <div className="relative">
                  <button
                    onClick={() => setOpenMenuId(openMenuId === user.id ? null : user.id)}
                    className="rounded p-1 hover:bg-neutral-100"
                  >
                    <MoreVertical className="h-4 w-4 text-neutral-400" />
                  </button>
                  {openMenuId === user.id && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setOpenMenuId(null)}
                      />
                      <div className="absolute left-0 top-full z-20 mt-1 w-36 rounded-lg border border-neutral-200 bg-white py-1 shadow-lg">
                        <Link
                          href={`/users/${user.id}`}
                          className="flex items-center gap-2 px-3 py-1.5 text-sm text-neutral-700 hover:bg-neutral-50"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          عرض التفاصيل
                        </Link>
                        <button className="flex w-full items-center gap-2 px-3 py-1.5 text-sm text-warning-600 hover:bg-neutral-50">
                          <UserX className="h-3.5 w-3.5" />
                          تعليق الحساب
                        </button>
                        <button className="flex w-full items-center gap-2 px-3 py-1.5 text-sm text-danger-600 hover:bg-neutral-50">
                          <Ban className="h-3.5 w-3.5" />
                          حظر المستخدم
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-neutral-100 pt-3">
                <StatusBadge status={user.status as any} />
                <span className="text-xs text-neutral-500">{user.eventsCount} فعالية</span>
              </div>

              <div className="mt-2 grid grid-cols-2 gap-1.5 text-center">
                <div className="rounded bg-neutral-50 p-1.5">
                  <p className="text-sm font-semibold text-neutral-900">{user.eventsHosted}</p>
                  <p className="text-[10px] text-neutral-500">استضافة</p>
                </div>
                <div className="rounded bg-neutral-50 p-1.5">
                  <p className="text-sm font-semibold text-neutral-900">{user.eventsAttended}</p>
                  <p className="text-[10px] text-neutral-500">حضور</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredUsers.length === 0 && (
          <Card className="py-8 text-center">
            <p className="text-neutral-500">لا توجد نتائج</p>
          </Card>
        )}
      </div>
    </div>
  );
}

const mockUsers = [
  {
    id: '1',
    name: 'محمد أحمد الشمري',
    phone: '+974 5555 1234',
    status: 'active',
    eventsCount: 12,
    eventsHosted: 5,
    eventsAttended: 7,
  },
  {
    id: '2',
    name: 'سارة علي المهندي',
    phone: '+974 5555 2345',
    status: 'active',
    eventsCount: 8,
    eventsHosted: 3,
    eventsAttended: 5,
  },
  {
    id: '3',
    name: 'عبدالله خالد النعيمي',
    phone: '+974 5555 3456',
    status: 'suspended',
    eventsCount: 4,
    eventsHosted: 1,
    eventsAttended: 3,
  },
  {
    id: '4',
    name: 'فاطمة محمود الكواري',
    phone: '+974 5555 4567',
    status: 'active',
    eventsCount: 15,
    eventsHosted: 8,
    eventsAttended: 7,
  },
  {
    id: '5',
    name: 'خالد سعيد المري',
    phone: '+974 5555 5678',
    status: 'banned',
    eventsCount: 2,
    eventsHosted: 0,
    eventsAttended: 2,
  },
  {
    id: '6',
    name: 'نورة فهد الهاجري',
    phone: '+974 5555 6789',
    status: 'active',
    eventsCount: 20,
    eventsHosted: 12,
    eventsAttended: 8,
  },
];
