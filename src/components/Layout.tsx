import React, { ReactNode } from 'react';
import Sidebar from './sidebar/';
import Head from 'next/head';

interface LayoutProps {
  children: ReactNode;
  title?: string;
}

export default function Layout({ children, title = 'Employee Portal' }: LayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Head>
        <title>{title}</title>
        <meta name="description" content="Employee Portal - Manage your work and schedule" />
      </Head>

      <Sidebar />

      <div className="flex-1 lg:ml-[var(--sidebar-width,256px)] transition-all duration-300 ease-in-out">
        <div className="lg:hidden h-16 w-full" />

        <div className="max-w-[1600px] mx-auto p-6 md:p-10">{children}</div>
      </div>
    </div>
  );
}
