import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Buna | Your Verse of the Day",
  description: "Buna Bracelets. Your daily reminder.",
  robots: { index: false, follow: false },
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
