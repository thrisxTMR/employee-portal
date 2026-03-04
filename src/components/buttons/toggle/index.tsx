export function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      className={`w-10 h-6 relative shrink-0 rounded-full cursor-pointer border-none transition-all duration-200 ${checked ? 'bg-[#3366ff]' : 'bg-[#cbd5e1]'}`}
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
    >
      <span
        className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all duration-200 ${checked ? 'left-5' : 'left-1'}`}
      />
    </button>
  );
}
