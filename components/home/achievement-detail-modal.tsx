"use client";

import { useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { X, ExternalLink } from "lucide-react";
import type { Achievement } from "@/content/achievements";

// ─── Props ───────────────────────────────────────────────────────────────────

interface AchievementDetailModalProps {
  achievement: Achievement;
  onClose: () => void;
}

// ─── Component ───────────────────────────────────────────────────────────────

export function AchievementDetailModal({
  achievement,
  onClose,
}: AchievementDetailModalProps) {
  const activeLinks = achievement.links.filter((l) => l.url.length > 0);

  // ── Escape key handler ───────────────────────────────────────────────────
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  // ── Lock body scroll + bind Escape ───────────────────────────────────────
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = original;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyDown]);

  // ── Backdrop click handler ───────────────────────────────────────────────
  const handleBackdropClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose],
  );

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={achievement.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      onClick={handleBackdropClick}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />

      {/* Card */}
      <div className="relative z-10 w-full max-w-lg overflow-y-auto rounded-lg border border-border bg-card p-6 shadow-lg max-h-[85vh]">
        {/* Header: badge + close */}
        <div className="mb-4 flex items-start justify-between gap-3">
          <span className="inline-flex shrink-0 items-center rounded-full border border-border bg-muted/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide leading-none text-muted-foreground">
            {achievement.badge}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Title */}
        <h3 className="mb-1 text-base font-semibold leading-snug text-foreground">
          {achievement.title}
        </h3>

        {/* Organization + year */}
        <p className="mb-4 font-mono text-[11px] leading-none tracking-wide text-muted-foreground/70">
          {achievement.organization}
          <span className="mx-1.5 opacity-40">·</span>
          {achievement.year}
        </p>

        {/* Details paragraph */}
        <p className="mb-5 text-[13px] leading-relaxed text-muted-foreground">
          {achievement.details}
        </p>

        {/* Highlights */}
        {achievement.highlights.length > 0 && (
          <div className="mb-5">
            <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              Key Highlights
            </h4>
            <ul className="space-y-2">
              {achievement.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 text-[13px] leading-relaxed text-muted-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 size-1 shrink-0 rounded-full bg-muted-foreground/40"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tags */}
        {achievement.tags.length > 0 && (
          <div className="mb-5 flex flex-wrap gap-1.5">
            {achievement.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded border border-border/60 bg-muted/40 px-2 py-0.75 font-mono text-[10px] leading-none text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Links */}
        {activeLinks.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4">
            {activeLinks.map((link) => (
              <Link
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <ExternalLink className="size-3 shrink-0" aria-hidden="true" />
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
