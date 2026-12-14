"use client";

import { Plus, X } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useRef, type ReactNode } from "react";

export interface FeaturePreview {
  intro: string;
  photo: StaticImageData;
  position: string;
  preview: ReactNode;
}

type FeatureCardProps = FeaturePreview & { title: string; children: ReactNode };

export function FeatureCard({ title, intro, photo, position, preview, children }: FeatureCardProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <h3 className="h-full">
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
          className="group relative isolate flex size-full min-h-72 cursor-pointer items-end justify-between gap-2 overflow-hidden rounded-3xl bg-night-3 p-5 text-left text-white sm:min-h-80 lg:min-h-84 @xs:p-6 @md:p-7"
        >
          <Image
            src={photo}
            alt=""
            fill
            unoptimized
            style={{ objectPosition: position }}
            className="-z-20 object-cover duration-700 ease-standard motion-safe:transition-transform motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
          />
          <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/10 via-55% to-transparent" />
          {preview}
          <span className="flex min-h-10 items-center text-[clamp(1.25rem,6.8cqw,1.875rem)] leading-[1.1] font-medium tracking-[-.035em] text-balance">{title}</span>
          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/35 bg-white/15 backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-black group-focus-visible:bg-white group-focus-visible:text-black">
            <Plus size={21} strokeWidth={1.7} aria-hidden="true" />
          </span>
        </button>
      </h3>

      <dialog
        ref={dialog}
        aria-label={title}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        className="m-auto w-[min(55rem,92vw)] max-w-none overflow-hidden rounded-3xl bg-page text-ink shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm open:motion-safe:animate-[rise_280ms_var(--ease-standard)]"
      >
        <div className="grid md:grid-cols-[2fr_3fr]">
          <div className="relative hidden md:block">
            <Image src={photo} alt="" fill unoptimized style={{ objectPosition: position }} className="object-cover" />
          </div>
          <div className="flex max-h-[90dvh] flex-col px-5 sm:px-8">
            <div className="flex items-center justify-between gap-2 pt-5 sm:pt-7">
              <h3 className="text-2xl leading-tight font-medium tracking-[-.035em] sm:text-3xl">{title}</h3>
              <button type="button" aria-label="Close features" onClick={() => dialog.current?.close()} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-card transition-colors hover:bg-raised">
                <X size={19} aria-hidden="true" />
              </button>
            </div>
            <div className="-mx-1 overflow-y-auto overscroll-contain px-1 pt-3 pb-5 sm:pb-7">
              <p className="mb-5 text-[15px] leading-relaxed text-pretty text-ink-2">{intro}</p>
              {children}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
