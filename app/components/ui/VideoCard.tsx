import type { TelegramVideo } from "@/lib/types";
import { formatDuration, formatViews, formatRelativeDate } from "@/lib/utils";

const THUMBNAIL_CLASS_MAP: Readonly<Record<string, string>> = {
  "gradient-1": "thumbnail-gradient-1",
  "gradient-2": "thumbnail-gradient-2",
  "gradient-3": "thumbnail-gradient-3",
  "gradient-4": "thumbnail-gradient-4",
  "gradient-5": "thumbnail-gradient-5",
  "gradient-6": "thumbnail-gradient-6",
  "gradient-7": "thumbnail-gradient-7",
  "gradient-8": "thumbnail-gradient-8",
  "gradient-9": "thumbnail-gradient-9",
  "gradient-10": "thumbnail-gradient-10",
  "gradient-11": "thumbnail-gradient-11",
  "gradient-12": "thumbnail-gradient-12",
} as const;

interface VideoCardProps {
  readonly video: TelegramVideo;
  readonly variant: "landscape" | "portrait";
}

export default function VideoCard({ video, variant }: VideoCardProps) {
  const thumbnailClass =
    THUMBNAIL_CLASS_MAP[video.thumbnail] ?? "thumbnail-gradient-1";
  const { display: durationDisplay } = formatDuration(video.duration);
  const viewsDisplay = formatViews(video.views);
  const dateDisplay = formatRelativeDate(video.uploadedAt);
  const isLandscape = variant === "landscape";

  return (
    <article
      className="group flex flex-col bg-[#1a1a1a] rounded-2xl overflow-hidden border border-[rgba(225,29,72,0.12)] hover:border-[rgba(225,29,72,0.45)] transition-all duration-300 hover:shadow-[0_0_28px_rgba(225,29,72,0.12)] hover:-translate-y-1"
      aria-label={`Video: ${video.title}`}
    >
      <a
        href={video.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e11d48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1a1a] rounded-2xl"
        aria-label={`${video.title} ni Telegram'da tomosha qilish`}
      >
        {/* Thumbnail */}
        <div
          className={`relative w-full overflow-hidden flex-shrink-0 ${
            isLandscape ? "aspect-video" : "h-52"
          } ${thumbnailClass}`}
        >
          {/* Hover play overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-250">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#e11d48]/90 neon-glow-md">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="white"
                className="ml-1"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>

          {/* Davomiylik */}
          <div className="absolute bottom-2 right-2 flex items-center h-6 px-2 rounded-md bg-black/80">
            <span className="text-white text-xs font-mono font-medium">
              {durationDisplay}
            </span>
          </div>

          {/* Epizod badge */}
          {video.episode !== undefined && isLandscape && (
            <div className="absolute top-2 left-2 flex items-center h-6 px-2 rounded-md bg-[#e11d48]/90">
              <span className="text-white text-xs font-semibold">
                {video.season !== undefined
                  ? `S${video.season}E${video.episode}`
                  : `${video.episode}-qism`}
              </span>
            </div>
          )}

          {/* Telegram icon hover */}
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-250">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#0088cc]/90">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="white"
                aria-hidden="true"
              >
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.269c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L6.32 14.4l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.836.948z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Karta ma'lumotlari */}
        <div className={`flex flex-col justify-between overflow-hidden p-3 sm:p-4 ${isLandscape ? "h-[88px]" : "h-[72px]"}`}>
          <h3
            className={`font-semibold text-white leading-snug group-hover:text-[#fca5a5] transition-colors duration-250 ${
              isLandscape
                ? "text-sm sm:text-base line-clamp-2"
                : "text-xs sm:text-sm line-clamp-1"
            }`}
          >
            {video.title}
          </h3>

          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center gap-1.5 text-[#64748b]">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <span className="text-xs">{viewsDisplay}</span>
            </div>
            <span className="text-xs text-[#64748b]">{dateDisplay}</span>
          </div>
        </div>
      </a>
    </article>
  );
}
