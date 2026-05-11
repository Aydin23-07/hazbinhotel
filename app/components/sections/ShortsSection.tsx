import { MOCK_SHORTS } from "@/lib/mock-data";
import VideoCard from "@/app/components/ui/VideoCard";

export default function ShortsSection() {
  return (
    <section
      id="shorts"
      className="relative py-24 bg-[#111111]"
      aria-labelledby="shorts-heading"
    >
      {/* Ajratuvchi chiziq */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-[rgba(225,29,72,0.3)] to-transparent"
        aria-hidden="true"
      />
      {/* Orqa fon glow */}
      <div
        className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[#e11d48] opacity-[0.04] blur-3xl"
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
                Qisqa kliplar
              </span>
            </div>
            <h2
              id="shorts-heading"
              className="flex items-center gap-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-[family-name:var(--font-outfit)]"
            >
              <span
                className="flex items-center justify-center w-12 h-12 rounded-xl bg-[rgba(225,29,72,0.1)] border border-[rgba(225,29,72,0.2)] text-2xl flex-shrink-0"
                aria-hidden="true"
              >
                ⚡
              </span>
              Shorts
            </h2>
            <p className="text-[#64748b] text-sm sm:text-base">
              Davomiyligi{" "}
              <span className="text-[#e11d48] font-semibold">
                10 daqiqadan kichik
              </span>{" "}
              bo&apos;lgan kliplar
            </p>
          </div>

          <a
            href="#"
            id="shorts-all-btn"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-10 px-5 rounded-lg border border-[rgba(225,29,72,0.3)] text-[#e11d48] hover:bg-[rgba(225,29,72,0.08)] hover:border-[rgba(225,29,72,0.6)] text-sm font-semibold transition-all duration-250 active:scale-95 flex-shrink-0 self-start sm:self-auto"
            aria-label="Barcha shortslarni Telegram kanalda ko'rish"
          >
            Ko&apos;proq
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

        {/* Shorts grid — 4 ustun */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
          role="list"
          aria-label="Shorts ro'yxati"
        >
          {MOCK_SHORTS.map((short) => (
            <div key={short.id} role="listitem">
              <VideoCard video={short} variant="portrait" />
            </div>
          ))}
        </div>

        {/* Pastda Telegram */}
        <div className="flex flex-col items-center gap-2 mt-12 text-center">
          <p className="text-[#64748b] text-sm">
            Yangi shorts va kliplar har kuni kanalimizga qo&apos;shiladi
          </p>
          <a
            href="#"
            id="shorts-telegram-link"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-[#e11d48] hover:text-[#ff1744] text-sm font-semibold transition-colors duration-200"
            aria-label="Telegram kanalga o'tish"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.269c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L6.32 14.4l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.836.948z" />
            </svg>
            Kanalga o&apos;tish
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
