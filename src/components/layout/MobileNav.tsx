'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { NAV_LINKS } from '@/lib/constants/navigation';

const MOBILE_NAV_ITEM_STYLES = {
  active: 'bg-gray-200 text-gray-700 font-bold',
  default: 'text-gray-600 hover:bg-gray-100 active:bg-gray-200',
};

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      className='
      flex
      fixed bottom-0 inset-x-0 sm:hidden
      bg-gray-50
      border-t border-gray-300
    '
    >
      {NAV_LINKS.map(({ label, href, icon: Icon }) => {
        const isActive = pathname === href;

        return (
          <Link
            key={label}
            href={href}
            aria-current={isActive ? 'page' : undefined}
            className={`${MOBILE_NAV_ITEM_STYLES[isActive ? 'active' : 'default']}
            flex-1 flex flex-col items-center gap-y-0.5
            py-2
            text-sm
            transition-colors duration-200
          `}
          >
            <Icon className='size-5' />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
