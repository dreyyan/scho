import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  shortLabel: string;
  value: number;
  icon: LucideIcon;
}

export default function StatCard({ label, shortLabel, value, icon: Icon }: StatCardProps) {
  return (
    <div role='group' aria-label={label} className='card flex flex-col gap-1 p-3 sm:p-4'>
      <Icon className='size-5 sm:size-6' />
      <span data-testid='stat-value' className='text-metric'>
        {value}
      </span>
      <p className='font-medium text-xs sm:text-sm'>
        <span className='md:hidden'>{shortLabel}</span>
        <span className='hidden md:inline'>{label}</span>
      </p>
    </div>
  );
}
