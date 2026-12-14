"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const splineRef = useRef(null);

  useEffect(() => {
    const el = splineRef.current;
    if (!el) return;
    const t = setTimeout(() => el.classList.add("visible"), 260);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="home"
      className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-7">
            {/* Live Status Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 liquid-pill">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4af0dc] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#4af0dc]" />
              </span>
              <span className="font-mono text-xs tracking-wider uppercase text-[#eef8f7]/90">
                Available for Creative Builds
              </span>
            </div>

            {/* Solid Sculptural Display Heading (No Gradient Text) */}
            <div className="space-y-3">
              <p className="font-mono text-sm tracking-widest uppercase text-[#4af0dc]">
                00 / Portfolio &mdash; Creative Developer
              </p>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] text-[#eef8f7]">
                Hi, I&apos;m
                <span className="block mt-1 text-[#eef8f7]">
                  Saw Bhone Htet<span className="text-[#4af0dc]">.</span>
                </span>
              </h1>
            </div>

            {/* Role Line */}
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-medium text-[#8eaab0]">
              Creative <span className="text-[#4af0dc]">Developer</span> &amp;{" "}
              <span className="text-[#eef8f7]">UI/UX Designer</span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#8eaab0] max-w-xl">
              I craft digital experiences that are thoughtful, tactile, and
              human-centered. Blending clean frontend engineering with
              expressive interface design to build products that stand out.
            </p>

            {/* Primary & Liquid Glass Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="btn-accent inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base"
              >
                <span>Start a Project</span>
                <i className="fas fa-arrow-right text-xs" />
              </a>
              <a
                href="#projects"
                className="btn-glass inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-medium"
              >
                <span>Explore Work</span>
                <i className="fas fa-layer-group text-xs text-[#4af0dc]" />
              </a>
            </div>

            {/* Architectural Metadata Strip */}
            <div className="pt-6 grid grid-cols-3 gap-4 max-w-lg border-t border-white/[0.08]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5b787e]">
                  Based In
                </p>
                <p className="text-sm font-medium text-[#eef8f7] mt-0.5">
                  Yangon, MM
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5b787e]">
                  Core Focus
                </p>
                <p className="text-sm font-medium text-[#eef8f7] mt-0.5">
                  Frontend &amp; UI/UX
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5b787e]">
                  Experience
                </p>
                <p className="text-sm font-medium text-[#4af0dc] mt-0.5">
                  2+ Years
                </p>
              </div>
            </div>
          </div>

          {/* Right Free-Floating 3D Spline Model (original open style) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#4af0dc] rounded-full opacity-20 blur-3xl"
              />
              <div ref={splineRef} className="relative floating spline-wrapper">
                <spline-viewer url="https://prod.spline.design/4VuYuxbQasoOeZOh/scene.splinecode" />
                <div className="hover-text">
                  Try to Move The 3D Model?{" "}
                  <i
                    className="fa-solid fa-hand"
                    style={{ color: "#4af0dc" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
