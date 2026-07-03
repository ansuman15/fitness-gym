import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GymPro Bhubaneswar",
  description:
    "Coach-led strength, fat-loss, and conditioning gym in Bhubaneswar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
