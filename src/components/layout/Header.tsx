'use client';

import { Settings, LogOut } from 'lucide-react';
import Link from 'next/link';
import { signOut } from 'next-auth/react';

import Logo from '@/components/ui/Logo';

import useModal from '@/hooks/useModal';

export default function Header() {
  const { openModal, closeModal } = useModal();

  const handleLogout = async () => {
    try {
      await signOut({ redirectTo: '/login' });
    } catch (err: unknown) {
      openModal({
        variant: 'error',
        title: 'Logout Failed',
        description:
          err instanceof Error ? err.message : 'An unexpected error occured, please try again.',
        primaryAction: {
          label: 'Try again',
          onClick: closeModal,
        },
      });
    }
  };

  return (
    <div
      className='
      flex justify-between min-h-16
      px-4 sm:px-7 lg:px-7.5 py-6
      bg-gray-50
    '
    >
      <Link href='/dashboard'>
        <Logo />
      </Link>

      <div className='flex justify-center items-center gap-x-4'>
        <Link href='/settings' aria-label='Settings' className='flex p-2 -m-2 group'>
          <Settings
            className='
            size-5 lg:size-6
            text-gray-600 group-hover:text-gray-800
            transition duration-300 motion-safe:group-hover:rotate-30
            '
          />
        </Link>
        <button
          onClick={handleLogout}
          aria-label='Logout'
          className='
            flex items-center gap-x-1.5 p-2 -m-2
            text-sm lg:text-base font-semibold
            text-gray-600 hover:text-red-600
            transition-colors duration-300 cursor-pointer
          '
        >
          <LogOut className='size-5 lg:size-6' />
          <span className='hidden sm:inline'>Logout</span>
        </button>
      </div>
    </div>
  );
}
