import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "From Seed to Flower — The Path to Success",
  description:
    "Before success, there will be some failures. The journey from seed to flower — true failure-to-success stories, lessons and daily habits.",
  authors: [{ name: "Isahak Ali", url: "https://github.com/isahakdev" }],
  creator: "Isahak Ali",
  openGraph: {
    title: "From Seed to Flower — The Path to Success",
    description:
      "True failure-to-success stories, lessons, daily habits and realistic articles — by Isahak Ali.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f4" },
    { media: "(prefers-color-scheme: dark)", color: "#0c120e" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
