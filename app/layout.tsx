import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Abbasoğlu Mühendislik ve Mimarlık",
    template: "%s | Abbasoğlu Mühendislik ve Mimarlık",
  },
  description:
    "Abbasoğlu Mühendislik ve Mimarlık - Mimarlık, mühendislik ve yapı projelerinde güvenilir çözüm ortağınız.",
  metadataBase: new URL("https://www.abbasoglu.com"),
  openGraph: {
    title: "Abbasoğlu Mühendislik ve Mimarlık",
    description:
      "Mimarlık, mühendislik ve yapı projelerinde güvenilir çözüm ortağınız.",
    url: "https://www.abbasoglu.com",
    siteName: "Abbasoğlu Mühendislik ve Mimarlık",
    images: [
      {
        url: "/images/logo.png",
        width: 1080,
        height: 1080,
        alt: "Abbasoğlu Mühendislik ve Mimarlık",
      },
    ],
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abbasoğlu Mühendislik ve Mimarlık",
    description:
      "Mimarlık, mühendislik ve yapı projelerinde güvenilir çözüm ortağınız.",
    images: ["/images/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}