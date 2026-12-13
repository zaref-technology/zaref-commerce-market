"use client";
import { Play, X } from "lucide-react";
import { useRef, useState } from "react";
import { SETUP_VIDEO } from "@/components/marketing/setup-video";

/**
 * The hero's "Watch the setup" button and the popup it opens. The native dialog handles focus and Escape;
 * the YouTube player exists only while the popup is open, so closing it also stops the video.
 */
export function WatchSetupButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" onClick={show} className="group inline-flex h-12 cursor-pointer items-center gap-2.5 text-sm font-medium text-white sm:text-base" aria-haspopup="dialog">
        <span className="grid size-8 place-items-center rounded-full border border-white/70 transition-colors group-hover:bg-white group-hover:text-black sm:size-10">
          <Play size={14} className="translate-x-px" fill="currentColor" aria-hidden="true" />
        </span>
        Watch the setup
        <span className="hidden text-sm font-normal text-white/80 tabular-nums sm:inline">{SETUP_VIDEO.length}</span>
      </button>

      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(event) => event.target === event.currentTarget && close()}
        aria-label="Setup video"
        className="m-auto w-[min(1120px,calc(100vw-32px),calc((100dvh-136px)*16/9))] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm open:animate-[rise_280ms_var(--ease-standard)]"
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="text-sm text-night-ink-2">A store going live, start to first delivery · In Hindi</p>
          <button type="button" onClick={close} aria-label="Close video" className="grid size-10 shrink-0 place-items-center rounded-full bg-night-3 text-night-ink transition-colors duration-150 hover:bg-white hover:text-night">
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>
        <div className="relative aspect-video overflow-hidden rounded-2xl border border-line-strong bg-black shadow-[0_48px_96px_-24px_rgba(0,0,0,.8)]">
          {open && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${SETUP_VIDEO.id}?autoplay=1&rel=0`}
              title={SETUP_VIDEO.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 size-full"
            />
          )}
        </div>
      </dialog>
    </>
  );
}
