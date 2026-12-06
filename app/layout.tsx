import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammadsofron Yama — Resume",
  formatDetection: { telephone: false, email: false, address: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
