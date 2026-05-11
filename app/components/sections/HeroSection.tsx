export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a]"
      aria-labelledby="hero-heading"
    >
      {/* Orqa fon qatlamlari */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_-10%,rgba(225,29,72,0.18),transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-[#e11d48] opacity-[0.04] blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#e11d48] opacity-[0.05] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 right-0 w-64 h-64 rounded-full bg-[#ff1744] opacity-[0.04] blur-3xl"
        aria-hidden="true"
      />

      {/* Asosiy tarkib */}
      <div className="relative z-10 w-full max-w-[896px] mx-auto px-4 sm:px-6 lg:px-8 text-center py-32 lg:py-40">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 h-9 px-5 rounded-full border border-[rgba(225,29,72,0.4)] bg-[rgba(225,29,72,0.08)] mb-10 animate-fade-in">
          <span
            className="w-2 h-2 rounded-full bg-[#e11d48] animate-neon-pulse flex-shrink-0"
            aria-hidden="true"
          />
          <span className="text-[#e11d48] text-xs font-semibold tracking-widest uppercase">
            O&apos;zbek tilida professional dublyaj
          </span>
        </div>

        {/* Sarlavha */}
        <h1
          id="hero-heading"
          className="animate-fade-up animation-delay-100 font-[family-name:var(--font-outfit)] font-bold leading-[1.1] tracking-tight mb-6"
        >
          <span className="block text-white text-5xl sm:text-6xl lg:text-7xl">
            Hazbin Mehmonxonasi
          </span>
          <span className="block text-gradient-red text-4xl sm:text-5xl lg:text-6xl mt-3">
            serialini tomosha qiling
          </span>
          <span className="block text-white text-3xl sm:text-4xl lg:text-5xl mt-3 font-semibold">
            O&apos;zbek tilida
          </span>
        </h1>

        {/* Tavsif */}
        <p className="animate-fade-up animation-delay-200 text-[#94a3b8] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
          Sifatli format va{" "}
          <span className="text-[#e11d48] font-semibold">professional dublyajda</span>{" "}
          — barcha qismlar Telegram kanalimizda bepul mavjud. Hoziroq obuna
          bo&apos;ling!
        </p>

        {/* CTA tugmalar */}
        <div className="animate-fade-up animation-delay-300 flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#"
            id="hero-telegram-btn"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-3 w-full sm:w-60 h-14 rounded-xl bg-[#e11d48] hover:bg-[#ff1744] text-white font-bold text-base transition-all duration-250 neon-glow-md hover:neon-glow-lg active:scale-95"
            aria-label="Telegram kanalga o'tish"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="flex-shrink-0"
              aria-hidden="true"
            >
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.269c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L6.32 14.4l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.836.948z" />
            </svg>
            Kanalga o&apos;tish
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="flex-shrink-0 transition-transform duration-250 group-hover:translate-x-1"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>

          <a
            href="#filmlar"
            id="hero-films-btn"
            className="inline-flex items-center justify-center gap-3 w-full sm:w-60 h-14 rounded-xl border border-[rgba(225,29,72,0.35)] text-[#e11d48] hover:bg-[rgba(225,29,72,0.08)] hover:border-[rgba(225,29,72,0.6)] font-bold text-base transition-all duration-250 active:scale-95"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="flex-shrink-0"
              aria-hidden="true"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
            Filmlarni ko&apos;rish
          </a>
        </div>

        {/* Statistika */}
        <div className="animate-fade-up animation-delay-400 flex flex-wrap items-center justify-center gap-4">
          {[
            { value: "8", label: "Qism (Sezon 1)" },
            { value: "HD", label: "Sifatli Format" },
            { value: "O'zbek", label: "Dublyaj tili" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center w-36 h-20 rounded-xl border border-[rgba(225,29,72,0.15)] bg-[rgba(225,29,72,0.05)]"
            >
              <span className="text-2xl font-bold text-white font-[family-name:var(--font-outfit)]">
                {stat.value}
              </span>
              <span className="text-xs text-[#64748b] tracking-wider uppercase mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indikatori */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in animation-delay-500"
        aria-hidden="true"
      >
        <span className="text-[#64748b] text-xs tracking-widest uppercase">
          Pastga
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-[#e11d48] to-transparent" />
      </div>
    </section>
  );
}
