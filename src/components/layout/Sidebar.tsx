'use client';

import SidebarItem from '@/components/layout/SidebarItem';
import { NAV_LINKS } from '@/lib/constants/navigation';

export default function Sidebar() {
  return (
    <div
      className='
      h-full
      space-y-2
      p-4
      bg-gray-50
    '
    >
      {NAV_LINKS.map((navLink) => (
        <SidebarItem
          key={navLink.label}
          label={navLink.label}
          href={navLink.href}
          icon={navLink.icon}
        />
      ))}
    </div>
  );
}
