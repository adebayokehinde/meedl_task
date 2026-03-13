"use client";

import "./globals.css";
import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { Provider } from "react-redux";


import { store } from "../store/store";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className="bg-gray-50">
        <Provider store={store}>
          <Sidebar />
          <TopNavbar />

            <main className="pt-16 md:pt-23 md:ml-65 min-h-screen  overflow-hidden p-6 flex justify-center items-start">
              {children}
            </main>
        </Provider>
      </body>
    </html>
  );
}