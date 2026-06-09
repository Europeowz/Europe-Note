"use client";

import { createContext, useContext, useState, useRef, useCallback, useEffect, type ReactNode } from "react";

export interface Song {
  id: string;
  title: string;
  artist: string;
  gradient: string;
  cover: string;
  bvid: string;
}

interface Ctx {
  playlist: Song[];
  currentSong: Song | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  hasError: boolean;
  setPlaylist(s: Song[]): void;
  play(s: Song): void;
  togglePlay(): void;
  next(): void;
  prev(): void;
  seek(t: number): void;
  setVolume(v: number): void;
}
const Ctx = createContext<Ctx | null>(null);
export const useMusicPlayer = () => { const c = useContext(Ctx); if (!c) throw new Error("no provider"); return c; };

export function MusicPlayerProvider({ children }: { children: ReactNode }) {
  const [playlist, setPlaylist] = useState<Song[]>([]);
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.7);
  const [hasError, setHasError] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const retryCount = useRef(0);

  const setVolume = useCallback((v: number) => { setVolumeState(v); if (audioRef.current) audioRef.current.volume = v; }, []);
  const playFn = useCallback((s: Song) => { setCurrentSong(s); setCurrentTime(0); setDuration(0); setIsPlaying(true); setHasError(false); retryCount.current = 0; }, []);
  const togglePlay = useCallback(() => { const a = audioRef.current; if (!a) return; if (hasError) { setHasError(false); retryCount.current = 0; a.load(); a.play().catch(() => {}); return; } a.paused ? a.play() : a.pause(); }, [hasError]);
  const next = useCallback(() => { if (!currentSong || !playlist.length) return; const i = playlist.findIndex(s => s.id === currentSong.id); playFn(playlist[(i + 1) % playlist.length]); setHasError(false); retryCount.current = 0; }, [currentSong, playlist, playFn]);
  const prev = useCallback(() => { if (!currentSong || !playlist.length) return; const i = playlist.findIndex(s => s.id === currentSong.id); playFn(playlist[(i - 1 + playlist.length) % playlist.length]); setHasError(false); retryCount.current = 0; }, [currentSong, playlist, playFn]);
  const seek = useCallback((t: number) => { if (audioRef.current) { audioRef.current.currentTime = t; setCurrentTime(t); } }, []);

  useEffect(() => {
    if (!currentSong?.bvid) return;
    const a = audioRef.current;
    if (!a) return;
    retryCount.current = 0;
    setHasError(false);
    a.src = `/api/music/stream?bvid=${currentSong.bvid}`;
    a.load();
    a.play().catch(() => {});
  }, [currentSong]);

  useEffect(() => {
    const a = new Audio(); a.volume = volume; a.preload = "auto";
    a.addEventListener("loadedmetadata", () => setDuration(a.duration));
    a.addEventListener("timeupdate", () => setCurrentTime(a.currentTime));
    a.addEventListener("play", () => setIsPlaying(true));
    a.addEventListener("pause", () => setIsPlaying(false));
    a.addEventListener("ended", () => { setIsPlaying(false); setCurrentTime(0); });
    a.addEventListener("error", () => {
      setIsPlaying(false);
      retryCount.current += 1;
      if (retryCount.current >= 2) {
        setHasError(true);
      } else {
        setTimeout(() => { a.load(); a.play().catch(() => {}); }, 1000);
      }
    });
    audioRef.current = a;
    return () => { a.pause(); a.src = ""; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [volume]);

  return <Ctx.Provider value={{ playlist, currentSong, isPlaying, currentTime, duration, volume, hasError, setPlaylist, play: playFn, togglePlay, next, prev, seek, setVolume }}>{children}</Ctx.Provider>;
}
