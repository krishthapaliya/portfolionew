"use client";

import { useState } from "react";
import { motion, type Variants } from "motion/react";
import {
  Check,
  ChevronRight,
  Folder,
  FolderOpen,
  Home,
  ArrowRight,
} from "lucide-react";
import Heading from "./heading";
import Container from "./container";
import { cn } from "@/lib/utils";
import { EXPERIENCES } from "@/data/portfolio";
import { CornerBrackets, SectionEyebrow } from "./corner-card";

function StackCard({
  title,
  variants,
  className,
  children,
}: {
  title: string;
  variants: Variants;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      variants={variants}
      className={cn(
        "group relative h-full w-full border border-black/10 bg-white/80 backdrop-blur-md transition-colors duration-300 hover:bg-black/[0.02] dark:border-white/10 dark:bg-black/40 dark:hover:bg-white/[0.02]",
        className
      )}
    >
      <CornerBrackets />

      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6 text-center">
        <div className="absolute top-5 left-6 z-10">
          <span className="font-mono text-[10px] tracking-widest text-black/45 uppercase transition-colors group-hover:text-black/80 dark:text-white/40 dark:group-hover:text-white/80">
            {title}
          </span>
        </div>
        <div className="mt-6 flex w-full items-center justify-center">
          {children}
        </div>
      </div>
    </motion.div>
  );
}

const RUNTIME_SWITCHES = [
  { id: "rest", label: "REST APIs", color: "bg-primary" },
  { id: "graphql", label: "GraphQL", color: "bg-teal-500 dark:bg-teal-400" },
  { id: "jest", label: "Jest + RTL", color: "bg-sky-500 dark:bg-sky-400" },
  { id: "figma", label: "Figma UI/UX", color: "bg-amber-500 dark:bg-amber-400" },
] as const;

export default function StackBento() {
  const [selectedLang, setSelectedLang] = useState("Tailwind CSS (95%)");
  const [checkedServices, setCheckedServices] = useState<string[]>([
    "Node.js (80%)",
    "PostgreSQL",
    "MongoDB",
  ]);
  const [switches, setSwitches] = useState<Record<string, boolean>>({
    rest: true,
    graphql: true,
    jest: true,
    figma: true,
  });
  const [expIndex, setExpIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleService = (item: string) => {
    setCheckedServices((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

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

  const activeExp = EXPERIENCES[expIndex];

  return (
    <section
      id="stack"
      className="bg-background relative overflow-hidden py-24 font-mono transition-colors duration-300 md:py-32"
    >
      <div className="absolute top-0 left-0 hidden w-full border-t border-black/[0.07] lg:block dark:border-white/5" />
      <div className="absolute bottom-0 left-0 hidden w-full border-b border-black/[0.07] lg:block dark:border-white/5" />

      <Container className="relative z-10 mx-auto">
        <motion.div
          className="mb-12 flex flex-col items-start text-left md:items-end md:text-right"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants}>
            <SectionEyebrow align="right">CORE TOOLKIT</SectionEyebrow>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Heading
              as="h2"
              variant="big"
              className="text-foreground text-left font-sans text-balance md:text-right"
            >
              Technical <span className="text-primary">foundation</span>
            </Heading>
          </motion.div>
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-lg text-left font-mono text-sm leading-relaxed tracking-widest text-pretty text-black/55 uppercase md:text-right dark:text-white/50"
          >
            Modern JavaScript, React, Next.js, Node.js, and relational/NoSQL
            databases paired with Figma-grade UI engineering.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid auto-rows-[250px] grid-cols-1 gap-6 md:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Top Left: Frontend & UI Stack */}
          <StackCard title="[ FRONTEND & UI ]" variants={itemVariants}>
            <div className="flex max-w-md flex-col items-center gap-4">
              <div className="flex flex-wrap justify-center gap-2">
                {["Tailwind CSS (95%)", "React (92%)", "JavaScript (90%)", "Next.js (88%)", "TypeScript (85%)"].map(
                  (tech) => (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => setSelectedLang(tech)}
                      className={cn(
                        "cursor-pointer border px-3 py-1.5 text-xs font-bold tracking-wider uppercase transition-all",
                        selectedLang === tech
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-black/15 bg-black/[0.03] text-black/70 hover:border-black/30 hover:text-black dark:border-white/15 dark:bg-white/[0.03] dark:text-white/70 dark:hover:border-white/30 dark:hover:text-white"
                      )}
                    >
                      {tech}
                    </button>
                  )
                )}
              </div>
              <div className="inline-flex items-center gap-2 text-xs text-black/55 dark:text-white/50">
                <span>Primary choice:</span>
                <span className="text-primary font-bold">{selectedLang}</span>
                <ArrowRight className="text-primary h-3.5 w-3.5" />
              </div>
            </div>
          </StackCard>

          {/* Top Right: Backend & Storage Checklist */}
          <StackCard title="[ BACKEND & DATA ]" variants={itemVariants}>
            <div className="grid w-full max-w-sm grid-cols-2 gap-2.5 text-left">
              {["Node.js (80%)", "Express (78%)", "PostgreSQL", "MongoDB"].map(
                (item) => {
                  const checked = checkedServices.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleService(item)}
                      className={cn(
                        "flex cursor-pointer items-center gap-2.5 border p-2.5 text-xs transition-colors",
                        checked
                          ? "border-sky-500/40 bg-sky-500/10 text-black dark:text-white"
                          : "border-black/10 bg-black/[0.02] text-black/55 hover:border-black/25 dark:border-white/10 dark:bg-white/[0.02] dark:text-white/50 dark:hover:border-white/25"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-4 w-4 shrink-0 items-center justify-center border",
                          checked
                            ? "border-sky-500 bg-sky-500 text-white dark:border-sky-400 dark:text-black"
                            : "border-black/30 dark:border-white/30"
                        )}
                      >
                        {checked && <Check className="h-3 w-3 stroke-[3]" />}
                      </span>
                      <span className="truncate font-bold">{item}</span>
                    </button>
                  );
                }
              )}
            </div>
          </StackCard>

          {/* Bottom Left: Runtime Quality Switches */}
          <StackCard title="[ RUNTIME GUARANTEES ]" variants={itemVariants}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {RUNTIME_SWITCHES.map((sw) => {
                const active = switches[sw.id];
                return (
                  <button
                    key={sw.id}
                    type="button"
                    onClick={() =>
                      setSwitches((prev) => ({ ...prev, [sw.id]: !prev[sw.id] }))
                    }
                    className="flex cursor-pointer flex-col items-center gap-2"
                    aria-pressed={active}
                  >
                    <div
                      className={cn(
                        "relative h-6 w-11 rounded-full border border-black/15 p-0.5 transition-colors dark:border-white/15",
                        active ? sw.color : "bg-black/10 dark:bg-white/10"
                      )}
                    >
                      <div
                        className={cn(
                          "h-4.5 w-4.5 rounded-full bg-white shadow-sm transition-transform dark:bg-black",
                          active ? "translate-x-5" : "translate-x-0"
                        )}
                      />
                    </div>
                    <span className="text-[10px] tracking-widest text-black/55 uppercase dark:text-white/50">
                      {sw.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </StackCard>

          {/* Bottom Right: Career Breadcrumb Explorer */}
          <StackCard title="[ EXPERIENCE PATH ]" variants={itemVariants}>
            <div className="relative flex w-full max-w-md flex-col items-center gap-3">
              <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs">
                <span className="inline-flex items-center gap-1 text-black/55 dark:text-white/50">
                  <Home className="h-3.5 w-3.5" />
                  <span>Career</span>
                </span>
                <ChevronRight className="h-3.5 w-3.5 text-black/30 dark:text-white/30" />
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  className="hover:border-primary/50 hover:text-primary inline-flex cursor-pointer items-center gap-1.5 border border-black/15 bg-black/[0.04] px-2.5 py-1 text-black/80 transition-colors dark:border-white/15 dark:bg-white/[0.04] dark:text-white/80"
                >
                  {menuOpen ? (
                    <FolderOpen className="text-primary h-3.5 w-3.5" />
                  ) : (
                    <Folder className="h-3.5 w-3.5" />
                  )}
                  <span>{activeExp.company}</span>
                </button>
                <ChevronRight className="h-3.5 w-3.5 text-black/30 dark:text-white/30" />
                <span className="text-primary font-bold">{activeExp.period}</span>
              </div>

              {menuOpen && (
                <div className="z-20 flex flex-wrap justify-center gap-1.5 border border-black/15 bg-white p-2 shadow-lg dark:border-white/15 dark:bg-[#161616]">
                  {EXPERIENCES.map((exp, idx) => (
                    <button
                      key={exp.company}
                      type="button"
                      onClick={() => {
                        setExpIndex(idx);
                        setMenuOpen(false);
                      }}
                      className={cn(
                        "cursor-pointer px-2.5 py-1 text-[10px] font-bold uppercase transition-colors",
                        idx === expIndex
                          ? "bg-primary text-primary-foreground"
                          : "text-black/65 hover:bg-black/5 hover:text-black dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white"
                      )}
                    >
                      {exp.company}
                    </button>
                  ))}
                </div>
              )}

              <div className="border border-black/10 bg-black/[0.02] px-4 py-3 text-center dark:border-white/10 dark:bg-white/[0.02]">
                <div className="font-sans text-sm font-semibold text-black dark:text-white">
                  {activeExp.role}
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-black/60 dark:text-white/50">
                  {activeExp.summary}
                </p>
              </div>
            </div>
          </StackCard>
        </motion.div>
      </Container>
    </section>
  );
}
