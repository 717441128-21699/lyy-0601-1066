import type { DemandStatus } from '@/types';

interface StatusBadgeProps {
  status: DemandStatus;
  size?: 'sm' | 'md';
}

const statusConfig: Record<DemandStatus, { label: string; className: string; dotClass: string }> = {
  pending: {
    label: '待确认',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
    dotClass: 'bg-amber-500',
  },
  negotiating: {
    label: '洽谈中',
    className: 'bg-blue-50 text-blue-700 border-blue-200',
    dotClass: 'bg-blue-500',
  },
  signing: {
    label: '待签约',
    className: 'bg-purple-50 text-purple-700 border-purple-200',
    dotClass: 'bg-purple-500',
  },
  delivered: {
    label: '已交付',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotClass: 'bg-emerald-500',
  },
  closed: {
    label: '已关闭',
    className: 'bg-slate-100 text-slate-600 border-slate-200',
    dotClass: 'bg-slate-400',
  },
};

export default function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const config = statusConfig[status];
  const sizeClass = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${sizeClass} ${config.className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dotClass} ${size === 'sm' ? '' : 'animate-pulse'}`}></span>
      {config.label}
    </span>
  );
}
