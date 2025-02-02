import AuthGuard from '@/components/auth/auth-guard';
import React from 'react';

function DonorDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}

export default AuthGuard({
  Component: DonorDashboardLayout,
});
