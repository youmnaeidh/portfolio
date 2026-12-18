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
  title: "Yomna Alhejaili | Data Analytics, Business Intelligence & Applied AI",
  alternates: { canonical: "https://youmnaeidh.github.io/portfolio/" },
  description: "Explore Yomna Alhejaili’s Power BI dashboards, SLA risk analysis and Arabic event discovery platform, with model results and source code.",
  openGraph: {
    title: "Yomna Alhejaili | Data Analytics, Business Intelligence & Applied AI",
    description: "Explore Yomna Alhejaili’s Power BI dashboards, SLA risk analysis and Arabic event discovery platform, with model results and source code.",
    type: "website",
    images: [{ url: "https://youmnaeidh.github.io/portfolio/og.png", width: 1736, height: 906, alt: "Yomna Alhejaili — Data Analytics, Business Intelligence & Applied AI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yomna Alhejaili | Data Analytics, Business Intelligence & Applied AI",
    description: "Explore Yomna Alhejaili’s Power BI dashboards, SLA risk analysis and Arabic event discovery platform, with model results and source code.",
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

