import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaizen Fitness Studio",
  description:
    "Kaizen Fitness Studio in Kalinga Nagar, Ghatikia, Bhubaneswar. Book a trial, call the desk, get directions, and explore membership options.",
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
