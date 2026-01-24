"use client";

import { MessageSquare } from "lucide-react";

export default function SidebarChatItem({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-md text-sm cursor-pointer
 hover:bg-zinc-800/70 transition-colors">

      <MessageSquare size={14} />
      <span className="truncate">{title}</span>
    </div>
  );
}
