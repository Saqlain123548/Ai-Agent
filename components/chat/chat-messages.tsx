"use client";

import { UIMessage } from "ai";
import ChatMessage from "./chat-message";

export default function ChatMessages({
  messages,
}: {
  messages: UIMessage[];
}) {
  if (messages.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-zinc-500">
        Start a conversation with Claude
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 pb-4">
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}
    </div>
  );
}

