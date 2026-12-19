import type { Metadata } from "next";
import { Fraunces, Inter_Tight } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://youmnaeidh.github.io/portfolio/"),
  title: "Yomna Alhejaili | Applied AI & Data Engineering",
  alternates: { canonical: "https://youmnaeidh.github.io/portfolio/" },
  description: "Yomna Alhejaili’s portfolio in applied AI and data engineering, featuring full-stack applications, data-driven case studies, model evaluation and technical evidence.",
  openGraph: {
    title: "Yomna Alhejaili | Applied AI & Data Engineering",
    description: "Yomna Alhejaili’s portfolio in applied AI and data engineering, featuring full-stack applications, data-driven case studies, model evaluation and technical evidence.",
    type: "website",
    images: [{ url: "https://youmnaeidh.github.io/portfolio/og.png", width: 1736, height: 906, alt: "Yomna Alhejaili — Applied AI & Data Engineering" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yomna Alhejaili | Applied AI & Data Engineering",
    description: "Yomna Alhejaili’s portfolio in applied AI and data engineering, featuring full-stack applications, data-driven case studies, model evaluation and technical evidence.",
    images: ["https://youmnaeidh.github.io/portfolio/og.png"],
  },
  icons: {
    icon: [{ url: "/portfolio/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${interTight.variable} ${fraunces.variable}`}>
        {children}
      </body>
    </html>
  );
}

