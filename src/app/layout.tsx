"use client";

import "./globals.css";
import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className="bg-gray-50">

        
        <Sidebar />

        
        <TopNavbar />

        
        <main className="pt-16 md:pt-26 md:ml-64 min-h-screen p-6 flex justify-center items-start">
          {children}
        </main>

      </body>
    </html>
  );
}