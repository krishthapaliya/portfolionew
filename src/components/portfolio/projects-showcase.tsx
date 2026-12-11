"use client";

import { useState, useEffect } from "react";
import { motion, type Variants, AnimatePresence } from "motion/react";
import { ArrowUpRight, CheckCircle2, Pause, Play } from "lucide-react";
import { GithubIcon } from "./social-icons";
import Heading from "./heading";
import Container from "./container";
import { PROJECTS } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { CornerBrackets, SectionEyebrow } from "./corner-card";
import ThemeProjectImage from "./theme-project-image";

function BrowserMockup({
  children,
  url,
  isPaused,
  onTogglePause,
}: {
  children: React.ReactNode;
  url: string;
  isPaused: boolean;
  onTogglePause: () => void;
}) {
  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex h-12 w-full items-center justify-between gap-2 border-b border-black/10 bg-black/[0.04] px-4 md:gap-4 md:px-6 dark:border-white/10 dark:bg-white/5">
        <div className="flex gap-2">
          <div className="group-hover:bg-destructive/80 h-2 w-2 bg-black/20 transition-colors dark:bg-white/20" />
          <div className="h-2 w-2 bg-black/20 transition-colors group-hover:bg-yellow-500/80 dark:bg-white/20" />
          <div className="group-hover:bg-primary/80 h-2 w-2 bg-black/20 transition-colors dark:bg-white/20" />
        </div>

        <div className="flex min-w-0 flex-1 justify-center">
          <div className="w-full max-w-[340px] truncate border border-black/10 px-3 py-1 text-center font-mono text-[10px] tracking-widest text-black/60 uppercase md:text-xs dark:border-white/10 dark:text-white/60">
            {url}
          </div>
        </div>

        <button
          type="button"
          onClick={onTogglePause}
          aria-label={isPaused ? "Resume auto-cycle" : "Pause auto-cycle"}
          className="inline-flex cursor-pointer items-center gap-1.5 border border-black/15 bg-white px-2.5 py-1 text-[10px] tracking-widest text-black/60 uppercase transition-colors hover:border-black/35 hover:text-black dark:border-white/10 dark:bg-black/40 dark:text-white/50 dark:hover:border-white/30 dark:hover:text-white"
        >
          {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          <span className="hidden sm:inline">{isPaused ? "PLAY" : "AUTO"}</span>
        </button>
      </div>

      <div className="relative flex w-full flex-1 flex-col items-center justify-between overflow-hidden p-3 md:p-6">
        <div className="bg-tech-grid pointer-events-none absolute inset-0" />
        {children}
      </div>
    </div>
  );
}

export default function ProjectsShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % PROJECTS.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const activeProject = PROJECTS[currentIndex];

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

  return (
    <section
      id="work"
      className="bg-background relative overflow-hidden py-24 font-mono transition-colors duration-300 md:py-32"
    >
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
            <SectionEyebrow>SELECTED WORK</SectionEyebrow>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Heading
              as="h2"
              variant="big"
              className="text-foreground font-sans text-balance"
            >
              Production <span className="text-primary">Systems</span>
            </Heading>
          </motion.div>
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl font-mono text-sm leading-relaxed tracking-widest text-pretty text-black/55 uppercase dark:text-white/50"
          >
            Full-stack platforms, POS &amp; billing software, school suites, and
            editorial portals engineered for real users.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.div
            variants={itemVariants}
            className="group relative min-h-[720px] w-full border border-black/10 bg-white/80 backdrop-blur-md transition-colors duration-300 hover:bg-black/[0.02] dark:border-white/10 dark:bg-black/40 dark:hover:bg-white/[0.02]"
          >
            <CornerBrackets />

            <BrowserMockup
              url={`[ KRISHTHAPALIYA.COM.NP/WORK/${activeProject.slug} ]`}
              isPaused={isPaused}
              onTogglePause={() => setIsPaused((p) => !p)}
            >
              <div className="group-hover:border-primary/40 relative z-10 flex w-full flex-1 flex-col justify-between overflow-hidden border border-black/10 bg-white p-5 transition-colors duration-500 md:p-10 dark:border-white/15 dark:bg-[#0c0c0d]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="grid h-full grid-cols-1 gap-8 lg:grid-cols-12"
                  >
                    {/* Left Column: Narrative, Metrics, Highlights & Actions */}
                    <div className="flex flex-col justify-between lg:col-span-6">
                      <div>
                        <div className="mb-4 flex flex-wrap items-center gap-3">
                          <span className="border-primary/40 bg-primary/10 text-primary border px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase">
                            {activeProject.index} {"//"} {activeProject.category}
                          </span>
                          <span className="text-xs tracking-widest text-black/45 dark:text-white/40">
                            {activeProject.year}
                          </span>
                        </div>

                        <h3 className="font-heading text-3xl font-bold tracking-tight text-black md:text-4xl dark:text-white">
                          {activeProject.name}
                        </h3>
                        <p className="mt-3 font-sans text-base leading-relaxed text-black/80 dark:text-white/80">
                          {activeProject.tagline}
                        </p>
                        <p className="mt-4 text-xs leading-relaxed tracking-wide text-black/60 dark:text-white/50">
                          {activeProject.description}
                        </p>

                        <ul className="mt-6 space-y-2.5">
                          {activeProject.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-xs text-black/80 dark:text-white/75"
                            >
                              <CheckCircle2 className="text-primary mt-0.5 h-3.5 w-3.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-6 grid grid-cols-3 gap-3">
                          {activeProject.metrics.map((metric) => (
                            <div
                              key={metric.label}
                              className="border border-black/10 bg-black/[0.02] p-3 dark:border-white/10 dark:bg-white/[0.02]"
                            >
                              <div className="text-primary font-mono text-base font-bold tracking-tight md:text-lg">
                                {metric.value}
                              </div>
                              <div className="mt-1 text-[9px] tracking-widest text-black/45 uppercase dark:text-white/40">
                                {metric.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-3 pt-4">
                        <a
                          href={activeProject.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold tracking-widest uppercase transition-colors"
                        >
                          Live Case Study
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        <a
                          href={activeProject.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 border border-black/15 bg-black/[0.03] px-5 py-2.5 text-xs font-bold tracking-widest text-black/80 uppercase transition-colors hover:border-black/30 hover:text-black dark:border-white/15 dark:bg-white/[0.03] dark:text-white/80 dark:hover:border-white/30 dark:hover:text-white"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          Source Code
                        </a>
                      </div>
                    </div>

                    {/* Right Column: Live Project Image Preview + Code Snippet + Stack */}
                    <div className="flex flex-col justify-between gap-5 lg:col-span-6">
                      <div className="relative overflow-hidden border border-black/15 bg-neutral-100 p-1.5 shadow-lg dark:border-white/15 dark:bg-black">
                        <CornerBrackets accent="primary" />
                        <div className="flex items-center justify-between border-b border-black/10 bg-white px-3 py-1.5 dark:border-white/10 dark:bg-[#121212]">
                          <span className="text-[9px] font-bold tracking-widest text-black/50 uppercase dark:text-white/45">
                            UI PREVIEW // {activeProject.slug}
                          </span>
                          <span className="text-primary text-[9px] font-bold tracking-widest uppercase">
                            RESPONSIVE
                          </span>
                        </div>
                        <div className="relative aspect-video w-full overflow-hidden">
                          <ThemeProjectImage
                            darkSrc={activeProject.darkImage}
                            lightSrc={activeProject.lightImage}
                            alt={`${activeProject.name} UI preview`}
                            sizes="(max-width: 1024px) 100vw, 45vw"
                          />
                        </div>
                      </div>

                      <div className="relative border border-black/15 bg-[#111113] p-4 text-white">
                        <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2 text-[10px] text-white/40">
                          <span>SNIPPET.TS</span>
                          <span className="text-[#a3ff12]">VERIFIED</span>
                        </div>
                        <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-white/85">
                          <code>{activeProject.codeSnippet}</code>
                        </pre>
                      </div>

                      <div>
                        <div className="mb-2 text-[10px] tracking-widest text-black/45 uppercase dark:text-white/40">
                          STACK ARCHITECTURE
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {activeProject.stack.map((tech) => (
                            <span
                              key={tech}
                              className="border border-black/10 bg-black/[0.03] px-2.5 py-1 text-[10px] font-bold tracking-wider text-black/75 uppercase dark:border-white/10 dark:bg-white/[0.03] dark:text-white/70"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="relative z-10 mt-4 w-full overflow-hidden">
                <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs font-bold tracking-[0.18em] uppercase md:gap-x-5 md:text-sm">
                  {PROJECTS.map((project, idx) => (
                    <div key={project.id} className="flex items-center gap-3 md:gap-5">
                      <button
                        type="button"
                        onClick={() => {
                          setCurrentIndex(idx);
                          setIsPaused(true);
                        }}
                        className={cn(
                          "cursor-pointer transition-colors",
                          idx === currentIndex
                            ? "text-primary"
                            : "text-black/40 hover:text-black dark:text-white/40 dark:hover:text-white"
                        )}
                      >
                        {project.slug}
                      </button>
                      {idx < PROJECTS.length - 1 && (
                        <span className="text-black/20 dark:text-white/20">{"//"}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </BrowserMockup>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
