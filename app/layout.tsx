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
    { media: "(prefers-color-scheme: light)", color: "#f4f8ec" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1710" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
