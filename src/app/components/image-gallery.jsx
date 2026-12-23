"use client";

import { useEffect, useState } from "react";

const INITIAL_MOBILE_VISIBLE = 2;

const padIndex = (n) => String(n).padStart(2, "0");

const images = [
  {
    src: "/assets/Lanyard/Tam79-stuff.jpg",
    alt: "TAM79 Employee Card",
  },
  {
    src: "/assets/Lanyard/shwebank1.jpg",
    alt: "Shwe Bank Certificate",
  },
  {
    src: "/assets/Lanyard/my cv gusto iot certi.jpg",
    alt: "Gusto IoT Certificate",
  },
  {
    src: "/assets/Lanyard/my cv certi.jpg",
    alt: "တက္ကသိုလ်ဝင်စာမေးပွဲအောင်လက်မှတ်",
  },
];

export default function ImageGallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [showAllMobile, setShowAllMobile] = useState(false);

  const upcomingTag = `CERT ${padIndex(images.length + 1)}`;
  const hiddenMobileCount = Math.max(0, images.length + 1 - INITIAL_MOBILE_VISIBLE);

  useEffect(() => {
    if (!selectedImage) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedImage]);

  return (
    <section id="image-gallery" className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-10 sm:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#4af0dc] mb-3">
              02 / Credentials
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#eef8f7]">
              My Certificates<span className="text-[#4af0dc]">.</span>
            </h2>
          </div>
          <p className="text-sm text-[#8eaab0]">
            Click any certificate to view it in full resolution.
          </p>
        </div>

        {/* Clean Responsive Grid (no awkward mobile horizontal scroll) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {images.map((image, index) => {
            const tag = `CERT ${padIndex(index + 1)}`;
            const hideOnMobile = !showAllMobile && index >= INITIAL_MOBILE_VISIBLE;

            return (
              <button
                type="button"
                key={image.src}
                onClick={() => setSelectedImage({ ...image, tag })}
                className={`group text-left cursor-pointer rounded-[1.75rem] liquid-glass-card p-3 flex flex-col h-full ${
                  hideOnMobile ? "hidden sm:flex" : "flex"
                }`}
              >
                {/* Uniform Aspect-Ratio Frame — shows FULL image with blurred ambient backdrop */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] bg-[#060d10] border border-white/[0.08]">
                  {/* Soft ambient fill behind portrait/landscape mismatches */}
                  <img
                    src={image.src}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover scale-110 blur-xl opacity-35"
                  />

                  {/* Full uncropped certificate */}
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="relative z-10 h-full w-full object-contain p-2.5 transition-transform duration-500 group-hover:scale-[1.03]"
                  />

                  {/* Top Index Badge */}
                  <div className="absolute z-20 top-2.5 left-2.5 liquid-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-[#4af0dc]">
                    {tag}
                  </div>

                  {/* Expand Icon */}
                  <div className="absolute z-20 top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full liquid-pill text-[#eef8f7] opacity-85 group-hover:opacity-100 group-hover:text-[#4af0dc] transition-all">
                    <i className="fas fa-expand text-[11px]" />
                  </div>
                </div>

                {/* Caption cleanly BELOW image so nothing covers certificate text */}
                <div className="mt-3 flex items-center justify-between gap-3 px-1.5 pb-1">
                  <span className="text-sm font-semibold text-[#eef8f7] truncate group-hover:text-[#4af0dc] transition-colors">
                    {image.alt}
                  </span>
                  <span className="font-mono text-[11px] text-[#4af0dc] shrink-0">
                    View &rarr;
                  </span>
                </div>
              </button>
            );
          })}

          {/* Diploma Placeholder Card */}
          <div
            className={`rounded-[1.75rem] liquid-glass p-3 flex-col h-full ${
              !showAllMobile ? "hidden sm:flex" : "flex"
            }`}
          >
            <div className="aspect-[4/3] w-full rounded-[1.25rem] border border-dashed border-[#4af0dc]/25 bg-[#060d10]/40 flex flex-col items-center justify-center text-center p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4af0dc]/10 border border-[#4af0dc]/25 text-[#4af0dc] mb-3">
                <i className="fas fa-graduation-cap text-lg" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#4af0dc] mb-1">
                UPCOMING // {upcomingTag}
              </span>
              <h3 className="font-display text-lg font-semibold text-[#eef8f7]">
                Gusto Diploma
              </h3>
              <p className="text-xs text-[#8eaab0] mt-1">
                Certificate image pending upload
              </p>
            </div>
            <div className="mt-3 flex items-center justify-between px-1.5 pb-1">
              <span className="text-sm font-medium text-[#8eaab0]">
                Coming Soon
              </span>
              <span className="font-mono text-[11px] text-[#5b787e]">
                Pending
              </span>
            </div>
          </div>
        </div>

        {/* Obvious Mobile Expand / Collapse Button */}
        {hiddenMobileCount > 0 && (
          <div className="mt-6 flex justify-center sm:hidden">
            <button
              type="button"
              onClick={() => setShowAllMobile((v) => !v)}
              className="btn-glass w-full inline-flex items-center justify-center gap-2.5 rounded-full py-3 px-6 text-sm font-medium cursor-pointer"
            >
              <span>
                {showAllMobile
                  ? "Show Fewer Certificates"
                  : `View All Certificates (+${hiddenMobileCount} more)`}
              </span>
              <i
                className={`fas fa-chevron-down text-xs text-[#4af0dc] transition-transform duration-300 ${
                  showAllMobile ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        )}

        {/* Liquid Glass Lightbox */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#040a0c]/85 backdrop-blur-2xl p-4 sm:p-8"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="relative max-w-4xl w-full liquid-glass-nav rounded-[2rem] p-4 sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-xs text-[#4af0dc]">
                    {selectedImage.tag}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-[#eef8f7] truncate">
                    {selectedImage.alt}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  aria-label="Close certificate preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#eef8f7] hover:border-[#4af0dc]/50 hover:text-[#4af0dc] transition-colors cursor-pointer"
                >
                  <i className="fas fa-times text-sm" />
                </button>
              </div>
              <div className="overflow-hidden rounded-2xl bg-[#060d10] border border-white/[0.08]">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="max-h-[76vh] w-full object-contain mx-auto"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
