"use client";

import { useEffect, useRef } from "react";
import { Box, Sparkles, LayoutGrid, Terminal } from "lucide-react";
import { motion, useInView, animate, type Variants } from "motion/react";
import Container from "./container";
import Heading from "./heading";
import { STATS_DATA, type StatItem } from "@/data/portfolio";
import { CornerBrackets, Crosshair, SectionEyebrow } from "./corner-card";

const ICONS: Record<StatItem["iconKey"], React.ReactNode> = {
  terminal: <Terminal className="text-primary h-6 w-6" />,
  cube: <Box className="text-primary h-6 w-6" />,
  spark: <Sparkles className="text-primary h-6 w-6" />,
  layout: <LayoutGrid className="text-primary h-6 w-6" />,
};

function CountingNumber({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const numMatch = value.match(/\d+/);
  const number = numMatch ? parseInt(numMatch[0], 10) : 0;
  const suffix = value.replace(/\d+/g, "");

  useEffect(() => {
    if (isInView && ref.current) {
      const controls = animate(0, number, {
        duration: 2.2,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => {
          if (ref.current) {
            ref.current.textContent = Math.floor(latest).toString();
          }
        },
      });
      return () => controls.stop();
    }
  }, [isInView, number]);

  return (
    <span className="tabular-nums">
      <span ref={ref}>0</span>
      {suffix}
    </span>
  );
}

function StatCard({
  stat,
  variants,
}: {
  stat: StatItem;
  variants: Variants;
}) {
  return (
    <motion.div
      variants={variants}
      className="group relative border border-black/10 bg-white/80 backdrop-blur-md transition-colors duration-300 hover:bg-black/[0.02] dark:border-white/10 dark:bg-neutral-950 dark:hover:bg-white/[0.02]"
    >
      <CornerBrackets />

      <div className="flex h-full w-full flex-col items-center justify-center p-10 text-center">
        <div className="group-hover:text-primary mb-6 opacity-80 transition-transform duration-300 group-hover:scale-110">
          {ICONS[stat.iconKey]}
        </div>
        <div className="text-foreground mb-3 font-mono text-4xl font-bold tracking-tight tabular-nums lg:text-5xl">
          <CountingNumber value={stat.value} />
        </div>
        <div className="text-xs font-bold tracking-widest text-black/75 uppercase dark:text-white/70">
          {stat.label}
        </div>
        <div className="mt-2 text-[10px] tracking-widest text-black/45 uppercase dark:text-white/35">
          {stat.sublabel}
        </div>
      </div>
    </motion.div>
  );
}

export default function Stats() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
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
    <section className="bg-background relative w-full overflow-hidden py-24 font-mono transition-colors duration-300 md:py-32">
      {/* Decorative Technical Borders */}
      <div className="absolute top-0 left-0 hidden w-full border-t border-black/[0.07] lg:block dark:border-white/5" />
      <div className="absolute bottom-0 left-0 hidden w-full border-b border-black/[0.07] lg:block dark:border-white/5" />
      <div className="absolute top-0 bottom-0 left-8 hidden w-px bg-black/[0.07] md:left-16 lg:block dark:bg-white/5" />
      <div className="absolute top-0 right-8 bottom-0 hidden w-px bg-black/[0.07] md:right-16 lg:block dark:bg-white/5" />

      <Crosshair position="top-left" />
      <Crosshair position="top-right" />
      <Crosshair position="bottom-left" />
      <Crosshair position="bottom-right" />

      <Container className="relative z-10 mx-auto">
        <motion.div
          className="mb-16 flex flex-col items-start text-left md:items-center md:text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants}>
            <SectionEyebrow>TELEMETRY DATA</SectionEyebrow>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Heading
              as="h2"
              variant="big"
              className="text-foreground font-sans text-balance"
            >
              Measured in <br />
              shipped <span className="text-primary">impact</span>
            </Heading>
          </motion.div>
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl font-mono text-sm tracking-widest text-pretty text-black/55 uppercase dark:text-white/50"
          >
            From student-led design studios to enterprise systems and startups.
            Every interface crafted for clarity and speed.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {STATS_DATA.map((stat) => (
            <StatCard key={stat.id} stat={stat} variants={itemVariants} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
