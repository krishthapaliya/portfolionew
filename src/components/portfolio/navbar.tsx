"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon, FacebookIcon } from "./social-icons";
import { cn } from "@/lib/utils";
import { DEVELOPER } from "@/data/portfolio";
import LogoIcon from "./logo-icon";
import ThemeToggle from "./theme-toggle";

const NAV_ITEMS = [
  { label: "CAPABILITIES", href: "#capabilities" },
  { label: "LAB", href: "#lab" },
  { label: "STACK", href: "#stack" },
  { label: "WORK", href: "#work" },
] as const;

export default function Navbar({ onOpenContact }: { onOpenContact: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-40 border-b transition-all duration-300",
        scrolled
          ? "border-black/10 bg-[#f5f5f2]/85 py-3 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-[#101010]/85"
          : "border-transparent bg-transparent py-5"
      )}
    >
      <div className="container mx-auto flex items-center justify-between px-4 md:px-8 lg:px-12 xl:px-16">
        {/* Brand */}
        <a href="#top" className="group flex items-center gap-3">
          <div className="relative flex h-8 w-8 items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <LogoIcon className="text-primary h-full w-full" />
          </div>
          <span className="font-mono text-sm font-bold tracking-widest uppercase">
            {DEVELOPER.handle}
          </span>
        </a>

        {/* Center Nav Links */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group font-mono text-xs tracking-widest text-black/55 uppercase transition-colors hover:text-black dark:text-white/50 dark:hover:text-white"
            >
              <span className="text-primary/80 mr-1.5 opacity-60 transition-opacity group-hover:opacity-100">
                {"//"}
              </span>
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Side */}
        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center gap-2">
            <a
              href={DEVELOPER.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center border border-black/15 bg-black/[0.03] text-black/60 transition-colors hover:border-black/30 hover:text-black dark:border-white/10 dark:bg-transparent dark:text-white/50 dark:hover:bg-white/5 dark:hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={DEVELOPER.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center border border-black/15 bg-black/[0.03] text-black/60 transition-colors hover:border-black/30 hover:text-black dark:border-white/10 dark:bg-transparent dark:text-white/50 dark:hover:bg-white/5 dark:hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={DEVELOPER.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center border border-black/15 bg-black/[0.03] text-black/60 transition-colors hover:border-black/30 hover:text-black dark:border-white/10 dark:bg-transparent dark:text-white/50 dark:hover:bg-white/5 dark:hover:text-white"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <ThemeToggle />
          </div>
          <button
            type="button"
            onClick={onOpenContact}
            className="bg-primary text-primary-foreground hover:bg-primary/90 flex h-10 cursor-pointer items-center px-6 font-mono text-xs font-bold tracking-widest uppercase transition-colors active:scale-[0.96]"
          >
            Hire Me
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="text-foreground p-1.5"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full right-0 left-0 flex flex-col gap-3 border-b border-black/10 bg-[#f5f5f2]/95 p-5 shadow-lg backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-[#101010]/95">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border border-black/10 bg-black/[0.02] px-4 py-3 font-mono text-xs font-bold tracking-widest text-black/80 uppercase transition-colors hover:border-primary/50 hover:text-black dark:border-white/5 dark:bg-white/[0.02] dark:text-white/75 dark:hover:text-white"
              >
                <span className="text-primary mr-2">{"//"}</span>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-1 flex items-center justify-center gap-6 border-t border-black/10 pt-4 dark:border-white/10">
            <a
              href={DEVELOPER.github}
              target="_blank"
              rel="noreferrer"
              className="text-black/60 hover:text-black dark:text-white/50 dark:hover:text-white"
              aria-label="GitHub"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href={DEVELOPER.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-black/60 hover:text-black dark:text-white/50 dark:hover:text-white"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a
              href={DEVELOPER.facebook}
              target="_blank"
              rel="noreferrer"
              className="text-black/60 hover:text-black dark:text-white/50 dark:hover:text-white"
              aria-label="Facebook"
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenContact();
            }}
            className="bg-primary text-primary-foreground hover:bg-primary/90 mt-1 w-full px-4 py-3.5 text-center font-mono text-xs font-bold tracking-widest uppercase transition-colors active:scale-[0.96]"
          >
            Hire Me
          </button>
        </div>
      )}
    </header>
  );
}
