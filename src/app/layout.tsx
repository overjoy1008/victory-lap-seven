import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Victory Lap Seven",
  description: "A gritty live-session productivity dashboard built with Next.js.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
