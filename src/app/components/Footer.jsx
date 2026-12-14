export default function Footer() {
  return (
    <footer className="relative pt-6 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="liquid-glass rounded-[2rem] px-6 py-7 sm:px-9 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <img
              src="/assets/logo.png"
              alt="Saw Bhone Htet Logo"
              className="h-9 w-9 rounded-full object-cover border border-[#4af0dc]/40 bg-[#fff8e7]"
            />
            <span className="font-display text-lg font-bold tracking-tight text-[#eef8f7]">
              Saw Bhone Htet<span className="text-[#4af0dc]">.</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#"
              aria-label="Twitter"
              className="flex h-9 w-9 items-center justify-center rounded-full btn-glass text-sm"
            >
              <i className="fab fa-twitter" />
            </a>
            <a
              href="https://www.linkedin.com/in/zixing002"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full btn-glass text-sm"
            >
              <i className="fab fa-linkedin" />
            </a>
            <a
              href="https://t.me/Zi_Xing002"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="flex h-9 w-9 items-center justify-center rounded-full btn-glass text-sm"
            >
              <i className="fa-brands fa-telegram" />
            </a>
            <a
              href="https://github.com/mrbhonehtet-cmd"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full btn-glass text-sm"
            >
              <i className="fab fa-github" />
            </a>
          </div>

          <p className="text-xs sm:text-sm text-[#8eaab0] text-center md:text-right">
            &copy; {new Date().getFullYear()} Saw Bhone Htet. Crafted with
            Next.js.
          </p>
        </div>
      </div>
    </footer>
  );
}
