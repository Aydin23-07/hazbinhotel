import type { FormattedDuration } from "./types";

/**
 * Soniyani soat:daqiqa:soniya formatga o'giradi
 * @param totalSeconds - Jami soniya (masalan: 3725)
 * @returns FormattedDuration obyekti
 */
export function formatDuration(totalSeconds: number): FormattedDuration {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  let display: string;
  if (hours > 0) {
    display = `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  } else {
    display = `${minutes}:${String(seconds).padStart(2, "0")}`;
  }

  return { hours, minutes, seconds, display };
}

/**
 * Ko'rishlar sonini qisqartiradi (1200 → 1.2K)
 * @param count - Ko'rishlar soni
 * @returns Formatlangan string
 */
export function formatViews(count: number): string {
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(1)}M`;
  }
  if (count >= 1_000) {
    return `${(count / 1_000).toFixed(1)}K`;
  }
  return count.toString();
}

/**
 * ISO sanani o'zbek tilida nisbiy vaqtga o'giradi
 * @param isoDate - ISO 8601 formatdagi sana
 * @returns "2 kun oldin" kabi string
 */
export function formatRelativeDate(isoDate: string): string {
  const date = new Date(isoDate);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Bugun";
  if (diffDays === 1) return "Kecha";
  if (diffDays < 7) return `${diffDays} kun oldin`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} hafta oldin`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} oy oldin`;
  return `${Math.floor(diffDays / 365)} yil oldin`;
}
