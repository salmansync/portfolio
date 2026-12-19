"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/common/Container";
import { Flex } from "@/components/common/Flex";
import { Button } from "@/components/common/Button";
import { heroData } from "@/data/heroData";

const CURSOR_COLORS = {
  photo: "#ef4444",   // Red — photo upload bot
  role: "#10b981",    // Emerald — role pill & heading bot
  bio: "#f4f4f5",     // Crisp white — bio box sketch & typing bot
  buttons: "#dc2626", // Red — sequential button sketch bot
};

const INITIAL_CURSORS = {
  photo: {
    id: "photo",
    visible: false,
    x: 0,
    y: 0,
    label: "Bot: Uploading photo...",
    color: CURSOR_COLORS.photo,
  },
  role: {
    id: "role",
    visible: false,
    x: 0,
    y: 0,
    label: "Bot: Setting role...",
    color: CURSOR_COLORS.role,
  },
  bio: {
    id: "bio",
    visible: false,
    x: 0,
    y: 0,
    label: "Bot: Drawing bio box...",
    color: CURSOR_COLORS.bio,
  },
  buttons: {
    id: "buttons",
    visible: false,
    x: 0,
    y: 0,
    label: "Bot: Drawing box 1...",
    color: CURSOR_COLORS.buttons,
  },
};

function BotCursor({ cursor }) {
  const isLightBadge = cursor.color === "#f4f4f5";

  return (
    <div
      style={{
        transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)`,
      }}
      className={`pointer-events-none absolute top-0 left-0 z-50 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        cursor.visible ? "scale-100 opacity-100" : "scale-95 opacity-0"
      }`}
    >
      <svg
        width="18"
        height="22"
        viewBox="0 0 18 22"
        fill="none"
        className="drop-shadow-[0_6px_14px_rgba(0,0,0,0.85)]"
      >
        <path
          d="M1.5 1.5L15.5 11.2L9.1 12.6L12.6 19.6L9.6 21L6.1 14L1.5 18.2V1.5Z"
          fill={cursor.color}
          stroke={isLightBadge ? "#09090b" : "#ffffff"}
          strokeWidth="1.2"
        />
      </svg>
      <span
        style={{
          backgroundColor: cursor.color,
          color: isLightBadge ? "#09090b" : "#ffffff",
        }}
        className="mt-1 inline-block whitespace-nowrap rounded-md border border-black/15 px-2 py-0.5 font-mono text-[10px] font-semibold shadow-lg"
      >
        {cursor.label}
      </span>
    </div>
  );
}

export default function Hero() {
  const stageRef = useRef(null);
  const photoBoxRef = useRef(null);
  const photoImgRef = useRef(null);
  const roleRef = useRef(null);
  const headingRef = useRef(null);
  const bioRef = useRef(null);
  const buttonsRef = useRef(null);
  const btnRefs = useRef([]);
  const cardWrapRef = useRef(null);

  const [imgFailed, setImgFailed] = useState(false);
  const [imgReady, setImgReady] = useState(false);
  const [clock, setClock] = useState({ time: "00:00", date: "" });

  // ID card upload & reveal states
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [photoRevealed, setPhotoRevealed] = useState(false);

  // Role, name heading, white bio-box sketch & typing states
  const [showRole, setShowRole] = useState(false);
  const [showHeading, setShowHeading] = useState(false);
  const [bioBoxStage, setBioBoxStage] = useState("idle"); // "idle" | "drawing" | "ready"
  const [typedBio, setTypedBio] = useState("");
  const [showLocation, setShowLocation] = useState(false);
  const [showTagline, setShowTagline] = useState(false);
  const [btnStages, setBtnStages] = useState(() =>
    heroData.actions.map(() => "idle")
  );
  const [isHovered, setIsHovered] = useState(false);

  const [cursors, setCursors] = useState(INITIAL_CURSORS);

  // Spring physics for the hanging ID card
  const springRef = useRef({
    rotZ: -6,
    velZ: 0,
    rotX: 0,
    rotY: 0,
    targetX: 0,
    targetY: 0,
    hovering: false,
    time: 0,
  });

  // Live Dhaka clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const time = new Intl.DateTimeFormat("en-GB", {
        timeZone: heroData.stats.timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(now);

      const date = new Intl.DateTimeFormat("en-GB", {
        timeZone: heroData.stats.timezone,
        weekday: "short",
        day: "2-digit",
        month: "short",
      })
        .format(now)
        .toUpperCase();

      setClock({ time, date });
    };

    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  // Spring physics loop for ID card swing & hover tilt
  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const step = (now) => {
      const dt = Math.min((now - last) / 1000, 0.033);
      last = now;

      const s = springRef.current;
      s.time += dt;

      const restZ = s.hovering ? Math.sin(s.time * 3.1) * 3.2 : -1;
      const stiffness = s.hovering ? 85 : 48;
      const damping = s.hovering ? 12 : 6.5;

      const accelZ = (restZ - s.rotZ) * stiffness - s.velZ * damping;
      s.velZ += accelZ * dt;
      s.rotZ += s.velZ * dt;

      const tiltLerp = 1 - Math.exp(-9 * dt);
      s.rotX += (s.targetX - s.rotX) * tiltLerp;
      s.rotY += (s.targetY - s.rotY) * tiltLerp;

      if (cardWrapRef.current) {
        cardWrapRef.current.style.transform = `perspective(950px) rotateZ(${s.rotZ.toFixed(
          2
        )}deg) rotateX(${s.rotX.toFixed(2)}deg) rotateY(${s.rotY.toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Sync ID card image state if it finished loading or failed before hydration
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      const img = photoImgRef.current;
      if (!img || !img.complete) return;
      if (img.naturalWidth === 0) {
        setImgFailed(true);
      } else {
        setImgReady(true);
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Once-per-reload multi-cursor choreography
  useEffect(() => {
    const text = heroData?.bio || "";
    let cancelled = false;
    const timers = [];

    const schedule = (fn, ms) => {
      const id = setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timers.push(id);
      return id;
    };

    const relativeAnchor = (el, rx, ry, fx, fy) => {
      const stageRect = stageRef.current?.getBoundingClientRect();
      const elRect = el?.getBoundingClientRect();
      if (!stageRect || !elRect || (elRect.width === 0 && elRect.height === 0)) {
        return { x: fx, y: fy };
      }
      return {
        x: Math.round(elRect.left - stageRect.left + elRect.width * rx),
        y: Math.round(elRect.top - stageRect.top + elRect.height * ry),
      };
    };

    const getBtnAnchor = (idx, fx, fy) => {
      const stageRect = stageRef.current?.getBoundingClientRect();
      const elRect = btnRefs.current[idx]?.getBoundingClientRect();
      if (!stageRect || !elRect) return { x: fx, y: fy };
      return {
        x: Math.round(elRect.left - stageRect.left + elRect.width * 0.82),
        y: Math.round(elRect.top - stageRect.top + elRect.height * 0.72),
      };
    };

    const setBot = (key, patch) => {
      setCursors((prev) => ({
        ...prev,
        [key]: { ...prev[key], ...patch },
      }));
    };

    schedule(() => {
      setShowRole(false);
      setShowHeading(false);
      setBioBoxStage("idle");
      setTypedBio("");
      setShowLocation(false);
      setShowTagline(false);
      setBtnStages(heroData.actions.map(() => "idle"));
      setUploadingPhoto(false);
      setUploadProgress(0);
      setPhotoRevealed(false);

      const photoPos = relativeAnchor(photoBoxRef.current, 0.58, 0.55, 260, 380);
      const rolePos = relativeAnchor(roleRef.current, 0.75, 0.65, 650, 220);
      const headingPos = relativeAnchor(headingRef.current, 0.52, 0.72, 760, 300);
      const bioPos = relativeAnchor(bioRef.current, 0.88, 0.74, 780, 410);

      springRef.current.velZ += 22;

      // 1. Red bot uploads ID card portrait
      setBot("photo", { visible: true, x: photoPos.x + 80, y: photoPos.y - 40 });
      schedule(() => {
        setBot("photo", { x: photoPos.x, y: photoPos.y });
        setUploadingPhoto(true);
      }, 120);

      [28, 62, 90, 100].forEach((pct, idx) => {
        schedule(() => setUploadProgress(pct), 280 + idx * 180);
      });

      schedule(() => {
        setPhotoRevealed(true);
        setUploadingPhoto(false);
      }, 1060);

      // 2. Role bot reveals "Frontend Developer" pill, then glides to Name heading
      schedule(() => {
        setBot("photo", { visible: false });
        setBot("role", {
          visible: true,
          label: "Bot: Placing role...",
          x: rolePos.x + 70,
          y: rolePos.y - 24,
        });
      }, 1150);

      schedule(() => {
        setBot("role", { x: rolePos.x, y: rolePos.y });
        setShowRole(true);
      }, 1280);

      schedule(() => {
        setBot("role", {
          label: "Bot: Printing name...",
          x: headingPos.x,
          y: headingPos.y,
        });
        setShowHeading(true);
      }, 1680);

      // 3. White bio bot draws white rounded box first, then types "I build fast..." inside
      schedule(() => {
        setBot("role", { visible: false });
        setBot("bio", {
          visible: true,
          label: "Bot: Drawing bio box...",
          x: bioPos.x + 110,
          y: bioPos.y - 34,
        });
      }, 2120);

      schedule(() => {
        setBot("bio", { x: bioPos.x, y: bioPos.y });
        setBioBoxStage("drawing");
      }, 2260);

      let i = 0;
      const stepType = () => {
        if (cancelled) return;
        i += 1;
        setTypedBio(text.slice(0, i));

        if (i < text.length) {
          schedule(stepType, 22);
          return;
        }

        // Reveal location & tagline silently
        schedule(() => setShowLocation(true), 240);
        schedule(() => setShowTagline(true), 520);

        // 4. Red bot draws button 1 box -> fills button 1 -> draws button 2 box -> fills button 2
        schedule(() => {
          const p0 = getBtnAnchor(0, 620, 540);
          setBot("bio", { visible: false });
          setBot("buttons", {
            visible: true,
            label: "Bot: Drawing box 1...",
            x: p0.x + 48,
            y: p0.y - 18,
          });
        }, 820);

        schedule(() => {
          const p0 = getBtnAnchor(0, 620, 540);
          setBot("buttons", { x: p0.x, y: p0.y });
          setBtnStages((prev) => prev.map((s, idx) => (idx === 0 ? "box" : s)));
        }, 960);

        schedule(() => {
          setBtnStages((prev) => prev.map((s, idx) => (idx === 0 ? "filled" : s)));
        }, 1460);

        schedule(() => {
          const p1 = getBtnAnchor(1, 760, 540);
          setBot("buttons", {
            label: "Bot: Drawing box 2...",
            x: p1.x,
            y: p1.y,
          });
          setBtnStages((prev) => prev.map((s, idx) => (idx === 1 ? "box" : s)));
        }, 1680);

        schedule(() => {
          setBtnStages((prev) => prev.map((s, idx) => (idx === 1 ? "filled" : s)));
          setBot("buttons", { label: "Bot: Done" });
        }, 2180);

        schedule(() => {
          setBot("buttons", { visible: false });
        }, 2650);
      };

      schedule(() => {
        setBioBoxStage("ready");
        setBot("bio", { label: heroData.botCursors?.bio || "AI is writing" });
        if (text) {
          stepType();
        } else {
          setShowLocation(true);
          setShowTagline(true);
        }
      }, 2980);
    }, 220);

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  const handleCardEnter = () => {
    setIsHovered(true);
    springRef.current.hovering = true;
    springRef.current.velZ += 14;
  };

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    springRef.current.targetX = -py * 12;
    springRef.current.targetY = px * 14;
  };

  const handleCardLeave = () => {
    setIsHovered(false);
    springRef.current.hovering = false;
    springRef.current.targetX = 0;
    springRef.current.targetY = 0;
  };

  const showPhoto = photoRevealed && (imgReady || imgFailed);
  const firstName = heroData?.headline?.first || "MD. SALMAN";
  const lastName = heroData?.headline?.last || "FARSI";

  return (
    <section
      ref={stageRef}
      id="home"
      className="grid-bg relative flex min-h-screen w-full items-center overflow-hidden bg-[#09090b] text-[#f4f4f5]"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/85" />

      {Object.values(cursors).map((bot) => (
        <BotCursor key={bot.id} cursor={bot} />
      ))}

      <Container className="relative z-10 py-24 md:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Hanging ID Card */}
          <div className="flex flex-col items-center lg:col-span-5">
            <span className="mb-3 self-start font-mono text-xs uppercase tracking-widest text-zinc-500">
              {heroData.locationTag}
            </span>

            <div
              ref={cardWrapRef}
              onMouseEnter={handleCardEnter}
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={{ transformOrigin: "top center" }}
              className="flex flex-col items-center will-change-transform"
            >
              <div className="lanyard-strap-red h-24 w-11 rounded-t-sm border-x border-red-400/50 shadow-[0_6px_18px_rgba(220,38,38,0.35)]" />
              <div className="-mt-1 h-2.5 w-8 rounded-full border border-zinc-500/40 bg-gradient-to-b from-zinc-400 to-zinc-700 shadow" />

              <div
                data-id-card="true"
                className="-mt-0.5 w-[295px] rounded-2xl border border-zinc-700/90 bg-gradient-to-b from-[#1a1a1f] to-[#111115] p-4 text-[#f4f4f5] shadow-[0_28px_70px_rgba(0,0,0,0.88)] transition-colors duration-500 hover:border-zinc-400/75 sm:w-[315px]"
              >
                <div className="mx-auto mb-3 h-2 w-12 rounded-full border border-zinc-700 bg-zinc-950" />

                <Flex className="mb-3 items-center justify-between font-mono text-[11px] tracking-widest text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      data-pill-dot="true"
                      className="h-2 w-2 rounded-full bg-red-500"
                    />
                    {heroData.badge.brand}
                  </span>
                  <span>{heroData.badge.year}</span>
                </Flex>

                <div
                  ref={photoBoxRef}
                  className="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl border border-zinc-700/80 bg-[#09090b]"
                >
                  {!imgFailed ? (
                    /* Asset: heroData.badge.photo -> public/images/profile.jpg | Usage: Hanging ID card portrait (falls back to initials if missing) */
                    <img
                      ref={photoImgRef}
                      src={heroData.badge.photo}
                      alt={heroData.badge.name}
                      onLoad={() => setImgReady(true)}
                      onError={() => setImgFailed(true)}
                      className={`h-full w-full object-cover object-top transition-[opacity,transform,filter] duration-700 ease-out ${
                        showPhoto
                          ? isHovered
                            ? "scale-105 opacity-100 blur-0 grayscale-0"
                            : "scale-100 opacity-100 blur-0 grayscale"
                          : "scale-110 opacity-0 blur-md grayscale"
                      }`}
                    />
                  ) : (
                    <div
                      className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-zinc-800/80 to-zinc-950 text-zinc-300 transition-[opacity,transform] duration-500 ${
                        showPhoto ? "scale-100 opacity-100" : "scale-95 opacity-0"
                      }`}
                    >
                      <span className="font-mono text-4xl font-semibold tracking-widest text-white">
                        {heroData.badge.initials || "MSF"}
                      </span>
                      <span className="mt-2 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                        Add public/images/profile.jpg
                      </span>
                    </div>
                  )}

                  {uploadingPhoto && (
                    <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-red-950/45 p-3">
                      <div className="animate-scan-sweep absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-transparent via-red-500/45 to-transparent" />
                      <div className="relative z-10 rounded-lg border border-red-400/50 bg-zinc-950/90 p-2.5">
                        <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-red-200">
                          <span>UPLOADING IMAGE</span>
                          <span>{uploadProgress}%</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-red-950">
                          <div
                            style={{ width: `${uploadProgress}%` }}
                            className="h-full rounded-full bg-red-500 transition-[width] duration-150"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/35 via-transparent to-zinc-300/10" />
                </div>

                <Flex className="mt-4 items-end justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-100">
                      {heroData.badge.name}
                    </h3>
                    <p className="text-xs text-zinc-400">{heroData.badge.role}</p>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500">
                    {heroData.badge.code}
                  </span>
                </Flex>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7">
            <div
              ref={roleRef}
              className={`mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs text-zinc-300 transition-[opacity,transform] duration-300 ease-out ${
                showRole ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
              }`}
            >
              <span
                data-live-dot="true"
                className="h-2 w-2 rounded-full bg-emerald-400"
              />
              {heroData.rolePill}
            </div>

            <h1
              ref={headingRef}
              className={`hero-display whitespace-nowrap text-3xl leading-[0.98] transition-[opacity,transform] duration-500 ease-out sm:text-5xl md:text-6xl xl:text-[4.15rem] ${
                showHeading
                  ? "translate-y-0 opacity-100"
                  : "translate-y-3 opacity-0"
              }`}
            >
              <span className="text-white">{firstName}</span>{" "}
              <span className="text-zinc-400">{lastName}</span>
            </h1>

            {/* White box sketched by mouse first, then bio text types inside */}
            <div
              ref={bioRef}
              className={`relative mt-6 min-h-[4.75rem] max-w-xl rounded-xl p-3.5 transition-colors duration-500 ${
                bioBoxStage === "ready"
                  ? "border border-white/85 bg-white/[0.04] shadow-[0_0_0_1px_rgba(255,255,255,0.12)]"
                  : "border border-transparent bg-white/[0.015]"
              }`}
            >
              {bioBoxStage !== "ready" && (
                <svg
                  viewBox="0 0 600 84"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <rect
                    x="1"
                    y="1"
                    width="598"
                    height="82"
                    rx="12"
                    stroke="var(--svg-bio-stroke)"
                    strokeWidth="1.6"
                    strokeDasharray="1400"
                    strokeDashoffset={bioBoxStage === "drawing" ? undefined : 1400}
                    className={bioBoxStage === "drawing" ? "animate-bio-box-draw" : ""}
                  />
                </svg>
              )}

              <p
                className={`relative z-10 text-base leading-relaxed text-zinc-100 transition-opacity duration-300 sm:text-lg ${
                  bioBoxStage === "ready" ? "opacity-100" : "opacity-0"
                }`}
              >
                {typedBio}
                <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-white" />
              </p>
            </div>

            <Flex className="mt-5 min-h-[2.25rem] flex-wrap items-center gap-3">
              <span
                data-location-pill="true"
                className={`inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1 text-xs text-zinc-200 transition-[opacity,transform] duration-300 ease-out ${
                  showLocation ? "scale-100 opacity-100" : "scale-95 opacity-0"
                }`}
              >
                <span
                  data-pill-dot="true"
                  className="h-1.5 w-1.5 rounded-full bg-red-400"
                />
                {heroData.location}
              </span>

              <span
                className={`rounded-md border border-dashed px-3 py-1 font-mono text-xs transition-[color,background-color,border-color,opacity] duration-300 ease-out ${
                  showTagline
                    ? "border-red-400/80 bg-red-500/10 text-red-300 opacity-100"
                    : "border-white/10 text-transparent opacity-0"
                }`}
              >
                {heroData.tagline}
              </span>
            </Flex>

            {/* Sequential red button sketch: Box 1 -> Button 1 -> Box 2 -> Button 2 */}
            <div ref={buttonsRef} className="mt-6 flex flex-wrap items-center gap-3">
              {heroData.actions.map((action, idx) => {
                const stage = btnStages[idx];
                const isDrawing = stage === "box";
                const isFilled = stage === "filled";

                return (
                  <div
                    key={action.label}
                    ref={(el) => {
                      btnRefs.current[idx] = el;
                    }}
                    className="relative inline-flex h-11 min-w-[126px] items-center justify-center rounded-xl"
                  >
                    {!isFilled && (
                      <svg
                        viewBox="0 0 140 44"
                        fill="none"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute inset-0 h-full w-full"
                      >
                        <rect
                          x="1.5"
                          y="1.5"
                          width="137"
                          height="41"
                          rx="11"
                          stroke="var(--svg-accent)"
                          strokeWidth="1.6"
                          strokeDasharray="340"
                          strokeDashoffset={isDrawing ? undefined : 340}
                          className={isDrawing ? "animate-btn-box-draw" : ""}
                        />
                      </svg>
                    )}

                    <div
                      className={`transition-[opacity,transform] duration-150 ease-out ${
                        isFilled
                          ? "translate-y-0 scale-100 opacity-100"
                          : "pointer-events-none translate-y-1.5 scale-95 opacity-0"
                      }`}
                    >
                      <Button
                        href={action.href}
                        external={action.external}
                        variant={action.primary ? "primary" : "secondary"}
                      >
                        {action.label}
                        <span className="text-xs">
                          {action.external ? "↗" : "→"}
                        </span>
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  {heroData.stats.timeLabel}
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-white">
                  {clock.time}
                </p>
                <p className="text-xs text-zinc-500">
                  {clock.date} · {heroData.stats.offset}
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  {heroData.stats.companyLabel}
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  {heroData.stats.companyTitle}
                </p>
                <p className="text-xs text-zinc-500">
                  {heroData.stats.companySub}
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  {heroData.stats.metricLabel}
                </p>
                <p className="mt-1 text-2xl font-semibold text-white">
                  {heroData.stats.metricValue}
                </p>
                <p className="text-xs text-zinc-500">
                  {heroData.stats.metricSub}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}