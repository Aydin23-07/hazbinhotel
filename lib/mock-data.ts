import type { TelegramVideo } from "./types";

/**
 * Shablon ma'lumotlar — Telegram kanal tayyor bo'lganda
 * bu faylni real API call bilan almashtiriladi.
 * Barcha davomiyliklar soniyada.
 *
 * Filmlar: duration >= 600 (10 daqiqa va undan ko'p)
 * Shorts:  duration < 600  (10 daqiqadan kichik)
 */
export const MOCK_FILMS: readonly TelegramVideo[] = [
  {
    id: "film-001",
    title: "Hazbin Mehmonxonasi — 1-Qism (Pilot)",
    thumbnail: "gradient-1",
    duration: 3120, // 52 daqiqa
    views: 48200,
    type: "film",
    telegramUrl: "#",
    uploadedAt: "2024-12-01T10:00:00Z",
    episode: 1,
    season: 1,
  },
  {
    id: "film-002",
    title: "Hazbin Mehmonxonasi — 2-Qism: Yangi Boshlanish",
    thumbnail: "gradient-2",
    duration: 2700, // 45 daqiqa
    views: 36800,
    type: "film",
    telegramUrl: "#",
    uploadedAt: "2024-12-08T10:00:00Z",
    episode: 2,
    season: 1,
  },
  {
    id: "film-003",
    title: "Hazbin Mehmonxonasi — 3-Qism: Do'zax Muzikasi",
    thumbnail: "gradient-3",
    duration: 2580, // 43 daqiqa
    views: 31500,
    type: "film",
    telegramUrl: "#",
    uploadedAt: "2024-12-15T10:00:00Z",
    episode: 3,
    season: 1,
  },
  {
    id: "film-004",
    title: "Hazbin Mehmonxonasi — 4-Qism: Sinovlar",
    thumbnail: "gradient-4",
    duration: 2820, // 47 daqiqa
    views: 28900,
    type: "film",
    telegramUrl: "#",
    uploadedAt: "2024-12-22T10:00:00Z",
    episode: 4,
    season: 1,
  },
  {
    id: "film-005",
    title: "Hazbin Mehmonxonasi — 5-Qism: Yolg'iz Emas",
    thumbnail: "gradient-5",
    duration: 2940, // 49 daqiqa
    views: 25600,
    type: "film",
    telegramUrl: "#",
    uploadedAt: "2024-12-29T10:00:00Z",
    episode: 5,
    season: 1,
  },
  {
    id: "film-006",
    title: "Hazbin Mehmonxonasi — 6-Qism: Muqaddas Urush",
    thumbnail: "gradient-6",
    duration: 3060, // 51 daqiqa
    views: 22300,
    type: "film",
    telegramUrl: "#",
    uploadedAt: "2025-01-05T10:00:00Z",
    episode: 6,
    season: 1,
  },
] as const;

export const MOCK_SHORTS: readonly TelegramVideo[] = [
  {
    id: "short-001",
    title: "Charlie'ning kuyini eshiting 🎵",
    thumbnail: "gradient-7",
    duration: 185, // 3:05
    views: 92400,
    type: "short",
    telegramUrl: "#",
    uploadedAt: "2024-12-03T14:00:00Z",
  },
  {
    id: "short-002",
    title: "Alastor — Eng zo'r sahnalar",
    thumbnail: "gradient-8",
    duration: 312, // 5:12
    views: 74100,
    type: "short",
    telegramUrl: "#",
    uploadedAt: "2024-12-10T14:00:00Z",
  },
  {
    id: "short-003",
    title: "Hazbin — Qiziqarli momentlar #1",
    thumbnail: "gradient-9",
    duration: 245, // 4:05
    views: 61800,
    type: "short",
    telegramUrl: "#",
    uploadedAt: "2024-12-17T14:00:00Z",
  },
  {
    id: "short-004",
    title: "Vaggie va Charlie — Sevgi sahnasi",
    thumbnail: "gradient-10",
    duration: 198, // 3:18
    views: 55200,
    type: "short",
    telegramUrl: "#",
    uploadedAt: "2024-12-24T14:00:00Z",
  },
  {
    id: "short-005",
    title: "Angel Dust — Eng kulgili qisimlar",
    thumbnail: "gradient-11",
    duration: 380, // 6:20
    views: 49700,
    type: "short",
    telegramUrl: "#",
    uploadedAt: "2024-12-31T14:00:00Z",
  },
  {
    id: "short-006",
    title: "Sir Pentious — Barcha sahnalar",
    thumbnail: "gradient-12",
    duration: 290, // 4:50
    views: 43100,
    type: "short",
    telegramUrl: "#",
    uploadedAt: "2025-01-07T14:00:00Z",
  },
  {
    id: "short-007",
    title: "Hazbin Hotel — O'zbek dublyaj taqdimoti",
    thumbnail: "gradient-1",
    duration: 540, // 9:00
    views: 38900,
    type: "short",
    telegramUrl: "#",
    uploadedAt: "2025-01-14T14:00:00Z",
  },
  {
    id: "short-008",
    title: "Husk va Niffty — Birgalikdagi sahnalar",
    thumbnail: "gradient-3",
    duration: 420, // 7:00
    views: 34500,
    type: "short",
    telegramUrl: "#",
    uploadedAt: "2025-01-21T14:00:00Z",
  },
] as const;
