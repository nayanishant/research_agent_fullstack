"use client";

import Image from "next/image";
import { LogOut, User as UserIcon, ShieldCheck } from "lucide-react";
import { signOut } from "next-auth/react";

export default function UserMenu({ 
  user 
}: { 
  user: { name?: string | null, email?: string | null, image?: string | null } 
}) {
  return (
    <div className="flex items-center gap-3 pr-2">
      <div className="flex items-center gap-2 group cursor-default">
        <div className="relative">
          {user.image ? (
            <Image width={32} height={32} src={user.image} alt="User Avatar" className="h-8 w-8 rounded-full border-2 border-white dark:border-zinc-800 shadow-sm" />
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-xs font-black text-white shadow-md">
              {user.name?.charAt(0) || user.email?.charAt(0) || "U"}
            </div>
          )}
          <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-green-500 border-2 border-white dark:border-zinc-950"></div>
        </div>
        <div className="hidden flex-col sm:flex">
          <span className="text-[13px] font-bold text-zinc-900 dark:text-white leading-tight">
            {user.name || "Researcher"}
          </span>
          <div className="flex items-center gap-1">
             <ShieldCheck className="h-2.5 w-2.5 text-blue-500" />
             <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-tighter">Pro Access</span>
          </div>
        </div>
      </div>
      
      <div className="h-6 w-px bg-zinc-200 dark:bg-zinc-800 mx-1"></div>
      
      <button 
        onClick={() => signOut({ callbackUrl: '/' })}
        className="group flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-bold text-zinc-500 transition-all hover:bg-red-50 hover:text-red-600 dark:text-zinc-500 dark:hover:bg-red-950/30 dark:hover:text-red-400 cursor-pointer"
      >
        <LogOut className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        <span className="hidden sm:inline uppercase tracking-tight">Exit</span>
      </button>
    </div>
  );
}
