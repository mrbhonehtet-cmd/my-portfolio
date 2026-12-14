import Image from "next/image";

const projects = [
  {
    index: "01",
    label: "Chatbot",
    pname: "AI Chatbot",
    img: "https://plus.unsplash.com/premium_photo-1726550550053-6e5f7190f1bf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8YWklMjBjaGF0JTIwYm90fGVufDB8fDB8fHww",
    description:
      "A modern AI-powered chatbot built for personal Q&A and workflows. All core algorithms are implemented; live API responses are paused due to API hosting limits.",
    link: "https://teal-chebakia-4bab69.netlify.app/",
    icons: ["fab fa-html5", "fab fa-css3-alt", "fab fa-node-js"],
  },
  {
    index: "02",
    label: "System Design",
    pname: "Food Donation Matching System",
    img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1469&q=80",
    description:
      "An algorithm-based platform that connects food donors with local charities to minimize food waste and streamline distribution.",
    link: "https://stalwart-pavlova-fea142.netlify.app/",
    icons: ["fab fa-js", "fab fa-html5", "fab fa-css3-alt"],
  },
  {
    index: "03",
    label: "Dashboard Design",
    pname: "Game Leaderboard Ranking Dashboard",
    img: "https://plus.unsplash.com/premium_photo-1677870728110-3b3b41677a9b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "A real-time competitive ranking system featuring live score updates, player statistics tracking, and dynamic data filtering powered by Supabase.",
    link: "https://phyopoke-hln200ihg-saw-bone-htets-projects.vercel.app/",
    icons: ["fa-brands fa-react"],
  },
  {
    index: "04",
    label: "Full-Stack",
    pname: "Multi-Notepad Cloud Platform",
    img: "https://images.unsplash.com/photo-1599008633840-052c7f756385?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "A type-safe productivity tool built with React.ts and Express.js. Features secure Firebase Authentication and a flexible MongoDB schema for organized, persistent note management.",
    link: "https://mutinotepad.netlify.app/",
    icons: ["fa-brands fa-react", "fab fa-node-js"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#4af0dc] mb-3">
              04 / Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#eef8f7]">
              Featured Projects<span className="text-[#4af0dc]">.</span>
            </h2>
          </div>
          <p className="text-sm text-[#8eaab0] max-w-md">
            Each build was crafted to solve a concrete problem with clean
            interaction design and reliable engineering.
          </p>
        </div>

        {/* 2x2 Creative Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
          {projects.map((project) => (
            <article
              key={project.index}
              className="group liquid-glass-card rounded-[2rem] p-3.5 flex flex-col"
            >
              {/* Image Stage */}
              <div className="relative h-56 sm:h-64 overflow-hidden rounded-[1.4rem] bg-[#060d10]">
                <Image
                  src={project.img}
                  alt={project.pname}
                  width={800}
                  height={500}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060d10]/85 via-[#060d10]/20 to-transparent" />

                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <span className="liquid-pill rounded-full px-3 py-1 font-mono text-[10px] tracking-widest text-[#4af0dc]">
                    {project.index}
                  </span>
                  <span className="liquid-pill rounded-full px-3 py-1 text-xs font-medium text-[#eef8f7]">
                    {project.label}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#eef8f7] group-hover:text-[#4af0dc] transition-colors duration-300">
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
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#4af0dc] hover:text-[#9df9ee] transition-colors"
                  >
                    <span>Explore Project</span>
                    <i className="fas fa-arrow-right text-xs transition-transform duration-300 group-hover:translate-x-1" />
                  </a>

                  <div className="flex items-center gap-2">
                    {project.icons.map((icon, idx) => (
                      <span
                        key={idx}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.04] border border-white/[0.08] text-[#8eaab0] group-hover:border-[#4af0dc]/30 group-hover:text-[#eef8f7] transition-colors"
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

        {/* Archive Note */}
        <div className="mt-12 flex justify-center">
          <div className="liquid-pill inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm text-[#8eaab0]">
            <span className="h-2 w-2 rounded-full bg-[#4af0dc]" />
            <span>Additional experimental builds are hosted locally.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
