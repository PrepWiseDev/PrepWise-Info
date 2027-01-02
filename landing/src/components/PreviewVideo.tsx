"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Play, Pause } from "lucide-react";

const CAPTION =
  "A short screen recording of PrepWise: asking the assistant a question, checking the pantry, opening a recipe, building a shopping list, scanning a receipt, saving a recipe from a social post and planning the week on the calendar.";

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReduced = () => window.matchMedia(QUERY).matches;

export default function PreviewVideo() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, () => false);
  const [playing, setPlaying] = useState(false);
  const [near, setNear] = useState(false);

  // Apple's engine (every iPad and iPhone browser, and Safari) gets the H.264
  // file, never the WebM listed first: an iPad drew the playing picture tiny
  // inside a full-size element. Set on the element, not by reordering the
  // sources, which the release page check reads in order. Must stay above the
  // play effect.
  useEffect(() => {
    const v = videoRef.current;
    const mp4 = v?.querySelector('source[type="video/mp4"]')?.getAttribute("src");
    if (v && mp4 && navigator.vendor.startsWith("Apple")) v.src = mp4;
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setNear(entry.isIntersecting),
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (near && !reduced) {
      v.preload = "auto";
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [near, reduced]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.preload = "auto";
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  return (
    <section
      id="preview"
      ref={sectionRef}
      className="py-20 px-6"
      aria-labelledby="preview-heading"
    >
      <div className="mx-auto max-w-5xl flex flex-col md:flex-row items-center gap-10 md:gap-16">
        <div className="text-center md:text-left md:flex-1">
          <h2 id="preview-heading" className="text-3xl sm:text-4xl font-bold mb-4">
            Ask. Get an answer. Cook.
          </h2>
          <p className="text-pw-text-subtle max-w-md mx-auto md:mx-0">
            Ask the assistant what to make, check your pantry, open the recipe,
            build the shopping list and plan the week. Watch it in under a
            minute.
          </p>
        </div>

        <div className="relative w-full max-w-[260px] sm:max-w-[300px] shrink-0 rounded-[2rem] overflow-hidden border border-pw-border-soft bg-pw-bg-card shadow-2xl shadow-black/40">
          <video
            ref={videoRef}
            width={540}
            height={1170}
            muted
            playsInline
            loop
            autoPlay={false}
            preload="none"
            poster="/video/prepwise-preview-poster-540x1170.webp"
            aria-label={CAPTION}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="block w-full h-auto"
            style={{ aspectRatio: "540 / 1170" }}
          >
            <source src="/video/prepwise-preview-540x1170.webm" type="video/webm" />
            <source src="/video/prepwise-preview-540x1170.mp4" type="video/mp4" />
          </video>
          {reduced && (
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause the preview video" : "Play the preview video"}
              className="absolute bottom-3 right-3 flex items-center justify-center w-11 h-11 rounded-full border border-pw-border-soft bg-pw-bg-card/80 backdrop-blur text-pw-text hover:text-pw-accent transition-colors"
            >
              {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
