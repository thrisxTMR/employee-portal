export function StatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 px-2 py-1 rounded-md text-xs font-medium leading-5 border ${active ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-50 text-gray-600 border-gray-200'}`}
    >
      <span className={`w-2 h-2 rounded-full ${active ? 'bg-green-500' : 'bg-gray-500'}`} />
      {active ? 'Active' : 'Inactive'}
    </span>
  );
}
