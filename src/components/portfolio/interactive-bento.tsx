"use client";

import React, { useState, useRef, useEffect, useCallback, useId } from "react";
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  MotionValue,
  useSpring,
  useTransform,
  useMotionValue,
  type PanInfo,
  type Variants,
} from "motion/react";
import useMeasure from "react-use-measure";
import {
  ArrowRight,
  ChevronUp,
  ChevronDown,
  Bell,
  Check,
  Terminal,
  Cpu,
  Layers,
  Database,
  Heart,
} from "lucide-react";
import Heading from "./heading";
import Container from "./container";
import { cn } from "@/lib/utils";
import { CornerBrackets, SectionEyebrow } from "./corner-card";

/* ───────── 1. Interactive Stack & Project Scoper (SelectAIAgent style) ───────── */

const STACK_MODES = [
  { id: "nextjs", name: "React & Next.js", icon: <Layers className="h-5 w-5" /> },
  { id: "node", name: "Node + Express", icon: <Cpu className="h-5 w-5" /> },
  { id: "postgres", name: "TS + Postgres", icon: <Database className="h-5 w-5" /> },
] as const;

function AnimatedText({
  text,
  className,
  delayStep = 0.014,
}: {
  text: string;
  className?: string;
  delayStep?: number;
}) {
  const chars = text.split("");
  return (
    <span className={className} style={{ display: "inline-flex" }}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={text} style={{ display: "inline-flex" }}>
          {chars.map((char, i) => (
            <motion.span
              key={i}
              initial={{ y: 10, opacity: 0, scale: 0.5, filter: "blur(2px)" }}
              animate={{ y: 0, opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ y: -10, opacity: 0, scale: 0.5, filter: "blur(2px)" }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 16,
                mass: 1.2,
                delay: i * delayStep,
              }}
              style={{
                display: "inline-block",
                whiteSpace: char === " " ? "pre" : undefined,
                willChange: "transform",
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function ProjectScoperWidget() {
  const [selectedStack, setSelectedStack] = useState<(typeof STACK_MODES)[number]>(
    STACK_MODES[0]
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [appType, setAppType] = useState<"Web App" | "API & Infra">("Web App");
  const [reply, setReply] = useState<string | null>(null);

  const handleSend = () => {
    const topic = prompt.trim() || "Real-time analytics dashboard";
    setReply(
      `[ESTIMATE // ${selectedStack.name.toUpperCase()} · ${appType.toUpperCase()}] → "${topic}" scoped cleanly for 2-week sprint.`
    );
    setPrompt("");
  };

  return (
    <div className="flex w-full flex-col items-center justify-center p-2 antialiased select-none sm:p-4">
      <div className="relative z-40 w-full max-w-[95%] sm:max-w-[440px]">
        <LayoutGroup>
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                transition={{ type: "spring", stiffness: 400, damping: 30, mass: 0.8 }}
                className="absolute -top-16 left-0 z-0 flex w-fit origin-bottom-left gap-2 rounded-full border border-black/15 bg-white/95 p-1.5 backdrop-blur-xl dark:border-white/15 dark:bg-neutral-900/95"
              >
                {STACK_MODES.map((stack) => (
                  <button
                    key={stack.id}
                    type="button"
                    title={stack.name}
                    onClick={() => {
                      setSelectedStack(stack);
                      setIsMenuOpen(false);
                    }}
                    className={cn(
                      "flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-all active:scale-95",
                      selectedStack.id === stack.id
                        ? "border-primary/50 bg-primary text-primary-foreground border shadow-sm"
                        : "text-neutral-500 hover:bg-black/5 hover:text-black dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white"
                    )}
                  >
                    {stack.icon}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            layout
            className="rounded-[28px] border border-black/10 bg-neutral-100 p-4 shadow-sm transition-all sm:rounded-[32px] sm:p-5 dark:border-white/10 dark:bg-neutral-900"
          >
            <div className="flex items-start gap-3 sm:gap-4">
              <motion.button
                type="button"
                layoutId={`stack-${selectedStack.id}`}
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-label="Switch engineering stack"
                className="text-primary hover:border-primary/50 mt-1 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white transition-colors dark:border-white/15 dark:bg-black/50"
              >
                {selectedStack.icon}
              </motion.button>

              <div className="ml-1 flex flex-1 flex-col gap-2">
                <span className="text-[10px] font-bold tracking-widest text-black/45 uppercase dark:text-white/35">
                  STACK: {selectedStack.name}
                </span>
                <input
                  type="text"
                  placeholder="Describe what we should build..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSend();
                  }}
                  className="w-full border-none bg-transparent font-sans text-base font-medium text-black outline-none placeholder:text-neutral-400 sm:text-lg dark:text-white dark:placeholder:text-neutral-600"
                />
              </div>
            </div>

            <div className="mt-6 flex w-full items-center justify-between">
              <motion.button
                type="button"
                onClick={() =>
                  setAppType((t) => (t === "Web App" ? "API & Infra" : "Web App"))
                }
                className="flex cursor-pointer items-center gap-2 overflow-hidden rounded-full border border-black/10 bg-white px-4 py-1.5 transition-all hover:bg-neutral-50 active:scale-95 dark:border-white/10 dark:bg-neutral-800 dark:hover:bg-neutral-800/70"
              >
                <div className="relative h-5 overflow-hidden">
                  <AnimatedText
                    text={appType}
                    className="font-sans text-xs font-semibold whitespace-nowrap text-neutral-700 sm:text-sm dark:text-neutral-200"
                  />
                </div>
                <div className="flex flex-col -space-y-1 text-neutral-400 dark:text-neutral-500">
                  <ChevronUp size={12} strokeWidth={3} />
                  <ChevronDown size={12} strokeWidth={3} />
                </div>
              </motion.button>

              <button
                type="button"
                title="Scope project"
                onClick={handleSend}
                className="bg-primary text-primary-foreground flex h-10 w-10 cursor-pointer items-center justify-center rounded-full shadow-md transition-all hover:scale-105 active:scale-90"
              >
                <ArrowRight size={18} strokeWidth={2.5} />
              </button>
            </div>
          </motion.div>
        </LayoutGroup>

        {reply && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 border border-primary/25 bg-primary/5 px-3 py-2 text-[10px] leading-relaxed text-primary"
          >
            {reply}
          </motion.div>
        )}
      </div>
    </div>
  );
}

/* ───────── 2. Morphing Ping Button (MorphingButton style) ───────── */

function MorphingPingWidget() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsExpanded(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isExpanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isExpanded]);

  const submitPing = async () => {
    const trimmed = email.trim();
    if (!trimmed) return;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          scope: "Quick Ping",
          message: `Quick Ping from ${trimmed} on portfolio.`,
          source: "quick-ping",
        }),
      });
      const data = (await res.json()) as { ok?: boolean; gmailUrl?: string };
      if (!res.ok && data.gmailUrl) {
        window.open(data.gmailUrl, "_blank", "noopener,noreferrer");
      }
    } catch {
      // Fallback ignored
    }
    setSent(true);
    setIsExpanded(false);
    setEmail("");
    setTimeout(() => setSent(false), 2600);
  };

  const springConfig = {
    type: "spring",
    stiffness: 240,
    damping: 18,
    mass: 1.1,
  } as const;

  return (
    <div className="flex w-full flex-col items-center justify-center gap-4 p-4">
      <motion.div
        ref={containerRef}
        layout
        transition={springConfig}
        style={{ borderRadius: 32 }}
        className={cn(
          "relative flex items-center overflow-hidden border border-black/15 transition-colors duration-300 dark:border-white/10",
          isExpanded
            ? "w-full max-w-[300px] bg-neutral-100 p-1 shadow-xl dark:bg-[#1C1C1E]"
            : "w-auto bg-neutral-100 p-0 dark:bg-[#1C1C1E]"
        )}
      >
        <AnimatePresence mode="popLayout">
          {isExpanded && (
            <motion.div
              key="input-container"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={springConfig}
              className="flex flex-1 items-center px-3"
            >
              <motion.input
                ref={inputRef}
                layout
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                onKeyDown={(e) => {
                  if (e.key === "Enter") submitPing();
                }}
                className="w-full bg-transparent font-sans text-sm font-medium text-black placeholder-neutral-400 outline-none dark:text-white dark:placeholder-neutral-500"
              />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          layout
          onClick={(e) => {
            if (!isExpanded) {
              e.stopPropagation();
              setIsExpanded(true);
            } else {
              submitPing();
            }
          }}
          transition={springConfig}
          className={cn(
            "relative flex cursor-pointer items-center justify-center gap-2.5 rounded-full font-sans font-bold whitespace-nowrap transition-colors duration-300",
            isExpanded
              ? "bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2.5 text-sm"
              : "bg-neutral-100 px-6 py-3.5 text-black hover:bg-neutral-200 dark:bg-[#1C1C1E] dark:text-white dark:hover:bg-[#252529]"
          )}
        >
          {!isExpanded && (
            <span className="text-primary">
              {sent ? <Check className="h-5 w-5" /> : <Bell className="h-5 w-5" />}
            </span>
          )}
          <motion.span layout="position" className="text-base tracking-tight">
            {sent ? "Ping Sent!" : isExpanded ? "Send" : "Quick Ping"}
          </motion.span>
        </motion.button>
      </motion.div>
      <span className="text-[10px] tracking-widest text-black/45 uppercase dark:text-white/35">
        {isExpanded ? "Press Enter to send to Gmail" : "Click to leave your email"}
      </span>
    </div>
  );
}

/* ───────── 3. Rotary Throughput Knob (KnobSlider style) ───────── */

const DIGIT_SPRING = {
  type: "spring" as const,
  stiffness: 280,
  damping: 24,
  mass: 0.3,
};

function SlotDigit({ mv, number }: { mv: MotionValue<number>; number: number }) {
  const id = useId();
  const [ref, bounds] = useMeasure();

  const y = useTransform(mv, (latest) => {
    if (!bounds.height) return 0;
    const offset = (10 + number - (latest % 10)) % 10;
    let pos = offset * bounds.height;
    if (offset > 5) pos -= 10 * bounds.height;
    return pos;
  });

  if (!bounds.height) {
    return (
      <span ref={ref} className="invisible absolute">
        {number}
      </span>
    );
  }

  return (
    <motion.span
      ref={ref}
      style={{ y }}
      layoutId={`${id}-${number}`}
      transition={DIGIT_SPRING}
      className="absolute inset-0 flex items-center justify-center"
    >
      {number}
    </motion.span>
  );
}

function Digit({ value, place }: { value: number; place: number }) {
  const digit = Math.floor(value / place) % 10;
  const mv = useMotionValue(digit);
  const spring = useSpring(mv, DIGIT_SPRING);

  useEffect(() => {
    spring.set(digit);
  }, [digit, spring]);

  return (
    <div
      className="relative inline-block overflow-hidden tabular-nums"
      style={{ width: "0.62em" }}
    >
      <div className="invisible">0</div>
      {Array.from({ length: 10 }, (_, i) => (
        <SlotDigit key={i} mv={spring} number={i} />
      ))}
    </div>
  );
}

function SlidingNumber({ value, blur }: { value: number; blur: number }) {
  const str = Math.abs(value).toString();
  const int = parseInt(str, 10);
  const places = str.split("").map((_, i) => Math.pow(10, str.length - i - 1));

  return (
    <motion.div
      animate={{ filter: `blur(${blur}px)` }}
      transition={{ duration: 0.15 }}
      className="flex items-center justify-center font-sans font-bold tracking-tight tabular-nums"
    >
      {places.map((place, i) => (
        <Digit key={`${place}-${i}`} value={int} place={place} />
      ))}
    </motion.div>
  );
}

function ThroughputKnob({
  value,
  onChange,
  min = 0,
  max = 99,
  size = 210,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: number;
}) {
  const knobRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const tickCount = 72;
  const innerSize = size * 0.68;

  const prev = useRef(value);
  const [blur, setBlur] = useState(0);

  useEffect(() => {
    setBlur(Math.min(8, Math.abs(value - prev.current)));
    prev.current = value;
  }, [value]);

  const updateFromPointer = useCallback(
    (x: number, y: number) => {
      if (!knobRef.current) return;
      const rect = knobRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let angle = (Math.atan2(y - cy, x - cx) * 180) / Math.PI + 90;
      if (angle < 0) angle += 360;
      const tickAngle = 360 / tickCount;
      const snappedAngle = Math.round(angle / tickAngle) * tickAngle;
      const percent = snappedAngle / 360;
      const newValue = Math.min(max, Math.max(min, Math.round(percent * (max - min) + min)));
      onChange(newValue);
    },
    [min, max, onChange]
  );

  useEffect(() => {
    const move = (e: MouseEvent) =>
      dragging && updateFromPointer(e.clientX, e.clientY);
    const up = () => setDragging(false);

    if (dragging) {
      window.addEventListener("mousemove", move);
      window.addEventListener("mouseup", up);
    }
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  }, [dragging, updateFromPointer]);

  const currentAngle = ((value - min) / (max - min)) * 360;

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        ref={knobRef}
        onMouseDown={(e) => {
          setDragging(true);
          updateFromPointer(e.clientX, e.clientY);
        }}
        className="relative flex cursor-pointer items-center justify-center rounded-full bg-neutral-200 transition-colors duration-300 select-none dark:bg-neutral-900"
        style={{ width: size, height: size }}
      >
        <svg
          viewBox="0 0 100 100"
          className="pointer-events-none absolute inset-0 h-full w-full text-neutral-500 dark:text-neutral-600"
        >
          {Array.from({ length: tickCount }).map((_, i) => {
            const angle = (i * 360) / tickCount;
            return (
              <line
                key={i}
                x1="50"
                y1="4"
                x2="50"
                y2="9"
                transform={`rotate(${angle} 50 50)`}
                stroke="currentColor"
                strokeWidth="0.7"
                strokeLinecap="round"
                opacity="0.7"
              />
            );
          })}
        </svg>

        <div
          className="pointer-events-none absolute inset-0"
          style={{ transform: `rotate(${currentAngle}deg)` }}
        >
          <div
            className="border-b-primary absolute left-1/2 -translate-x-1/2 border-r-transparent border-l-transparent"
            style={{
              top: size * 0.12,
              borderLeftWidth: size * 0.025,
              borderRightWidth: size * 0.025,
              borderBottomWidth: size * 0.045,
              borderStyle: "solid",
            }}
          />
        </div>

        <div
          className="relative flex items-center justify-center rounded-full bg-white shadow-lg shadow-black/10 dark:bg-neutral-800 dark:shadow-black/40"
          style={{ width: innerSize, height: innerSize }}
        >
          <div className="absolute inset-0 rounded-full border border-neutral-300 dark:border-neutral-700" />
          <div
            className="text-neutral-800 dark:text-neutral-200"
            style={{ fontSize: innerSize * 0.28 }}
          >
            <SlidingNumber value={value} blur={blur} />
          </div>
        </div>
      </div>
      <span className="text-[10px] tracking-widest text-black/45 uppercase dark:text-white/40">
        DRAG DIAL: {value}K REQ/SEC TARGET
      </span>
    </div>
  );
}

/* ───────── 4. Draggable Artifact Deck (CarouselSlider style) ───────── */

const ARTIFACT_SLIDES = [
  {
    id: 1,
    tag: "COMMERCE",
    title: "E-Commerce Platform",
    metric: "MERN + Stripe",
    detail: "Product catalog, cart state, auth & checkout payments.",
    icon: <Terminal className="h-6 w-6 text-primary" />,
  },
  {
    id: 2,
    tag: "EDTECH",
    title: "School Management",
    metric: "Redux + Firebase",
    detail: "Drag-and-drop academic scheduling & live records.",
    icon: <Database className="h-6 w-6 text-sky-400" />,
  },
  {
    id: 3,
    tag: "AGRI-TECH",
    title: "AgroConnect",
    metric: "Crop + Market",
    detail: "Crop recommendations, expense tracking & live prices.",
    icon: <Cpu className="h-6 w-6 text-primary" />,
  },
  {
    id: 4,
    tag: "GEO ANALYTICS",
    title: "Weather Dashboard",
    metric: "Chart.js + Leaflet",
    detail: "Interactive maps & multi-day forecast trends.",
    icon: <Layers className="h-6 w-6 text-amber-400" />,
  },
];

const deckVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 220 : -220,
    scale: 0.9,
    opacity: 0,
    rotate: direction > 0 ? 8 : -8,
  }),
  center: {
    x: 0,
    scale: 1,
    opacity: 1,
    rotate: -3,
    zIndex: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -220 : 220,
    scale: 0.85,
    opacity: 0,
    rotate: direction > 0 ? -16 : 16,
    zIndex: 0,
  }),
};

function ArtifactDeckSlider() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [liked, setLiked] = useState<Record<number, boolean>>({});

  const dragX = useMotionValue(0);
  const rotate = useTransform(dragX, [-200, 200], [-12, 12]);

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setIndex(
      (prev) => (prev + newDirection + ARTIFACT_SLIDES.length) % ARTIFACT_SLIDES.length
    );
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -80) paginate(1);
    else if (info.offset.x > 80) paginate(-1);
  };

  const slide = ARTIFACT_SLIDES[index];

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative flex aspect-square w-52 -rotate-[5deg] items-center justify-center">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={slide.id}
            custom={direction}
            variants={deckVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 280, damping: 28 },
              scale: { duration: 0.35 },
              opacity: { duration: 0.25 },
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            style={{ rotate, x: dragX }}
            onDragEnd={handleDragEnd}
            className="absolute h-full w-full cursor-grab rounded-[32px] border border-white/15 bg-zinc-900 p-2 shadow-xl active:cursor-grabbing"
          >
            <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[24px] bg-[#111113] p-5">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold tracking-widest text-white/40 uppercase">
                  {slide.tag}
                </span>
                <button
                  type="button"
                  title="Favourite artifact"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLiked((prev) => ({ ...prev, [slide.id]: !prev[slide.id] }));
                  }}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/80 transition-colors hover:border-primary/50"
                >
                  <Heart
                    className={cn(
                      "h-3.5 w-3.5 transition-colors",
                      liked[slide.id] ? "fill-primary text-primary" : ""
                    )}
                  />
                </button>
              </div>

              <div className="my-auto">
                <div className="mb-3">{slide.icon}</div>
                <div className="font-heading text-base font-semibold text-white">
                  {slide.title}
                </div>
                <div className="text-primary mt-1 text-[11px] font-bold">
                  {slide.metric}
                </div>
              </div>

              <p className="text-[10px] leading-relaxed text-white/45">
                {slide.detail}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="absolute -z-10 h-[94%] w-[94%] scale-95 rounded-[32px] border border-white/10 bg-zinc-900/60 opacity-50" />
      </div>

      <div className="mt-6 flex -rotate-[5deg] gap-2">
        {ARTIFACT_SLIDES.map((item, i) => (
          <motion.button
            key={item.id}
            type="button"
            aria-label={`View ${item.title}`}
            animate={{
              scale: i === index ? 1.25 : 1,
              opacity: i === index ? 1 : 0.35,
            }}
            onClick={() => {
              setDirection(i > index ? 1 : -1);
              setIndex(i);
            }}
            className="h-2 w-2 cursor-pointer rounded-full bg-primary"
          />
        ))}
      </div>
    </div>
  );
}

/* ───────── Bento Shell ───────── */

function LabCard({
  title,
  variants,
  className,
  innerClassName,
  children,
}: {
  title: string;
  variants: Variants;
  className?: string;
  innerClassName?: string;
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

      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6">
        <div className="absolute top-6 left-6 z-10">
          <span className="font-mono text-[10px] tracking-widest text-black/45 uppercase transition-colors group-hover:text-black/80 dark:text-white/40 dark:group-hover:text-white/80">
            {title}
          </span>
        </div>
        <div
          className={cn(
            "flex w-full origin-center justify-center",
            innerClassName
          )}
        >
          {children}
        </div>
      </div>
    </motion.div>
  );
}

export default function InteractiveBento() {
  const [knobValue, setKnobValue] = useState(42);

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
      id="lab"
      className="bg-background relative overflow-hidden py-24 font-mono transition-colors duration-300 md:py-32"
    >
      <div className="absolute top-0 left-0 hidden w-full border-t border-black/[0.07] lg:block dark:border-white/5" />

      <Container className="relative z-10 mx-auto">
        <motion.div
          className="mb-12 flex flex-col items-start text-left md:items-center md:text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants}>
            <SectionEyebrow>INTERACTIVE LAB</SectionEyebrow>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Heading
              as="h2"
              variant="big"
              className="text-foreground font-sans text-balance"
            >
              Craft in the <span className="text-primary">details</span>
            </Heading>
          </motion.div>
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl font-mono text-sm tracking-widest text-pretty text-black/55 uppercase dark:text-white/50"
          >
            Interactive engineering widgets built with spring physics. Smooth,
            interruptible, and strictly typed.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid auto-rows-[420px] grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <LabCard
            title="[ STACK SCOPER ]"
            variants={itemVariants}
            className="md:col-span-1 lg:col-span-2"
            innerClassName="mt-6 scale-[0.9] md:scale-100"
          >
            <ProjectScoperWidget />
          </LabCard>

          <LabCard
            title="[ QUICK PING ]"
            variants={itemVariants}
            className="md:col-span-1"
            innerClassName="mt-6"
          >
            <MorphingPingWidget />
          </LabCard>

          <LabCard
            title="[ RPS SIMULATOR ]"
            variants={itemVariants}
            className="md:col-span-1"
            innerClassName="mt-6"
          >
            <ThroughputKnob
              value={knobValue}
              onChange={setKnobValue}
              min={0}
              max={99}
              size={200}
            />
          </LabCard>

          <motion.div
            variants={itemVariants}
            className="group border-primary/20 bg-primary/5 relative hidden h-full w-full border backdrop-blur-sm lg:col-span-1 lg:block"
          >
            <CornerBrackets accent="primary" />

            <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(163,255,18,0.1)_1px,transparent_1px)] bg-size-[12px_12px] opacity-20 transition-opacity duration-500 group-hover:opacity-40" />
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="text-foreground mb-3 font-mono text-5xl font-bold tracking-tighter tabular-nums lg:text-6xl">
                  100%
                </div>
                <div className="text-primary text-xs font-bold tracking-widest uppercase">
                  STRICT TYPE-SAFE
                </div>
              </div>
            </div>
          </motion.div>

          <LabCard
            title="[ ARTIFACT DECK ]"
            variants={itemVariants}
            className="md:col-span-1 lg:col-span-1"
            innerClassName="mt-6"
          >
            <ArtifactDeckSlider />
          </LabCard>
        </motion.div>
      </Container>
    </section>
  );
}
