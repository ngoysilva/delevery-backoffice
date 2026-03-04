'use client';

import ThreeDotsLoader from './ThreeDotsLoader';
import { ReactNode } from 'react';

interface PageLoaderProps {
  loading: boolean;
  message?: string;
  children: ReactNode;
}

/**
 * Wrapper component pour afficher le loader par-dessus la page
 */
export default function PageLoader({ loading, message, children }: PageLoaderProps) {
  return (
    <>
      <ThreeDotsLoader open={loading} message={message} />
      {children}
    </>
  );
}
