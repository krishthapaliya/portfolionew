"use client";

import { ArrowUpRight } from "lucide-react";
import Container from "./container";
import Heading from "./heading";
import SubHeading from "./subheading";
import { motion, type Variants, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { DEVELOPER, HERO_HIGHLIGHTS, ROTATING_HERO_WORDS } from "@/data/portfolio";
import { CornerBrackets } from "./corner-card";
import { GithubIcon } from "./social-icons";
import ThemeProjectImage from "./theme-project-image";

interface HeroProjectImage {
  id: string;
  tag: string;
  title: string;
  darkSrc: string;
  lightSrc?: string;
  alt: string;
  position: {
    top: string;
    left?: string;
    right?: string;
    width: string;
    rotate: string;
    zIndex: number;
  };
  priority?: boolean;
}

const HERO_PROJECT_IMAGES: HeroProjectImage[] = [
  {
    id: "news-portal",
    tag: "01 // MEDIA",
    title: "News Portal",
    darkSrc: "/projects/news-portal.jpg",
    lightSrc: "/projects/light/news-portal.jpg",
    alt: "News Portal editorial web application UI mockup",
    position: { top: "4%", left: "34%", width: "32%", rotate: "0deg", zIndex: 1 },
  },
  {
    id: "travel-agency",
    tag: "02 // BOOKING",
    title: "Travel Agency",
    darkSrc: "/projects/travel-agency.jpg",
    lightSrc: "/projects/light/travel-agency.jpg",
    alt: "Travel Agency booking platform UI mockup",
    position: { top: "10%", left: "0%", width: "34%", rotate: "-10deg", zIndex: 2 },
  },
  {
    id: "pos-system",
    tag: "03 // RETAIL",
    title: "POS Terminal",
    darkSrc: "/projects/pos-system.jpg",
    lightSrc: "/projects/light/pos-system.jpg",
    alt: "Point of Sale terminal UI mockup",
    position: { top: "10%", right: "0%", width: "34%", rotate: "10deg", zIndex: 2 },
  },
  {
    id: "billing-software",
    tag: "04 // FINTECH",
    title: "Billing Software",
    darkSrc: "/projects/billing-software.jpg",
    alt: "Billing and Invoicing SaaS dashboard UI mockup",
    position: { top: "24%", left: "10%", width: "38%", rotate: "-4deg", zIndex: 4 },
  },
  {
    id: "school-management",
    tag: "05 // EDTECH",
    title: "School Management",
    darkSrc: "/projects/school-management.jpg",
    lightSrc: "/projects/light/school-management.jpg",
    alt: "School Management System dashboard UI mockup",
    position: { top: "24%", right: "10%", width: "38%", rotate: "4deg", zIndex: 4 },
  },
  {
    id: "ecommerce",
    tag: "06 // COMMERCE",
    title: "E-Commerce Platform",
    darkSrc: "/projects/ecommerce.jpg",
    alt: "E-Commerce storefront and checkout UI mockup",
    position: { top: "36%", left: "23%", width: "54%", rotate: "0deg", zIndex: 10 },
    priority: true,
  },
];

function ProjectImageFrame({ item }: { item: HeroProjectImage }) {
  return (
    <div className="group hover:border-primary/60 relative overflow-hidden border border-black/15 bg-white p-1.5 shadow-2xl transition-colors duration-300 dark:border-white/15 dark:bg-[#121212]">
      <CornerBrackets accent={item.id === "ecommerce" ? "primary" : "white"} />
      <div className="flex items-center justify-between border-b border-black/10 bg-neutral-100 px-2.5 py-1.5 dark:border-white/10 dark:bg-black/80">
        <span className="text-[9px] font-bold tracking-widest text-black/55 uppercase dark:text-white/50">
          {item.tag}
        </span>
        <span className="text-primary text-[9px] font-bold tracking-widest uppercase">
          {item.title}
        </span>
      </div>
      <div className="relative aspect-video w-full overflow-hidden bg-neutral-100 dark:bg-black">
        <ThemeProjectImage
          darkSrc={item.darkSrc}
          lightSrc={item.lightSrc}
          alt={item.alt}
          priority={item.priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
          className="transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
    </div>
  );
}

export default function Hero({ onOpenContact }: { onOpenContact: () => void }) {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_HERO_WORDS.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const glowVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 },
    },
  };

  return (
    <section
      id="top"
      className="bg-background relative flex min-h-screen w-full flex-col justify-center overflow-x-hidden pt-32 pb-20 font-mono transition-colors duration-300"
    >
      {/* Background Dot Grid */}
      <div className="bg-tech-dots absolute inset-0" />

      {/* Ambient Glow behind heading */}
      <motion.div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[400px] w-[600px] -translate-x-1/2 translate-y-[-60%] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(163,255,18,0.08) 0%, rgba(163,255,18,0.02) 40%, transparent 70%)",
        }}
        variants={glowVariants}
        initial="hidden"
        animate="visible"
      />

      {/* Decorative Technical Borders */}
      <div className="absolute top-24 right-0 left-0 hidden h-px bg-black/[0.07] lg:block dark:bg-white/5" />
      <div className="absolute right-0 bottom-24 left-0 hidden h-px bg-black/[0.07] lg:block dark:bg-white/5" />
      <div className="absolute top-0 bottom-0 left-8 hidden w-px bg-black/[0.07] md:left-16 lg:block dark:bg-white/5" />
      <div className="absolute top-0 right-8 bottom-0 hidden w-px bg-black/[0.07] md:right-16 lg:block dark:bg-white/5" />

      {/* Crosshairs at intersections */}
      <div className="absolute top-24 left-8 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 md:left-16 lg:block">
        <div className="bg-primary/50 absolute top-1/2 right-0 left-0 h-px" />
        <div className="bg-primary/50 absolute top-0 bottom-0 left-1/2 w-px" />
      </div>
      <div className="absolute top-24 right-8 hidden h-4 w-4 translate-x-1/2 -translate-y-1/2 md:right-16 lg:block">
        <div className="absolute top-1/2 right-0 left-0 h-px bg-black/15 dark:bg-white/20" />
        <div className="absolute top-0 bottom-0 left-1/2 w-px bg-black/15 dark:bg-white/20" />
      </div>
      <div className="absolute bottom-24 left-8 hidden h-4 w-4 -translate-x-1/2 translate-y-1/2 md:left-16 lg:block">
        <div className="absolute top-1/2 right-0 left-0 h-px bg-black/15 dark:bg-white/20" />
        <div className="absolute top-0 bottom-0 left-1/2 w-px bg-black/15 dark:bg-white/20" />
      </div>
      <div className="absolute right-8 bottom-24 hidden h-4 w-4 translate-x-1/2 translate-y-1/2 md:right-16 lg:block">
        <div className="absolute top-1/2 right-0 left-0 h-px bg-black/15 dark:bg-white/20" />
        <div className="absolute top-0 bottom-0 left-1/2 w-px bg-black/15 dark:bg-white/20" />
      </div>

      {/* Concentric Radar Rings */}
      <div className="pointer-events-none absolute top-1/2 left-0 flex h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-black/5 opacity-30 dark:border-white/5">
        <div className="flex h-[600px] w-[600px] items-center justify-center rounded-full border border-dashed border-black/10 dark:border-white/10">
          <div className="flex h-[400px] w-[400px] items-center justify-center rounded-full border border-black/5 dark:border-white/5">
            <div className="h-[200px] w-[200px] rounded-full border border-dashed border-black/5 dark:border-white/5" />
          </div>
        </div>
      </div>

      <Container className="relative z-10 flex flex-1 flex-col justify-center">
        <motion.div
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="text-primary mb-10 inline-flex items-center gap-2.5 border border-black/10 bg-black/[0.03] px-4 py-1.5 text-xs font-bold tracking-widest uppercase backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.03]"
          >
            <span className="bg-primary h-1.5 w-1.5 animate-pulse rounded-full shadow-[0_0_8px_rgba(163,255,18,0.8)]" />
            {DEVELOPER.name} &mdash; {DEVELOPER.role}
          </motion.div>

          <motion.div variants={itemVariants}>
            <Heading
              as="h1"
              variant="big"
              className="text-foreground mb-2 font-sans leading-[0.95]"
            >
              Full Stack Developer
            </Heading>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Heading
              as="h1"
              variant="big"
              className="mb-8 font-sans leading-[0.95]"
            >
              <span className="text-foreground">Crafting fast </span>
              <span className="relative inline-block min-w-[3ch]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROTATING_HERO_WORDS[wordIndex]}
                    className="text-primary inline-block"
                    initial={{ y: 12, opacity: 0, filter: "blur(4px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    exit={{
                      y: -12,
                      opacity: 0,
                      filter: "blur(4px)",
                      transition: { duration: 0.15, ease: "easeIn" },
                    }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    {ROTATING_HERO_WORDS[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </Heading>
          </motion.div>

          <motion.div variants={itemVariants}>
            <SubHeading variant="big" className="mb-12 max-w-2xl text-pretty">
              Building accessible, user-centric web applications with React,
              Next.js, TypeScript, and Node.js across startups, enterprise teams,
              and design studios.
            </SubHeading>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#work"
              className="group bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-bold tracking-wider uppercase transition-all active:scale-[0.97]"
            >
              Explore Projects
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={DEVELOPER.github}
              target="_blank"
              rel="noreferrer"
              className="text-foreground inline-flex items-center justify-center gap-2 border border-black/15 bg-black/[0.03] px-8 py-3.5 text-sm font-bold tracking-wider uppercase transition-all hover:border-black/30 hover:bg-black/[0.06] active:scale-[0.97] dark:border-white/10 dark:bg-black/40 dark:hover:border-white/25 dark:hover:bg-white/5"
            >
              <GithubIcon className="text-primary h-4 w-4" />
              GitHub Profile
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="hover:border-primary/50 hover:text-primary inline-flex cursor-pointer items-center justify-center border border-black/15 px-6 py-3.5 text-sm font-bold tracking-wider text-black/70 uppercase transition-all active:scale-[0.97] dark:border-white/10 dark:text-white/70"
            >
              Contact
            </button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-16 flex flex-col items-center gap-4"
          >
            <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-black/45 uppercase dark:text-white/40">
              <span className="h-px w-8 bg-black/15 dark:bg-white/10" />
              {DEVELOPER.location}
              <span className="h-px w-8 bg-black/15 dark:bg-white/10" />
            </div>
            <motion.div
              className="flex flex-wrap items-center justify-center gap-4 sm:gap-6"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.1,
                    delayChildren: 0.3,
                  },
                },
              }}
            >
              {HERO_HIGHLIGHTS.map((stat) => (
                <motion.div
                  key={stat}
                  variants={{
                    hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
                    visible: {
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
                    },
                  }}
                  className="border border-black/10 bg-black/[0.02] px-4 py-2 text-xs font-bold tracking-wider text-black/65 uppercase dark:border-white/5 dark:bg-white/[0.02] dark:text-white/60"
                >
                  {stat}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Fanned Project Screenshots Collage (Desktop & Tablet) */}
        <motion.div
          className="pointer-events-none relative mx-auto mt-24 hidden h-[440px] w-full max-w-6xl items-center justify-center sm:flex md:h-[580px] lg:h-[660px]"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.65,
              },
            },
          }}
        >
          {HERO_PROJECT_IMAGES.map((item) => (
            <motion.div
              key={item.id}
              className="pointer-events-auto absolute shadow-2xl"
              style={{
                ...item.position,
                transformOrigin: "center center",
              }}
              variants={{
                hidden: { opacity: 0, y: 14, filter: "blur(4px)" },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              whileHover={{
                scale: 1.05,
                zIndex: 50,
                transition: { duration: 0.35 },
              }}
            >
              <ProjectImageFrame item={item} />
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile Project Screenshots Grid */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:hidden">
          {HERO_PROJECT_IMAGES.map((item) => (
            <ProjectImageFrame key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
}
