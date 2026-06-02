"use client";

import { useEffect } from "react";
import Portal from "@/src/shared/ui/Portal";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  size?: "max-w-md" | "max-w-lg" | "max-w-xl";
  variant?: "modal" | "drawer";
};

export default function Modal({
  open,
  onClose,
  children,
  title,
  size,
  variant = "modal",
}: ModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <Portal>
      <div className="fixed inset-0 z-50">
        {/* Overlay */}
        <div
          onClick={onClose}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        />

        {variant === "drawer" ? (
          /* Drawer Logic: No centering, just render children directly */
          <div className="relative h-full w-full pointer-events-none">
            <div className="pointer-events-auto h-full">{children}</div>
          </div>
        ) : (
          /* Standard Modal Logic */
          <div className="flex h-full items-center justify-center p-4">
            <div
              className={`relative bg-white rounded-lg w-full pointer-events-auto ${size ?? "max-w-md"}`}
            >
              {title && (
                <div className="border-b p-4">
                  <h3 className="text-lg font-semibold">{title}</h3>
                </div>
              )}
              <div className="p-4">{children}</div>
            </div>
          </div>
        )}
      </div>
    </Portal>
  );
}
