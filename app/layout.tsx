import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Content Team HQ",
  description: "Your AI-powered content command center",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
