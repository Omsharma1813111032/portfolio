"use client";

import { FormEvent, useMemo, useState } from "react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getLocalChatResponse } from "@/lib/chat";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const starterMessage =
  "Ask me about skills, projects, experience, or how to contact me.";

export function AIChat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: starterMessage,
    },
  ]);

  const canSend = useMemo(() => input.trim().length > 0, [input]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = input.trim();
    if (!trimmed) {
      return;
    }

    const assistantResponse = getLocalChatResponse(trimmed);

    setMessages((previous) => [
      ...previous,
      { role: "user", content: trimmed },
      { role: "assistant", content: assistantResponse },
    ]);

    setInput("");
  };

  return (
    <Card className="p-0">
      <div className="space-y-3 border-b border-border p-5">
        <h3 className="text-xl font-semibold text-text-primary">AI Portfolio Assistant</h3>
        <p className="text-sm text-text-secondary">
          Local mock interaction to demonstrate assistant UX without backend integration.
        </p>
      </div>

      <div className="max-h-80 space-y-3 overflow-y-auto p-5">
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index.toString()}`}
            className={`max-w-[92%] rounded-xl px-4 py-3 text-sm ${
              message.role === "assistant"
                ? "bg-[#111e35] text-text-primary"
                : "ml-auto bg-primary text-white"
            }`}
          >
            {message.content}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3 border-t border-border p-5 sm:flex-row">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Type a question..."
          className="h-11 flex-1 rounded-full border border-border bg-[#0c1425] px-4 text-sm text-text-primary outline-none transition-colors focus:border-accent"
          aria-label="Ask portfolio assistant"
        />
        <Button type="submit" disabled={!canSend} className="disabled:cursor-not-allowed disabled:opacity-50">
          Send
        </Button>
      </form>
    </Card>
  );
}
