import { cn } from '@/lib/utils';
import { ProjectStatus } from '@/types';

interface StatusBadgeProps {
  status: ProjectStatus;
  className?: string;
}

const statusStyle: Record<ProjectStatus, { dotColor: string; textColor: string; pulse?: boolean; }> = {
  'In Development': { dotColor: '#f0a830', textColor: 'rgba(240,168,48,0.92)', pulse: true },
  'Completed': { dotColor: '#56c08d', textColor: 'rgba(86,192,141,0.92)' },
  'Maintained': { dotColor: '#6cb4fc', textColor: 'rgba(108,180,252,0.92)' },
  'Released - v1.0.0': { dotColor: '#56c08d', textColor: 'rgba(86,192,141,0.92)' },
};

export default function StatusBadge({ status, className }: StatusBadgeProps) {
  const { dotColor, textColor, pulse } = statusStyle[status];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border',
        className
      )}
      style={{ color: textColor, borderColor: textColor.replace(/\d*\.\d+\)$/g, '0.2)') }}
    >
      <span
        className={cn(
          'w-1.5 h-1.5 rounded-full',
          pulse && 'relative',
        )}
        style={{ backgroundColor: dotColor }}
      >
        {pulse && (
          <span className='absolute w-1.5 h-1.5 rounded-full bg-current animate-ping opacity-60' style={{ backgroundColor: dotColor }}></span>
        )}
      </span>
      <span>{status}</span>
    </span>
  );
}