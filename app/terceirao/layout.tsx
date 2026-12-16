import React from 'react';
import { Plus_Jakarta_Sans } from 'next/font/google';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export default function TerceiraoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${plusJakarta.className} bg-white text-[#111827] min-h-screen antialiased`}>
      {children}
    </div>
  );
}

