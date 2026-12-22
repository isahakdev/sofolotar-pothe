import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "বীজ থেকে ফুল — সফলতার পথে | From Seed to Flower",
  description:
    "সফলতা আসার আগে কিছু ব্যর্থতা থাকবেই। বীজ থেকে ফুল পর্যন্ত বৃদ্ধির যাত্রা — সত্যিকারের ব্যর্থতা-থেকে-সফলতার গল্প, শিক্ষা ও প্রতিদিনের অভ্যাস। Before success, there will be some failures.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}
