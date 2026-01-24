"use client";

import SidebarHeader from "./sidebar-header";
import SidebarChatList from "./sidebar-chat-list";
import SidebarFooter from "./sidebar-footer";
import { Separator } from "@/components/ui/separator";

export default function Sidebar() {
  return (
    <aside className="w-72 bg-zinc-900/80 backdrop-blur border-r border-zinc-800 flex flex-col">
      <SidebarHeader />
      <Separator />
      <SidebarChatList />
      <Separator />
      <SidebarFooter />
    </aside>
  );
}
