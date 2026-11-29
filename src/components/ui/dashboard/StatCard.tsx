import { LucideIcon } from 'lucide-react';
import React from 'react';

interface StatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
}

export default function StatCard({ label, value, icon: Icon }: StatCardProps) {
  return (
    <div className='p-4 space-y-1 w-full text-gray-600 bg-gray-100 border border-gray-300 rounded-lg'>
      <Icon size={24} strokeWidth={2.5} className='' />
      <span className='text-4xl font-bold'>{value}</span>
      <p className='font-medium'>{label}</p>
    </div>
  );
}
