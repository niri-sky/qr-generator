import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QR Generator",
  description: "Generate QR codes from URLs",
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
