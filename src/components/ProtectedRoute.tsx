'use client';

import { useAuth } from '@/components/AuthProvider';
import LoginPage from '@/components/LoginPage';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return <>{children}</>;
}
