import HeroSection from "@/components/sections/HeroSection";
import InfluencerSection from "@/components/sections/InfluencerSection";
import CodeSection from "@/components/sections/CodeSection";
import GameSection from "@/components/sections/GameSection";
import MusicSection from "@/components/sections/MusicSection";
import AISection from "@/components/sections/AISection";
import BooksSection from "@/components/sections/BooksSection";
import ScheduleSection from "@/components/sections/ScheduleSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <div className="section-divider" />
      <InfluencerSection />
      <div className="section-divider" />
      <CodeSection />
      <div className="section-divider" />
      <GameSection />
      <div className="section-divider" />
      <MusicSection />
      <div className="section-divider" />
      <AISection />
      <div className="section-divider" />
      <BooksSection />
      <div className="section-divider" />
      <ScheduleSection />
    </>
  );
}
