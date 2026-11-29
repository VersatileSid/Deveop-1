import React from 'react';
import { Navbar } from '@/components/layout/Navbar';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>College Study Hub</title>
      </head>
      <body className="bg-slate-50 text-slate-900 min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-8 text-center text-xs">
          College Study Hub &bull; Secure Branch-wise Study Material Sharing & Reading Portal
        </footer>
      </body>
    </html>
  );
}
