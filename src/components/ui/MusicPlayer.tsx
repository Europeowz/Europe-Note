"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMusicPlayer } from "./MusicPlayerContext";

function formatTime(s: number): string {
  if (!s || !isFinite(s)) return "00:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
}

export default function MusicPlayer() {
  const {
    playlist,
    currentSong,
    isPlaying,
    currentTime,
    duration,
    volume,
    hasError,
    play,
    togglePlay,
    next,
    prev,
    seek,
    setVolume,
  } = useMusicPlayer();
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [showVolume, setShowVolume] = useState(false);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <AnimatePresence>
      {currentSong && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-50"
        >
          <div className="relative overflow-hidden">
            {currentSong.cover && (
              <img
                src={currentSong.cover}
                alt=""
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover scale-110"
                style={{ filter: "blur(40px) brightness(0.4)" }}
              />
            )}
            <div className="absolute inset-0 bg-black/50" />

            <div className="relative flex flex-col">
              {/* 进度条 */}
              <div
                className="h-1 w-full cursor-pointer bg-white/10 hover:h-2 transition-all group"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  seek((e.clientX - rect.left) / rect.width * duration);
                }}
              >
                <div
                  className="h-full bg-orange-400 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="flex items-center gap-4 px-4 py-3 lg:px-16 xl:px-32 2xl:px-44">
                {/* 专辑封面 */}
                <div className="h-14 w-14 shrink-0 rounded-xl overflow-hidden shadow-xl">
                  {currentSong.cover ? (
                    <img src={currentSong.cover} alt={currentSong.title} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                  ) : (
                    <div className={`h-full w-full bg-gradient-to-br ${currentSong.gradient} flex items-center justify-center`}>
                      <svg className="h-6 w-6 text-white/50" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
                    </div>
                  )}
                </div>

                {/* 歌曲信息 */}
                <div className="min-w-0 w-36 lg:w-48">
                  <p className="text-sm font-bold text-white truncate">{hasError ? "音源加载失败" : currentSong.title}</p>
                  <p className="text-xs text-white/50 truncate">{hasError ? "B站音源可能已失效，请尝试切歌" : currentSong.artist}</p>
                </div>

                {/* 控制按钮 */}
                <div className="flex items-center gap-3">
                  <button onClick={prev} className="text-white/60 hover:text-white transition-colors p-1" title="上一首" disabled={playlist.length <= 1}>
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
                  </button>
                  <button
                    onClick={togglePlay}
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-white transition-all shadow-lg ${hasError ? "bg-red-500 hover:bg-red-600" : "bg-orange-400 hover:bg-orange-500 hover:scale-105"}`}
                    title={hasError ? "重试" : isPlaying ? "暂停" : "播放"}
                  >
                    {hasError ? (
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>
                    ) : isPlaying ? (
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                    ) : (
                      <svg className="h-5 w-5 ml-0.5" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                    )}
                  </button>
                  <button onClick={next} className="text-white/60 hover:text-white transition-colors p-1" title="下一首" disabled={playlist.length <= 1}>
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
                  </button>
                </div>

                {/* 时间 + 进度条 */}
                <div className="hidden md:flex flex-1 items-center gap-2 max-w-md">
                  <span className="text-xs text-white/40 w-11 text-right tabular-nums">{formatTime(currentTime)}</span>
                  <div
                    className="relative h-1.5 flex-1 cursor-pointer rounded-full bg-white/15 hover:h-2 transition-all group"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      seek((e.clientX - rect.left) / rect.width * duration);
                    }}
                  >
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-white/80 transition-all"
                      style={{ width: `${progress}%` }}
                    />
                    <div
                      className="absolute top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-white opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                      style={{ left: `${progress}%`, marginLeft: -7 }}
                    />
                  </div>
                  <span className="text-xs text-white/40 w-11 tabular-nums">{formatTime(duration)}</span>
                </div>

                {/* 音量 */}
                <div className="hidden sm:flex items-center relative">
                  <button
                    onClick={() => setShowVolume(!showVolume)}
                    className="text-white/60 hover:text-white transition-colors p-1"
                    title="音量"
                  >
                    {volume === 0 ? (
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>
                    ) : volume < 0.5 ? (
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/></svg>
                    ) : (
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
                    )}
                  </button>
                  {showVolume && (
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 p-3 rounded-xl bg-slate-800/95 backdrop-blur-xl border border-white/10 shadow-2xl">
                      <div
                        className="relative h-24 w-1.5 cursor-pointer rounded-full bg-white/15"
                        onClick={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          setVolume(1 - (e.clientY - rect.top) / rect.height);
                        }}
                      >
                        <div
                          className="absolute bottom-0 left-0 right-0 rounded-full bg-orange-400"
                          style={{ height: `${volume * 100}%` }}
                        />
                        <div
                          className="absolute left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-white shadow-md"
                          style={{ bottom: `${volume * 100}%`, marginBottom: -6 }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* 播放列表 */}
                <button
                  onClick={() => setShowPlaylist(!showPlaylist)}
                  className={`p-1 transition-colors ${showPlaylist ? "text-orange-400" : "text-white/60 hover:text-white"}`}
                  title="播放列表"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z"/></svg>
                </button>
              </div>

              {/* 播放列表 */}
              <AnimatePresence>
                {showPlaylist && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-t border-white/5 bg-black/70 backdrop-blur-xl"
                  >
                    <div className="px-4 py-2 lg:px-16 xl:px-32 2xl:px-44 max-h-56 overflow-y-auto">
                      <p className="text-xs text-white/30 mb-2 pl-3">播放列表 · {playlist.length} 首</p>
                      {playlist.map((song) => (
                        <button
                          key={song.id}
                          onClick={() => { play(song); setShowPlaylist(false); }}
                          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors hover:bg-white/10 ${
                            currentSong.id === song.id ? "bg-white/10" : ""
                          }`}
                        >
                          <div className="h-9 w-9 shrink-0 rounded-lg overflow-hidden">
                            {song.cover ? (
                              <img src={song.cover} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                            ) : (
                              <div className={`h-full w-full bg-gradient-to-br ${song.gradient}`} />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className={`text-sm truncate ${currentSong.id === song.id ? "text-orange-400 font-medium" : "text-white"}`}>
                              {song.title}
                            </p>
                            <p className="text-xs text-white/50 truncate">{song.artist}</p>
                          </div>
                          {currentSong.id === song.id && (
                            <span className={`text-xs shrink-0 ${hasError ? "text-red-400" : "text-orange-400"}`}>{hasError ? "加载失败" : "播放中"}</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

