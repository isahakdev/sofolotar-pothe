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
    { media: "(prefers-color-scheme: light)", color: "#f7f6f0" },
    { media: "(prefers-color-scheme: dark)", color: "#090f0b" },
  ],
};

// Runs before first paint: saved theme wins, otherwise the device
// preference — so night mode never flashes light on load.
const themeInit = `try{var t=localStorage.getItem("sofolota-theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;var l=localStorage.getItem("sofolota-lang-v2");if(l==="bn"||l==="en"){document.documentElement.lang=l;}}catch(e){document.documentElement.dataset.theme="light";}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
