import type { Metadata } from 'next';
import LoginView from '@/components/auth/LoginView';

export const metadata: Metadata = {
  title: 'Login',
};

export default function DashboardPage() {
  return <LoginView />;
}
