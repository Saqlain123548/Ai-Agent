"use client";

import { ReactNode } from "react";

import Sidebar from "./sidebar/sidebar";



export default function AppLayout({ children }: { children: ReactNode }) {
  return (
   <div className="flex h-screen bg-[#09090b] text-zinc-100">
      <Sidebar />
     
      <main className="flex-1 flex flex-col">{children}</main>
    </div>
  );
}
