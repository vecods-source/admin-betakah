import { Badge } from '@/components/ui/Badge';

type StatusType =
  | 'active'
  | 'inactive'
  | 'suspended'
  | 'banned'
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'verified'
  | 'requires_resubmit';

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

const statusConfig: Record<StatusType, { label: string; variant: 'default' | 'primary' | 'success' | 'warning' | 'danger' }> = {
  active: { label: 'نشط', variant: 'success' },
  inactive: { label: 'غير نشط', variant: 'default' },
  suspended: { label: 'معلق', variant: 'warning' },
  banned: { label: 'محظور', variant: 'danger' },
  pending: { label: 'بانتظار', variant: 'warning' },
  approved: { label: 'مقبول', variant: 'success' },
  rejected: { label: 'مرفوض', variant: 'danger' },
  verified: { label: 'متحقق', variant: 'success' },
  requires_resubmit: { label: 'يتطلب إعادة', variant: 'warning' },
};

function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge variant={config.variant} className={className}>
      {config.label}
    </Badge>
  );
}

export { StatusBadge };
export type { StatusType };
