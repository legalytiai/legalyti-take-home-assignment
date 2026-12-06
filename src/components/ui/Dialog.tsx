"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

/** A modal dialog on the native <dialog> element. Escape and the X button close it. */
export function Dialog({
  open,
  onClose,
  title,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      className="m-auto w-full max-w-md rounded-lg border border-hairline bg-card p-0 text-ink shadow-xl backdrop:bg-black/30"
    >
      <div className="flex items-center justify-between border-b border-hairline px-4 py-3">
        <h2 className="text-lg font-semibold">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="rounded-md p-1 text-secondary hover:bg-nav"
        >
          <X size={16} aria-hidden />
        </button>
      </div>
      <div className="px-4 py-4">{children}</div>
      {footer ? (
        <div className="flex justify-end gap-2 border-t border-hairline px-4 py-3">{footer}</div>
      ) : null}
    </dialog>
  );
}
