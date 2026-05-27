import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { I18nProvider } from "@/lib/i18n";
import "./globals.css";

const sans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

const display = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "YALNIZ YAPMA — Activity companions in Antalya",
  description:
    "Professional, platonic activity and event companions in Antalya only. Vetted company roster — not a dating app. Turkish & English.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning className={`${sans.variable} ${display.variable}`}>
      <body className="font-sans">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
