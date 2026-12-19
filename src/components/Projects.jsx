"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Container } from "@/components/common/Container";
import { Flex } from "@/components/common/Flex";
import { PROJECTS, TECH_REGISTRY } from "@/data/projectsData";

function ProjectCard({ project, onImageError, brokenImages }) {
  const hasImage = Boolean(project.image) && !brokenImages[project.id];
  const imgRef = useRef(null);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      const img = imgRef.current;
      if (img && img.complete && img.naturalWidth === 0) {
        onImageError(project.id);
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [onImageError, project.id]);

  return (
    <article
      data-card="true"
      className="group flex h-auto w-[330px] shrink-0 flex-col rounded-2xl border border-white/12 bg-[#121216] shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-colors duration-300 hover:border-red-500/50 sm:w-[410px]"
    >
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-t-2xl border-b border-white/10 bg-[#0c0c10]">
        {hasImage ? (
          /* Asset: project.image -> public/projects/<name>.png | Usage: Project showcase card preview screenshot */
          <img
            ref={imgRef}
            src={project.image}
            alt={project.title}
            width={820}
            height={512}
            decoding="async"
            onError={() => onImageError(project.id)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grid-bg flex h-full w-full flex-col justify-between p-5 pt-12">
            <div className="flex items-center justify-between">
              <span className="rounded border border-white/10 bg-black/50 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                Preview Slot
              </span>
              <span className="font-mono text-[10px] text-zinc-500">
                public/projects/
              </span>
            </div>
            <div>
              <p className="hero-display text-lg text-white/85">{project.title}</p>
              <p className="mt-1 font-mono text-[11px] text-zinc-500">
                Drop screenshot to display live UI
              </p>
            </div>
          </div>
        )}

        <span
          data-live={project.status === "Live" ? "true" : "false"}
          data-status={project.status.toLowerCase()}
          className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-900 shadow"
        >
          <span
            data-live-dot={project.status === "Live" ? "true" : undefined}
            data-status-dot={project.status.toLowerCase()}
            className={`h-1.5 w-1.5 rounded-full ${
              project.status === "Live" ? "bg-emerald-500" : "bg-red-500"
            }`}
          />
          {project.status}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-5 p-5">
        <div>
          <Flex className="items-center justify-between gap-3">
            <h3 className="text-lg font-semibold tracking-tight text-white">
              {project.title}
            </h3>
            <a
              href={project.liveUrl || project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title}`}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 text-xs text-zinc-400 transition hover:border-red-500/60 hover:text-red-400"
            >
              ↗
            </a>
          </Flex>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
            {project.summary}
          </p>
        </div>

        <div className="shrink-0 border-t border-white/[0.07] pt-3.5">
          <p className="mb-2.5 font-mono text-[11px] text-zinc-500">Built with</p>
          <Flex className="flex-wrap items-center justify-between gap-2">
            <Flex className="flex-wrap items-center gap-1.5">
              {project.builtWith.map((key) => {
                const tech = TECH_REGISTRY[key] ?? {
                  label: key,
                  short: key.slice(0, 2).toUpperCase(),
                  tone: "border-white/15 bg-white/5 text-zinc-300",
                };
                return (
                  <span
                    key={key}
                    title={tech.label}
                    className={`inline-flex h-7 items-center gap-1 rounded-md border px-2 font-mono text-[10px] font-semibold ${tech.tone}`}
                  >
                    <span>{tech.short}</span>
                    <span className="hidden sm:inline">{tech.label}</span>
                  </span>
                );
              })}
            </Flex>

            <a
              href={project.liveUrl || project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 whitespace-nowrap font-mono text-xs font-medium text-zinc-300 transition hover:text-red-400"
            >
              Open →
            </a>
          </Flex>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [isHovered, setIsHovered] = useState(false);
  const [showAllModal, setShowAllModal] = useState(false);
  const [activeTech, setActiveTech] = useState("all");
  const [brokenImages, setBrokenImages] = useState({});
  const modalOverlayRef = useRef(null);

  const openModal = useCallback(() => {
    setShowAllModal(true);
    if (modalOverlayRef.current) modalOverlayRef.current.scrollTop = 0;
  }, []);

  const closeModal = useCallback(() => {
    if (modalOverlayRef.current) modalOverlayRef.current.scrollTop = 0;
    setShowAllModal(false);
  }, []);

  const featuredList = useMemo(() => {
    const featured = PROJECTS.filter((p) => p.featured !== false);
    return featured.length ? featured : PROJECTS;
  }, []);

  const marqueeItems = useMemo(
    () => [...featuredList, ...featuredList],
    [featuredList]
  );

  const availableTechKeys = useMemo(() => {
    const set = new Set();
    PROJECTS.forEach((p) => p.builtWith.forEach((k) => set.add(k)));
    return ["all", ...Array.from(set)];
  }, []);

  const filteredModalProjects = useMemo(() => {
    if (activeTech === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.builtWith.includes(activeTech));
  }, [activeTech]);

  // Lock background scroll cleanly while modal is open (no inner scrollbar)
  useEffect(() => {
    if (!showAllModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (modalOverlayRef.current) modalOverlayRef.current.scrollTop = 0;
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [showAllModal]);

  const handleImageError = useCallback((id) => {
    setBrokenImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const formattedCount = String(PROJECTS.length).padStart(2, "0");
  const paused = isHovered || showAllModal;

  return (
    <section
      id="projects"
      className="grid-bg relative w-full overflow-hidden border-t border-white/10 bg-[#09090b] py-20 text-[#f4f4f5]"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75" />

      <Container className="relative z-10">
        <Flex className="flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-wide text-zinc-400">
              Featured
            </p>
            <h2 className="hero-display mt-1 text-3xl text-white sm:text-5xl">
              Things I&apos;ve built
            </h2>
          </div>

          <Flex className="items-center gap-3">
            <span className="font-mono text-xs text-zinc-500">
              {formattedCount} projects
            </span>
            <button
              type="button"
              onClick={openModal}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#141418] px-4 py-2 font-mono text-xs font-medium text-zinc-100 transition-[color,background-color,border-color,opacity,transform] duration-150 hover:border-red-500/60 hover:bg-red-500/10 hover:text-white"
            >
              <span>View more</span>
              <span className="text-red-400">+</span>
            </button>
          </Flex>
        </Flex>
      </Container>

      {/* Auto-scrolling marquee (pauses on hover) */}
      <div
        className="relative z-10 mt-4 overflow-x-clip overflow-y-visible py-6"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className={`projects-marquee-track ${paused ? "is-paused" : ""}`}>
          {marqueeItems.map((project, idx) => (
            <ProjectCard
              key={`${project.id}-${idx}`}
              project={project}
              onImageError={handleImageError}
              brokenImages={brokenImages}
            />
          ))}
        </div>
      </div>

      <Container className="relative z-10 mt-6">
        <Flex className="items-center justify-between font-mono text-[11px] text-zinc-500">
          <Flex className="items-center gap-2">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                paused ? "bg-zinc-500" : "animate-pulse bg-red-500"
              }`}
            />
            <span>
              {isHovered
                ? "Paused on hover"
                : "Auto-scrolling showcase"}
            </span>
          </Flex>
          <button
            type="button"
            onClick={openModal}
            className="cursor-pointer text-zinc-400 underline-offset-4 transition-[color,background-color,border-color,opacity,transform] duration-150 hover:text-red-400 hover:underline"
          >
            Browse all {PROJECTS.length} builds →
          </button>
        </Flex>
      </Container>

      {/* View More Modal — no slider/scrollbar */}
      {showAllModal && (
        <div
          ref={modalOverlayRef}
          className="no-scrollbar fixed inset-0 z-50 overflow-y-auto bg-black/85 p-4 backdrop-blur-sm sm:p-8"
          onClick={closeModal}
        >
          <div
            className="mx-auto w-full max-w-5xl rounded-2xl border border-white/15 bg-[#0e0e12] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Flex className="flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-red-400">
                  Archive
                </p>
                <h3 className="hero-display text-2xl text-white">
                  All Projects ({filteredModalProjects.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="cursor-pointer rounded-lg border border-white/15 px-3 py-1.5 font-mono text-xs text-zinc-300 transition-[color,background-color,border-color,opacity,transform] duration-150 hover:border-red-500/60 hover:text-white"
              >
                Close ✕
              </button>
            </Flex>

            <Flex className="mt-4 flex-wrap gap-2">
              {availableTechKeys.map((key) => {
                const label =
                  key === "all" ? "All" : TECH_REGISTRY[key]?.label ?? key;
                const active = activeTech === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveTech(key)}
                    className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-xs transition-[color,background-color,border-color,opacity,transform] duration-150 ${
                      active
                        ? "border-red-500 bg-red-500/15 text-red-300"
                        : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </Flex>

            <div className="mt-6 grid grid-cols-1 gap-5 [overflow-anchor:none] md:grid-cols-2">
              {filteredModalProjects.map((project) => (
                <ProjectCard
                  key={`modal-${project.id}`}
                  project={project}
                  onImageError={handleImageError}
                  brokenImages={brokenImages}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}