/**
 * Hazbin Mehmonxonasi — Type Definitions
 * Barcha interfeys va tiplar bu yerda markazlashtirilgan.
 */

/** Video kategoriyasi: 10 daqiqadan ko'p = film, kichik = short */
export type VideoType = "film" | "short";

/** Telegram kanaldan olingan video ma'lumotlari */
export interface TelegramVideo {
  readonly id: string;
  /** Video sarlavhasi (O'zbek tilida) */
  readonly title: string;
  /** Thumbnail rasm URL yoki CSS gradient uchun placeholder kalit */
  readonly thumbnail: string;
  /** Davomiylik soniyada (600+ = film, 600 dan kichik = short) */
  readonly duration: number;
  /** Ko'rishlar soni */
  readonly views: number;
  /** Video turi, duration asosida aniqlanadi */
  readonly type: VideoType;
  /** Telegram video havolasi */
  readonly telegramUrl: string;
  /** Yuklangan sana ISO 8601 formatda */
  readonly uploadedAt: string;
  /** Epizod raqami (faqat filmlar uchun) */
  readonly episode?: number;
  /** Sezon raqami (faqat filmlar uchun) */
  readonly season?: number;
}

/** Navigatsiya elementi */
export interface NavItem {
  readonly label: string;
  readonly href: string;
}

/** Video kartasi uchun formatlangan davomiylik */
export interface FormattedDuration {
  readonly hours: number;
  readonly minutes: number;
  readonly seconds: number;
  readonly display: string;
}
