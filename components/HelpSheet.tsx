"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icon";

export type HelpSection = { icon: string; label: string; text: string };

/**
 * Bottom-sheet "what is this screen for" explainer. Reused across pages so every
 * screen can answer: what is this, what should I expect, how do I use it, and
 * where do I go if I have a question.
 */
export function HelpSheet({
  open,
  onClose,
  title,
  subtitle,
  sections,
  footerHref,
  footerLabel,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  sections: HelpSection[];
  footerHref?: string;
  footerLabel?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]" onClick={onClose} />
      <div className="reveal-up relative z-10 max-h-[85dvh] w-full max-w-app overflow-y-auto rounded-t-[2rem] border border-line bg-card p-6 pb-8 shadow-card">
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-card-2" />
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="h-title text-xl text-ink">{title}</h2>
            {subtitle ? <p className="mt-1 text-sm text-muted">{subtitle}</p> : null}
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-card-2 text-ink"
          >
            <Icon name="X" className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {sections.map((s, i) => (
            <div key={i} className="flex gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon name={s.icon} className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-bold text-ink">{s.label}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted">{s.text}</p>
              </div>
            </div>
          ))}
        </div>

        {footerHref ? (
          <Link href={footerHref} onClick={onClose} className="btn-primary mt-6 w-full">
            {footerLabel}
            <Icon name="ArrowRight" className="h-4 w-4" />
          </Link>
        ) : null}
      </div>
    </div>
  );
}

/** Small "?" affordance for page headers — opens the HelpSheet. */
export function HelpButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label="What is this page for?"
      className="grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-ink"
    >
      <Icon name="HelpCircle" className="h-[18px] w-[18px]" />
    </button>
  );
}
