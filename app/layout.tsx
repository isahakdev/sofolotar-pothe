import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "From Seed to Flower — The Path to Success",
  description:
    "Before success, there will be some failures. The journey from seed to flower — true failure-to-success stories, lessons and daily habits.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
