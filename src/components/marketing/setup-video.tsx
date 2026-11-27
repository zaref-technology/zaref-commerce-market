"use client";
import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

/** ZAREF's own setup walkthrough on YouTube, in Hindi. Chapters come from the video's description. */
export const SETUP_VIDEO = {
  id: "UeMBKbIlx5w",
  title: "Apna Online Store Kaise Banaye? Step-by-Step LIVE | Zaref Commerce Tutorial (Hindi)",
  length: "2:30",
  chapters: [
    { at: 6, time: "0:06", label: "Start the store setup" },
    { at: 25, time: "0:25", label: "Choose a theme" },
    { at: 39, time: "0:39", label: "Add products, or import from Excel" },
    { at: 48, time: "0:48", label: "Connect Razorpay for payments" },
    { at: 77, time: "1:17", label: "Add policies and go live" },
    { at: 88, time: "1:28", label: "Change the theme, see the final store" },
    { at: 106, time: "1:46", label: "A customer orders and pays" },
    { at: 124, time: "2:04", label: "Packed, dispatched, delivered" },
  ],
} as const;

/**
 * The player loads from YouTube only when someone presses play or picks a chapter,
 * so the page stays fast and sets no YouTube cookies before then.
 */
export function SetupVideo({ compact = false }: { compact?: boolean }) {
  const [start, setStart] = useState<number | null>(null);
  const playing = start !== null;

  return (
    <div className={cn("grid gap-6", !compact && "lg:grid-cols-12 lg:gap-8")}>
      <div className={cn("relative aspect-video overflow-hidden rounded-2xl border border-line-strong bg-card shadow-[var(--shadow-float)]", !compact && "lg:col-span-8")}>
        {playing ? (
          <iframe
            key={start}
            src={`https://www.youtube-nocookie.com/embed/${SETUP_VIDEO.id}?autoplay=1&rel=0&start=${start}`}
            title={SETUP_VIDEO.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button type="button" onClick={() => setStart(0)} className="group absolute inset-0 block size-full text-left" aria-label={`Play the setup video, ${SETUP_VIDEO.length}, in Hindi`}>
            <Image src="/video/setup-thumbnail.webp" alt="" fill sizes="(min-width: 1024px) 800px, 100vw" className="object-cover" />
            <span className="absolute bottom-3 left-3 flex h-10 items-center gap-2.5 rounded-full bg-night/90 pl-1.5 pr-4 text-sm font-medium sm:h-12 sm:gap-3 sm:pl-2 sm:pr-5 sm:text-[15px] text-night-ink shadow-[0_12px_32px_-8px_rgba(0,0,0,.6)] backdrop-blur-sm transition-[background-color,transform] duration-150 ease-standard group-hover:bg-night group-active:scale-[.98] sm:bottom-6 sm:left-6">
              <span className="grid size-7 place-items-center rounded-full bg-night-ink text-night sm:size-8">
                <Play size={14} strokeWidth={2} fill="currentColor" className="translate-x-px" aria-hidden="true" />
              </span>
              Watch the setup
              <span className="font-mono text-xs text-night-ink-2">{SETUP_VIDEO.length}</span>
            </span>
          </button>
        )}
      </div>

      <ol className={cn("border-t border-line-strong", !compact && "lg:col-span-4 lg:self-start", compact && "sm:grid sm:grid-cols-2 sm:gap-x-8")} aria-label="Chapters">
        {SETUP_VIDEO.chapters.map((chapter) => (
          <li key={chapter.at}>
            <button
              type="button"
              onClick={() => setStart(chapter.at)}
              aria-current={start === chapter.at ? "true" : undefined}
              className={cn(
                "flex min-h-11 w-full items-center gap-4 border-b border-line text-left text-[15px] transition-colors duration-150",
                start === chapter.at ? "text-accent" : "text-ink-2 hover:text-ink",
              )}
            >
              <span className={cn("w-9 shrink-0 font-mono text-xs tabular-nums", start === chapter.at ? "text-accent" : "text-ink-3")}>{chapter.time}</span>
              {chapter.label}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
