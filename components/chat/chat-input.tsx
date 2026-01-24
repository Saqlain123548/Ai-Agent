"use client";

import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Send, StopCircle } from "lucide-react";
import { KeyboardEvent } from "react";

interface ChatInputProps {
  input: string;
  handleInputChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  handleSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
  stop: () => void;
}

export default function ChatInput({
  input,
  handleInputChange,
  handleSubmit,
  isLoading,
  stop,
}: ChatInputProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as React.FormEvent);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Textarea
        value={input}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        placeholder="Message Claude..."
        className="min-h-[50px] bg-zinc-900/50 border-zinc-800 resize-none text-zinc-100 placeholder:text-zinc-500"
        rows={1}
      />
      {isLoading ? (
        <Button
          type="button"
          onClick={stop}
          variant="destructive"
          size="icon"
          className="shrink-0"
        >
          <StopCircle size={20} />
        </Button>
      ) : (
        <Button
          type="submit"
          disabled={!input.trim()}
          size="icon"
          className="shrink-0 bg-emerald-600 hover:bg-emerald-700"
        >
          <Send size={20} />
        </Button>
      )}
    </form>
  );
}

