import type { ChatMessage } from "./types";
import { ProductTag } from "./ProductTag";

interface MessageBubbleProps {
  message: ChatMessage;
  resolving?: boolean;
  onDecide?: (actionId: string, decision: "approve" | "reject") => void;
}

export function MessageBubble({ message, resolving = false, onDecide }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const pending = message.pendingAction;

  return (
    <div className={`flex flex-col gap-2 ${isUser ? "items-end" : "items-start"}`}>
      <div
        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
          isUser
            ? "rounded-br-sm bg-[#171321] text-[#FAF7F2]"
            : "rounded-bl-sm bg-white text-[#221F2B] ring-1 ring-black/5"
        }`}
      >
        {message.content}
      </div>

      {pending && (
        <div className="w-full max-w-[85%] rounded-xl bg-white px-3 py-2.5 ring-1 ring-black/5">
          <p className="text-[11px] font-medium uppercase tracking-wide text-[#8A6A1E]">
            {pending.status === "pending" ? "Needs your approval" : pending.status === "approved" ? "Approved" : "Declined"}
          </p>
          <p className="mt-1 text-sm text-[#221F2B]">{pending.summary}</p>
          {typeof pending.price === "number" && (
            <p className="mt-1 font-mono text-xs text-[#8A6A1E]">
              {pending.currency}
              {pending.price.toFixed(2)}
              {typeof pending.stock === "number" ? ` · ${pending.stock} in stock` : ""}
            </p>
          )}
          {pending.status === "pending" && (
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                disabled={resolving || !onDecide}
                onClick={() => onDecide?.(pending.id, "approve")}
                className="rounded-full bg-[#171321] px-3 py-1.5 text-xs font-medium text-[#FAF7F2] disabled:opacity-40"
              >
                {resolving ? "Saving..." : "Approve"}
              </button>
              <button
                type="button"
                disabled={resolving || !onDecide}
                onClick={() => onDecide?.(pending.id, "reject")}
                className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#221F2B] ring-1 ring-black/10 disabled:opacity-40"
              >
                Not now
              </button>
            </div>
          )}
        </div>
      )}

      {message.products && message.products.length > 0 && (
        <div className="flex w-full gap-3 overflow-x-auto pb-1 pl-1">
          {message.products.map((product) => (
            <ProductTag key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
