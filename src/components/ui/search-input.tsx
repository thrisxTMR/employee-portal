type SearchInputProps = {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function SearchInput({ id, value, onChange, placeholder = 'Search...' }: SearchInputProps) {
  return (
    <div className="relative flex-1 min-w-[180px]">
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
      >
        <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M10.5 10.5 L14 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-gray-300 rounded-md py-2 pl-9 pr-3 text-sm text-gray-900 bg-white outline-none focus:border-primary-500 transition-colors duration-150 placeholder:text-gray-400"
      />
    </div>
  );
}
