import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: {
    default: "MangaRead - Read Manga Online Free",
    template: "%s | MangaRead"
  },
  description: "Read manga, manhwa, and manhua online for free. Enjoy a seamless reading experience with our beautiful reader.",
  keywords: ["manga", "manhwa", "manhua", "webtoon", "read online", "free manga"],
  openGraph: {
    title: "MangaRead - Read Manga Online Free",
    description: "Read manga, manhwa, and manhua online for free.",
    type: "website",
    locale: "en_US",
    siteName: "MangaRead",
  },
  twitter: {
    card: "summary_large_image",
    title: "MangaRead - Read Manga Online Free",
    description: "Read manga, manhwa, and manhua online for free.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${outfit.variable} antialiased min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
