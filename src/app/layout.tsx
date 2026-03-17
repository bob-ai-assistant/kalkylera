import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Kalkylera.se — Smarta kalkylatorer för din ekonomi",
    template: "%s | Kalkylera.se",
  },
  description:
    "Gratis kalkylatorer för skatt, moms, lön och avdrag. Beräkna skatt i enskild firma, ROT-avdrag, arbetsgivaravgifter, moms och nettolön — snabbt och enkelt.",
  metadataBase: new URL("https://kalkylera.se"),
  openGraph: {
    type: "website",
    locale: "sv_SE",
    siteName: "Kalkylera.se",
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
    <html lang="sv">
      <body className={`${geistSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
