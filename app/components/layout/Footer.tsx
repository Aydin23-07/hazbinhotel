export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative bg-[#0a0a0a] border-t border-[rgba(225,29,72,0.15)]"
      role="contentinfo"
    >
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#e11d48] to-transparent opacity-40"
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asosiy qism — 3 ustun */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-16 text-center md:text-left">

          {/* 1-ustun: Brand */}
          <div className="flex flex-col items-center md:items-start gap-5">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#e11d48] neon-glow-sm flex-shrink-0">
                <span className="text-white font-bold text-base font-[family-name:var(--font-outfit)]">
                  HM
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-white font-bold text-base font-[family-name:var(--font-outfit)] leading-tight">
                  Hazbin Mehmonxonasi
                </span>
                <span className="text-[#64748b] text-xs">
                  O&apos;zbek tilida professional dublyaj
                </span>
              </div>
            </div>
            <p className="text-[#64748b] text-sm leading-relaxed max-w-xs">
              Hazbin Hotel serialini O&apos;zbek tilida sifatli format va
              professional dublyajda bepul tomosha qiling.
            </p>
          </div>

          {/* 2-ustun: Navigatsiya */}
          <div className="flex flex-col items-center md:items-start gap-5">
            <h3 className="text-white font-semibold text-xs tracking-widest uppercase">
              Navigatsiya
            </h3>
            <nav className="flex flex-col gap-3" aria-label="Footer navigatsiya">
              {[
                { label: "Bosh sahifa", href: "#" },
                { label: "Filmlar", href: "#filmlar" },
                { label: "Shorts", href: "#shorts" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-2 text-[#94a3b8] hover:text-[#e11d48] text-sm transition-colors duration-200 w-fit group"
                >
                  <span className="w-1 h-1 rounded-full bg-[#e11d48] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0" />
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* 3-ustun: Telegram */}
          <div className="flex flex-col items-center md:items-start gap-5">
            <h3 className="text-white font-semibold text-xs tracking-widest uppercase">
              Bizning Kanal
            </h3>
            <p className="text-[#64748b] text-sm leading-relaxed">
              Yangi qismlardan birinchi bo&apos;lib xabardor bo&apos;lish uchun
              Telegram kanalimizga obuna bo&apos;ling.
            </p>
            <a
              href="#"
              id="footer-telegram-btn"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 w-48 h-12 rounded-xl bg-[#e11d48] hover:bg-[#ff1744] text-white font-semibold text-sm transition-all duration-250 neon-glow-sm hover:neon-glow-md active:scale-95 flex-shrink-0"
              aria-label="Telegram kanalga o'tish"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="flex-shrink-0"
                aria-hidden="true"
              >
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.269c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L6.32 14.4l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.836.948z" />
              </svg>
              Kanalga o&apos;tish
            </a>
          </div>
        </div>

        {/* Pastki qism */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-6 border-t border-[rgba(255,255,255,0.05)]">
          <p className="text-[#64748b] text-xs">
            &copy; {currentYear} Hazbin Mehmonxonasi. Barcha huquqlar himoyalangan.
          </p>
          <p className="text-[#64748b] text-xs">
            <span className="text-[#e11d48]">Hazbin Hotel</span> — Vivziepop asari
          </p>
        </div>
      </div>
    </footer>
  );
}
