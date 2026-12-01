import { LucideIcon } from 'lucide-react';
import React from 'react';

interface StatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
}

export default function StatCard({ label, value, icon: Icon }: StatCardProps) {
  return (
    <div role='group' aria-label={label} className='card p-4 space-y-1'>
      <Icon size={24} strokeWidth={2.5} className='' />
      <span data-testid='stat-value' className='text-metric'>
        {value}
      </span>
      <p className='font-medium'>{label}</p>
    </div>
  );
}
