"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/common/Container";
import { Flex } from "@/components/common/Flex";
import { ABOUT_PROFILE } from "@/data/aboutData";

const TAB_KEYS = [
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
];

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState("skills");
  const [dissolveArmed, setDissolveArmed] = useState(false);
  const [pointer, setPointer] = useState({ x: 50, y: 50, active: false });
  const [primaryBroken, setPrimaryBroken] = useState(false);
  const [secondaryBroken, setSecondaryBroken] = useState(false);
  const primaryImgRef = useRef(null);
  const secondaryImgRef = useRef(null);

  // Catch images that already failed before hydration (SSR) so fallback UI always shows
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      const p = primaryImgRef.current;
      const s = secondaryImgRef.current;
      if (p && p.complete && p.naturalWidth === 0) setPrimaryBroken(true);
      if (s && s.complete && s.naturalWidth === 0) setSecondaryBroken(true);
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = (e) => {
    if (!dissolveArmed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y, active: true });
  };

  const maskStyle =
    dissolveArmed && pointer.active
      ? {
          WebkitMaskImage: `radial-gradient(circle 155px at ${pointer.x}% ${pointer.y}%, transparent 0%, transparent 48%, rgba(0,0,0,0.65) 74%, #000 100%)`,
          maskImage: `radial-gradient(circle 155px at ${pointer.x}% ${pointer.y}%, transparent 0%, transparent 48%, rgba(0,0,0,0.65) 74%, #000 100%)`,
        }
      : undefined;

  const currentItems = ABOUT_PROFILE.tabs[activeTab] ?? [];

  return (
    <section
      id="about"
      className="grid-bg relative min-h-[calc(100vh-4rem)] w-full overflow-hidden [overflow-anchor:none] border-t border-white/10 bg-[#09090b] py-20 text-[#f4f4f5]"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/80" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Interactive Click-to-Arm + Hover Dissolve Portrait */}
          <div className="lg:col-span-5">
            <div
              data-dissolve="true"
              role="button"
              tabIndex={0}
              aria-pressed={dissolveArmed}
              aria-label="Click to toggle hover dissolve to reveal second photo"
              onClick={() => {
                setDissolveArmed((prev) => {
                  const next = !prev;
                  if (!next) setPointer((p) => ({ ...p, active: false }));
                  return next;
                });
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setDissolveArmed((prev) => !prev);
                }
              }}
              onMouseMove={handlePointerMove}
              onMouseLeave={() => setPointer((p) => ({ ...p, active: false }))}
              className={`group relative aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-2xl border bg-[#121216] shadow-[0_24px_70px_rgba(0,0,0,0.8)] transition-colors duration-300 ${
                dissolveArmed
                  ? "border-red-500/75 ring-1 ring-red-500/40"
                  : "border-white/15 hover:border-white/35"
              }`}
            >
              {/* Layer 1 (underneath): 2nd image revealed on hover after click */}
              {!secondaryBroken ? (
                /* Asset: ABOUT_PROFILE.secondaryImage -> public/about/salman-alt.jpg | Usage: Dissolve reveal alternate portrait (underlayer) */
                <img
                  ref={secondaryImgRef}
                  src={ABOUT_PROFILE.secondaryImage}
                  alt="Md. Salman Farsi alternate view"
                  decoding="async"
                  onError={() => setSecondaryBroken(true)}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div className="grid-bg absolute inset-0 flex flex-col justify-end bg-gradient-to-tr from-red-950/60 via-[#16161d] to-[#0c0c10] p-6">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-red-400">
                    Layer 02 · Secondary Photo
                  </span>
                  <p className="hero-display mt-1 text-xl text-white">
                    Sunixzo / Lab View
                  </p>
                  <p className="mt-1 font-mono text-xs text-zinc-400">
                    Add public/about/salman-alt.jpg
                  </p>
                </div>
              )}

              {/* Layer 2 (top): Primary image dissolved radially where hovered */}
              <div
                style={maskStyle}
                className="relative z-10 h-full w-full transition-[opacity] duration-200"
              >
                {!primaryBroken ? (
                  /* Asset: ABOUT_PROFILE.primaryImage -> public/about/salman-primary.jpg | Usage: Primary About portrait dissolved radially on hover */
                  <img
                    ref={primaryImgRef}
                    src={ABOUT_PROFILE.primaryImage}
                    alt="Md. Salman Farsi"
                    decoding="async"
                    onError={() => setPrimaryBroken(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="grid-bg flex h-full w-full flex-col justify-between bg-[#111116] p-6">
                    <Flex className="items-center justify-between font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                      <span>Layer 01 · Primary</span>
                      <span>public/about/</span>
                    </Flex>
                    <div>
                      <p className="hero-display text-2xl text-white">
                        Md. Salman Farsi
                      </p>
                      <p className="mt-1 font-mono text-xs text-zinc-400">
                        Add salman-primary.jpg to display portrait
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Subtle dissolve brush ring while armed & hovering */}
              {dissolveArmed && pointer.active && (
                <div
                  data-dissolve-ring="true"
                  aria-hidden="true"
                  className="pointer-events-none absolute z-20 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-red-400/70"
                  style={{ left: `${pointer.x}%`, top: `${pointer.y}%` }}
                />
              )}

              {/* Status badge */}
              <div className="pointer-events-none absolute right-3 bottom-3 left-3 z-20 flex items-center justify-between rounded-xl border border-white/15 bg-black/80 px-3 py-2 font-mono text-[11px]">
                <Flex className="items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      dissolveArmed ? "bg-red-500 animate-pulse" : "bg-zinc-500"
                    }`}
                  />
                  <span className="text-zinc-200">
                    {dissolveArmed
                      ? "Dissolve active · hover to reveal 2nd photo"
                      : "Click photo to arm hover dissolve"}
                  </span>
                </Flex>
                <span className="text-red-400">
                  {dissolveArmed ? "ON" : "OFF"}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Bio + Skills / Experience / Education */}
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              <span
                data-pill-dot="true"
                className="h-1.5 w-1.5 rounded-full bg-red-500"
              />
              {ABOUT_PROFILE.eyebrow}
            </div>

            <h1 className="hero-display text-4xl text-white sm:text-5xl">
              {ABOUT_PROFILE.heading}
            </h1>

            <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {ABOUT_PROFILE.intro}
            </p>

            <ul className="mt-4 space-y-2 font-mono text-xs text-zinc-400 sm:text-[13px]">
              {ABOUT_PROFILE.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Tabs matching reference */}
            <div className="mt-9 flex flex-wrap items-center gap-7 border-b border-white/10 pb-3">
              {TAB_KEYS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative cursor-pointer pb-1 text-lg font-medium transition sm:text-xl ${
                      isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <span className="absolute right-0 -bottom-[13px] left-0 h-[2.5px] rounded-full bg-red-500" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Tab Content */}
            <div className="mt-7 space-y-5 rounded-2xl border border-white/10 bg-[#121216]/90 p-6">
              {currentItems.map((entry) => (
                <div
                  key={entry.group}
                  className="border-b border-white/[0.06] pb-4 last:border-b-0 last:pb-0"
                >
                  <h2 className="font-mono text-xs font-semibold tracking-wide text-red-400 sm:text-sm">
                    {entry.group}
                  </h2>
                  <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-zinc-200">
                    {entry.items}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}