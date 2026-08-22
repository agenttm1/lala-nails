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
  title: "Lala Nails | Premium Home Nail Studio",
  description: "Ekskluzivan VIP tretman u opuštenoj atmosferi. Vrhunska njega noktiju, trajni lak, geliranje i nail art. Tvoja privatna oaza u Umagu i Bujama.",
  keywords: ["nokti umag", "nokti buje", "trajni lak umag", "geliranje noktiju", "nail art", "lala nails", "manikura istra"],
  openGraph: {
    title: "Lala Nails | Premium Home Nail Studio",
    description: "Rezerviraj svoj termin za vrhunsku njegu noktiju u intimnoj atmosferi.",
    url: "https://lalanails.com", // Ovo ćemo kasnije zamijeniti njenom pravom domenom
    siteName: "Lala Nails",
    locale: "hr_HR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
