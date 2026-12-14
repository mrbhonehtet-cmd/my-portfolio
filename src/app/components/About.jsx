"use client";
import Lanyard from "./Lanyard";

const stats = [
  {
    icon: "fas fa-calendar-alt",
    label: "Experience",
    value: "2+ Years",
  },
  {
    icon: "fas fa-project-diagram",
    label: "Projects",
    value: "10+ Completed",
  },
  {
    icon: "fas fa-award",
    label: "Awards",
    value: "2 Won",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#4af0dc] mb-3">
              01 / About Me
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#eef8f7]">
              Bridging Creativity &amp; Code<span className="text-[#4af0dc]">.</span>
            </h2>
          </div>
          <p className="text-sm text-[#8eaab0] max-w-md">
            Drag the interactive 3D pass on the left &mdash; built with physics
            and React Three Fiber.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Interactive 3D Lanyard (large, full-width on mobile, z-20 so no div covers it) */}
          <div className="lg:col-span-5 relative z-20 w-full flex justify-center overflow-visible">
            <div className="w-full h-[560px] sm:h-[640px] lg:h-[820px]">
              <Lanyard position={[0, 0, 15]} gravity={[0, -40, 0]} />
            </div>
          </div>

          {/* Bio + Metrics Bento Column */}
          <div className="lg:col-span-7 relative z-10 flex flex-col justify-between gap-6">
            <div className="liquid-glass rounded-[2rem] p-7 sm:p-10 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 bg-[#4af0dc]/10 border border-[#4af0dc]/25 text-xs font-mono text-[#4af0dc]">
                <span>Who am I?</span>
              </div>

              <p className="text-base sm:text-lg leading-relaxed text-[#eef8f7]/90">
                I am a dynamic young professional dedicated to bridging the gap
                between creativity and technology. My journey into the digital
                world began with a simple curiosity about how websites work,
                which quickly evolved into a passion for building clean,
                user-focused interfaces.
              </p>

              <p className="text-base sm:text-lg leading-relaxed text-[#8eaab0]">
                As a Junior Frontend &amp; Backend Developer and UI/UX Designer,
                I stand at the intersection of technical precision and artistic
                innovation. I specialize in building responsive applications
                using HTML, CSS, JavaScript, and React, while also leveraging
                Python to support backend functionality.
              </p>

              <p className="text-base sm:text-lg leading-relaxed text-[#8eaab0]">
                My design philosophy focuses on simplicity and usability. I
                believe that a great digital product should not only look
                beautiful but also create an emotional connection through
                thoughtful, seamless interactions &mdash; ensuring every project
                I touch is both innovative and resonant with its audience.
              </p>
            </div>

            {/* 3 Liquid Glass Metric Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="liquid-glass-card rounded-2xl p-5 flex items-center gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#4af0dc]/12 border border-[#4af0dc]/25 text-[#4af0dc]">
                    <i className={`${item.icon} text-lg`} />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#8eaab0]">
                      {item.label}
                    </p>
                    <p className="font-display text-lg font-bold text-[#eef8f7]">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
