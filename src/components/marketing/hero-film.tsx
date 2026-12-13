"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const portraitQuery = "(max-aspect-ratio: 4/5)";

function playFilm(film: HTMLVideoElement) {
  const source = window.matchMedia(portraitQuery).matches ? "/video/merchant-mobile.mp4" : "/video/merchant-desktop.mp4";
  if (film.getAttribute("src") !== source) film.src = source;
  // Browsers can decline autoplay. The poster and play control stay available.
  void film.play().catch(() => {});
}

export function HeroFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const pausedByUser = useRef(false);

  useEffect(() => {
    const film = video.current;
    if (!film) return;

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
