'use client';

import { useState } from 'react';
import { Plus, Edit2, Trash2, GripVertical, Tag } from 'lucide-react';
import { PageHeader } from '@/components/layout';
import { Button, Card, Badge } from '@/components/ui';
import { cn } from '@/lib/utils';

export default function EventTypesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingType, setEditingType] = useState<EventType | null>(null);
  const [eventTypes, setEventTypes] = useState<EventType[]>(mockEventTypes);

  const handleEdit = (type: EventType) => {
    setEditingType(type);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingType(null);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا النوع؟')) {
      setEventTypes(eventTypes.filter((t) => t.id !== id));
    }
  };

  const toggleActive = (id: string) => {
    setEventTypes(
      eventTypes.map((t) =>
        t.id === id ? { ...t, isActive: !t.isActive } : t
      )
    );
  };

  return (
    <div>
      <PageHeader
        title="أنواع الفعاليات"
        description="إدارة أنواع الفعاليات المتاحة في التطبيق"
        actions={
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4" />
            إضافة نوع جديد
          </Button>
        }
      />

      {/* Stats */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary-50 p-2">
              <Tag className="h-5 w-5 text-primary-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-neutral-900">{eventTypes.length}</p>
              <p className="text-sm text-neutral-500">إجمالي الأنواع</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-success-50 p-2">
              <Tag className="h-5 w-5 text-success-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-neutral-900">
                {eventTypes.filter((t) => t.isActive).length}
              </p>
              <p className="text-sm text-neutral-500">نوع نشط</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-neutral-100 p-2">
              <Tag className="h-5 w-5 text-neutral-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-neutral-900">
                {eventTypes.filter((t) => !t.isActive).length}
              </p>
              <p className="text-sm text-neutral-500">نوع غير نشط</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Event Types List */}
      <Card>
        <div className="divide-y divide-neutral-200">
          {eventTypes.map((type) => (
            <div
              key={type.id}
              className="flex items-center gap-4 p-4 hover:bg-neutral-50"
            >
              <GripVertical className="h-5 w-5 cursor-grab text-neutral-400" />

              <div
                className="flex h-10 w-10 items-center justify-center rounded-lg text-xl"
                style={{ backgroundColor: `${type.color}20` }}
              >
                {type.icon}
              </div>

              <div className="flex-1">
                <h3 className="font-medium text-neutral-900">{type.name}</h3>
                <p className="text-sm text-neutral-500">{type.eventsCount} فعالية</p>
              </div>

              <Badge variant={type.isActive ? 'success' : 'default'}>
                {type.isActive ? 'نشط' : 'غير نشط'}
              </Badge>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleActive(type.id)}
                  className={cn(
                    'relative h-6 w-11 rounded-full transition-colors',
                    type.isActive ? 'bg-primary-600' : 'bg-neutral-300'
                  )}
                >
                  <span
                    className={cn(
                      'absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform',
                      type.isActive ? 'right-0.5' : 'right-5'
                    )}
                  />
                </button>
                <button
                  onClick={() => handleEdit(type)}
                  className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700"
                >
                  <Edit2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(type.id)}
                  className="rounded-lg p-2 text-neutral-500 hover:bg-danger-50 hover:text-danger-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <h2 className="mb-4 text-lg font-semibold">
            {editingType ? 'تعديل نوع الفعالية' : 'إضافة نوع جديد'}
          </h2>
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-neutral-700">
                اسم النوع
              </label>
              <input
                type="text"
                defaultValue={editingType?.name || ''}
                className="h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                placeholder="مثال: حفل زفاف"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-neutral-700">
                الأيقونة
              </label>
              <input
                type="text"
                defaultValue={editingType?.icon || ''}
                className="h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                placeholder="مثال: 💒"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-neutral-700">
                اللون
              </label>
              <div className="flex gap-2">
                {['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'].map((color) => (
                  <button
                    key={color}
                    className="h-8 w-8 rounded-lg border-2 border-transparent hover:border-neutral-300"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            <div className="flex gap-2 pt-4">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => setIsModalOpen(false)}
              >
                إلغاء
              </Button>
              <Button variant="primary" className="flex-1">
                {editingType ? 'حفظ التغييرات' : 'إضافة'}
              </Button>
            </div>
          </div>
        </Modal>
      )}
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

interface EventType {
  id: string;
  name: string;
  icon: string;
  color: string;
  isActive: boolean;
  eventsCount: number;
}

const mockEventTypes: EventType[] = [
  { id: '1', name: 'حفل زفاف', icon: '💒', color: '#ec4899', isActive: true, eventsCount: 45 },
  { id: '2', name: 'عيد ميلاد', icon: '🎂', color: '#f59e0b', isActive: true, eventsCount: 120 },
  { id: '3', name: 'حفل تخرج', icon: '🎓', color: '#3b82f6', isActive: true, eventsCount: 35 },
  { id: '4', name: 'تجمع عائلي', icon: '👨‍👩‍👧‍👦', color: '#22c55e', isActive: true, eventsCount: 89 },
  { id: '5', name: 'مناسبة دينية', icon: '🕌', color: '#8b5cf6', isActive: true, eventsCount: 67 },
  { id: '6', name: 'حفل ترقية', icon: '🎉', color: '#06b6d4', isActive: false, eventsCount: 12 },
  { id: '7', name: 'استقبال مولود', icon: '👶', color: '#f472b6', isActive: true, eventsCount: 28 },
];
