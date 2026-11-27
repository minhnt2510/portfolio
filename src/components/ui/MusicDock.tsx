"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { music } from "@/lib/music";
import { media } from "@/data/media";

function useMusic() {
  return useSyncExternalStore(
    (cb) => music.subscribe(cb),
    () => `${music.mode}|${music.playing}|${music.ready}`,
    () => "checking|false|false",
  );
}

export default function MusicDock({ visible }: { visible: boolean }) {
  const snap = useMusic();
  const [mode, playingStr] = snap.split("|");
  const playing = playingStr === "true";
  const yt = useRef<HTMLDivElement>(null);
  const bars = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    music.init();
  }, []);
  useEffect(() => {
    if (mode === "youtube" && yt.current) {
      music.mountYouTube(yt.current);
    }
  }, [mode]);

  // equalizer bars
  useEffect(() => {
    let raf = 0;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      const el = bars.current;
      if (!el) return;
      const lv = music.level(t / 1000);
      Array.from(el.children).forEach((b, i) => {
        const v = music.analyser && music.playing ? music.freq[i * 3 + 2] / 255 : playing ? 0.25 + 0.6 * Math.abs(Math.sin(t / 240 + i * 1.3)) * (0.6 + lv) : 0.12;
        (b as HTMLElement).style.transform = `scaleY(${Math.max(0.1, Math.min(1, v))})`;
      });
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  return (
    <div className={`music-dock music-dock--${mode === "youtube" ? "yt" : "local"} ${visible ? "is-visible" : ""} ${open ? "is-open" : ""}`}>
      {/* the YouTube player must stay visible while it plays — shown in the expanded panel */}
      <div className="music-dock__video" onClick={() => !open && music.toggle()}>
        <div ref={yt} className="music-dock__yt" />
        {mode === "local" && <div className="music-dock__local">♪ playing /music/timeless.mp3</div>}
      </div>
      <div className="music-dock__bar">
        <button className={`music-dock__disc ${playing ? "is-spinning" : ""}`} onClick={() => music.toggle()} aria-label={playing ? "Pause music" : "Play music"}>
          <span className="music-dock__disc-label">{playing ? "❚❚" : "▶"}</span>
        </button>
        <div className="music-dock__meta" onClick={() => setOpen((o) => !o)}>
          <span className="music-dock__title">{media.music.title}</span>
          <span className="music-dock__artist">{media.music.artist}</span>
        </div>
        <div className="music-dock__eq" ref={bars}>
          {Array.from({ length: 6 }).map((_, i) => (
            <i key={i} />
          ))}
        </div>
        <button className="music-dock__toggle" onClick={() => setOpen((o) => !o)} aria-label="Show player">
          {open ? "▾" : "▴"}
        </button>
      </div>
    </div>
  );
}
