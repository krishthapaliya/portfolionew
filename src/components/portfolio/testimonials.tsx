"use client";

import { motion, type Variants } from "motion/react";
import { MessageSquare, Briefcase, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./social-icons";
import Heading from "./heading";
import Container from "./container";
import { TESTIMONIALS, type TestimonialItem } from "@/data/portfolio";
import { CornerBrackets, SectionEyebrow } from "./corner-card";

const platformConfig: Record<
  TestimonialItem["platform"],
  { label: string; icon: React.ElementType; color: string; bgColor: string }
> = {
  github: {
    label: "GITHUB",
    icon: GithubIcon,
    color: "text-primary",
    bgColor: "bg-primary/10 border-primary/25",
  },
  tweet: {
    label: "X / POST",
    icon: MessageSquare,
    color: "text-sky-600 dark:text-sky-400",
    bgColor: "bg-sky-500/10 border-sky-500/20",
  },
  linkedin: {
    label: "LINKEDIN",
    icon: Briefcase,
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-500/10 border-blue-500/20",
  },
};

function TestimonialCard({ testimonial: t }: { testimonial: TestimonialItem }) {
  const platform = platformConfig[t.platform];
  const PlatformIcon = platform.icon;
  const initials = t.author
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="group relative w-[350px] shrink-0 cursor-crosshair border border-black/10 bg-white/80 backdrop-blur-md transition-colors duration-300 md:w-[450px] dark:border-white/10 dark:bg-black/40">
      <CornerBrackets />

      <div className="flex h-full w-full flex-col p-8 whitespace-normal">
        <div className="mb-5 flex items-center justify-between">
          <div
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 ${platform.bgColor}`}
          >
            <PlatformIcon className={`h-3 w-3 ${platform.color}`} />
            <span
              className={`text-[10px] font-bold tracking-widest ${platform.color}`}
            >
              {platform.label}
            </span>
          </div>
          <a
            href={t.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-black/30 transition-colors duration-200 hover:text-black/75 dark:text-white/25 dark:hover:text-white/70"
            aria-label={`Visit ${t.author}'s profile`}
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <p className="group-hover:text-primary mb-8 grow font-mono text-sm leading-relaxed tracking-wide text-black/80 transition-colors duration-300 dark:text-white/80">
          &quot;{t.content}&quot;
        </p>

        <div className="mt-auto flex items-center gap-3 border-t border-black/10 pt-6 dark:border-white/5">
          <div className="group-hover:border-primary text-primary relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 bg-black/5 text-xs font-bold transition-colors duration-300 dark:border-white/20 dark:bg-white/5">
            {initials}
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold tracking-widest text-black/90 uppercase dark:text-white/90">
              {t.author}
            </span>
            <span className="mt-0.5 text-[10px] tracking-widest text-black/50 dark:text-white/40">
              {t.role} · {t.handle}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.15 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.2, 0, 0, 1] },
    },
  };

  const marqueeItems = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="bg-background relative overflow-hidden py-24 font-mono transition-colors duration-300 md:py-32">
      <div className="absolute top-0 left-0 hidden w-full border-t border-black/[0.07] lg:block dark:border-white/5" />

      <Container className="relative z-10 mx-auto">
        <motion.div
          className="mb-16 flex flex-col items-start text-left md:items-center md:text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants}>
            <SectionEyebrow>PEER ENDORSEMENTS</SectionEyebrow>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Heading
              as="h2"
              variant="big"
              className="text-foreground font-sans text-balance"
            >
              Trusted by <span className="text-primary">builders</span>
            </Heading>
          </motion.div>
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl font-mono text-sm leading-relaxed tracking-widest text-pretty text-black/55 uppercase dark:text-white/50"
          >
            Notes from engineering leaders, founders, and teammates across
            production launches.
          </motion.p>
        </motion.div>
      </Container>

      <div className="relative mt-8 flex w-full max-w-full overflow-hidden">
        <div className="from-background pointer-events-none absolute top-0 left-0 z-20 h-full w-24 bg-linear-to-r to-transparent md:w-32" />
        <div className="from-background pointer-events-none absolute top-0 right-0 z-20 h-full w-24 bg-linear-to-l to-transparent md:w-32" />

        <motion.div
          className="flex gap-6 px-3 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 42,
          }}
        >
          {marqueeItems.map((t, index) => (
            <TestimonialCard key={`${t.id}-${index}`} testimonial={t} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
