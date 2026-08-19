'use client';

import ThemeRegistry from './ThemeRegistry';
import { ToastContainer } from 'react-toastify';

export default function ClientProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeRegistry>
      {children}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />
    </ThemeRegistry>
  );
}
