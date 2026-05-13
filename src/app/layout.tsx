import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "IRCC Delay Tracker",
  description: "Privacy-first community tracking for IRCC PR cases stuck in verification."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link className="brand" href="/">
            IRCC Delay Tracker
          </Link>
          <nav aria-label="Primary navigation">
            <Link href="/">Insights</Link>
            <Link href="/cases">My cases</Link>
            <Link href="/admin">Admin</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
