"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MessageSquare, Send, Sparkles, X } from "lucide-react";

interface ChatMsg {
  role: "bot" | "user";
  text: string;
  links?: { label: string; href: string }[];
}

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "bot",
      text: "Welcome to Bhuraro Global! Ask me about worldwide flights, hotels, airport transfers, tours, or medical tourism.",
      links: [
        { label: "Search Flights", href: "/flights?origin=JFK&destination=LHR" },
        { label: "All Services", href: "/services" },
      ],
    },
  ]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: data.reply || "How can I help plan your global trip today?",
          links: data.links || [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "I'm ready to help! Explore our Flights, Hotels, Cars, or All Services pages." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[440px] w-[340px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#08172e] text-white shadow-2xl sm:w-[370px]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0d2242] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e5c17b] text-[#071426]">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Bhuraro Concierge</p>
                <p className="text-[11px] text-emerald-400">Online · Global Trip Router</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#e5c17b] font-medium text-[#071426]"
                      : "border border-white/10 bg-white/10 text-slate-100"
                  }`}
                >
                  {m.text}
                </div>
                {m.links && m.links.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {m.links.map((lnk) => (
                      <Link
                        key={lnk.href}
                        href={lnk.href}
                        onClick={() => setOpen(false)}
                        className="rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-semibold text-cyan-300 hover:bg-cyan-500/20"
                      >
                        {lnk.label} →
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="text-xs italic text-slate-400">Bhuraro Concierge is typing...</div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={sendMessage}
            className="flex items-center gap-2 border-t border-white/10 bg-[#071426] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about flights, hotels, medical..."
              className="flex-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#e5c17b] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="gold-btn flex h-8 w-8 items-center justify-center rounded-xl"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open Bhuraro Travel Concierge"
          className="gold-btn flex items-center gap-2 rounded-full px-4 py-3 text-sm font-bold shadow-2xl"
        >
          <MessageSquare className="h-4 w-4" />
          <span className="hidden sm:inline">Trip Concierge</span>
        </button>
      )}
    </div>
  );
}
