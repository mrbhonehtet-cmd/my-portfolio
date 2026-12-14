"use client";

import React, { useState } from "react";

export default function Contact() {
  const [koko, setkoko] = useState(false);
  const [sending, setsending] = useState(false);
  const openmassagebox = () => {
    setkoko(!koko);
  };
  const [fromdata, setfromdata] = useState({
    name: "",
    company: "",
    role: "",
    sendmassage: "",
  });

  const sendmassagechange = (e) => {
    setfromdata({ ...fromdata, [e.target.name]: e.target.value });
  };

  async function sendmassagesubmit(e) {
    e.preventDefault();
    setsending(true);
    const googlesheeturl = process.env.NEXT_PUBLIC_SHEET_URL;
    const googlesheetformed = `${googlesheeturl}?name=${encodeURIComponent(
      fromdata.name
    )}&company=${encodeURIComponent(fromdata.company)}&role=${encodeURIComponent(
      fromdata.role
    )}&sendmassage=${encodeURIComponent(fromdata.sendmassage)}`;

    try {
      await fetch(googlesheetformed, {
        method: "POST",
        mode: "no-cors",
      });

      alert("Message sent successfully!");
      setkoko(false);
    } catch (error) {
      console.log("Error sending message:", error);
      alert("Failed to send message. Please try again later.");
    } finally {
      setsending(false);
    }
  }

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#4af0dc] mb-3">
              05 / Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#eef8f7]">
              Get In Touch<span className="text-[#4af0dc]">.</span>
            </h2>
          </div>
          <p className="text-sm text-[#8eaab0] max-w-md">
            Have a project in mind or want to discuss potential opportunities?
            Let&apos;s build something memorable together.
          </p>
        </div>

        {/* Liquid Glass Split Contact Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8">
          {/* Left Invitation & CTA Card */}
          <div className="lg:col-span-5 liquid-glass rounded-[2rem] p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 bg-[#4af0dc]/10 border border-[#4af0dc]/25 font-mono text-xs text-[#4af0dc]">
                <span className="h-2 w-2 rounded-full bg-[#4af0dc]" />
                <span>Open for Collaborations</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#eef8f7]">
                Ready to start your next digital build?
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#8eaab0]">
                I&apos;m available for freelance projects and full-time roles.
                Drop a direct message and I&apos;ll get back to you promptly.
              </p>
            </div>

            <div className="space-y-6">
              <button
                type="button"
                onClick={openmassagebox}
                className="btn-accent w-full sm:w-auto px-8 py-3.5 rounded-full text-sm sm:text-base inline-flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <span>Open Message Box</span>
                <i className="fas fa-paper-plane text-xs" />
              </button>

              <div className="pt-5 border-t border-white/[0.08]">
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#5b787e] mb-3">
                  Social Channels
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href="#"
                    aria-label="Twitter"
                    className="flex h-10 w-10 items-center justify-center rounded-full btn-glass"
                  >
                    <i className="fab fa-twitter text-base" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/zixing002"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-full btn-glass"
                  >
                    <i className="fab fa-linkedin text-base" />
                  </a>
                  <a
                    href="https://t.me/Zi_Xing002"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Telegram"
                    className="flex h-10 w-10 items-center justify-center rounded-full btn-glass"
                  >
                    <i className="fa-brands fa-telegram text-base" />
                  </a>
                  <a
                    href="https://github.com/mrbhonehtet-cmd"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-10 w-10 items-center justify-center rounded-full btn-glass"
                  >
                    <i className="fab fa-github text-base" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Directory Tiles */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-4">
            <div className="liquid-glass-card rounded-[1.75rem] p-6 sm:p-7 flex items-center gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#4af0dc]/12 border border-[#4af0dc]/25 text-[#4af0dc]">
                <i className="fas fa-map-marker-alt text-xl" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#4af0dc]">
                  Location
                </p>
                <p className="font-display text-lg sm:text-xl font-semibold text-[#eef8f7] mt-1">
                  Yangon Tharkayta, Myanmar
                </p>
              </div>
            </div>

            <a
              href="mailto:mr.bhonehtet@gmail.com"
              className="liquid-glass-card rounded-[1.75rem] p-6 sm:p-7 flex items-center gap-5"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#4af0dc]/12 border border-[#4af0dc]/25 text-[#4af0dc]">
                <i className="fas fa-envelope text-xl" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-widest text-[#4af0dc]">
                  Email
                </p>
                <p className="font-display text-lg sm:text-xl font-semibold text-[#eef8f7] mt-1 truncate">
                  mr.bhonehtet@gmail.com
                </p>
              </div>
            </a>

            <div className="liquid-glass-card rounded-[1.75rem] p-6 sm:p-7 flex items-center gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#4af0dc]/12 border border-[#4af0dc]/25 text-[#4af0dc]">
                <i className="fas fa-phone-alt text-xl" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#4af0dc]">
                  Phone
                </p>
                <p className="font-display text-lg sm:text-xl font-semibold text-[#eef8f7] mt-1">
                  +95 9965091291, +95 95091291
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Liquid Glass Message Box Modal */}
      {koko && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#040a0c]/80 backdrop-blur-2xl"
          onClick={() => setkoko(false)}
        >
          <div
            className="relative liquid-glass-nav rounded-[2rem] p-6 sm:p-8 w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#4af0dc]">
                  Direct Note
                </p>
                <h3 className="font-display text-2xl font-bold text-[#eef8f7]">
                  Message Box
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setkoko(false)}
                aria-label="Close message box"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#eef8f7] hover:border-[#4af0dc]/50 hover:text-[#4af0dc] transition-colors cursor-pointer"
              >
                <i className="fas fa-times text-sm" />
              </button>
            </div>

            <form onSubmit={sendmassagesubmit} className="space-y-4">
              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-[#8eaab0] mb-1.5">
                  Name
                </label>
                <input
                  name="name"
                  placeholder="Your Name"
                  onChange={sendmassagechange}
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-[#060d10]/70 border border-white/12 text-[#eef8f7] placeholder:text-[#5b787e] focus:outline-none focus:border-[#4af0dc] focus:ring-2 focus:ring-[#4af0dc]/20 transition-all"
                />
              </div>

              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-[#8eaab0] mb-1.5">
                  Company
                </label>
                <input
                  name="company"
                  placeholder="Company Name"
                  onChange={sendmassagechange}
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-[#060d10]/70 border border-white/12 text-[#eef8f7] placeholder:text-[#5b787e] focus:outline-none focus:border-[#4af0dc] focus:ring-2 focus:ring-[#4af0dc]/20 transition-all"
                />
              </div>

              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-[#8eaab0] mb-1.5">
                  Gmail
                </label>
                <input
                  name="role"
                  type="email"
                  placeholder="you@gmail.com"
                  onChange={sendmassagechange}
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-[#060d10]/70 border border-white/12 text-[#eef8f7] placeholder:text-[#5b787e] focus:outline-none focus:border-[#4af0dc] focus:ring-2 focus:ring-[#4af0dc]/20 transition-all"
                />
              </div>

              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-[#8eaab0] mb-1.5">
                  Message
                </label>
                <textarea
                  name="sendmassage"
                  rows={4}
                  placeholder="Tell me about your project..."
                  onChange={sendmassagechange}
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-[#060d10]/70 border border-white/12 text-[#eef8f7] placeholder:text-[#5b787e] focus:outline-none focus:border-[#4af0dc] focus:ring-2 focus:ring-[#4af0dc]/20 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className={
                  sending
                    ? "w-full py-3 px-4 rounded-full bg-white/10 text-[#8eaab0] font-semibold cursor-not-allowed"
                    : "w-full py-3 px-4 rounded-full btn-accent cursor-pointer"
                }
              >
                {sending ? (
                  <span className="inline-flex items-center justify-center">
                    Sending...
                    <i className="fas fa-spinner animate-spin ml-2" />
                  </span>
                ) : (
                  "Send Message"
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
