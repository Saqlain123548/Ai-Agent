"use client";

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function SidebarHeader() {
  return (
    <div className="p-4">
      <Button className="w-full justify-start gap-2" variant="secondary">
        <Plus size={16} />
        New Chat
      </Button>
    </div>
  );
}
