"use client";

import { UIMessage } from "ai";
import { memo } from "react";
import Markdown from "react-markdown";

function ChatMessage({ message }: { message: UIMessage }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex gap-3 ${
        isUser ? "flex-row-reverse" : "flex-row"
      }`}
    >
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
          isUser ? "bg-zinc-700" : "bg-emerald-600"
        }`}
      >
        {isUser ? (
          <span className="text-xs font-medium">You</span>
        ) : (
          <span className="text-xs font-medium">AI</span>
        )}
      </div>

      <div
        className={`flex flex-col max-w-[80%] ${
          isUser ? "items-end" : "items-start"
        }`}
      >
        <div
          className={`rounded-lg px-4 py-2 ${
            isUser
              ? "bg-zinc-800 text-zinc-100"
              : "bg-transparent text-zinc-100"
          }`}
        >
          <Markdown>{message.display}</Markdown>
        </div>
      </div>
    </div>
  );
}

export default memo(ChatMessage);

