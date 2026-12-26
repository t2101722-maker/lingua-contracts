"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { createPortal } from "react-dom";
import type { Dict } from "@/lib/i18n";
import { IconCompass } from "@/components/Icons";

const SEEN_KEY = "lc-tour-seen-v1";
const TARGETS = [
  "#tour-hero",
  "#tour-preview",
  "#features",
  "#how",
  "#pricing",
  "#trust",
];

type Box = { top: number; left: number; width: number; height: number };

export default function SiteTour({ t }: { t: Dict["tour"] }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [box, setBox] = useState<Box | null>(null);
  const [vp, setVp] = useState<{ w: number; h: number } | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const steps = t.steps;
  const total = steps.length;

  const markSeen = useCallback(() => {
    try {
      window.localStorage.setItem(SEEN_KEY, "1");
    } catch {
      // storage unavailable: the guide just shows again next time
    }
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    markSeen();
  }, [markSeen]);

  const start = useCallback(() => {
    setIndex(0);
    setBox(null);
    setOpen(true);
  }, []);

  // First visit: show the guide once, after the page settles.
  useEffect(() => {
    let seen = true;
    try {
      seen = Boolean(window.localStorage.getItem(SEEN_KEY));
    } catch {
      // ignore
    }
    if (seen) return;
    const id = window.setTimeout(() => setOpen(true), 1100);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (open) markSeen();
  }, [open, markSeen]);

  // Follow the current section: scroll to it and track its position.
  useEffect(() => {
    if (!open) return;
    const el = document.querySelector<HTMLElement>(TARGETS[index] ?? "");
    if (!el) return;

    const updateVp = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    updateVp();
    window.addEventListener("resize", updateVp);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tall = el.getBoundingClientRect().height > window.innerHeight * 0.4;
    el.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: tall ? "start" : "center",
    });

    let raf = 0;
    let last: Box | null = null;
    const tick = () => {
      const r = el.getBoundingClientRect();
      if (
        !last ||
        Math.abs(r.top - last.top) > 0.5 ||
        Math.abs(r.left - last.left) > 0.5 ||
        Math.abs(r.width - last.width) > 0.5 ||
        Math.abs(r.height - last.height) > 0.5
      ) {
        last = { top: r.top, left: r.left, width: r.width, height: r.height };
        setBox(last);
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateVp);
    };
  }, [open, index]);

  // Keyboard: Esc closes, arrows move between steps.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
      } else if (e.key === "ArrowRight") {
        if (index < total - 1) setIndex(index + 1);
        else close();
      } else if (e.key === "ArrowLeft") {
        setIndex(Math.max(0, index - 1));
      } else {
        return;
      }
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, total, close]);

  // Move focus to the card so screen readers read the new step.
  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(
      () => cardRef.current?.focus({ preventScroll: true }),
      60
    );
    return () => window.clearTimeout(id);
  }, [open, index]);

  const cardW = vp ? Math.min(380, vp.w - 24) : 380;
  const bottomOffset = vp && vp.w < 640 ? 170 : 120;
  let cardStyle: CSSProperties = { left: 12, bottom: bottomOffset };
  if (vp && box) {
    const gap = 14;
    const boxBottom = box.top + box.height;
    const small = box.height <= vp.h * 0.45;
    const centeredLeft = Math.max(
      12,
      Math.min(vp.w - cardW - 12, box.left + box.width / 2 - cardW / 2)
    );
    if (small && box.top > 280) {
      cardStyle = {
        left: centeredLeft,
        top: box.top - gap,
        transform: "translateY(-100%)",
      };
    } else if (small && vp.h - boxBottom > 280) {
      cardStyle = { left: centeredLeft, top: boxBottom + gap };
    } else {
      cardStyle = { left: (vp.w - cardW) / 2, bottom: bottomOffset };
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={start}
        aria-haspopup="dialog"
        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium text-ink-soft underline decoration-rule underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
      >
        <IconCompass className="h-4 w-4" />
        {t.launcher}
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
        <div className="fixed inset-0 z-[75]">
          {box && (
            <div
              aria-hidden="true"
              className="pointer-events-none fixed rounded-xl ring-2 ring-[#F6A98C]"
              style={{
                top: box.top - 6,
                left: box.left - 6,
                width: box.width + 12,
                height: box.height + 12,
                boxShadow: "0 0 0 9999px rgba(11,11,12,0.62)",
              }}
            />
          )}

          <div
            ref={cardRef}
            role="dialog"
            aria-labelledby="tour-title"
            aria-describedby="tour-text"
            tabIndex={-1}
            className="fixed rounded-2xl border border-rule bg-white p-5 text-ink shadow-[0_24px_60px_-20px_rgba(11,11,12,0.5)] outline-none"
            style={{ width: cardW, ...cardStyle }}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-accent">
                {t.step} {index + 1} {t.of} {total}
              </span>
              <button
                type="button"
                onClick={close}
                aria-label={t.close}
                className="-mr-1.5 -mt-1 flex h-8 w-8 items-center justify-center rounded-full text-lg leading-none text-ink-faint transition-colors duration-150 hover:bg-paper-deep hover:text-ink"
              >
                ×
              </button>
            </div>

            <h2
              id="tour-title"
              className="mt-2 text-lg font-semibold tracking-[-0.02em] text-ink"
            >
              {steps[index]?.title}
            </h2>
            <p
              id="tour-text"
              className="mt-1.5 text-sm leading-6 text-ink-soft"
            >
              {steps[index]?.text}
            </p>

            <div className="mt-5 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={close}
                className="text-xs font-medium text-ink-faint underline underline-offset-2 transition-colors duration-150 hover:text-ink"
              >
                {t.skip}
              </button>
              <div className="flex items-center gap-2">
                {index > 0 && (
                  <button
                    type="button"
                    onClick={() => setIndex(index - 1)}
                    className="inline-flex min-h-[38px] items-center rounded-full border border-rule bg-white px-4 py-1.5 text-[13px] font-medium text-ink transition-colors duration-150 hover:border-ink"
                  >
                    {t.back}
                  </button>
                )}
                {index < total - 1 ? (
                  <button
                    type="button"
                    onClick={() => setIndex(index + 1)}
                    className="inline-flex min-h-[38px] items-center rounded-full bg-ink px-4 py-1.5 text-[13px] font-medium text-paper transition-colors duration-150 hover:bg-accent"
                  >
                    {t.next}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={close}
                    className="inline-flex min-h-[38px] items-center rounded-full bg-accent px-4 py-1.5 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-accent-deep"
                  >
                    {t.done}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
