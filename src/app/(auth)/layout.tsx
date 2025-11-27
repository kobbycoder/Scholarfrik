"use client";

import Image from "next/image";
import Container from "@/components/shared/Container";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <Container>
        <div className="min-h-screen flex items-center justify-center py-12 sm:px-6 lg:px-8">
          <div className="max-w-2xl w-full space-y-8">
            {/* Logo Section */}
            <div className="text-center">
              <div className="flex justify-center mb-4 sm:mb-6">
                <Image
                  src="/images/logo-africa-left-brown.png"
                  alt="Scholarfrik Logo"
                  width={120}
                  height={32}
                  className="object-contain sm:w-[150px] sm:h-[40px]"
                />
              </div>
            </div>

            {/* Auth Form Container */}
            <div className="bg-white dark:bg-black rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 md:p-8">
              {children}
            </div>

            {/* Footer */}
            <div className="text-center px-4">
              <p className="text-xs sm:text-sm">
                By continuing, you agree to our{" "}
                <a
                  href="/terms"
                  className="text-scholarfrik-accent hover:underline"
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  href="/privacy"
                  className="text-scholarfrik-accent hover:underline"
                >
                  Privacy Policy
                </a>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
