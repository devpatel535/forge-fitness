import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FORGE Fitness — Train Harder. Book Smarter.",
  description:
    "FORGE is a boutique gym in Radstock with HIIT, strength, yoga, cycle and boxing classes. Book your spot in seconds.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ fontFamily: "Inter, system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
