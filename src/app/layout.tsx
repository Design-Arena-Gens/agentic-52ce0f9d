import './globals.css';
import type { Metadata } from 'next';
import { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'DesignArena Command Console',
  description: 'Solo founder productivity engine for AI services',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-gradient-radial">
        {children}
      </body>
    </html>
  );
}
