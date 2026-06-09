"use client";

import { useEffect, useState, useCallback } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { motion } from "framer-motion";
import { useMusicPlayer, type Song } from "@/components/ui/MusicPlayerContext";

const songIds = ["idol", "haruhikage", "kickback", "aonosumika", "zankyousanka", "cruelangelthesis"];

function SongCard({ songId, index }: { songId: string; index: number }) {
  const { currentSong, isPlaying, play } = useMusicPlayer();
  const [song, setSong] = useState<Song | null>(null);
  const isActive = currentSong?.id === songId;

  useEffect(() => {
    fetch(`/api/music?id=${songId}`)
      .then(r => r.json())
      .then(d => setSong({ id: d.id, title: d.title, artist: d.artist, gradient: d.gradient, cover: d.cover, bvid: d.bvid }))
      .catch(() => {});
  }, [songId]);

  if (!song) return <div className="h-38 sm:h-48 rounded-3xl bg-gray-100 animate-pulse" />;

  return (
    <ScrollReveal delay={index * 80}>
      <motion.button
        whileHover={{ y: -4 }}
        onClick={() => song.bvid && play(song)}
        className={`group relative w-full overflow-hidden rounded-3xl border border-black/5 bg-white p-4 sm:p-5 text-left shadow-sm transition-shadow hover:shadow-xl ${isActive ? "ring-2 ring-orange-400" : ""}`}
      >
        <div className="mb-3 sm:mb-4 flex h-28 sm:h-36 items-center justify-center rounded-2xl relative overflow-hidden">
          {song.cover ? <img src={song.cover} alt="" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover" /> : <div className={`absolute inset-0 bg-gradient-to-br ${song.gradient}`} />}
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative z-10 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm group-hover:scale-110 group-hover:bg-white/30 transition-all">
            {isActive && isPlaying ? (
              <span className="flex gap-0.5 items-end h-6">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="w-1 rounded-full bg-white animate-bounce" style={{ height: `${8 + i * 6}px`, animationDelay: `${i * 0.15}s`, animationDuration: "0.6s" }} />
                ))}
              </span>
            ) : (
              <svg className="h-7 w-7 sm:h-8 sm:w-8 text-white ml-0.5" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            )}
          </div>
        </div>
        <h4 className={`mb-1 text-sm sm:text-base font-bold tracking-tight ${isActive ? "text-orange-400" : "text-ink"}`}>{song.title}</h4>
        <p className="mb-1 text-xs font-medium text-ink-muted">{song.artist}</p>
        <p className="text-xs text-ink-muted">{!song.bvid ? "未找到音源" : isActive && isPlaying ? "正在播放..." : isActive ? "已暂停" : "点击播放"}</p>
        <div className={`absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-r ${song.gradient} origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />
      </motion.button>
    </ScrollReveal>
  );
}

export default function MusicSection() {
  const { setPlaylist } = useMusicPlayer();
  const [allSongs, setAllSongs] = useState<Song[]>([]);

  // Load all songs into playlist on mount
  useEffect(() => {
    Promise.all(
      songIds.map(id =>
        fetch(`/api/music?id=${id}`)
          .then(r => r.json())
          .then(d => ({ id: d.id, title: d.title, artist: d.artist, gradient: d.gradient, cover: d.cover, bvid: d.bvid }))
          .catch(() => null)
      )
    ).then(results => {
      const songs = results.filter(Boolean) as Song[];
      setAllSongs(songs);
      setPlaylist(songs);
    });
  }, [setPlaylist]);

  return (
    <section id="music" className="w-full px-4 lg:px-16 xl:px-32 2xl:px-44 relative z-10 my-24 lg:my-32">
      <ScrollReveal><SectionHeading title="音乐 / Music" subtitle="好听的日语歌" /></ScrollReveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {songIds.map((id, i) => <SongCard key={id} songId={id} index={i} />)}
      </div>
    </section>
  );
}
