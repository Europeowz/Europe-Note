"use client";

import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { MusicPlayerProvider } from "@/components/ui/MusicPlayerContext";
import MusicPlayer from "@/components/ui/MusicPlayer";

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <MusicPlayerProvider>
        {children}
        <MusicPlayer />
      </MusicPlayerProvider>
    </ThemeProvider>
  );
}
