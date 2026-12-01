"use client";
import { Menu } from "lucide-react";

export default function Topbar({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b bg-white px-4 sm:px-6">
      <button className="lg:hidden" onClick={onMenu} aria-label="Open menu"><Menu size={22} /></button>
      <div className="ml-auto flex items-center gap-3">
        <span className="hidden text-sm text-gray-600 sm:block">Ayesha Khan</span>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">AK</div>
      </div>
    </header>
  );
}