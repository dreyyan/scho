import RegisterView from '@/components/auth/RegisterView';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Register',
};

export default function RegisterPage() {
  return <RegisterView />;
}
