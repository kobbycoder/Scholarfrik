import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Modal from "@/components/modal/Modal";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { SessionProvider } from "@/components/providers/SessionProvider";
import AddToHomePrompt from "@/components/shared/AddToHomePrompt";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Scholafrik - The best way to find, connect and share research",
  description: "Scholafrik is the best way to find and share research",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.className} antialiased`}>
        <SessionProvider>
          <LanguageProvider>
            <AuthProvider>
              <div className="flex flex-col min-h-screen">
                {/* navbar and children */}
                <div className="flex flex-col flex-1">
                  <div>
                    <Navbar />
                  </div>
                  {/* PWA / Add to Home prompt */}
                  <AddToHomePrompt />
                  <div>{children}</div>
                </div>
                {/* footer */}
                <div>
                  <Footer />
                </div>
              </div>
              {/* Global Modal */}
              <Modal />
            </AuthProvider>
          </LanguageProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
