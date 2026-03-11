"use client";

import { Bell } from "lucide-react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 md:left-64 md:right-0  bg-white px-6 py-3 flex items-center justify-between z-50">
      
      {/* Page Title */}
      <div className="text-[#101828] font-medium text-sm">
        Program
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-6">

        {/* Notification Bell */}
        <div className="relative">
          <span className="w-2 h-2 bg-red-500 rounded-full absolute -top-1 -right-1"></span>
          <Bell className="w-5 h-5 text-gray-600" />
        </div>

        {/* Profile */}
        <div className="flex items-center gap-3 cursor-pointer">

          <div className="w-8 h-8 rounded-full bg-green-200 flex items-center justify-center text-green-700 text-sm font-semibold">
            EH
          </div>

          <div className="leading-tight hidden sm:flex flex-col">
            <p className="text-sm font-medium text-gray-800">
              Emmanuel Hannah
            </p>
            <p className="text-xs text-gray-500">
              Organization Admin
            </p>
          </div>

          <svg
            className="w-4 h-4 text-gray-500"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>

        </div>

      </div>
    </header>
  );
}