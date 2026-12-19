"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Container } from "@/components/common/Container";
import { Flex } from "@/components/common/Flex";
import {
  CERTIFICATES,
  LIFE_GALLERY,
  WHY_ME_HIGHLIGHTS,
} from "@/data/whyMeData";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "honor", label: "Academic Honors (2×)" },
  { id: "nsda", label: "NSDA Level-3 (3×)" },
  { id: "programs", label: "Bootcamps & IA (Loading)" },
  { id: "competition", label: "Competitions" },
];

const ACCENT_STYLES = {
  red: {
    dot: "bg-[#ef4444] shadow-[0_0_8px_rgba(239,68,68,0.85)]",
    iconWrap: "border-red-500/30 bg-red-500/15 text-red-400",
  },
  emerald: {
    dot: "bg-[#22c55e] shadow-[0_0_8px_rgba(34,197,94,0.85)]",
    iconWrap: "border-emerald-500/30 bg-emerald-500/15 text-emerald-400",
  },
  amber: {
    dot: "bg-[#f59e0b] shadow-[0_0_8px_rgba(245,158,11,0.85)]",
    iconWrap: "border-amber-500/30 bg-amber-500/15 text-amber-300",
  },
};

function CertificateCard({
  item,
  priority = false,
  brokenImages,
  onImageError,
  onOpen,
}) {
  const isLoadingCert = item.status === "loading" && !item.image;
  const hasImage = Boolean(item.image) && !brokenImages[item.id];
  const accent = ACCENT_STYLES[item.accent] ?? ACCENT_STYLES.red;
  const imgRef = useRef(null);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      const img = imgRef.current;
      if (img && img.complete && img.naturalWidth === 0) {
        onImageError(item.id);
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [item.id, onImageError]);

  return (
    <article
      data-card="true"
      role="button"
      tabIndex={0}
      onClick={() => onOpen(item)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(item);
        }
      }}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#121216] shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-[border-color,box-shadow] duration-300 hover:border-red-500/50"
    >
      <div className="relative aspect-[16/10] min-h-[200px] w-full shrink-0 overflow-hidden border-b border-white/10 bg-[#0c0c10] p-2.5">
        {hasImage ? (
          /* Asset: item.image -> public/certificates/<id>.jpg | Perf: keep <=1200px wide & compressed to avoid decode stalls */
          <img
            ref={imgRef}
            src={item.image}
            alt={item.title}
            width={800}
            height={500}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
            onError={() => onImageError(item.id)}
            className="h-full w-full rounded-lg object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : isLoadingCert ? (
          <div className="grid-bg flex h-full w-full flex-col justify-between rounded-lg border border-dashed border-amber-400/35 bg-[#111116] p-4 pt-11">
            <Flex className="items-center justify-between font-mono text-[10px] uppercase tracking-widest text-amber-300/90">
              <Flex className="items-center gap-2">
                <span className="h-3 w-3 rounded-full border-2 border-amber-400/30 border-t-amber-400" />
                <span>{item.loadingText || "Loading..."}</span>
              </Flex>
              <span className="text-zinc-500">Certificate Slot</span>
            </Flex>

            <div className="space-y-2">
              <div className="h-2.5 w-2/3 rounded bg-white/10" />
              <div className="h-2 w-1/2 rounded bg-white/[0.06]" />
              <p className="pt-1 font-mono text-[11px] text-zinc-400">
                Set <span className="text-amber-300">image</span> &amp;{" "}
                <span className="text-amber-300">status: &quot;verified&quot;</span>{" "}
                in whyMeData.js
              </p>
            </div>
          </div>
        ) : (
          <div className="grid-bg flex h-full w-full flex-col justify-between rounded-lg border border-dashed border-white/15 bg-[#101015] p-4 pt-11">
            <Flex className="items-center justify-between font-mono text-[10px] uppercase tracking-widest text-zinc-400">
              <span>Certificate Slot</span>
              <span className="text-zinc-500">public/certificates/</span>
            </Flex>
            <div>
              <p className="hero-display text-base text-white/90 sm:text-lg">
                {item.title}
              </p>
              <p className="mt-1 font-mono text-[11px] text-zinc-400">
                Upload image to display certificate
              </p>
            </div>
          </div>
        )}

        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-[#09090b] shadow">
          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
          />
          {item.badge}
        </span>
      </div>

      <Flex className="flex-1 items-center justify-between gap-4 p-5">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold tracking-tight text-white sm:text-lg">
            {item.title}
          </h3>
          <p className="mt-1 truncate text-xs text-zinc-400 sm:text-sm">
            {item.subtitle}
          </p>
          <p className="mt-1.5 font-mono text-[11px] text-zinc-500">
            {item.issuer} · {item.date}
          </p>
        </div>

        <span
          aria-hidden="true"
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-sm transition-transform duration-300 group-hover:scale-105 ${accent.iconWrap}`}
        >
          {isLoadingCert
            ? "⏳"
            : item.category === "honor"
            ? "★"
            : item.category === "nsda"
            ? "✓"
            : "🏆"}
        </span>
      </Flex>
    </article>
  );
}

export default function WhyMe() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [brokenImages, setBrokenImages] = useState({});
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const zoomWrapRef = useRef(null);

  const visibleCertificates = useMemo(() => {
    if (activeFilter === "all") return CERTIFICATES;
    return CERTIFICATES.filter((c) => c.category === activeFilter);
  }, [activeFilter]);

  const openCert = useCallback((cert) => {
    setIsZoomed(false);
    setSelectedItem({ type: "cert", data: cert });
  }, []);

  const openGallery = useCallback((moment) => {
    setIsZoomed(false);
    setSelectedItem({ type: "gallery", data: moment });
  }, []);

  const closeLightbox = useCallback(() => {
    if (zoomWrapRef.current) {
      zoomWrapRef.current.scrollTop = 0;
      zoomWrapRef.current.scrollLeft = 0;
    }
    setSelectedItem(null);
    setModalVisible(false);
    setIsZoomed(false);
  }, []);

  useEffect(() => {
    if (!selectedItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const rafId = requestAnimationFrame(() => {
      if (zoomWrapRef.current) {
        zoomWrapRef.current.scrollTop = 0;
        zoomWrapRef.current.scrollLeft = 0;
      }
      setIsZoomed(false);
      setModalVisible(true);
    });
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedItem, closeLightbox]);

  const handleImageError = useCallback((id) => {
    setBrokenImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  return (
    <section
      id="why-me"
      className="grid-bg relative w-full scroll-auto overflow-hidden [overflow-anchor:none] border-t border-white/10 bg-[#09090b] py-20 text-[#f4f4f5]"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />

      <Container className="relative z-10">
        {/* Heading Row */}
        <Flex className="flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              <span
                data-pill-dot="true"
                className="h-1.5 w-1.5 rounded-full bg-red-500"
              />
              02 · Why me
            </div>
            <h2 className="hero-display text-3xl text-white sm:text-5xl">
              Certificates &amp; Achievements
            </h2>
          </div>

          <span className="font-mono text-xs text-zinc-500">
            {String(CERTIFICATES.length).padStart(2, "0")} credentials · 2 pending
          </span>
        </Flex>

        {/* Highlight Stats Strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {WHY_ME_HIGHLIGHTS.map((stat) => (
            <div
              data-card="true"
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-[#121216]/90 p-5"
            >
              <p className="hero-display text-3xl text-red-400 sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                {stat.label}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Category Filter Pills */}
        <Flex className="mt-9 flex-wrap items-center gap-2">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 font-mono text-xs transition-[color,background-color,border-color,opacity,transform] duration-150 ${
                  active
                    ? "border-red-500 bg-red-500/15 text-red-300"
                    : "border-white/10 bg-[#141418] text-zinc-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </Flex>

        {/* Certificates Grid */}
        <div className="mt-7 grid grid-cols-1 gap-6 [overflow-anchor:none] md:grid-cols-2">
          {visibleCertificates.map((item, idx) => (
            <CertificateCard
              key={item.id}
              item={item}
              priority={idx < 2}
              brokenImages={brokenImages}
              onImageError={handleImageError}
              onOpen={openCert}
            />
          ))}
        </div>

        {/* Moments in My Life Gallery */}
        <div className="mt-20 border-t border-white/10 pt-14">
          <Flex className="flex-wrap items-end justify-between gap-4">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                <span
                  data-pill-dot="true"
                  className="h-1.5 w-1.5 rounded-full bg-red-500"
                />
                Gallery · Moments
              </div>
              <h3 className="hero-display text-2xl text-white sm:text-4xl">
                Moments in my life
              </h3>
            </div>
            <span className="font-mono text-xs text-zinc-500">
              {String(LIFE_GALLERY.length).padStart(2, "0")} snapshots
            </span>
          </Flex>

          <div className="mt-7 grid grid-cols-1 gap-5 [overflow-anchor:none] sm:grid-cols-2 lg:grid-cols-4">
            {LIFE_GALLERY.map((moment) => {
              const hasPhoto = Boolean(moment.image) && !brokenImages[moment.id];
              return (
                <button
                  data-card="true"
                  key={moment.id}
                  type="button"
                  onClick={() => openGallery(moment)}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#121216] text-left transition-[border-color,box-shadow] duration-300 hover:border-red-500/50"
                >
                  <div className="relative aspect-[4/3] min-h-[160px] w-full shrink-0 overflow-hidden border-b border-white/10 bg-[#0c0c10]">
                    {hasPhoto ? (
                      /* Asset: moment.image -> public/gallery/<id>.jpg | Usage: Life moments gallery card snapshot */
                      <img
                        src={moment.image}
                        alt={moment.title}
                        width={800}
                        height={600}
                        decoding="async"
                        onError={() => handleImageError(moment.id)}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="grid-bg flex h-full w-full flex-col justify-between p-4">
                        <span className="w-fit rounded border border-white/10 bg-black/50 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                          {moment.tag}
                        </span>
                        <span className="font-mono text-[10px] text-zinc-500">
                          public/gallery/
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <Flex className="items-center justify-between gap-2 font-mono text-[10px] text-red-400">
                      <span>{moment.tag}</span>
                      <span className="text-zinc-500">{moment.date}</span>
                    </Flex>
                    <p className="mt-1.5 text-sm font-semibold text-white">
                      {moment.title}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-zinc-400">
                      {moment.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </Container>

      {/* Lightbox Modal (shared for certificates & gallery) */}
      {selectedItem && (() => {
        const hasSelectedImage =
          Boolean(selectedItem.data.image) && !brokenImages[selectedItem.data.id];
        const modalAccent =
          ACCENT_STYLES[selectedItem.data.accent] ?? ACCENT_STYLES.red;

        return (
          <div
            className={`no-scrollbar fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-sm transition-opacity duration-200 sm:p-8 ${
              modalVisible ? "opacity-100" : "opacity-0"
            }`}
            onClick={closeLightbox}
          >
            <div
              className={`w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#0e0e12] shadow-2xl transition-[opacity,transform] duration-200 ease-out ${
                modalVisible ? "scale-100 opacity-100" : "scale-95 opacity-0"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <Flex className="items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
                <div className="min-w-0">
                  <span className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#09090b] shadow">
                    <span
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${modalAccent.dot}`}
                    />
                    {selectedItem.type === "cert"
                      ? selectedItem.data.badge
                      : selectedItem.data.tag}
                  </span>
                  <h3 className="hero-display truncate text-xl text-white">
                    {selectedItem.data.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="shrink-0 cursor-pointer rounded-lg border border-white/15 px-3 py-1.5 font-mono text-xs text-zinc-300 transition hover:border-red-500/60 hover:text-white"
                >
                  Close ✕
                </button>
              </Flex>

              <div className="bg-[#09090b] p-4 sm:p-6">
                {hasSelectedImage ? (
                  <div ref={zoomWrapRef} className="max-h-[65vh] overflow-auto rounded-lg">
                    {/* Asset: selectedItem.data.image -> public/certificates/ or public/gallery/ | Usage: Lightbox modal full preview */}
                    <img
                      src={selectedItem.data.image}
                      alt={selectedItem.data.title}
                      decoding="async"
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        setIsZoomed((z) => !z);
                      }}
                      onError={() => handleImageError(selectedItem.data.id)}
                      style={{
                        transform: isZoomed ? "scale(1.75)" : "scale(1)",
                        transformOrigin: "center center",
                        touchAction: "manipulation",
                      }}
                      className={`mx-auto max-h-[65vh] w-auto select-none rounded-lg bg-white object-contain transition-transform duration-200 ${
                        isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                      }`}
                    />
                  </div>
                ) : (
                  <div className="grid-bg flex aspect-[16/10] w-full flex-col items-center justify-center rounded-xl border border-dashed border-white/15 p-6 text-center">
                    <p className="hero-display text-xl text-white">
                      {selectedItem.data.title}
                    </p>
                    <p className="mt-2 font-mono text-xs text-zinc-400">
                      {selectedItem.type === "cert" &&
                      selectedItem.data.status === "loading"
                        ? `${
                            selectedItem.data.loadingText || "Certificate loading..."
                          } — add image in src/data/whyMeData.js`
                        : `Drop photo into ${
                            selectedItem.type === "cert"
                              ? "public/certificates/"
                              : "public/gallery/"
                          }`}
                    </p>
                  </div>
                )}

                <Flex className="mt-4 flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 font-mono text-xs text-zinc-400">
                  <p className="min-w-0">
                    {selectedItem.type === "cert"
                      ? `${selectedItem.data.subtitle} · ${selectedItem.data.issuer} · ${selectedItem.data.date}`
                      : `${selectedItem.data.caption} · ${selectedItem.data.date}`}
                  </p>
                  <Flex className="shrink-0 items-center gap-3 text-[11px] text-zinc-500">
                    {hasSelectedImage && (
                      <span>
                        {isZoomed
                          ? "Double-click to reset"
                          : "Double-click image to zoom"}
                      </span>
                    )}
                    {hasSelectedImage && (
                      <a
                        href={selectedItem.data.image}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-300 underline-offset-4 transition hover:text-white hover:underline"
                      >
                        Open full ↗
                      </a>
                    )}
                  </Flex>
                </Flex>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}