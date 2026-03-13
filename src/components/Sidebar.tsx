"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiHome, FiBookOpen, FiUsers, FiSettings, FiHelpCircle, FiLogOut, FiMenu, FiX } from "react-icons/fi";
import { TbMoneybag } from "react-icons/tb";
import { useState } from "react";

const menuItems = [
  { label: "Overview", icon: FiHome, route: "/overview" },
  { label: "Program", icon: FiBookOpen, route: "/program" },
  { label: "Cohort", icon: FiUsers, route: "/cohort" },
  { label: "Loan", icon: TbMoneybag, route: "/loan" },
];

const bottomItems = [
  { label: "Settings", icon: FiSettings, route: "/settings" },
  { label: "Help & Support", icon: FiHelpCircle, route: "/help" },
  { label: "Logout", icon: FiLogOut, route: "/logout" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      
      <aside className="hidden md:flex flex-col justify-between fixed top-0 left-0 h-screen w-66 border-r border-gray-200 py-8 px-5 bg-white">
        <div>
          <div className="mb-12 -mt-4 flex">
            <Image src="/Meedle Logo Primary Main 1.png" alt="Logo" width={120} height={40} priority />
          </div>

          <nav className="flex flex-col gap-2">
            {menuItems.map((item, idx) => {
              const Icon = item.icon;
              const isActive = pathname === item.route;
              return (
                <Link key={idx} href={item.route}>
                  <div className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive ? "bg-gray-100 text-[#101828] font-semibold" : "text-gray-700 hover:bg-gray-100"
                  }`}>
                    <Icon className="text-lg" />
                    <span className="font-medium">{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-3">
          {bottomItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link key={idx} href={item.route}>
                <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors">
                  <Icon className="text-lg" />
                  <span className="font-medium">{item.label}</span>
                </div>
              </Link>
            );
          })}

          <div className="mt-4 flex items-center gap-3 pt-4 border-t border-gray-200">
            <Image src="/Organization.png" alt="Org Logo" width={32} height={32} className="rounded-full" />
            <div className="flex flex-col text-sm">
              <span className="font-medium">AltSchool Africa</span>
              <span className="text-gray-400">Education</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <div className="md:hidden flex justify-between items-center bg-white border-b border-gray-200 px-4 py-3 fixed top-0 left-0 w-full z-50 shadow">
        <Image src="/Meedle Logo Primary Main 1.png" alt="Logo" width={120} height={40} />
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-gray-700 text-2xl"
        >
          {mobileMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden fixed top-16 left-0 w-full h-[calc(100vh-4rem)] bg-white z-40 overflow-y-auto shadow-lg">
          <nav className="flex flex-col gap-3 px-4 py-6">
            {menuItems.map((item, idx) => {
              const Icon = item.icon;
              const isActive = pathname === item.route;
              return (
                <Link key={idx} href={item.route} onClick={() => setMobileMenuOpen(false)}>
                  <div className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive ? "bg-gray-100 text-[#101828] font-semibold" : "text-gray-700 hover:bg-gray-100"
                  }`}>
                    <Icon className="text-lg" />
                    <span className="font-medium">{item.label}</span>
                  </div>
                </Link>
              );
            })}

            <div className="border-t border-gray-200 mt-4 pt-4 flex flex-col gap-3">
              {bottomItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Link key={idx} href={item.route} onClick={() => setMobileMenuOpen(false)}>
                    <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors">
                      <Icon className="text-lg" />
                      <span className="font-medium">{item.label}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}