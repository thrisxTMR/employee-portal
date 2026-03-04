'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  User,
  Clock,
  CalendarOff,
  Megaphone,
  ScrollText,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  LogOut,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import NavbarUser from './navbar_user';

const sidebarItems = [
  { name: 'Main Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Profile', href: '/user/profile', icon: User },
  { name: 'Time Tracking', href: '/user/time-tracking', icon: Clock },
  { name: 'Leave Management', href: '/user/leave-management', icon: CalendarOff },
  { name: 'Announcements', href: '/user/announcements', icon: Megaphone },
  { name: 'Policies', href: '/user/policies', icon: ScrollText },
];

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  const toggleSidebar = () => {
    const newState = !isCollapsed;
    setIsCollapsed(newState);
    document.documentElement.style.setProperty('--sidebar-width', newState ? '80px' : '256px');
  };

  const toggleMobileSidebar = () => setIsMobileOpen(!isMobileOpen);

  React.useEffect(() => {
    document.documentElement.style.setProperty('--sidebar-width', isCollapsed ? '80px' : '256px');
  }, []);

  return (
    <>
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={toggleMobileSidebar}
          className="p-2 rounded-md bg-white border border-slate-200 shadow-sm"
        >
          {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40"
          onClick={toggleMobileSidebar}
        />
      )}

      <aside
        className={cn(
          'fixed top-0 left-0 h-screen z-40 bg-white border-r border-slate-200 transition-all duration-300 ease-in-out',
          isCollapsed ? 'w-20' : 'w-64',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between h-16 px-6 border-b border-slate-100">
            {!isCollapsed && (
              <span className="font-bold text-xl text-primary-500">NabeBank Portal</span>
            )}
            {isCollapsed && <span className="font-bold text-xl text-primary-500 truncate">N.</span>}
            <button
              onClick={toggleSidebar}
              className="hidden lg:flex items-center justify-center p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
            >
              {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            </button>
          </div>

          <NavbarUser />

          <nav className="flex-1 py-4 px-3 space-y-2">
            {sidebarItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={cn(
                    'flex items-center rounded-lg transition-all duration-200 group relative',
                    isCollapsed ? 'justify-center p-3' : 'px-4 py-3 gap-3',
                    isActive
                      ? 'bg-indigo-50 text-primary-500'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  )}
                >
                  <Icon
                    size={20}
                    className={cn(
                      'shrink-0',
                      isActive ? 'text-primary-500' : 'group-hover:text-slate-900'
                    )}
                  />

                  {!isCollapsed && (
                    <span className="font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
                      {item.name}
                    </span>
                  )}

                  {isCollapsed && (
                    <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                      {item.name}
                    </div>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="p-3 border-t border-slate-100">
            <button
              onClick={() => signOut({ callbackUrl: '/user/auth' })}
              className={cn(
                'flex items-center w-full rounded-lg transition-all duration-200 text-slate-500 hover:bg-red-50 hover:text-red-600 group relative',
                isCollapsed ? 'justify-center p-3' : 'px-4 py-3 gap-3'
              )}
            >
              <LogOut size={20} className="shrink-0" />
              {!isCollapsed && <span className="font-medium">Sign Out</span>}
              {isCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                  Sign Out
                </div>
              )}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
