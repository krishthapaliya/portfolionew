import { cn } from "@/lib/utils";
import React from "react";

export function CornerBrackets({
  accent = "white",
}: {
  accent?: "white" | "primary";
}) {
  const borderColor =
    accent === "primary"
      ? "border-primary"
      : "border-black/35 dark:border-white/40";

  return (
    <>
      <div
        className={cn(
          "pointer-events-none absolute top-0 left-0 h-2 w-2 border-t border-l",
          borderColor
        )}
      />
      <div
        className={cn(
          "pointer-events-none absolute top-0 right-0 h-2 w-2 border-t border-r",
          borderColor
        )}
      />
      <div
        className={cn(
          "pointer-events-none absolute bottom-0 left-0 h-2 w-2 border-b border-l",
          borderColor
        )}
      />
      <div
        className={cn(
          "pointer-events-none absolute right-0 bottom-0 h-2 w-2 border-r border-b",
          borderColor
        )}
      />
    </>
  );
}

export function Crosshair({
  position,
  accent = false,
  className,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  accent?: boolean;
  className?: string;
}) {
  const isTop = position.startsWith("top");
  const isLeft = position.endsWith("left");
  const lineBg = accent
    ? "bg-primary/50"
    : "bg-black/15 dark:bg-white/20";

  return (
    <div
      className={cn(
        "pointer-events-none absolute z-10 hidden h-4 w-4 lg:block",
        isTop ? "top-0 -translate-y-1/2" : "bottom-0 translate-y-1/2",
        isLeft
          ? "left-8 -translate-x-1/2 md:left-16"
          : "right-8 translate-x-1/2 md:right-16",
        className
      )}
    >
      <div className={cn("absolute top-1/2 right-0 left-0 h-px", lineBg)} />
      <div className={cn("absolute top-0 bottom-0 left-1/2 w-px", lineBg)} />
    </div>
  );
}

export function SectionEyebrow({
  children,
  align = "center",
  className,
}: {
  children: React.ReactNode;
  align?: "left" | "center" | "right";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "text-primary mb-8 inline-flex items-center font-mono text-xs font-bold tracking-widest uppercase",
        className
      )}
    >
      {align !== "right" && <span className="mr-3 opacity-70">{"//"}</span>}
      {align === "right" && (
        <span className="mr-3 block opacity-70 md:hidden">{"//"}</span>
      )}
      {children}
      {align === "right" && (
        <span className="ml-3 hidden opacity-70 md:block">{"//"}</span>
      )}
    </div>
  );
}
