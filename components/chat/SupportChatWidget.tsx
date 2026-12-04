"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { MessageSquare, Phone, Send, X } from "pulsoicon-react";

interface ChatMessage {
  id: string;
  sender: "agent" | "user";
  text: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  { id: "m-1", sender: "agent", text: "Hi there" },
  { id: "m-2", sender: "agent", text: "How can we help you today?" },
];

const QUICK_REPLIES = [
  "Pricing & setup fees",
  "Request Free Trial",
  "Box & route features",
];

function getAutoReply(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("price") || lower.includes("cost") || lower.includes("plan")) {
    return "Our plans are BASIC ($99/mo · $399 setup), PLUS ($179/mo · $549 setup), and PRO ($249/mo · $699 setup) — all with 0% gross sales commission and Web Hosting Included. You can also check /pricing for yearly savings!";
  }
  if (lower.includes("trial") || lower.includes("demo") || lower.includes("start")) {
    return "You can request a risk-free trial with no credit card required! Fill out the Request Free Trial form on our homepage or call us directly at (469) 267-9226.";
  }
  if (lower.includes("box") || lower.includes("route") || lower.includes("feature")) {
    return "EasyDeliveryPro includes customizable farm subscription boxes, automated pick & pack lists, multiple delivery routes & pickup points, and Stripe/PayPal billing.";
  }
  return "Thanks for reaching out! Our team is happy to help — call us at (469) 267-9226 or email contact@easydeliverypro.com (Hours: 9.00 AM - 6.00 PM).";
}

export function SupportChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(2);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) {
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }
    return undefined;
  }, [open]);

  function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userId = ++idRef.current;
    const replyId = ++idRef.current;
    const userMsg: ChatMessage = {
      id: `u-${userId}`,
      sender: "user",
      text: trimmed,
    };
    const replyMsg: ChatMessage = {
      id: `a-${replyId}`,
      sender: "agent",
      text: getAutoReply(trimmed),
    };
    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setDraft("");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendMessage(draft);
  }

  return (
    <div className="fixed right-4 bottom-20 z-50 lg:right-6 lg:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat-window"
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="EasyDeliveryPro Support Chat"
            className="mb-3 flex h-[min(450px,calc(100dvh-10rem))] w-[calc(100vw-2rem)] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-2xl sm:h-[470px] sm:w-[370px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-primary px-4 py-3.5 text-primary-foreground">
              <div className="flex items-center gap-3">
                <div className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/15 ring-2 ring-emerald-300/40">
                  <Image
                    src="/images/logo-mark.png"
                    alt="Portia Hunt — EasyDeliveryPro Team"
                    width={40}
                    height={40}
                    className="size-10 object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 size-2.5 rounded-full bg-emerald-400 ring-2 ring-primary"
                  />
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-bold text-white">Portia Hunt</p>
                  <p className="text-[11px] text-emerald-100/85">
                    EasyDeliveryPro Team &bull; Online
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat window"
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-emerald-100 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto bg-background/80 p-4"
            >
              {messages.map((msg) =>
                msg.sender === "agent" ? (
                  <div key={msg.id} className="flex items-end gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                      PH
                    </div>
                    <div className="max-w-[80%] rounded-2xl rounded-bl-sm border border-border bg-card px-3.5 py-2.5 text-xs leading-relaxed text-foreground shadow-2xs sm:text-sm">
                      {msg.text}
                    </div>
                  </div>
                ) : (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-primary px-3.5 py-2.5 text-xs leading-relaxed text-primary-foreground shadow-2xs sm:text-sm">
                      {msg.text}
                    </div>
                  </div>
                )
              )}

              {/* Quick Reply Chips */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {QUICK_REPLIES.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => sendMessage(chip)}
                    className="cursor-pointer rounded-full border border-emerald-700/20 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-900 transition-colors hover:bg-emerald-100"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Call / Trial Bar */}
            <div className="flex items-center justify-between border-t border-border bg-secondary/50 px-4 py-1.5 text-[11px] text-muted-foreground">
              <a
                href="tel:+14692679226"
                className="inline-flex items-center gap-1 font-medium hover:text-foreground"
              >
                <Phone className="size-3 text-emerald-700" />
                <span>(469) 267-9226</span>
              </a>
              <Link
                href="/#demo"
                onClick={() => setOpen(false)}
                className="font-semibold text-emerald-800 hover:underline"
              >
                Request Free Trial &rarr;
              </Link>
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-border bg-card p-3"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Enter your message"
                aria-label="Enter your message"
                className="h-10 flex-1 rounded-full border border-border bg-background px-4 text-xs text-foreground placeholder:text-muted-foreground focus:border-emerald-700 focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={!draft.trim()}
                className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xs transition-all hover:bg-primary/90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Send className="size-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close support chat" : "Open support chat"}
          className="relative inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl ring-3 ring-background transition-all hover:scale-105 hover:bg-primary/90 active:scale-95 lg:size-14 lg:ring-4"
        >
          {open ? (
            <X className="size-5 lg:size-6" />
          ) : (
            <>
              <MessageSquare className="size-5 lg:size-6" />
              <span
                aria-hidden="true"
                className="absolute top-0.5 right-0.5 size-2.5 rounded-full bg-emerald-400 ring-2 ring-primary lg:top-1 lg:right-1 lg:size-3"
              />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
