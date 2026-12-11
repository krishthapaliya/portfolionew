"use client";

import { useState } from "react";
import { ArrowUpRight, Copy, Check, Globe, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon, FacebookIcon } from "./social-icons";
import { cn } from "@/lib/utils";
import { DEVELOPER } from "@/data/portfolio";
import LogoIcon from "./logo-icon";

function FooterCrosshair({
  position,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const isTop = position.startsWith("top");
  const isLeft = position.endsWith("left");

  return (
    <div
      className={cn(
        "pointer-events-none absolute h-8 w-8",
        isTop ? "top-0" : "bottom-0",
        isLeft ? "left-0" : "right-0"
      )}
    >
      <div
        className={cn(
          "absolute h-full w-px bg-black/10 dark:bg-white/10",
          isTop ? "top-0" : "bottom-0",
          isLeft ? "left-4" : "right-4"
        )}
      />
      <div
        className={cn(
          "absolute h-px w-full bg-black/10 dark:bg-white/10",
          isTop ? "top-4" : "bottom-4",
          isLeft ? "left-0" : "right-0"
        )}
      />
    </div>
  );
}

function FooterLinkColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5">
      <div className="text-primary mb-2 flex gap-2 font-mono text-xs tracking-widest">
        <span className="opacity-70">{"//"}</span> {title}
      </div>
      {children}
    </div>
  );
}

function FooterLink({
  href,
  external,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="text-sm text-black/60 transition-colors hover:text-black dark:text-white/50 dark:hover:text-white"
    >
      {children}
    </a>
  );
}

function SocialLink({
  href,
  label,
  icon: Icon,
}: {
  href: string;
  label: string;
  icon: React.ElementType;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="flex h-8 w-8 items-center justify-center border border-black/15 bg-black/[0.03] text-black/60 transition-all hover:border-black/35 hover:text-black dark:border-white/10 dark:bg-white/[0.02] dark:text-white/50 dark:hover:border-white/30 dark:hover:text-white"
    >
      <Icon className="h-4 w-4" />
    </a>
  );
}

export default function Footer({ onOpenContact }: { onOpenContact: () => void }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <footer className="bg-background text-foreground relative mt-16 overflow-hidden border-t border-black/10 font-mono transition-colors duration-300 dark:border-white/5">
      <FooterCrosshair position="top-left" />
      <FooterCrosshair position="top-right" />

      <div className="relative z-10 container mx-auto px-4 pt-20 pb-12 md:px-8 lg:px-12 xl:px-16">
        <div className="relative grid grid-cols-1 gap-12 border-b border-black/10 pb-16 lg:grid-cols-12 lg:gap-8 dark:border-white/5">
          <div className="flex flex-col items-start pr-0 lg:col-span-5 lg:pr-8">
            <div className="text-primary mb-6 flex items-center gap-2 font-mono text-xs tracking-widest">
              <span className="opacity-70">{"//"}</span> {DEVELOPER.handle}
            </div>
            <h3 className="mb-6 font-sans text-3xl tracking-tight text-balance md:text-5xl">
              Let&apos;s build the next <br className="hidden lg:block" />
              great product
            </h3>
            <p className="mb-8 max-w-md text-sm leading-relaxed text-pretty text-black/60 dark:text-white/50">
              {DEVELOPER.availability}. Inquiries submitted here route directly
              to my Gmail inbox.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenContact}
                className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex w-fit cursor-pointer items-center justify-center px-8 py-4 text-xs font-bold tracking-widest uppercase transition-colors active:scale-[0.96]"
              >
                Start a Project <ArrowUpRight className="ml-2 h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-2 border border-black/15 bg-black/[0.03] px-5 py-4 text-xs font-bold tracking-widest text-black/75 uppercase transition-colors hover:border-black/35 hover:text-black dark:border-white/10 dark:bg-white/[0.02] dark:text-white/70 dark:hover:border-white/30 dark:hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="text-primary h-4 w-4" />
                    Copied Email
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    {DEVELOPER.email}
                  </>
                )}
              </button>
              <a
                href={`tel:${DEVELOPER.phoneRaw}`}
                className="hover:border-primary/50 hover:text-primary inline-flex items-center gap-2 border border-black/15 bg-black/[0.03] px-5 py-4 text-xs font-bold tracking-widest text-black/75 uppercase transition-colors dark:border-white/10 dark:bg-white/[0.02] dark:text-white/70"
              >
                <Phone className="text-primary h-4 w-4" />
                {DEVELOPER.phone}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:col-span-7 lg:pl-12">
            <FooterLinkColumn title="SECTIONS">
              <FooterLink href="#capabilities">Capabilities</FooterLink>
              <FooterLink href="#lab">Interactive Lab</FooterLink>
              <FooterLink href="#stack">Tech Stack</FooterLink>
              <FooterLink href="#work">Selected Work</FooterLink>
            </FooterLinkColumn>

            <FooterLinkColumn title="PROJECTS">
              <FooterLink href={DEVELOPER.github} external>
                E-Commerce Platform
              </FooterLink>
              <FooterLink href={DEVELOPER.github} external>
                School Management
              </FooterLink>
              <FooterLink href={DEVELOPER.github} external>
                AgroConnect
              </FooterLink>
              <FooterLink href={DEVELOPER.github} external>
                Weather Dashboard
              </FooterLink>
            </FooterLinkColumn>

            <FooterLinkColumn title="PROFILES">
              <FooterLink href={DEVELOPER.github} external>
                GitHub
              </FooterLink>
              <FooterLink href={DEVELOPER.linkedin} external>
                LinkedIn
              </FooterLink>
              <FooterLink href={DEVELOPER.facebook} external>
                Facebook
              </FooterLink>
              <FooterLink href={`mailto:${DEVELOPER.email}`}>Email</FooterLink>
              <FooterLink href={`tel:${DEVELOPER.phoneRaw}`}>
                {DEVELOPER.phone}
              </FooterLink>
            </FooterLinkColumn>
          </div>

          <div className="absolute top-0 bottom-0 left-[41.666%] hidden w-px bg-black/10 lg:block dark:bg-white/5" />
        </div>

        {/* Middle Status Strip */}
        <div className="relative flex flex-col items-center justify-between gap-6 overflow-hidden border-b border-black/10 py-6 md:flex-row dark:border-white/5">
          <div className="bg-tech-dots absolute inset-0" />
          <div className="relative z-10 flex w-full flex-col items-center justify-between gap-6 px-2 md:flex-row">
            <div className="flex items-center gap-3">
              <div className="bg-primary h-2 w-2 animate-pulse rounded-full shadow-[0_0_8px_rgba(163,255,18,0.6)]" />
              <span className="text-primary font-mono text-xs tracking-widest uppercase">
                Available for engineering &amp; advisory
              </span>
            </div>

            <div className="hidden items-center gap-[2px] opacity-80 lg:flex">
              {Array.from({ length: 30 }).map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "h-4 w-1.5 transition-colors",
                    i < 18 ? "bg-primary" : "bg-black/10 dark:bg-white/10"
                  )}
                />
              ))}
            </div>

            <div className="text-primary font-mono text-xs tracking-widest">
              {`[ ${DEVELOPER.handle} // 2026 ]`}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col items-start justify-between gap-8 pt-12 xl:flex-row xl:items-center">
          <div className="flex w-full flex-col gap-8 md:flex-row md:items-center md:gap-12 xl:w-auto">
            <div className="flex items-center gap-3">
              <div className="relative flex h-8 w-8 items-center justify-center">
                <LogoIcon className="text-primary h-full w-full" />
              </div>
              <span className="font-sans text-lg font-bold tracking-tight text-black/90 dark:text-white/90">
                {DEVELOPER.name}
              </span>
            </div>

            <div className="hidden flex-col border-l border-black/10 pl-8 md:flex dark:border-white/10">
              <span className="text-xs tracking-widest text-black/45 dark:text-white/40">
                Full Stack Developer based in Nepal.
              </span>
              <span className="text-xs tracking-widest text-black/45 dark:text-white/40">
                React · Next.js · TypeScript · Node.js
              </span>
            </div>
          </div>

          <div className="flex w-full flex-col items-start justify-between gap-4 text-xs tracking-widest text-black/45 uppercase md:flex-row md:items-center md:gap-16 xl:w-auto xl:justify-end dark:text-white/40">
            <div className="flex flex-col gap-1">
              <span>&copy; 2026 {DEVELOPER.name}.</span>
              <span>Built with Next.js &amp; Motion.</span>
            </div>
            <div className="flex gap-4 md:gap-6">
              <a href="#top" className="transition-colors hover:text-black dark:hover:text-white">
                Back to Top
              </a>
              <a href="#work" className="transition-colors hover:text-black dark:hover:text-white">
                Case Studies
              </a>
            </div>
          </div>

          <div className="flex w-full flex-col items-start gap-3 xl:w-auto xl:items-end">
            <div className="text-primary flex items-center gap-2 font-mono text-xs tracking-widest">
              <span className="opacity-70">{"//"}</span> CONNECT
            </div>
            <div className="flex items-center gap-4">
              <SocialLink href={DEVELOPER.github} label="GitHub" icon={GithubIcon} />
              <SocialLink
                href={DEVELOPER.linkedin}
                label="LinkedIn"
                icon={LinkedinIcon}
              />
              <SocialLink
                href={DEVELOPER.facebook}
                label="Facebook"
                icon={FacebookIcon}
              />
              <SocialLink href={DEVELOPER.website} label="Website" icon={Globe} />
            </div>
          </div>
        </div>
      </div>

      <FooterCrosshair position="bottom-left" />
      <FooterCrosshair position="bottom-right" />
    </footer>
  );
}
