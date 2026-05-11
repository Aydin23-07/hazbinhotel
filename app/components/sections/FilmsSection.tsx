import { MOCK_FILMS } from "@/lib/mock-data";
import VideoCard from "@/app/components/ui/VideoCard";

export default function FilmsSection() {
  return (
    <section
      id="filmlar"
      className="relative py-24 bg-[#0a0a0a]"
      aria-labelledby="filmlar-heading"
    >
      {/* Ajratuvchi chiziq */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-[rgba(225,29,72,0.4)] to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-0.5 bg-[#e11d48] rounded-full"
                aria-hidden="true"
              />
              <span className="text-[#e11d48] text-xs font-bold tracking-widest uppercase">
                Seriallar
              </span>
            </div>
            <h2
              id="filmlar-heading"
              className="flex items-center gap-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-[family-name:var(--font-outfit)]"
            >
              <span
                className="flex items-center justify-center w-12 h-12 rounded-xl bg-[rgba(225,29,72,0.1)] border border-[rgba(225,29,72,0.2)] text-2xl flex-shrink-0"
                aria-hidden="true"
              >
                🎬
              </span>
              Filmlar
            </h2>
            <p className="text-[#64748b] text-sm sm:text-base">
              Davomiyligi{" "}
              <span className="text-[#e11d48] font-semibold">
                10 daqiqadan ko&apos;p
              </span>{" "}
              bo&apos;lgan qismlar
            </p>
          </div>

          <a
            href="#"
            id="filmlar-all-btn"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-10 px-5 rounded-lg border border-[rgba(225,29,72,0.3)] text-[#e11d48] hover:bg-[rgba(225,29,72,0.08)] hover:border-[rgba(225,29,72,0.6)] text-sm font-semibold transition-all duration-250 active:scale-95 flex-shrink-0 self-start sm:self-auto"
            aria-label="Barcha filmlarni Telegram kanalda ko'rish"
          >
            Barchasini ko&apos;rish
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          role="list"
          aria-label="Filmlar ro'yxati"
        >
          {MOCK_FILMS.map((film) => (
            <div key={film.id} role="listitem">
              <VideoCard video={film} variant="landscape" />
            </div>
          ))}
        </div>

        {/* Telegram CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mt-14 p-6 sm:p-8 rounded-2xl border border-[rgba(225,29,72,0.15)] bg-[rgba(225,29,72,0.04)]">
          <div className="flex flex-col gap-1 text-center sm:text-left">
            <p className="text-white font-semibold text-base">
              Yangi qismlar Telegram kanalimizda!
            </p>
            <p className="text-[#64748b] text-sm">
              Birinchi bo&apos;lib tomosha qilish uchun obuna bo&apos;ling
            </p>
          </div>
          <a
            href="#"
            id="filmlar-telegram-btn"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 w-full sm:w-52 h-12 rounded-xl bg-[#e11d48] hover:bg-[#ff1744] text-white font-bold text-sm transition-all duration-250 neon-glow-sm hover:neon-glow-md active:scale-95 flex-shrink-0"
            aria-label="Telegram kanalga o'tish"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.269c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L6.32 14.4l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.836.948z" />
            </svg>
            Kanalga o&apos;tish
          </a>
        </div>
      </div>
    </section>
  );
}
