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
  title: "Mercan Software | Yazılım Çözümleri",
  description:
    "Mercan Software; web, mobil ve bulut alanında uçtan uca yazılım geliştirme, danışmanlık ve dijital dönüşüm hizmetleri sunan butik bir yazılım şirketidir.",
  keywords: [
    "Mercan Software",
    "yazılım şirketi",
    "web geliştirme",
    "mobil uygulama geliştirme",
    "yazılım danışmanlığı",
  ],
  authors: [{ name: "Mercan Software" }],
  openGraph: {
    title: "Mercan Software | Yazılım Çözümleri",
    description:
      "Web, mobil ve bulut alanında uçtan uca yazılım geliştirme ve danışmanlık hizmetleri.",
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
