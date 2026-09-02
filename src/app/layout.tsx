import type { Metadata, Viewport } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { DOCTOR_NAME } from "@/data/doctor";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${DOCTOR_NAME} — Dentist & Content Creator, Cairo`,
  description:
    "A modern dental experience built around comfort, confidence, thoughtful care, and a more personal relationship with your smile. Clinic opening soon in Cairo, Egypt.",
  openGraph: {
    title: `${DOCTOR_NAME} — Dentist & Content Creator, Cairo`,
    description:
      "Modern dentistry with a personal touch. Clinic opening soon in Cairo, Egypt.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f3ee",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full overflow-x-hidden bg-bg font-sans text-ink">
        {children}
      </body>
    </html>
  );
}
