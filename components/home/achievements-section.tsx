"use client";

import { useState } from "react";
import type { Achievement } from "@/content/achievements";
import { SectionHeading } from "@/components/home/section-heading";
import { AchievementDetailModal } from "@/components/home/achievement-detail-modal";

// ─── Sub-component: single achievement row ───────────────────────────────────

interface AchievementRowProps {
  achievement: Achievement;
  onSelect: (achievement: Achievement) => void;
}

function AchievementRow({ achievement, onSelect }: AchievementRowProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(achievement)}
      className="group w-full cursor-pointer py-5 text-left transition-colors duration-150 first:pt-0 last:pb-0 hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:rounded"
    >
      {/* Top line: title + badge */}
      <div className="mb-1 flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
        <h3 className="text-sm font-semibold leading-snug text-foreground group-hover:text-foreground/90">
          {achievement.title}
        </h3>
        <span className="inline-flex shrink-0 items-center rounded-full border border-border bg-muted/50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide leading-none text-muted-foreground">
          {achievement.badge}
        </span>
      </div>

      {/* Organization + year */}
      <p className="mb-2 font-mono text-[11px] leading-none tracking-wide text-muted-foreground/70">
        {achievement.organization}
        <span className="mx-1.5 opacity-40">·</span>
        {achievement.year}
      </p>

      {/* Summary */}
      <p className="text-[13px] leading-relaxed text-muted-foreground">
        {achievement.summary}
      </p>
    </button>
  );
}

// ─── Main section ────────────────────────────────────────────────────────────

interface AchievementsSectionProps {
  achievements: readonly Achievement[];
}

export function AchievementsSection({ achievements }: AchievementsSectionProps) {
  const [selected, setSelected] = useState<Achievement | null>(null);

  return (
    <section
      id="achievements"
      aria-label="Achievements"
      className="mx-auto max-w-3xl px-4 py-16 sm:px-6"
    >
      <SectionHeading label="Achievements" />

      <div className="divide-y divide-border">
        {achievements.map((achievement) => (
          <AchievementRow
            key={achievement.id}
            achievement={achievement}
            onSelect={setSelected}
          />
        ))}
      </div>

      {selected && (
        <AchievementDetailModal
          achievement={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
