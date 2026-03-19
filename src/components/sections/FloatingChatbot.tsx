"use client";

import { FormEvent, useMemo, useState } from "react";

import { getLocalChatResponse } from "@/lib/chat";

interface Message {
  role: "user" | "assistant";
  text: string;
}

const quickPrompts = ["Show projects", "What are your skills?", "How can I contact you?"];

export function FloatingChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", text: "Hi! Ask about my projects, skills, or availability." },
  ]);

  const canSend = useMemo(() => input.trim().length > 0, [input]);

  const sendPrompt = (prompt: string) => {
    const response = getLocalChatResponse(prompt);
    setMessages((prev) => [...prev, { role: "user", text: prompt }, { role: "assistant", text: response }]);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const prompt = input.trim();
    if (!prompt) {
      return;
    }

    sendPrompt(prompt);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-[60] sm:bottom-7 sm:right-7">
      {open ? (
        <div className="mb-4 w-[90vw] max-w-[420px] overflow-hidden rounded-2xl border border-border bg-[#08101c] shadow-2xl shadow-black/55">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <p className="text-base font-semibold text-text-primary">Portfolio Chat</p>
            <button type="button" onClick={() => setOpen(false)} className="text-sm text-text-secondary hover:text-accent">
              Close
            </button>
          </div>

          <div className="max-h-72 space-y-2 overflow-y-auto p-4">
            {messages.map((item, index) => (
              <div
                key={`${item.role}-${index.toString()}`}
                className={`rounded-xl px-3 py-2 text-sm ${
                  item.role === "assistant"
                    ? "mr-10 bg-[#12213a] text-text-primary"
                    : "ml-10 bg-primary text-white"
                }`}
              >
                {item.text}
              </div>
            ))}
          </div>

          <div className="border-t border-border px-4 pb-3 pt-4">
            <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendPrompt(prompt)}
                  className="rounded-full border border-white/15 px-3 py-1 text-xs text-text-secondary transition-colors hover:border-accent hover:text-accent"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form onSubmit={onSubmit} className="flex gap-2">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask here..."
              className="h-11 flex-1 rounded-full border border-border bg-[#0f172a] px-4 text-sm text-text-primary outline-none focus:border-accent"
            />
            <button
              type="submit"
              disabled={!canSend}
              className="h-11 rounded-full bg-lime-300 px-5 text-sm font-semibold text-[#0d1220] disabled:opacity-40"
            >
              Send
            </button>
            </form>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label="Toggle chat assistant"
        className="grid h-16 w-16 place-items-center rounded-full border border-white/20 bg-gradient-to-br from-accent to-primary text-2xl text-white shadow-[0_12px_40px_rgba(34,211,238,0.5)] transition-colors duration-300 hover:from-cyan-300 hover:to-blue-500"
      >
        💬
      </button>
    </div>
  );
}
