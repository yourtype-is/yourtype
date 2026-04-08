import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "yourtype — discover your personality",
  description: "A minimal, beautiful personality test. 12 questions. Real insight.",
  openGraph: {
    title: "yourtype",
    description: "Discover your personality type in under 4 minutes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
