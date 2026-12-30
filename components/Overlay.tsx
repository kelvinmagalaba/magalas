"use client";
import { useEffect, useRef, type ReactNode } from "react";

// Native dialog handles focus containment, Escape, and restoring focus to the opener.
export default function Overlay({
  label,
  close,
  kind,
  children,
}: {
  label: string;
  close: () => void;
  kind: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    d.showModal();
    d.querySelector<HTMLElement>("[data-focus]")?.focus();
    return () => {
      d.close();
      document.body.style.overflow = overflow;
      window.__lenis?.start();
    };
  }, []);
  return (
    <dialog
      className={"mx-dialog " + kind}
      aria-label={label}
      ref={ref}
      data-lenis-prevent=""
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          close();
        }
      }}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="mx-sheet">
        <div className="mx-top">
          <span className="mx-label">{label}</span>
          <button className="mx-close" aria-label="Close" onClick={close}>
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="M5 5l14 14M5 19 19 5" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
