'use client';

import React from 'react';
import Logo from '../ui/Logo';
import { CircleUserRound, Settings } from 'lucide-react';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import useModal from '@/hooks/useModal';

export default function Header() {
  const { openModal, closeModal } = useModal();
  const handleProfile = () => {
    // TODO: Navigate to the user's profile.
  };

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
      px-10 py-6
      bg-gray-50
    '
    >
      <Link href='/dashboard'>
        <Logo />
      </Link>

      <div className='flex justify-center items-center space-x-4'>
        <button onClick={handleProfile}>
          <CircleUserRound />
        </button>
        <Link href='/settings'>
          <Settings />
        </Link>
        <button
          onClick={handleLogout}
          className='text-sm text-gray-500 hover:text-gray-600 transition-colors duration-300 cursor-pointer'
        >
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
