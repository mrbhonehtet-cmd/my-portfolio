"use client";

import { useEffect, useState } from "react";

const images = [
  {
    src: "/assets/Lanyard/Tam79-stuff.jpg",
    alt: "TAM79 Employee Card",
    tag: "CERT 01",
  },

  {
    src: "/assets/Lanyard/shwebank1.jpg",
    alt: "Shwe Bank Certificate",
    tag: "CERT 02",
  },
  {
    src: "/assets/Lanyard/my cv gusto iot certi.jpg",
    alt: "Gusto IoT Certificate",
    tag: "CERT 03",
  },
  {
    src: "/assets/Lanyard/my cv certi.jpg",
    alt: "တက္ကသိုလ်ဝင်စာမေးပွဲအောင်လက်မှတ်",
    tag: "CERT 04",
  },


];

export default function ImageGallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!selectedImage) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedImage]);

  return (
    <section id="image-gallery" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#4af0dc] mb-3">
              02 / Credentials
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#eef8f7]">
              My Certificates<span className="text-[#4af0dc]">.</span>
            </h2>
          </div>
          <p className="text-sm text-[#8eaab0]">
            <span className="md:hidden">Swipe horizontally to explore &rarr;</span>
            <span className="hidden md:inline">
              Select any certificate to inspect full resolution
            </span>
          </p>
        </div>

        {/* Mobile snap slider / Desktop 2-column gallery */}
        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide md:grid md:grid-cols-2 md:overflow-visible md:snap-none">
          {images.map((image, index) => (
            <button
              type="button"
              key={index}
              onClick={() => setSelectedImage(image)}
              className="group text-left flex-none w-[84vw] snap-center cursor-pointer overflow-hidden rounded-[1.75rem] liquid-glass-card p-3 md:w-auto md:snap-align-none"
            >
              <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-[1.25rem] bg-[#060d10]">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060d10]/85 via-[#060d10]/15 to-transparent" />

                {/* Top Index Badge */}
                <div className="absolute top-3 left-3 liquid-pill rounded-full px-3 py-1 font-mono text-[10px] tracking-widest text-[#4af0dc]">
                  {image.tag}
                </div>

                {/* Expand Icon */}
                <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full liquid-pill text-[#eef8f7] opacity-80 group-hover:opacity-100 group-hover:text-[#4af0dc] transition-all">
                  <i className="fas fa-expand text-xs" />
                </div>

                {/* Caption */}
                <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2 rounded-xl bg-[#060d10]/65 backdrop-blur-md border border-white/10 px-4 py-2.5">
                  <span className="text-sm font-medium text-[#eef8f7] truncate">
                    {image.alt}
                  </span>
                  <span className="font-mono text-[11px] text-[#4af0dc] shrink-0">
                    View
                  </span>
                </div>
              </div>
            </button>
          ))}

          {/* Diploma Placeholder Card */}
          <div className="flex-none w-[84vw] snap-center overflow-hidden rounded-[1.75rem] liquid-glass p-3 md:w-auto md:snap-align-none">
            <div className="h-56 sm:h-64 w-full rounded-[1.25rem] border border-dashed border-[#4af0dc]/25 bg-[#060d10]/40 flex flex-col items-center justify-center text-center p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4af0dc]/10 border border-[#4af0dc]/25 text-[#4af0dc] mb-4">
                <i className="fas fa-graduation-cap text-lg" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#4af0dc] mb-1">
                UPCOMING // CERT 04
              </span>
              <h3 className="font-display text-xl font-semibold text-[#eef8f7]">
                Gusto Diploma
              </h3>
              <p className="text-sm text-[#8eaab0] mt-1.5">
                Certificate image pending upload
              </p>
            </div>
          </div>
        </div>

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
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#eef8f7] hover:border-[#4af0dc]/50 hover:text-[#4af0dc] transition-colors"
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

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
