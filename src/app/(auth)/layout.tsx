"use client";

import Image from "next/image";
import Container from "@/components/shared/Container";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-scholarfrik-primary via-scholarfrik-primary-dark to-scholarfrik-secondary">
      <Container>
        <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-md w-full space-y-8">
            {/* Logo Section */}
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <Image
                  src="/images/logo-africa-left-brown.png"
                  alt="Scholarfrik Logo"
                  width={150}
                  height={40}
                  className="object-contain"
                />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Welcome to Scholarfrik
              </h2>
              <p className="text-gray-300 text-sm">
                Connect with African students worldwide
              </p>
            </div>

            {/* Auth Form Container */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
              {children}
            </div>

            {/* Footer */}
            <div className="text-center">
              <p className="text-gray-300 text-sm">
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
