import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Script Coverage",
  description: "Professional script coverage and reader's report",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
