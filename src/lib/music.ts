"use client";
import { media } from "@/data/media";

/**
 * Tiny music controller.
 * - If /public/music/timeless.mp3 exists → plays it with an <audio> element (+ analyser for visuals).
 * - Otherwise → falls back to the official YouTube video (IFrame API) shown in the music dock.
 */

type Mode = "checking" | "local" | "youtube";
type Listener = () => void;

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

class Music {
  mode: Mode = "checking";
  playing = false;
  ready = false;
  audio: HTMLAudioElement | null = null;
  analyser: AnalyserNode | null = null;
  freq = new Uint8Array(64);
  yt: any = null;
  private listeners = new Set<Listener>();
  private wantPlay = false;
  private ctx: AudioContext | null = null;

  subscribe(l: Listener) {
    this.listeners.add(l);
    return () => this.listeners.delete(l);
  }
  private emit() {
    this.listeners.forEach((l) => l());
  }

  async init() {
    if (this.mode !== "checking" || typeof window === "undefined") return;
    try {
      const res = await fetch(media.music.localSrc, { method: "HEAD" });
      const type = res.headers.get("content-type") || "";
      if (res.ok && !type.includes("text/html")) {
        this.mode = "local";
        const a = new Audio(media.music.localSrc);
        a.loop = true;
        a.volume = 0.55;
        a.crossOrigin = "anonymous";
        a.preload = "auto";
        this.audio = a;
        this.ready = true;
        this.emit();
        return;
      }
    } catch {
      /* fall through */
    }
    this.mode = "youtube";
    this.emit();
  }

  /** Called by the dock once the YT container exists in the DOM. */
  mountYouTube(el: HTMLElement) {
    if (this.yt) return;
    const create = () => {
      const target = document.createElement("div");
      el.appendChild(target);
      this.yt = new window.YT.Player(target, {
        videoId: media.music.youtubeId,
        width: "100%",
        height: "100%",
        playerVars: { autoplay: 0, controls: 0, loop: 1, playlist: media.music.youtubeId, modestbranding: 1, rel: 0, playsinline: 1 },
        events: {
          onReady: () => {
            this.ready = true;
            this.yt.setVolume(55);
            if (this.wantPlay) this.yt.playVideo();
            this.emit();
          },
          onStateChange: (e: any) => {
            this.playing = e.data === 1;
            this.emit();
          },
        },
      });
    };
    if (window.YT?.Player) create();
    else {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        create();
      };
      if (!document.getElementById("yt-api")) {
        const s = document.createElement("script");
        s.id = "yt-api";
        s.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(s);
      }
    }
  }

  private setupAnalyser() {
    if (!this.audio || this.ctx) return;
    try {
      this.ctx = new AudioContext();
      const src = this.ctx.createMediaElementSource(this.audio);
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      src.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    } catch {
      this.analyser = null;
    }
  }

  /** Must be called from a user gesture (click). */
  play() {
    this.wantPlay = true;
    if (this.mode === "local" && this.audio) {
      this.setupAnalyser();
      this.ctx?.resume();
      this.audio.play().then(() => {
        this.playing = true;
        this.emit();
      }).catch(() => {});
    } else if (this.mode === "youtube" && this.yt?.playVideo) {
      this.yt.playVideo();
    }
  }

  pause() {
    this.wantPlay = false;
    if (this.mode === "local" && this.audio) {
      this.audio.pause();
      this.playing = false;
      this.emit();
    } else if (this.yt?.pauseVideo) this.yt.pauseVideo();
  }

  toggle() {
    if (this.playing) this.pause();
    else this.play();
  }

  /** 0..1 level for visuals. */
  level(t: number) {
    if (this.analyser && this.playing) {
      this.analyser.getByteFrequencyData(this.freq);
      let s = 0;
      for (let i = 0; i < 16; i++) s += this.freq[i];
      return s / (16 * 255);
    }
    // fake beat (~ 120bpm) when we cannot read the YouTube stream
    return this.playing ? 0.35 + 0.25 * Math.pow(Math.max(0, Math.sin(t * Math.PI * 2)), 8) : 0;
  }
}

export const music = new Music();
