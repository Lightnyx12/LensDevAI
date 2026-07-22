"use client";

import { useEffect, useRef } from "react";
import { IconBot, IconUser, IconSend } from "@/components/icons";
import type { ChatMsg } from "@/components/ui/AiChat";

interface AiChatSidebarProps {
  open: boolean;
  onClose: () => void;
  messages: ChatMsg[];
  input: string;
  onInputChange: (value: string) => void;
  onSend: () => void;
}

export function AiChatSidebar({
  open,
  onClose,
  messages,
  input,
  onInputChange,
  onSend,
}: AiChatSidebarProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  // Focus input when opened
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  return (
    <>

      {/* Secondary Sidebar Panel */}
      <aside
        className={`fixed top-0 right-0 h-full z-50 flex flex-col
          w-[340px] bg-zinc-900 border-l border-white/10
          shadow-2xl shadow-black/60
          transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-white/8 flex-shrink-0 bg-zinc-900/95 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <IconBot />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">DevLens AI</p>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <p className="text-[10px] text-zinc-400">Assistant · Online</p>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-zinc-500 hover:text-zinc-200 hover:bg-white/8 transition-colors"
            aria-label="Close AI Chat"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              style={{
                animation: "fadeSlideUp 0.2s ease-out forwards",
                animationDelay: `${i * 0.02}s`,
              }}
            >
              <div
                className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs shadow-md ${
                  msg.role === "bot"
                    ? "bg-gradient-to-br from-indigo-500 to-violet-600 shadow-indigo-500/20"
                    : "bg-zinc-700 shadow-black/20"
                }`}
              >
                {msg.role === "bot" ? <IconBot /> : <IconUser />}
              </div>
              <div
                className={`rounded-2xl px-3.5 py-2.5 max-w-[82%] text-[12px] leading-relaxed ${
                  msg.role === "bot"
                    ? "bg-zinc-800/90 text-zinc-300 rounded-tl-sm border border-white/5"
                    : "bg-gradient-to-br from-indigo-600 to-indigo-500 text-white rounded-tr-sm shadow-lg shadow-indigo-500/20"
                }`}
              >
                {msg.text.replace(/\*\*(.*?)\*\*/g, "$1")}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 border-t border-white/8 flex-shrink-0 bg-zinc-900/95 backdrop-blur-md">
          <div className="flex gap-2 items-center bg-zinc-800/80 border border-white/8 rounded-xl px-3 py-2 focus-within:border-indigo-500/60 transition-colors">
            <input
              ref={inputRef}
              id="ai-sidebar-input"
              type="text"
              placeholder="Ask about the repository..."
              value={input}
              onChange={(e) => onInputChange(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && onSend()}
              className="flex-1 bg-transparent text-xs text-zinc-200 placeholder-zinc-600 outline-none"
            />
            <button
              id="ai-sidebar-send-btn"
              onClick={onSend}
              disabled={!input.trim()}
              className="w-7 h-7 flex items-center justify-center bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg transition-all active:scale-95 text-white flex-shrink-0"
            >
              <IconSend />
            </button>
          </div>
          <p className="text-center text-[10px] text-zinc-600 mt-2">
            Press <kbd className="px-1 py-0.5 rounded bg-zinc-800 text-zinc-500 text-[9px]">Esc</kbd> to close
          </p>
        </div>
      </aside>

    </>
  );
}
