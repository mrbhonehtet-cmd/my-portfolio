"use client";
import { useEffect } from "react";

const skillsLeft = [
  { name: "HTML / CSS", percent: 95 },
  { name: "JavaScript", percent: 80 },
  { name: "React", percent: 45 },
  { name: "Node.js", percent: 30 },
];

const skillsRight = [
  { name: "UI/UX Design", percent: 90 },
  { name: "Communication", percent: 60 },
  { name: "Problem Solving", percent: 95 },
  { name: "Teamwork", percent: 88 },
];

const tools = [
  { name: "HTML5", icon: "fab fa-html5" },
  { name: "CSS3", icon: "fab fa-css3-alt" },
  { name: "JavaScript", icon: "fab fa-js" },
  { name: "Python", icon: "fa-brands fa-python" },
  { name: "Node.js", icon: "fab fa-node-js" },
  { name: "Figma", icon: "fab fa-figma" },
  { name: "React", icon: "fa-brands fa-react" },
  { name: "Git", icon: "fab fa-git-alt" },
];

export default function Skills() {
  useEffect(() => {
    const bars = document.querySelectorAll(".skill-progress");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const width = entry.target.getAttribute("data-width") || "0%";
            entry.target.style.width = "0";
            setTimeout(() => {
              entry.target.style.width = width;
            }, 100);
          }
        });
      },
      { threshold: 0.45 }
    );

    bars.forEach((bar) => observer.observe(bar));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#4af0dc] mb-3">
              03 / Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#eef8f7]">
              Skills &amp; Craft<span className="text-[#4af0dc]">.</span>
            </h2>
          </div>
          <p className="text-sm text-[#8eaab0] max-w-md">
            A balanced foundation across visual design, frontend architecture,
            and collaborative problem solving.
          </p>
        </div>

        {/* Two Liquid Glass Capability Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Technical Skills */}
          <div className="liquid-glass rounded-[2rem] p-7 sm:p-9">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-display text-2xl font-bold text-[#eef8f7]">
                Technical Skills
              </h3>
              <span className="font-mono text-xs text-[#4af0dc] bg-[#4af0dc]/10 border border-[#4af0dc]/25 px-3 py-1 rounded-full">
                Engineering
              </span>
            </div>

            <div className="space-y-6">
              {skillsLeft.map((s) => (
                <div key={s.name}>
                  <div className="flex justify-between items-baseline mb-2.5">
                    <span className="font-medium text-[#eef8f7]">{s.name}</span>
                    <span className="font-mono text-xs text-[#4af0dc]">
                      {s.percent}%
                    </span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className="skill-progress"
                      data-width={`${s.percent}%`}
                      style={{ width: `${s.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Skills */}
          <div className="liquid-glass rounded-[2rem] p-7 sm:p-9">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-display text-2xl font-bold text-[#eef8f7]">
                Professional Skills
              </h3>
              <span className="font-mono text-xs text-[#4af0dc] bg-[#4af0dc]/10 border border-[#4af0dc]/25 px-3 py-1 rounded-full">
                Product &amp; Craft
              </span>
            </div>

            <div className="space-y-6">
              {skillsRight.map((s) => (
                <div key={s.name}>
                  <div className="flex justify-between items-baseline mb-2.5">
                    <span className="font-medium text-[#eef8f7]">{s.name}</span>
                    <span className="font-mono text-xs text-[#4af0dc]">
                      {s.percent}%
                    </span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className="skill-progress"
                      data-width={`${s.percent}%`}
                      style={{ width: `${s.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tools & Technologies Liquid Glass Dock */}
        <div className="mt-10 liquid-glass rounded-[2rem] p-7 sm:p-9">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-7">
            <h3 className="font-display text-xl font-bold text-[#eef8f7]">
              Tools &amp; Technologies
            </h3>
            <span className="font-mono text-xs uppercase tracking-widest text-[#5b787e]">
              Daily Stack
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="group liquid-glass-card rounded-2xl py-5 px-3 flex flex-col items-center justify-center gap-2.5 text-center"
              >
                <i
                  className={`${tool.icon} text-3xl text-[#8eaab0] transition-colors duration-300 group-hover:text-[#4af0dc]`}
                />
                <span className="text-xs font-medium text-[#eef8f7]/90">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
