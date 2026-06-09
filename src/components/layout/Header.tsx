"use client";

import { useState } from "react";
import Link from "next/link";
import SocialIconBar from "@/components/ui/SocialIconBar";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const navLinks = [
  { href: "/#influencer", label: "Influencer" },
  { href: "/#code", label: "Code" },
  { href: "/#game", label: "Game" },
  { href: "/#music", label: "Music" },
  { href: "/#ai", label: "AI" },
  { href: "/#books", label: "Books" },
  { href: "/#schedule", label: "Schedule" },
];

const pageLinks = [
  { href: "/favorites", label: "Favorites" },
  { href: "/blog", label: "Blog" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed w-full backdrop-blur-[2px] bg-gradient-to-b from-gray-100 to-gray-100/0 z-20 py-4 border-b border-b-gray-300/10">
      <div className="flex justify-between items-center px-4 lg:px-16 xl:px-32 2xl:px-44">
        {/* Desktop Nav */}
        <nav className="flex text-lg text-slate-700 justify-start items-center gap-x-12">
          <Link
            href="/"
            className="hidden lg:block font-coda text-2xl"
          >
            Europe
          </Link>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hidden lg:block transition-colors hover:text-orange-400"
            >
              {link.label}
            </a>
          ))}
          {pageLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hidden lg:flex items-center gap-x-1 transition-colors hover:text-orange-400"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex text-2xl text-slate-700 justify-start items-center gap-x-4">
          <ThemeToggle />
          <SocialIconBar />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden flex text-2xl text-slate-700"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-gray-300/10 bg-white/90 backdrop-blur-md px-4 py-4 lg:hidden">
          <nav className="mb-4 flex flex-col gap-3 text-lg text-slate-700">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-orange-400"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <span className="h-px bg-gray-200" />
            {pageLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-orange-400"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
