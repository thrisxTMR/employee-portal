import { cn } from '@/lib/utils';

type FilterOption<T extends string> = {
  label: string;
  value: T;
};

type FilterTabsProps<T extends string> = {
  options: FilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
  idPrefix?: string;
};

export function FilterTabs<T extends string>({
  options,
  value,
  onChange,
  idPrefix = 'filter',
}: FilterTabsProps<T>) {
  return (
    <div className="flex gap-1 bg-slate-100 rounded-md p-[3px] shrink-0">
      {options.map((opt) => (
        <button
          key={opt.value}
          id={`${idPrefix}-${opt.value}`}
          onClick={() => onChange(opt.value)}
          className={cn(
            'px-3.5 py-1.5 rounded text-[13px] font-medium leading-5 border-none cursor-pointer transition-all duration-150',
            value === opt.value
              ? 'bg-white text-gray-900 shadow-sm'
              : 'bg-transparent text-gray-500 hover:text-gray-700'
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
