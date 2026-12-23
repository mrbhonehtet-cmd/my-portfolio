"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import CardSwap, { Card } from "./projectshowcases";
import { projectsData } from "../../data/projects";

const INITIAL_PRODUCTION_COUNT = 2;

const padIndex = (n) => String(n).padStart(2, "0");

const CATEGORY_LABELS = {
  production: "Production",
  school: "School",
  personal: "Personal",
};

const SWAP_PRESETS = {
  mobile: {
    width: 268,
    height: 350,
    cardDistance: 36,
    verticalDistance: 34,
    depth: 30,
    skewAmount: 4,
    visibleCards: 3,
    stageHeight: 470,
    parallax: 0.2,
    hoverSpread: 0.06,
    dim: 0.3,
  },
  tablet: {
    width: 370,
    height: 410,
    cardDistance: 36,
    verticalDistance: 32,
    depth: 70,
    skewAmount: 5,
    visibleCards: 3,
    stageHeight: 500,
    parallax: 0.4,
    hoverSpread: 0.1,
    dim: 0.45,
  },
  desktop: {
    width: 440,
    height: 430,
    cardDistance: 58,
    verticalDistance: 46,
    depth: 90,
    skewAmount: 6,
    visibleCards: 4,
    stageHeight: 560,
    parallax: 0.5,
    hoverSpread: 0.12,
    dim: 0.5,
  },
};

export default function Projects() {
  const swapRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [tier, setTier] = useState("desktop");
  const [showAllProduction, setShowAllProduction] = useState(false);

  // Auto-split and auto-number from the single projectsData source
  const { realWorldProjects, labProjects, productionRange, labRange } =
    useMemo(() => {
      const production = [];
      const lab = [];

      projectsData.forEach((item) => {
        if (item.type === "production") production.push(item);
        else lab.push(item);
      });

      const numberedProduction = production.map((item, i) => ({
        ...item,
        displayIndex: padIndex(i + 1),
      }));

      const numberedLab = lab.map((item, i) => ({
        ...item,
        displayIndex: padIndex(production.length + i + 1),
        category: CATEGORY_LABELS[item.type] ?? "Personal",
      }));

      const prodRange =
        numberedProduction.length === 0
          ? ""
          : numberedProduction.length === 1
          ? numberedProduction[0].displayIndex
          : `${numberedProduction[0].displayIndex} — ${
              numberedProduction[numberedProduction.length - 1].displayIndex
            }`;

      const nextRange =
        numberedLab.length === 0
          ? ""
          : numberedLab.length === 1
          ? numberedLab[0].displayIndex
          : `${numberedLab[0].displayIndex} — ${
              numberedLab[numberedLab.length - 1].displayIndex
            }`;

      return {
        realWorldProjects: numberedProduction,
        labProjects: numberedLab,
        productionRange: prodRange,
        labRange: nextRange,
      };
    }, []);

  useEffect(() => {
    const updateTier = () => {
      const w = window.innerWidth;
      if (w < 640) setTier("mobile");
      else if (w < 1024) setTier("tablet");
      else setTier("desktop");
    };
    updateTier();
    window.addEventListener("resize", updateTier);
    return () => window.removeEventListener("resize", updateTier);
  }, []);

  const preset = SWAP_PRESETS[tier];
  const safeActiveIndex = Math.min(
    activeIndex,
    Math.max(0, labProjects.length - 1)
  );
  const activeProject = labProjects[safeActiveIndex] ?? labProjects[0];

  const visibleProduction = showAllProduction
    ? realWorldProjects
    : realWorldProjects.slice(0, INITIAL_PRODUCTION_COUNT);
  const hiddenProductionCount = Math.max(
    0,
    realWorldProjects.length - INITIAL_PRODUCTION_COUNT
  );

  // Adaptive grid columns: stays balanced for 1, 2, 3, or more production builds
  const productionGridClass =
    visibleProduction.length === 1
      ? "grid grid-cols-1 max-w-2xl mx-auto gap-6 lg:gap-8"
      : visibleProduction.length >= 3
      ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
      : "grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8";

  const handleJumpTo = (targetIdx) => {
    const total = labProjects.length;
    if (total < 2 || targetIdx === safeActiveIndex) return;
    const forward = (targetIdx - safeActiveIndex + total) % total;
    const backward = (safeActiveIndex - targetIdx + total) % total;
    const useForward = forward <= backward;
    const steps = Math.min(forward, backward);
    for (let i = 0; i < steps; i++) {
      window.setTimeout(() => {
        if (useForward) swapRef.current?.next();
        else swapRef.current?.prev();
      }, i * 110);
    }
  };

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 backdrop-blur-md bg-[#060d10]/25"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#4af0dc] mb-3">
              04 / Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#eef8f7]">
              Featured Projects<span className="text-[#4af0dc]">.</span>
            </h2>
          </div>
          <p className="text-sm text-[#8eaab0] max-w-md">
            Production work shipped for real users, followed by academic and
            personal builds.
          </p>
        </div>

        {/* =======================================================
            1. REAL-WORLD PRODUCTION PROJECTS (Auto-Scaled Grid)
           ======================================================= */}
        {realWorldProjects.length > 0 && (
          <div className="mb-16 sm:mb-20">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 bg-[#4af0dc]/12 border border-[#4af0dc]/30">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4af0dc] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4af0dc]" />
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4af0dc]">
                  Real-World Projects &bull; Production
                </span>
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-[#8eaab0]">
                {productionRange} &middot; {realWorldProjects.length} Shipped
              </span>
            </div>

            <div className={productionGridClass}>
              {visibleProduction.map((project) => (
                <article
                  key={project.id ?? project.displayIndex}
                  className="group liquid-glass-card rounded-[2rem] p-3.5 flex flex-col border-[#4af0dc]/20"
                >
                  {/* Image Stage */}
                  <div className="relative h-56 sm:h-64 overflow-hidden rounded-[1.4rem] bg-[#060d10]">
                    <img
                      src={project.img}
                      alt={project.pname}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060d10]/85 via-[#060d10]/20 to-transparent" />

                    <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2">
                      <span className="liquid-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-[#4af0dc]">
                        {project.displayIndex}
                      </span>
                      <span className="rounded-full bg-[#4af0dc]/20 backdrop-blur-md border border-[#4af0dc]/40 px-2.5 py-0.5 text-[11px] font-semibold text-[#eef8f7]">
                        {project.label}
                      </span>
                    </div>

                    {project.status && (
                      <span className="absolute top-3.5 right-3.5 liquid-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#4af0dc]">
                        {project.status}
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#eef8f7] leading-snug group-hover:text-[#4af0dc] transition-colors duration-300">
                        {project.pname}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#8eaab0]">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-4">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-accent inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs sm:text-sm"
                      >
                        <span>Visit Live Site</span>
                        <i className="fas fa-arrow-up-right-from-square text-[11px]" />
                      </a>

                      <div className="flex items-center gap-1.5">
                        {project.icons.map((icon, iconIdx) => (
                          <span
                            key={iconIdx}
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.04] border border-white/[0.08] text-[#eef8f7] group-hover:border-[#4af0dc]/30 transition-colors"
                          >
                            <i className={`${icon} text-sm`} />
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Auto-appears whenever you add more than 2 real-world projects */}
            {hiddenProductionCount > 0 && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllProduction((v) => !v)}
                  className="btn-glass inline-flex items-center gap-2.5 rounded-full px-6 py-2.5 text-sm font-medium cursor-pointer"
                >
                  <span>
                    {showAllProduction
                      ? "Show Fewer Production Projects"
                      : `View More Production Work (+${hiddenProductionCount})`}
                  </span>
                  <i
                    className={`fas fa-chevron-down text-xs text-[#4af0dc] transition-transform duration-300 ${
                      showAllProduction ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Subtle Divider */}
        {realWorldProjects.length > 0 && labProjects.length > 0 && (
          <div className="mb-12 sm:mb-14 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        )}

        {/* =======================================================
            2. SCHOOL & PERSONAL PROJECTS (Interactive CardSwap)
           ======================================================= */}
        {labProjects.length > 0 && (
          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 liquid-pill">
                <i className="fas fa-flask text-xs text-[#4af0dc]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#eef8f7]">
                  School &amp; Personal Projects
                </span>
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-[#8eaab0]">
                {labRange} &middot; {labProjects.length} Builds &middot; Drag or
                click
              </span>
            </div>

            <div
              className="relative w-full overflow-hidden"
              style={{ height: preset.stageHeight }}
            >
              <CardSwap
                ref={swapRef}
                width={preset.width}
                height={preset.height}
                cardDistance={preset.cardDistance}
                verticalDistance={preset.verticalDistance}
                depth={preset.depth}
                skewAmount={preset.skewAmount}
                visibleCards={Math.min(preset.visibleCards, labProjects.length)}
                cardRadius={24}
                delay={4500}
                speed={1}
                bounce={0.35}
                parallax={preset.parallax}
                hoverSpread={preset.hoverSpread}
                dim={preset.dim}
                autoplay
                pauseOnHover
                draggable
                onChange={setActiveIndex}
              >
                {labProjects.map((project, idx) => {
                  const isFront = idx === safeActiveIndex;
                  return (
                    <Card
                      key={project.id ?? project.displayIndex}
                      className="p-3 backdrop-blur-2xl"
                    >
                      <div className="flex h-full flex-col">
                        {/* Image Stage */}
                        <div className="relative h-[46%] flex-none overflow-hidden rounded-[16px] bg-[#060d10]">
                          <img
                            src={project.img}
                            alt={project.pname}
                            draggable={false}
                            className="pointer-events-none h-full w-full object-cover select-none [-webkit-user-drag:none]"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060d10]/85 via-[#060d10]/20 to-transparent" />

                          <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                            <span className="liquid-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-[#4af0dc]">
                              {project.displayIndex}
                            </span>
                            <span className="liquid-pill rounded-full px-2.5 py-0.5 text-[11px] font-medium text-[#eef8f7]">
                              {project.category} &bull; {project.label}
                            </span>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="flex flex-1 min-h-0 flex-col justify-between p-3 sm:p-4">
                          <div className="min-h-0">
                            <h3 className="font-display text-lg sm:text-xl font-bold text-[#eef8f7] leading-snug line-clamp-2">
                              {project.pname}
                            </h3>
                            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#8eaab0] line-clamp-3">
                              {project.description}
                            </p>
                          </div>

                          <div className="mt-3 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-3">
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => {
                                if (isFront) e.stopPropagation();
                                else e.preventDefault();
                              }}
                              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#4af0dc] hover:text-[#9df9ee] transition-colors"
                            >
                              <span>Explore Project</span>
                              <i className="fas fa-arrow-right text-[11px]" />
                            </a>

                            <div className="flex items-center gap-1.5">
                              {project.icons.map((icon, iconIdx) => (
                                <span
                                  key={iconIdx}
                                  className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-white/[0.04] border border-white/[0.08] text-[#eef8f7]"
                                >
                                  <i className={`${icon} text-xs sm:text-sm`} />
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </CardSwap>
            </div>

            {/* Compact Scalable Controls Row */}
            <div className="mt-6 flex items-center justify-center gap-3 sm:gap-4">
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => swapRef.current?.prev()}
                className="btn-glass flex h-10 w-10 flex-none items-center justify-center rounded-full cursor-pointer"
              >
                <i className="fas fa-chevron-left text-xs" />
              </button>

              <div className="liquid-pill inline-flex flex-wrap items-center justify-center gap-2 rounded-full px-4 py-2 max-w-[70vw]">
                {labProjects.length <= 8 &&
                  labProjects.map((project, idx) => {
                    const isActive = idx === safeActiveIndex;
                    return (
                      <button
                        key={project.id ?? project.displayIndex}
                        type="button"
                        aria-label={`View ${project.pname}`}
                        onClick={() => handleJumpTo(idx)}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          isActive
                            ? "w-6 bg-[#4af0dc]"
                            : "w-2 bg-white/25 hover:bg-white/50"
                        }`}
                      />
                    );
                  })}
                <span className="ml-1 font-mono text-[11px] text-[#4af0dc]">
                  {padIndex(safeActiveIndex + 1)}/{padIndex(labProjects.length)}
                </span>
              </div>

              <button
                type="button"
                aria-label="Next project"
                onClick={() => swapRef.current?.next()}
                className="btn-glass flex h-10 w-10 flex-none items-center justify-center rounded-full cursor-pointer"
              >
                <i className="fas fa-chevron-right text-xs" />
              </button>
            </div>
          </div>
        )}

        {/* Archive Note */}
        <div className="mt-10 flex justify-center">
          <div className="liquid-pill inline-flex items-center gap-3 rounded-full px-5 sm:px-6 py-2.5 text-xs sm:text-sm text-[#8eaab0]">
            <span className="h-2 w-2 rounded-full bg-[#4af0dc]" />
            <span>Additional experimental builds are hosted locally.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
