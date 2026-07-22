import { IconBot, IconUser, IconSend } from "@/components/icons";

export interface ChatMsg {
  role: "bot" | "user";
  text: string;
}

interface AiChatProps {
  messages: ChatMsg[];
  input: string;
  onInputChange: (value: string) => void;
  onSend: () => void;
}

export function AiChat({ messages, input, onInputChange, onSend }: AiChatProps) {
  return (
    <div className="bg-zinc-900/60 border border-white/5 rounded-xl flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-white/5 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center">
            <IconBot />
          </div>
          <div>
            <p className="text-xs font-semibold text-zinc-200">Devlens</p>
            <p className="text-[10px] text-zinc-500">Assistant</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 scrollbar-thin">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            <div
              className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-xs ${
                msg.role === "bot" ? "bg-indigo-600" : "bg-zinc-700"
              }`}
            >
              {msg.role === "bot" ? <IconBot /> : <IconUser />}
            </div>
            <div
              className={`rounded-xl px-3 py-2 max-w-[85%] text-[11px] leading-relaxed ${
                msg.role === "bot" ? "bg-zinc-800 text-zinc-300" : "bg-indigo-600 text-white"
              }`}
            >
              {msg.text.replace(/\*\*(.*?)\*\*/g, "$1")}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-3 border-t border-white/5 flex-shrink-0">
        <div className="flex gap-2">
          <input
            id="chat-input"
            type="text"
            placeholder="Ask about the repository..."
            value={input}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onSend()}
            className="flex-1 bg-zinc-800/80 border border-white/5 rounded-lg px-3 py-2 text-xs text-zinc-200 placeholder-zinc-600 outline-none focus:border-indigo-500/50 transition-colors"
          />
          <button
            id="chat-send-btn"
            onClick={onSend}
            disabled={!input.trim()}
            className="w-8 h-8 flex items-center justify-center bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors text-white"
          >
            <IconSend />
          </button>
        </div>
      </div>
    </div>
  );
}
