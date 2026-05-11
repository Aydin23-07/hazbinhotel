import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hazbin Mehmonxonasi | O'zbek tilida professional dublyaj",
  description:
    "Hazbin Mehmonxonasi serialini O'zbek tilida sifatli format va professional dublyajda tomosha qiling. Barcha qismlar Telegram kanalimizda mavjud.",
  keywords: [
    "Hazbin Hotel",
    "Hazbin Mehmonxonasi",
    "O'zbek tilida",
    "dublyaj",
    "serial",
    "multfilm",
    "Telegram",
  ],
  authors: [{ name: "Hazbin Mehmonxonasi" }],
  openGraph: {
    title: "Hazbin Mehmonxonasi | O'zbek tilida professional dublyaj",
    description:
      "Hazbin Mehmonxonasi serialini O'zbek tilida sifatli format va professional dublyajda tomosha qiling.",
    type: "website",
    locale: "uz_UZ",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hazbin Mehmonxonasi | O'zbek tilida",
    description:
      "Hazbin Mehmonxonasi serialini O'zbek tilida professional dublyajda tomosha qiling.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <body
        className="w-full min-h-dvh overflow-x-hidden bg-[#0a0a0a] text-[#f1f5f9] font-sans antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
