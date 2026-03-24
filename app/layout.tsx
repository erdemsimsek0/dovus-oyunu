import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Randevu360",
  description: "Türkiye için çok kiracılı randevu platformu"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
