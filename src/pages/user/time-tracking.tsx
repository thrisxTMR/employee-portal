import Layout from '@/components/Layout';

export default function TimeTracking() {
  return (
    <Layout title="Time Tracking">
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-slate-900 leading-tight">Time Tracking</h1>
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm h-64 flex items-center justify-center text-center">
          <div>
            <p className="text-xl text-slate-500 font-medium mb-2">Hello World - Time Tracking</p>
            <p className="text-slate-400 text-sm">(Work schedule, off/remote chart)</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
