"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Container } from "@/components/common/Container";
import { Flex } from "@/components/common/Flex";

const GREETING_TEXT = "Say hi, let's talk UI & React!";
const EMAIL = "salmansync.now@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/salmansync/";
const COPYRIGHT_YEAR = 2026;

const FULL_SUBJECT = "let's build something";
const FULL_MESSAGE =
  "hey salman,\nsaw your portfolio. we're building a React / Next.js web app and want clean UI + production code.\nwhen can we talk?";

export default function Contact() {
  const sectionRef = useRef(null);
  const timersRef = useRef([]);
  const hasPlayedRef = useRef(false);
  const navLockRef = useRef(false);

  // 0: idle | 1: red box | 2: bar + pill | 3: fields | 4: body | 5: actions
  const [stage, setStage] = useState(0);
  const [typedGreeting, setTypedGreeting] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  // Smooth perimeter-tracing AI mouse on "build" (no hover required)
  const [aiBoxProgress, setAiBoxProgress] = useState(0);
  const [aiCursor, setAiCursor] = useState({
    x: 156,
    y: 66,
    visible: false,
    clicking: false,
  });

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  const runEntranceOnce = useCallback(() => {
    clearTimers();
    setStage(0);
    setTypedGreeting("");
    setSubject("");
    setMessage("");

    const at = (fn, ms) => {
      timersRef.current.push(setTimeout(fn, ms));
    };

    at(() => setStage(1), 100);
    at(() => setStage(2), 820);
    at(() => setStage(3), 1160);
    at(() => setStage(4), 1500);
    at(() => setStage(5), 2250);

    let g = 0;
    const typeGreeting = () => {
      g += 1;
      setTypedGreeting(GREETING_TEXT.slice(0, g));
      if (g < GREETING_TEXT.length) at(typeGreeting, 34);
    };
    at(typeGreeting, 900);

    let s = 0;
    const typeSubject = () => {
      s += 1;
      setSubject(FULL_SUBJECT.slice(0, s));
      if (s < FULL_SUBJECT.length) at(typeSubject, 26);
    };
    at(typeSubject, 1220);

    let m = 0;
    const typeMessage = () => {
      m += 1;
      setMessage(FULL_MESSAGE.slice(0, m));
      if (m < FULL_MESSAGE.length) at(typeMessage, 14);
    };
    at(typeMessage, 1560);
  }, []);

  // 1. Play once when scrolling into #contact
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true;
          runEntranceOnce();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      clearTimers();
    };
  }, [runEntranceOnce]);

  // 2. Replay once when clicking Contact nav link or navigating to #contact
  useEffect(() => {
    const triggerFromNav = () => {
      if (navLockRef.current) return;
      navLockRef.current = true;
      hasPlayedRef.current = true;
      runEntranceOnce();
      setTimeout(() => {
        navLockRef.current = false;
      }, 600);
    };

    const handleDocClick = (e) => {
      const link = e.target.closest('a[href="#contact"], a[href$="#contact"]');
      if (link) {
        triggerFromNav();
      }
    };

    const handleHashChange = () => {
      if (window.location.hash === "#contact") {
        triggerFromNav();
      }
    };

    if (window.location.hash === "#contact" && !hasPlayedRef.current) {
      triggerFromNav();
    }

    document.addEventListener("click", handleDocClick);
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      document.removeEventListener("click", handleDocClick);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [runEntranceOnce]);

  // 3. Smooth perimeter-tracing AI mouse loop around "build"
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    let rafId;
    const CYCLE_MS = 4400;
    const start = performance.now();

    const easeInOutCubic = (x) =>
      x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

    const pointOnRect = (u, w = 140, h = 52) => {
      const p = ((u % 1) + 1) % 1;
      const perim = 2 * (w + h);
      const d = p * perim;
      if (d <= w) return { x: d, y: 0 };
      if (d <= w + h) return { x: w, y: d - w };
      if (d <= 2 * w + h) return { x: w - (d - (w + h)), y: h };
      return { x: 0, y: h - (d - (2 * w + h)) };
    };

    const loop = (now) => {
      const t = ((now - start) % CYCLE_MS) / CYCLE_MS;

      if (t < 0.14) {
        const p = easeInOutCubic(t / 0.14);
        setAiCursor({
          x: 156 - p * 156,
          y: 66 - p * 66,
          visible: easeInOutCubic(Math.min(1, p * 2)) > 0.05,
          clicking: false,
        });
        setAiBoxProgress(0);
      } else if (t < 0.68) {
        const raw = (t - 0.14) / 0.54;
        const eased = easeInOutCubic(raw);
        const pt = pointOnRect(eased, 140, 52);
        setAiCursor({
          x: pt.x,
          y: pt.y,
          visible: true,
          clicking: true,
        });
        setAiBoxProgress(eased);
      } else if (t < 0.84) {
        setAiCursor({
          x: 0,
          y: 0,
          visible: true,
          clicking: false,
        });
        setAiBoxProgress(1);
      } else {
        const p = easeInOutCubic((t - 0.84) / 0.16);
        setAiCursor({
          x: -p * 12,
          y: -p * 12,
          visible: p < 0.85,
          clicking: false,
        });
        setAiBoxProgress(1 - p);
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleSend = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject || FULL_SUBJECT
    )}&body=${encodeURIComponent(message || FULL_MESSAGE)}`;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const perimeter = 420;
  const buildDashOffset = perimeter * (1 - aiBoxProgress);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="grid-bg relative w-full overflow-hidden border-t border-white/10 bg-[#09090b] py-20 text-[#f4f4f5]"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              <span
                data-pill-dot="true"
                className="h-1.5 w-1.5 rounded-full bg-red-500"
              />
              04 · Contact
            </div>

            <h2 className="hero-display text-4xl leading-[1.08] tracking-tight text-white sm:text-5xl md:text-[3.25rem]">
              let&apos;s{" "}
              <span className="relative inline-block px-2.5 py-0.5 text-red-400">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 140 52"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -inset-1 h-[calc(100%+8px)] w-[calc(100%+8px)]"
                >
                  <rect
                    x="1.5"
                    y="1.5"
                    width="137"
                    height="49"
                    rx="4"
                    stroke="var(--svg-accent)"
                    strokeWidth="2.2"
                    strokeDasharray={perimeter}
                    strokeDashoffset={buildDashOffset}
                  />
                </svg>

                {aiBoxProgress > 0.15 && (
                  <>
                    <span
                      data-build-corner="true"
                      className="pointer-events-none absolute -top-1 -left-1 h-2 w-2 border border-red-400 bg-[#09090b]"
                    />
                    <span
                      data-build-corner="true"
                      className="pointer-events-none absolute -top-1 -right-1 h-2 w-2 border border-red-400 bg-[#09090b]"
                    />
                    <span
                      data-build-corner="true"
                      className="pointer-events-none absolute -bottom-1 -left-1 h-2 w-2 border border-red-400 bg-[#09090b]"
                    />
                    <span
                      data-build-corner="true"
                      className="pointer-events-none absolute -bottom-1 -right-1 h-2 w-2 border border-red-400 bg-[#09090b]"
                    />
                  </>
                )}

                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-0 left-0 z-30 transition-opacity duration-300 ${
                    aiCursor.visible ? "opacity-100" : "opacity-0"
                  }`}
                  style={{
                    transform: `translate3d(${aiCursor.x}px, ${aiCursor.y}px, 0) scale(${
                      aiCursor.clicking ? 0.92 : 1
                    })`,
                    willChange: "transform",
                  }}
                >
                  <svg
                    data-build-cursor="true"
                    width="16"
                    height="20"
                    viewBox="0 0 20 24"
                    fill="none"
                  >
                    <path
                      d="M1.5 1.5L18 11.2L10.3 13L14.3 21.5L10.8 23L6.8 14.4L1.5 19.2V1.5Z"
                      fill={aiCursor.clicking ? "#ef4444" : "#ffffff"}
                      stroke="#09090b"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>

                <span className="relative z-10">build</span>
              </span>
              <br />
              something
              <br />
              together!
            </h2>

            <div
              className={`mt-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#141418] px-3 py-1.5 shadow-lg transition-[opacity,transform] duration-150 ${
                stage >= 2
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              }`}
            >
              <span
                data-avatar="true"
                className="flex h-6 w-6 items-center justify-center rounded-full border border-red-400/50 bg-red-500/15 font-mono text-[10px] font-bold text-red-300"
              >
                S
              </span>
              <span className="font-mono text-xs text-zinc-200">
                {typedGreeting}
                <span className="ml-0.5 inline-block h-3 w-[1.5px] translate-y-0.5 animate-pulse bg-red-400" />
              </span>
            </div>

            <Flex
              className={`mt-6 flex-wrap items-center gap-3 transition-[opacity,transform] duration-150 ${
                stage >= 5
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              }`}
            >
              <a
                data-email-cta="true"
                href={`mailto:${EMAIL}?subject=${encodeURIComponent(
                  subject || FULL_SUBJECT
                )}`}
                className="inline-flex items-center gap-2 rounded-full border border-red-500/60 bg-red-500/15 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-500"
              >
                <span>Email me</span>
                <span
                  data-email-circle="true"
                  className="flex h-5 w-5 items-center justify-center rounded-full border border-white/20 bg-white/15 transition-colors"
                >
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 9L9 3M9 3H4.5M9 3V7.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#141418] px-5 py-2.5 text-sm font-semibold text-zinc-100 transition hover:border-white/40 hover:bg-white/[0.08]"
              >
                <span>LinkedIn</span>
                <span className="rounded bg-white px-1 py-0.5 font-mono text-[10px] font-bold leading-none text-[#09090b]">
                  in
                </span>
              </a>
            </Flex>
          </div>

          {/* Right Column: Red box drawn first, then content */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto max-w-xl rotate-[1deg] rounded-2xl transition-transform duration-500 hover:rotate-0">
              <svg
                viewBox="0 0 600 360"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[2px] z-20 h-[calc(100%+4px)] w-[calc(100%+4px)]"
              >
                <rect
                  x="2"
                  y="2"
                  width="596"
                  height="356"
                  rx="18"
                  stroke="var(--svg-accent)"
                  strokeWidth="2"
                  strokeDasharray="1950"
                  strokeDashoffset={stage >= 1 ? 0 : 1950}
                  style={{
                    transition:
                      "stroke-dashoffset 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />
              </svg>

              <form
                data-contact-form="true"
                onSubmit={handleSend}
                className={`overflow-hidden rounded-2xl border bg-gradient-to-b from-[#1a1a1f] to-[#111115] shadow-[0_28px_70px_rgba(0,0,0,0.85)] transition-colors duration-500 ${
                  stage >= 2 ? "border-red-500/45" : "border-white/10"
                }`}
              >
                <Flex
                  className={`items-center justify-between border-b border-white/10 bg-black/40 px-4 py-3 transition-opacity duration-300 ${
                    stage >= 2 ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Flex className="items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  </Flex>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    NEW-MESSAGE.EML
                  </span>
                  <span className="w-8" />
                </Flex>

                <div className="space-y-4 p-5 sm:p-6">
                  <div
                    className={`space-y-3 transition-opacity duration-300 ${
                      stage >= 3 ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-3 font-mono text-xs">
                      <span className="text-zinc-500">to:</span>
                      <span className="text-red-400">{EMAIL}</span>
                    </div>

                    <div className="flex items-center gap-2 border-b border-white/10 pb-3 font-mono text-xs">
                      <label htmlFor="contact-subject" className="text-zinc-500">
                        subject:
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full bg-transparent text-zinc-100 outline-none placeholder:text-zinc-600"
                      />
                    </div>
                  </div>

                  <div
                    className={`transition-opacity duration-300 ${
                      stage >= 4 ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      aria-label="Message body"
                      className="w-full resize-none bg-transparent font-mono text-xs leading-relaxed text-zinc-200 outline-none placeholder:text-zinc-600 sm:text-[13px]"
                    />
                  </div>

                  <Flex
                    className={`items-center justify-between pt-2 transition-opacity duration-300 ${
                      stage >= 5 ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-2.5 rounded-lg border border-red-500/80 bg-red-500 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:bg-red-600 hover:shadow-[0_0_20px_rgba(239,68,68,0.4)]"
                    >
                      <span>{sent ? "Opened mail!" : "Send it"}</span>
                      <span className="flex h-4 w-4 items-center justify-center rounded bg-black/25 text-[10px]">
                        →
                      </span>
                    </button>

                    <span className="hidden font-mono text-[11px] italic text-zinc-500 sm:inline">
                      ← this button actually works
                    </span>
                  </Flex>
                </div>
              </form>
            </div>
          </div>
        </div>

        <Flex className="mt-16 flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 font-mono text-[11px] text-zinc-500 sm:flex-row">
          <p>© {COPYRIGHT_YEAR} Md. Salman Farsi · Dhaka, BD</p>
          <p>
            Built with React &amp; Next.js ·{" "}
            <span className="text-red-400">salmansync</span>
          </p>
        </Flex>
      </Container>
    </section>
  );
}