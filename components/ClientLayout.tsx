
"use client";
import { ReactNode, useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import DonateModal from "./DonateModal";

export default function ClientLayout({ children }: { children: ReactNode }) {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isDonateOpen, setDonateOpen] = useState(false);
  return (
    <div className="flex h-screen w-full bg-zinc-50 dark:bg-[#09090b] flex-row-reverse">
      <Sidebar isOpen={isSidebarOpen} />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar onToggleSidebar={() => setSidebarOpen(!isSidebarOpen)} onOpenDonate={() => setDonateOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-8">{children}</main>
      </div>
      <DonateModal isOpen={isDonateOpen} onClose={() => setDonateOpen(false)} />
    </div>
  );
}
