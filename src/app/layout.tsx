import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Full Stack Developer | Om Sharma",
  description: "Interactive recruiter-focused portfolio with modern UI and responsive UX.",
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
