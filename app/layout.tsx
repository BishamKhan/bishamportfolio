import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bisham Khan – Full-Stack & Mobile Developer",
  description: "Full-Stack Developer, Mobile Developer & Technical Project Manager. MS Data Science at Federico II, Naples.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
