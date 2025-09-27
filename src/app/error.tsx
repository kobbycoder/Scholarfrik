"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Container from "@/components/shared/Container";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-scholarfrik-gray-50 to-scholarfrik-gray-100 flex items-center justify-center">
      <Container>
        <div className="text-center">
          {/* Error SVG Image - You can replace this with your custom SVG */}
          <div className="mb-8 flex justify-center">
            <Image
              src="/images/svg/error.svg" // Replace with your error SVG path
              alt="Something went wrong"
              width={400}
              height={300}
              className="max-w-full h-auto"
              priority
            />
          </div>

          {/* Error Text */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-scholarfrik-gray-700 mb-4">
              Something Went Wrong
            </h2>
            <p className="text-lg text-scholarfrik-gray-600 max-w-md mx-auto">
              We encountered an unexpected error while processing your request.
              Our team has been notified and we&apos;re working to fix this
              issue.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={reset}
              className="bg-scholarfrik-secondary cursor-pointer hover:bg-scholarfrik-secondary-dark text-white px-8 py-3 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
              size="lg"
            >
              Try Again
            </Button>
            <Link href="/">
              <Button
                variant="outline"
                className="border-scholarfrik-primary cursor-pointer text-scholarfrik-primary hover:bg-scholarfrik-primary hover:text-white px-8 py-3 rounded-lg font-medium transition-all duration-200"
                size="lg"
              >
                Go Back Home
              </Button>
            </Link>
          </div>

          {/* Error Details (for development) */}
          {process.env.NODE_ENV === "development" && (
            <div className="mt-8 p-4 bg-red-50 border border-red-200 rounded-lg max-w-2xl mx-auto">
              <h3 className="text-lg font-semibold text-red-800 mb-2">
                Development Error Details:
              </h3>
              <pre className="text-sm text-red-700 text-left overflow-auto">
                {error.message}
                {error.digest && `\nDigest: ${error.digest}`}
              </pre>
            </div>
          )}

          {/* Additional Help */}
          <div className="mt-12 p-6 bg-white/50 backdrop-blur-sm rounded-lg border border-scholarfrik-gray-200 max-w-md mx-auto">
            <h3 className="text-lg font-semibold text-scholarfrik-primary mb-2">
              Still Having Issues?
            </h3>
            <p className="text-scholarfrik-gray-600 text-sm">
              If this problem persists, please{" "}
              <Link
                href="/contact"
                className="text-scholarfrik-secondary hover:underline"
              >
                contact our support team
              </Link>{" "}
              with details about what you were trying to do.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
