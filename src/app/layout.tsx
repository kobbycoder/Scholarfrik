import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Scholarfrik - The best way to find, connect and share research",
  description: "Scholarfrik is the best way to find and share research",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="flex flex-col min-h-screen">
          {/* navbar and children */}
          <div className="flex flex-col flex-1">
            <div>
              <Navbar />
            </div>
            <div>{children}</div>
          </div>
          {/* footer */}
          <div>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
