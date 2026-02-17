import { useState, useCallback, useEffect } from "react";

export type Toast = {
  id: string;
  title?: string;
  description?: string;
  variant?: "default" | "destructive";
};

const toasts: Toast[] = [];
const listeners: Set<(t: Toast[]) => void> = new Set();

function getToasts() {
  return [...toasts];
}

function notify() {
  listeners.forEach((fn) => fn(getToasts()));
}

export function toast(options: {
  title?: string;
  description?: string;
  variant?: "default" | "destructive";
}) {
  const id = Math.random().toString(36).slice(2);
  toasts.push({
    id,
    title: options.title,
    description: options.description,
    variant: options.variant ?? "default",
  });
  notify();
  return id;
}

export function useToast() {
  const [state, setState] = useState<Toast[]>(getToasts);
  useEffect(() => {
    listeners.add(setState);
    return () => {
      listeners.delete(setState);
    };
  }, []);
  return {
    toasts: state,
    toast,
    dismiss: (id: string) => {
      const i = toasts.findIndex((t) => t.id === id);
      if (i !== -1) toasts.splice(i, 1);
      notify();
    },
  };
}
