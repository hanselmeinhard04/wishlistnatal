import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Playball } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playball = Playball({
  variable: "--font-playball",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Christmas Wishlist🎄🎁",
  description: "PBC DPG",
  icons: "/bell.png",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playball.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
