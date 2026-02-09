import Layout from '@/components/Layout';

export default function Announcements() {
  return (
    <Layout title="Announcements">
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-slate-900 leading-tight">Announcements</h1>
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm h-64 flex items-center justify-center">
          <p className="text-xl text-slate-500 font-medium">Hello World - Announcements</p>
        </div>
      </div>
    </Layout>
  );
}
