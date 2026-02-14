import Sidebar from '@/components/sidebar';

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />
      <div className="flex-1 lg:ml-[var(--sidebar-width,256px)] transition-all duration-300 ease-in-out">
        <div className="lg:hidden h-16 w-full" />
        <div className="max-w-[1600px] mx-auto p-6 md:p-10">{children}</div>
      </div>
    </div>
  );
}
