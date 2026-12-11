"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Copy, Check, ArrowUpRight, Send, Phone, Loader2, Mail } from "lucide-react";
import { DEVELOPER } from "@/data/portfolio";
import { CornerBrackets } from "./corner-card";
import { GithubIcon, LinkedinIcon, FacebookIcon } from "./social-icons";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState<"Full-Stack Build" | "UI / Frontend" | "Advisory">("Full-Stack Build");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [fallbackGmailUrl, setFallbackGmailUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API fallback ignored
    }
  };

  const buildDirectGmailUrl = () => {
    const subject = `[Portfolio] ${scope} — ${name || email || "New Inquiry"}`;
    const body = [
      `Name: ${name || "Not provided"}`,
      `Email: ${email || "Not provided"}`,
      `Scope: ${scope}`,
      "",
      message,
    ].join("\n");
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      DEVELOPER.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim() || sending) return;

    setSending(true);
    setErrorMsg(null);
    setFallbackGmailUrl(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          scope,
          message,
          source: "modal",
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        gmailUrl?: string;
        error?: string;
      };

      if (res.ok && data.ok) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setName("");
          setEmail("");
          setMessage("");
          onClose();
        }, 2000);
      } else {
        setFallbackGmailUrl(data.gmailUrl ?? buildDirectGmailUrl());
        setErrorMsg(
          data.error ?? "Could not send directly. Use Gmail Compose below."
        );
      }
    } catch {
      setFallbackGmailUrl(buildDirectGmailUrl());
      setErrorMsg("Network error. Click below to send directly via Gmail.");
    } finally {
      setSending(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg border border-black/15 bg-[#f7f7f4] p-6 font-mono text-black shadow-2xl md:p-8 dark:border-white/15 dark:bg-[#121212] dark:text-white"
          >
            <CornerBrackets accent="primary" />

            <div className="mb-6 flex items-start justify-between">
              <div>
                <div className="text-primary mb-2 flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase">
                  <span className="bg-primary h-1.5 w-1.5 animate-pulse rounded-full" />
                  {"//"} DIRECT TO GMAIL
                </div>
                <h3 className="font-heading text-2xl font-semibold tracking-tight">
                  Start a conversation
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="flex h-8 w-8 cursor-pointer items-center justify-center border border-black/15 text-black/60 transition-colors hover:border-black/35 hover:text-black dark:border-white/10 dark:text-white/60 dark:hover:border-white/30 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Direct email & phone strip */}
            <div className="mb-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div className="flex items-center justify-between gap-2 border border-black/10 bg-black/[0.02] px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.02]">
                <div className="flex min-w-0 flex-col">
                  <span className="text-[9px] tracking-widest text-black/45 uppercase dark:text-white/40">
                    DIRECT GMAIL
                  </span>
                  <a
                    href={`mailto:${DEVELOPER.email}`}
                    className="hover:text-primary truncate text-[11px] font-bold"
                  >
                    {DEVELOPER.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(DEVELOPER.email, "email")}
                  aria-label="Copy email"
                  className="hover:border-primary hover:text-primary shrink-0 cursor-pointer border border-black/15 bg-white px-1.5 py-1.5 text-black/80 transition-colors dark:border-white/15 dark:bg-black/50 dark:text-white/80"
                >
                  {copiedField === "email" ? (
                    <Check className="text-primary h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 border border-black/10 bg-black/[0.02] px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.02]">
                <div className="flex min-w-0 flex-col">
                  <span className="text-[9px] tracking-widest text-black/45 uppercase dark:text-white/40">
                    PHONE / CALL
                  </span>
                  <a
                    href={`tel:${DEVELOPER.phoneRaw}`}
                    className="hover:text-primary inline-flex items-center gap-1.5 truncate text-[11px] font-bold"
                  >
                    <Phone className="text-primary h-3 w-3 shrink-0" />
                    {DEVELOPER.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(DEVELOPER.phoneRaw, "phone")}
                  aria-label="Copy phone number"
                  className="hover:border-primary hover:text-primary shrink-0 cursor-pointer border border-black/15 bg-white px-1.5 py-1.5 text-black/80 transition-colors dark:border-white/15 dark:bg-black/50 dark:text-white/80"
                >
                  {copiedField === "phone" ? (
                    <Check className="text-primary h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div className="mb-5 flex flex-wrap items-center gap-2 text-[10px] text-black/55 dark:text-white/50">
              <span>PROFILES:</span>
              <a
                href={DEVELOPER.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:border-primary/50 hover:text-primary inline-flex items-center gap-1 border border-black/10 px-2 py-1 dark:border-white/10"
              >
                <LinkedinIcon className="h-3 w-3" /> LinkedIn
              </a>
              <a
                href={DEVELOPER.facebook}
                target="_blank"
                rel="noreferrer"
                className="hover:border-primary/50 hover:text-primary inline-flex items-center gap-1 border border-black/10 px-2 py-1 dark:border-white/10"
              >
                <FacebookIcon className="h-3 w-3" /> Facebook
              </a>
              <a
                href={DEVELOPER.github}
                target="_blank"
                rel="noreferrer"
                className="hover:border-primary/50 hover:text-primary inline-flex items-center gap-1 border border-black/10 px-2 py-1 dark:border-white/10"
              >
                <GithubIcon className="h-3 w-3" /> GitHub
              </a>
            </div>

            {submitted ? (
              <div className="border-primary/30 bg-primary/5 flex flex-col items-center justify-center border py-12 text-center">
                <div className="bg-primary text-primary-foreground mb-3 flex h-10 w-10 items-center justify-center">
                  <Check className="h-5 w-5" />
                </div>
                <p className="text-sm font-bold tracking-widest uppercase">
                  DELIVERED TO GMAIL
                </p>
                <p className="mt-2 text-xs text-black/55 dark:text-white/50">
                  Sent directly to {DEVELOPER.email}. Expect a reply soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-2 block text-[10px] font-bold tracking-widest text-black/55 uppercase dark:text-white/50">
                    ENGAGEMENT SCOPE
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["Full-Stack Build", "UI / Frontend", "Advisory"] as const).map(
                      (option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setScope(option)}
                          className={`cursor-pointer border px-2 py-2 text-[10px] font-bold tracking-wider uppercase transition-colors ${
                            scope === option
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-black/10 bg-black/[0.02] text-black/60 hover:border-black/30 hover:text-black dark:border-white/10 dark:bg-white/[0.02] dark:text-white/50 dark:hover:border-white/25 dark:hover:text-white"
                          }`}
                        >
                          {option}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-[10px] font-bold tracking-widest text-black/55 uppercase dark:text-white/50"
                    >
                      NAME
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="focus:border-primary w-full border border-black/15 bg-white px-3 py-2.5 text-xs text-black placeholder:text-black/30 focus:outline-none dark:border-white/10 dark:bg-black/60 dark:text-white dark:placeholder:text-white/25"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-[10px] font-bold tracking-widest text-black/55 uppercase dark:text-white/50"
                    >
                      YOUR EMAIL *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="focus:border-primary w-full border border-black/15 bg-white px-3 py-2.5 text-xs text-black placeholder:text-black/30 focus:outline-none dark:border-white/10 dark:bg-black/60 dark:text-white dark:placeholder:text-white/25"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-brief"
                    className="mb-1.5 block text-[10px] font-bold tracking-widest text-black/55 uppercase dark:text-white/50"
                  >
                    PROJECT BRIEF *
                  </label>
                  <textarea
                    id="contact-brief"
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Website type, timeline, or goals..."
                    className="focus:border-primary w-full resize-none border border-black/15 bg-white px-3 py-2.5 text-xs text-black placeholder:text-black/30 focus:outline-none dark:border-white/10 dark:bg-black/60 dark:text-white dark:placeholder:text-white/25"
                  />
                </div>

                {errorMsg && (
                  <div className="space-y-2 border border-amber-500/40 bg-amber-500/10 p-3 text-[11px] text-amber-700 dark:text-amber-300">
                    <p>{errorMsg}</p>
                    {fallbackGmailUrl && (
                      <a
                        href={fallbackGmailUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-primary text-primary-foreground inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold tracking-widest uppercase"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Send via Gmail Web <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <a
                    href={buildDirectGmailUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-black/50 transition-colors hover:text-black dark:text-white/40 dark:hover:text-white"
                  >
                    Open Gmail Compose <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="submit"
                    disabled={sending}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex cursor-pointer items-center gap-2 px-6 py-3 text-xs font-bold tracking-widest uppercase transition-all active:scale-[0.97] disabled:opacity-60"
                  >
                    {sending ? (
                      <>
                        Sending <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      </>
                    ) : (
                      <>
                        Send to Gmail <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
