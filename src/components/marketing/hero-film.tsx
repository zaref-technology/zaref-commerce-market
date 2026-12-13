"use client";

import { Pause, Play } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

const portraitQuery = "(max-aspect-ratio: 4/5)";

// Both edits cut to the next merchant at 3, 6, 9 and 12 seconds.
const sceneSeconds = 3;
const headlines = [
  ["Take your brand", "across India."],
  ["Run your store", "from anywhere."],
  ["Launch your", "next collection."],
  ["Track orders", "door to door."],
  ["Turn your craft", "into a business."],
] as const;

function followScenes(film: HTMLVideoElement, onChange: (scene: number) => void) {
  let current = 0;
  const sync = (seconds: number) => {
    const next = Math.min(Math.floor(seconds / sceneSeconds), headlines.length - 1);
    if (next === current) return;
    current = next;
    onChange(next);
  };

  if (!film.requestVideoFrameCallback) {
    const onTimeUpdate = () => sync(film.currentTime);
    film.addEventListener("timeupdate", onTimeUpdate);
    return () => film.removeEventListener("timeupdate", onTimeUpdate);
  }

  // Use the displayed frame so buffering, pauses and loops keep the copy in sync.
  const onFrame: VideoFrameRequestCallback = (_, { mediaTime }) => {
    sync(mediaTime);
    frame = film.requestVideoFrameCallback(onFrame);
  };
  let frame = film.requestVideoFrameCallback(onFrame);
  return () => film.cancelVideoFrameCallback(frame);
}

function playFilm(film: HTMLVideoElement) {
  const source = window.matchMedia(portraitQuery).matches ? "/video/merchant-mobile.mp4" : "/video/merchant-desktop.mp4";
  if (film.getAttribute("src") !== source) film.src = source;
  // Browsers can decline autoplay. The poster and play control stay available.
  void film.play().catch(() => {});
}

export function HeroFilm({ children }: { children: ReactNode }) {
  const video = useRef<HTMLVideoElement>(null);
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const pausedByUser = useRef(false);
  const headline = headlines[failed ? 0 : scene];

  useEffect(() => {
    const film = video.current;
    if (!film) return;

    const stopFollowing = followScenes(film, setScene);
    const portrait = window.matchMedia(portraitQuery);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let visible = false;

    const syncPlayback = () => {
      if (!visible || document.hidden || pausedByUser.current || reducedMotion.matches || connection?.saveData) {
        film.pause();
      } else {
        playFilm(film);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(film);
    portrait.addEventListener("change", syncPlayback);
    reducedMotion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      stopFollowing();
      observer.disconnect();
      portrait.removeEventListener("change", syncPlayback);
      reducedMotion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, []);

  const toggle = () => {
    const film = video.current;
    if (!film) return;
    pausedByUser.current = !film.paused;
    if (film.paused) playFilm(film);
    else film.pause();
  };

  return (
    <>
      <div className="hero-copy mx-auto flex min-h-[min(100svh,64rem)] max-w-310 flex-col justify-end px-5 pt-24 pb-[max(3rem,8svh)] sm:px-8 lg:pb-[max(4rem,10svh)]">
        <h1
          id="hero-title"
          className="text-[clamp(2.5rem,11.4vw,5rem)] leading-[0.99] font-medium tracking-[-0.045em] sm:text-[clamp(4rem,7vw,6.5rem)]"
        >
          <span key={headline[0]}>
            <span className="hero-line">{headline[0]}</span>{" "}
            <span className="hero-line">{headline[1]}</span>
          </span>
        </h1>
        {children}
      </div>
      <div className="hero-film absolute inset-0 -z-10" aria-hidden="true">
        <video
          ref={video}
          muted
          playsInline
          loop
          preload="none"
          className="size-full object-cover object-[center_30%]"
          style={{ opacity: failed ? 0 : 1 }}
          onPlaying={() => { setPlaying(true); setFailed(false); }}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
        />
      </div>
      {!failed && (
        <button
          type="button"
          aria-label={playing ? "Pause background video" : "Play background video"}
          onClick={toggle}
          className="absolute top-20 right-5 grid size-11 cursor-pointer place-items-center rounded-full border border-white/50 bg-black/20 text-white transition-colors hover:bg-black/60 sm:top-auto sm:right-[max(2rem,calc((100%-73.5rem)/2))] sm:bottom-[max(3rem,8svh)] lg:bottom-[max(4rem,10svh)]"
        >
          {playing ? <Pause size={16} fill="currentColor" aria-hidden="true" /> : <Play size={16} fill="currentColor" aria-hidden="true" />}
        </button>
      )}
    </>
  );
}
