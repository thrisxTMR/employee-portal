import React from 'react';

export default function NavbarUser() {
  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100">
      <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-primary-600 font-bold">
        JD
      </div>
      <div className="flex-1 flex flex-col min-w-0 gap-0.5">
        <div className="ty-md font-semibold text-slate-900 truncate">John Doe</div>
        <div className="ty-sm text-slate-500 truncate">john.doe@example.com</div>
      </div>
    </div>
  );
}
