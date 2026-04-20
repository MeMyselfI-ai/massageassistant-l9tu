import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://massageassistant.com.au"),
  title:
    "AI Receptionist for Massage Therapists | Virtual Massage Receptionist Australia | 24/7 Massage Therapy Support",
  description:
    "AI-powered virtual receptionist built for Australian massage therapists and studios. Book clients 24/7, reduce no-shows, and fill cancellations — without hiring front-desk staff.",
  keywords: [
    "AI receptionist for massage therapists",
    "virtual massage receptionist Australia",
    "massage therapy booking system",
    "massage studio software",
    "remedial massage receptionist",
    "24/7 massage booking",
  ],
  alternates: {
    canonical: "https://massageassistant.com.au/",
  },
  openGraph: {
    type: "website",
    url: "https://massageassistant.com.au/",
    title:
      "AI Receptionist for Massage Therapists | Virtual Massage Receptionist Australia",
    description:
      "Never miss another massage booking. Massage Assistant answers calls, books clients, and handles reschedules 24/7 — purpose-built for Australian massage therapists.",
    siteName: "Massage Assistant",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Receptionist for Massage Therapists — Massage Assistant",
    description:
      "Virtual receptionist built for Australian massage therapists. 24/7 bookings, reminders, and reschedules.",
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
    <html lang="en-AU" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
