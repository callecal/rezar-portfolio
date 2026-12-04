import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rezar Septian Juhana | IT Infrastructure & Network Engineering",
  description:
    "Professional portfolio of Rezar Septian Juhana — IT Technical Support, Network Infrastructure, MikroTik, Cisco, CCTV, Linux, Raspberry Pi, and system integration.",
  keywords: [
    "Rezar Septian Juhana",
    "IT Technical Support",
    "Network Engineer",
    "IT Infrastructure",
    "MikroTik",
    "Cisco",
    "CCTV",
    "Raspberry Pi",
    "Linux",
    "HNMS"
  ],
  openGraph: {
    title: "Rezar Septian Juhana | IT Infrastructure & Network Engineering",
    description:
      "Portfolio showcasing network infrastructure, IT support, CCTV integration, Linux systems, and the HNMS monitoring project.",
    url: "https://rezar-portfolio.vercel.app",
    siteName: "Rezar Septian Juhana — Portfolio",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Rezar Septian Juhana | IT Infrastructure & Network Engineering",
    description:
      "Network infrastructure, IT support, CCTV integration, Linux systems, and HNMS monitoring project."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
