import type { ChatMessage } from "./types";
import { ProductTag } from "./ProductTag";

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex flex-col gap-2 ${isUser ? "items-end" : "items-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
          isUser
            ? "rounded-br-sm bg-[#171321] text-[#FAF7F2]"
            : "rounded-bl-sm bg-white text-[#221F2B] ring-1 ring-black/5"
        }`}
      >
        {message.content}
      </div>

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
