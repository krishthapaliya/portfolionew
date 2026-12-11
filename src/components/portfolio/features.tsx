"use client";

import { GitBranch, Cpu, Layers, ShieldCheck } from "lucide-react";
import { motion, type Variants } from "motion/react";
import Container from "./container";
import Heading from "./heading";
import {
  ArchitectureVisual,
  DesignSystemVisual,
  OpenSourceVisual,
  ReliabilityVisual,
} from "./feature-visuals";
import { cn } from "@/lib/utils";
import { CornerBrackets, SectionEyebrow } from "./corner-card";

function CapabilityCard({
  title,
  description,
  descriptionClassName,
  icon: Icon,
  variants,
  className,
  children,
}: {
  title: string;
  description: React.ReactNode;
  descriptionClassName?: string;
  icon: React.ElementType;
  variants: Variants;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <motion.div variants={variants} className={cn("h-full w-full", className)}>
      <div className="group relative h-full w-full border border-black/10 bg-white/80 backdrop-blur-md transition-colors duration-300 hover:bg-black/[0.02] dark:border-white/10 dark:bg-black/40 dark:hover:bg-white/[0.02]">
        <CornerBrackets />

        <div className="relative z-10 flex h-full w-full flex-col items-start justify-center overflow-hidden p-8">
          <div className="mb-6 opacity-80 transition-transform duration-300 group-hover:scale-110">
            <Icon className="text-primary h-8 w-8" />
          </div>
          <h3 className="text-foreground mb-3 text-xl font-bold tracking-widest uppercase">
            {title}
          </h3>
          <p
            className={cn(
              "text-sm leading-relaxed tracking-widest text-black/60 uppercase dark:text-white/50",
              descriptionClassName
            )}
          >
            {description}
          </p>
          {children}
        </div>
      </div>
    </motion.div>
  );
}

export default function Features() {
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
    <section
      id="capabilities"
      className="bg-background relative overflow-hidden py-24 font-mono transition-colors duration-300 md:py-32"
    >
      {/* Background Grid */}
      <div className="bg-tech-dots absolute inset-0" />

      <Container className="relative z-10 mx-auto">
        <motion.div
          className="mb-16 flex flex-col items-start text-left md:items-center md:text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants}>
            <SectionEyebrow>ENGINEERING DNA</SectionEyebrow>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Heading
              as="h2"
              variant="big"
              className="text-foreground font-sans text-balance"
            >
              How I build <span className="text-primary">software</span>
            </Heading>
          </motion.div>
        </motion.div>

        <motion.div
          className="grid auto-rows-[320px] grid-cols-1 gap-6 lg:grid-cols-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Top Left: Frontend Architecture */}
          <CapabilityCard
            variants={itemVariants}
            className="lg:col-span-2"
            icon={GitBranch}
            title="React & Next.js"
            description="Crafting fast, responsive SSR & App Router web applications with TypeScript, Redux, and reusable component architectures."
            descriptionClassName="max-w-sm text-pretty"
          >
            <OpenSourceVisual />
          </CapabilityCard>

          {/* Top Right: Backend & APIs */}
          <CapabilityCard
            variants={itemVariants}
            className="lg:col-span-3"
            icon={Cpu}
            title="Backend & APIs"
            description="Building reliable Node.js & Express services backed by PostgreSQL, MongoDB, Firebase, RESTful APIs, and GraphQL endpoints."
            descriptionClassName="max-w-md text-pretty"
          >
            <ArchitectureVisual />
          </CapabilityCard>

          {/* Bottom Left: UI/UX & Motion */}
          <CapabilityCard
            variants={itemVariants}
            className="lg:col-span-3"
            icon={Layers}
            title="UI Craft & Figma"
            description="Translating Figma systems into pixel-accurate Tailwind CSS layouts enhanced with smooth Framer Motion micro-interactions."
            descriptionClassName="max-w-lg text-balance"
          >
            <DesignSystemVisual />
          </CapabilityCard>

          {/* Bottom Right: Testing & Clean Code */}
          <CapabilityCard
            variants={itemVariants}
            className="lg:col-span-2"
            icon={ShieldCheck}
            title="Testing & Quality"
            description="Shipping maintainable features verified with Jest, React Testing Library, Git workflows, and strict TypeScript checks."
            descriptionClassName="max-w-xs text-pretty"
          >
            <ReliabilityVisual />
          </CapabilityCard>
        </motion.div>
      </Container>
    </section>
  );
}
