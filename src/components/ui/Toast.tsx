import React, { createContext, useContext, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export interface ToastMessage {
  id: string;
  type: "success" | "error" | "info";
  title: string;
  message?: string;
}

const ToastContext = createContext<{
  toast: (message: Omit<ToastMessage, "id">) => void;
}>({
  toast: () => null
});

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<ToastMessage[]>([]);

  const toast = (message: Omit<ToastMessage, "id">) => {
    const id = `toast-${Date.now()}`;
    setMessages((prev) => [...prev, { ...message, id }]);
    setTimeout(() => {
      setMessages((prev) => prev.filter((item) => item.id !== id));
    }, 3500);
  };

  const value = useMemo(() => ({ toast }), []);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-6 top-6 z-50 space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "min-w-[240px] rounded-xl border bg-white px-4 py-3 shadow-soft",
              msg.type === "success" && "border-emerald-200",
              msg.type === "error" && "border-rose-200",
              msg.type === "info" && "border-blue-200"
            )}
          >
            <p className="text-sm font-semibold text-slate-800">{msg.title}</p>
            {msg.message && <p className="text-xs text-slate-500">{msg.message}</p>}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
