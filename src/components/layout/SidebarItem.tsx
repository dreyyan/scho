'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LucideIcon } from 'lucide-react';

interface SidebarItemProps {
  label: string;
  href: string;
  icon: LucideIcon;
}

const SIDEBAR_ITEM_STYLES = {
  active: 'bg-gray-200 text-gray-700 font-bold',
  default: 'text-gray-600 hover:bg-gray-100 active:bg-gray-200',
};

export default function SidebarItem({ label = 'Page', href = '/', icon: Icon }: SidebarItemProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      aria-current={isActive ? 'page' : undefined}
      href={href}
      className={`${SIDEBAR_ITEM_STYLES[isActive ? 'active' : 'default']}
      flex items-center gap-x-2
      rounded-md lg:rounded-lg
      pl-3 lg:pl-3.5 py-2 lg:py-2.5
      transition-colors duration-200
    `}
    >
      <Icon
        className='
        size-5 lg:size-6
        stroke-2
      '
      />
      <span className='text-sm lg:text-base'>{label}</span>
    </Link>
  );
}
