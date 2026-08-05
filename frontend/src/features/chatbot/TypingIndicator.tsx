export function TypingIndicator() {
  return (
    <div className="flex w-fit items-center gap-1 rounded-2xl rounded-bl-sm bg-white px-4 py-3 ring-1 ring-black/5">
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8A8398] [animation-delay:-0.3s]" />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8A8398] [animation-delay:-0.15s]" />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8A8398]" />
    </div>
  );
}
