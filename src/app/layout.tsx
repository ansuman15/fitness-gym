import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DK 2 MORE FITNESS | Khandagiri Gym Bhubaneswar",
  description:
    "DK 2 MORE FITNESS in Khandagiribari, Khandagiri, Bhubaneswar. Call the desk, get directions, request a callback, and explore training options.",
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
