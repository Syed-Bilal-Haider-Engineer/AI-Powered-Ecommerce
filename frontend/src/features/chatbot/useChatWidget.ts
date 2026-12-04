"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { isAxiosError } from "axios";
import { useCart } from "@/src/context/cart-context";
import { getErrorMessage } from "@/src/shared/lib/api/client";
import { showSuccess } from "@/src/shared/ui/toast";
import {
  decideCopilotAction,
  getCopilotSession,
  sendCopilotMessage,
  type CartMutation,
} from "@/src/services/copilot.service";
import type { ChatMessage, PendingCartAction } from "./types";

const SESSION_KEY = "copilot_session_id";

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi, I'm your shopping copilot. Ask me to find a product, compare a few, or add something to your cart. I'll ask before I change your cart.",
  createdAt: Date.now(),
};

const toChatMessage = (message: ChatMessage): ChatMessage => ({
  id: message.id,
  role: message.role,
  content: message.content,
  createdAt: message.createdAt,
  products: message.products ?? [],
  pendingAction: message.pendingAction ?? null,
});

export function useChatWidget() {
  const { cart, addToCart, removeFromCart, clearCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [isSending, setIsSending] = useState(false);
  const [resolvingId, setResolvingId] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const sendingRef = useRef(false);
  const resolvingRef = useRef<string | null>(null);
  const sessionRef = useRef<string | null>(null);

  useEffect(() => {
    sessionRef.current = sessionId;
  }, [sessionId]);

  useEffect(() => {
    const existing = window.localStorage.getItem(SESSION_KEY);
    if (!existing) return;

    let cancelled = false;
    getCopilotSession(existing)
      .then((data) => {
        if (cancelled) return;
        setSessionId(data.sessionId);
        if (data.messages.length) {
          setMessages([WELCOME_MESSAGE, ...data.messages.map(toChatMessage)]);
        }
      })
      .catch((error: unknown) => {
        if (isAxiosError(error) && error.response && error.response.status >= 400 && error.response.status < 500) {
          window.localStorage.removeItem(SESSION_KEY);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const toggle = useCallback(() => setIsOpen((prev) => !prev), []);
  const close = useCallback(() => setIsOpen(false), []);

  const applyMutation = useCallback(
    (mutation: CartMutation) => {
      if (mutation.operation === "clear") {
        clearCart();
        showSuccess("Cart cleared");
        return;
      }

      const item = mutation.item;
      if (!item) return;

      if (mutation.operation === "remove") {
        removeFromCart(item.id);
        showSuccess(`${item.name} removed from cart`);
        return;
      }

      if (mutation.operation === "update") {
        removeFromCart(item.id);
        addToCart(item);
        showSuccess(`${item.name} quantity updated`);
        return;
      }

      addToCart(item);
      showSuccess(`${item.name} added to cart`);
    },
    [addToCart, clearCart, removeFromCart],
  );

  const sendMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || sendingRef.current) return;

      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content: trimmed,
        createdAt: Date.now(),
      };

      sendingRef.current = true;
      setMessages((prev) => [...prev, userMessage]);
      setIsSending(true);

      sendCopilotMessage({
        message: trimmed,
        cart: cart.map((item) => ({ id: item.id, qty: item.qty })),
        ...(sessionRef.current ? { sessionId: sessionRef.current } : {}),
      })
        .then((data) => {
          window.localStorage.setItem(SESSION_KEY, data.sessionId);
          setSessionId(data.sessionId);
          setMessages((prev) => [...prev, toChatMessage(data.message)]);
        })
        .catch((error: unknown) => {
          const assistantMessage: ChatMessage = {
            id: crypto.randomUUID(),
            role: "assistant",
            content: getErrorMessage(error, "I could not reach the shopping copilot."),
            createdAt: Date.now(),
          };
          setMessages((prev) => [...prev, assistantMessage]);
        })
        .finally(() => {
          sendingRef.current = false;
          setIsSending(false);
        });
    },
    [cart],
  );

  const decideAction = useCallback(
    (actionId: string, decision: "approve" | "reject") => {
      const activeSession = sessionRef.current;
      if (!activeSession || resolvingRef.current) return;

      resolvingRef.current = actionId;
      setResolvingId(actionId);
      decideCopilotAction({ actionId, sessionId: activeSession, decision })
        .then((data) => {
          setMessages((prev) =>
            prev.map((message) => {
              if (message.pendingAction?.id !== actionId || !message.pendingAction) return message;
              const pendingAction: PendingCartAction = {
                ...message.pendingAction,
                status: data.action.status,
              };
              return { ...message, pendingAction };
            }),
          );

          if (decision === "approve" && data.cart) {
            applyMutation(data.cart);
          }
        })
        .catch((error: unknown) => {
          setMessages((prev) => [
            ...prev,
            {
              id: crypto.randomUUID(),
              role: "assistant",
              content: getErrorMessage(error, "I could not update that cart change."),
              createdAt: Date.now(),
            },
          ]);
        })
        .finally(() => {
          resolvingRef.current = null;
          setResolvingId(null);
        });
    },
    [applyMutation],
  );

  return {
    isOpen,
    toggle,
    close,
    messages,
    isSending,
    resolvingId,
    sendMessage,
    decideAction,
  };
}
