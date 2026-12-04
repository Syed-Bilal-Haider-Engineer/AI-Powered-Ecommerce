"use client";

import { useEffect, useRef, useState } from "react";
import { MessageBubble } from "./MessageBubble";
import { TypingIndicator } from "./TypingIndicator";
import { useChatWidget } from "./useChatWidget";

const QUICK_REPLIES = [
  "Recommend a gift under €100",
  "Compare the lounge chair and the coffee table",
  "What's in stock?",
  "Track my order",
];

export function ChatWidget() {
  const { isOpen, toggle, close, messages, isSending, resolvingId, sendMessage, decideAction } =
    useChatWidget();
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isSending]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    sendMessage(draft);
    setDraft("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div className="flex h-[min(680px,calc(100vh-7rem))] w-[420px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl bg-[#FAF7F2] shadow-2xl ring-1 ring-black/10">
          <header className="flex items-center justify-between border-b border-black/5 bg-[#171321] px-5 py-4">
            <div>
              <p className="font-serif text-lg italic text-[#FAF7F2]" style={{ fontFamily: "'Fraunces', serif" }}>
                Need a hand?
              </p>
              <p className="text-xs text-[#8A8398]">Product search, comparisons, and cart help</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close chat"
              className="grid h-8 w-8 place-items-center rounded-full text-[#FAF7F2] transition hover:bg-white/10"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M1 1L15 15M15 1L1 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </header>

          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                resolving={resolvingId === message.pendingAction?.id}
                onDecide={decideAction}
              />
            ))}
            {isSending && <TypingIndicator />}
          </div>

          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 border-t border-dashed border-black/10 px-4 py-3">
              {QUICK_REPLIES.map((reply) => (
                <button
                  key={reply}
                  type="button"
                  onClick={() => sendMessage(reply)}
                  className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#221F2B] ring-1 ring-black/10 transition hover:bg-[#E8A33D] hover:text-[#171321] hover:ring-[#E8A33D]"
                >
                  {reply}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex items-end gap-2 border-t border-black/5 bg-white px-3 py-3">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
              rows={1}
              placeholder="Find a product, compare two, or update your cart"
              className="max-h-24 flex-1 resize-none rounded-lg bg-[#F1EDE4] px-3 py-2 text-sm text-[#221F2B] outline-none placeholder:text-[#8A8398] focus:ring-2 focus:ring-[#E8A33D]"
            />
            <button
              type="submit"
              disabled={isSending || !draft.trim()}
              aria-label="Send message"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#171321] text-[#FAF7F2] transition disabled:opacity-30"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M14 2L2 7.5L7 9L9 14L14 2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
              </svg>
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        className="grid h-14 w-14 place-items-center rounded-full bg-[#171321] text-[#FAF7F2] shadow-xl transition hover:bg-[#221F2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A33D] focus-visible:ring-offset-2"
      >
        {isOpen ? (
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
            <path d="M1 1L15 15M15 1L1 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 5.5C4 4.67 4.67 4 5.5 4h13c.83 0 1.5.67 1.5 1.5v10c0 .83-.67 1.5-1.5 1.5H9l-4 3.2V17H5.5A1.5 1.5 0 0 1 4 15.5v-10Z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
