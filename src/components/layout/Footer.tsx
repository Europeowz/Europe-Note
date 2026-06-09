import SocialIconBar from "@/components/ui/SocialIconBar";

export default function Footer() {
  return (
    <footer className="py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-sm text-ink-muted lg:px-8">
        <SocialIconBar />
        <p>© {new Date().getFullYear()} 欧悟舟 · Europe</p>
      </div>
    </footer>
  );
}
