import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const siteUrl = "https://kymglobalinsights.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "KYM Global Insights | Market Intelligence Agent",
    template: "%s | KYM Global Insights",
  },
  description:
    "KYM Global Insights delivers custom market research, primary research interviews, AI research agentic solutions, and competitive intelligence for healthcare and healthtech leaders — powered by AI with human-in-the-loop rigor.",
  keywords: [
    "market intelligence",
    "healthcare market research",
    "primary research interviews",
    "AI research agent",
    "competitive intelligence",
    "healthtech research",
  ],
  openGraph: {
    title: "KYM Global Insights | Market Intelligence Agent",
    description:
      "Custom market research and AI-powered research solutions for healthcare and healthtech leaders.",
    url: siteUrl,
    siteName: "KYM Global Insights",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KYM Global Insights | Market Intelligence Agent",
    description:
      "Custom market research and AI-powered research solutions for healthcare and healthtech leaders.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
