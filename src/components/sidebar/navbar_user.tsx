'use client';

import { useSession } from 'next-auth/react';
import Image from 'next/image';

export default function NavbarUser() {
  const { data: session } = useSession();

  const userName = session?.user?.name ?? 'Guest';
  const userEmail = session?.user?.email ?? '';
  const userImage = session?.user?.image;
  const initials = userName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100">
      {userImage ? (
        <Image
          src={userImage}
          alt={userName}
          width={40}
          height={40}
          className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-100"
        />
      ) : (
        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-primary-600 font-bold">
          {initials}
        </div>
      )}
      <div className="flex-1 flex flex-col min-w-0 gap-0.5">
        <div className="ty-md font-semibold text-slate-900 truncate">{userName}</div>
        <div className="ty-sm text-slate-500 truncate">{userEmail}</div>
      </div>
    </div>
  );
}
