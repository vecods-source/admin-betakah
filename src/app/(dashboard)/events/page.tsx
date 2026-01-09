'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Filter, Eye, Calendar, Users, MapPin, Clock } from 'lucide-react';
import { PageHeader } from '@/components/layout';
import { Button, Card, Badge } from '@/components/ui';
import { cn } from '@/lib/utils';

type FilterStatus = 'all' | 'upcoming' | 'ongoing' | 'completed' | 'cancelled';

const filterOptions: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: 'الكل' },
  { value: 'upcoming', label: 'قادمة' },
  { value: 'ongoing', label: 'جارية' },
  { value: 'completed', label: 'منتهية' },
  { value: 'cancelled', label: 'ملغية' },
];

const statusConfig: Record<string, { label: string; variant: 'default' | 'primary' | 'success' | 'warning' | 'danger' }> = {
  upcoming: { label: 'قادمة', variant: 'primary' },
  ongoing: { label: 'جارية', variant: 'warning' },
  completed: { label: 'منتهية', variant: 'success' },
  cancelled: { label: 'ملغية', variant: 'danger' },
};

export default function EventsPage() {
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEvents = mockEvents.filter((e) => {
    if (filter !== 'all' && e.status !== filter) return false;
    if (searchQuery && !e.title.includes(searchQuery) && !e.host.includes(searchQuery)) {
      return false;
    }
    return true;
  });

  return (
    <div>
      <PageHeader
        title="الفعاليات"
        description="عرض وإدارة جميع الفعاليات"
      />

      {/* Stats */}
      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary-50 p-2">
              <Calendar className="h-5 w-5 text-primary-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-neutral-900">156</p>
              <p className="text-sm text-neutral-500">إجمالي الفعاليات</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-warning-50 p-2">
              <Clock className="h-5 w-5 text-warning-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-neutral-900">23</p>
              <p className="text-sm text-neutral-500">فعالية قادمة</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-success-50 p-2">
              <Users className="h-5 w-5 text-success-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-neutral-900">1,234</p>
              <p className="text-sm text-neutral-500">إجمالي الضيوف</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-danger-50 p-2">
              <Calendar className="h-5 w-5 text-danger-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-neutral-900">5</p>
              <p className="text-sm text-neutral-500">فعالية ملغية</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6 p-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:w-80">
            <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="بحث بعنوان الفعالية أو اسم المستضيف..."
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

      {/* Events List */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredEvents.map((event) => (
          <Card key={event.id} className="overflow-hidden">
            <div className="h-32 bg-gradient-to-br from-primary-500 to-primary-700" />
            <div className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-neutral-900">{event.title}</h3>
                  <p className="text-sm text-neutral-500">{event.type}</p>
                </div>
                <Badge variant={statusConfig[event.status].variant}>
                  {statusConfig[event.status].label}
                </Badge>
              </div>

              <div className="mt-4 space-y-2 text-sm text-neutral-600">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span>{event.host}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>{event.location}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-4">
                <div className="text-sm">
                  <span className="font-semibold text-neutral-900">{event.guestsCount}</span>
                  <span className="text-neutral-500"> ضيف</span>
                </div>
                <Link href={`/events/${event.id}`}>
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                    عرض
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <Card className="py-12 text-center">
          <p className="text-neutral-500">لا توجد نتائج</p>
        </Card>
      )}
    </div>
  );
}

const mockEvents = [
  {
    id: '1',
    title: 'حفل تخرج 2024',
    type: 'حفل تخرج',
    host: 'محمد أحمد',
    date: '25 يناير 2024',
    location: 'فندق الريتز كارلتون',
    status: 'upcoming',
    guestsCount: 150,
  },
  {
    id: '2',
    title: 'عيد ميلاد سعيد',
    type: 'عيد ميلاد',
    host: 'سارة علي',
    date: '20 يناير 2024',
    location: 'منزل العائلة',
    status: 'ongoing',
    guestsCount: 25,
  },
  {
    id: '3',
    title: 'حفل زفاف',
    type: 'زفاف',
    host: 'عبدالله خالد',
    date: '15 يناير 2024',
    location: 'قاعة الدانة',
    status: 'completed',
    guestsCount: 300,
  },
  {
    id: '4',
    title: 'اجتماع العائلة',
    type: 'تجمع عائلي',
    host: 'فاطمة محمود',
    date: '10 يناير 2024',
    location: 'استراحة الورد',
    status: 'completed',
    guestsCount: 45,
  },
  {
    id: '5',
    title: 'حفل ترقية',
    type: 'احتفال',
    host: 'خالد سعيد',
    date: '5 يناير 2024',
    location: 'مطعم الشرق',
    status: 'cancelled',
    guestsCount: 0,
  },
  {
    id: '6',
    title: 'ليلة الحناء',
    type: 'زفاف',
    host: 'نورة فهد',
    date: '30 يناير 2024',
    location: 'قصر الضيافة',
    status: 'upcoming',
    guestsCount: 80,
  },
];
