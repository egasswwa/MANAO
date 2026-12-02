import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { BookingProvider } from "@/components/Booking";
import { ContactStrip } from "@/components/ContactStrip";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const sans = Manrope({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
});

const display = Cormorant_Garamond({
  subsets: ["cyrillic", "latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: {
    default: "MANAO — тайская кухня в Витебске",
    template: "%s — MANAO",
  },
  description: "Аутентичная тайская кухня в Витебске. Ресторан MANAO, Thai Food'n'Lounge.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" data-scroll-behavior="smooth" className={`${sans.variable} ${display.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <BookingProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <ContactStrip />
          <Footer />
        </BookingProvider>
      </body>
    </html>
  );
}
