"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  CheckCircle,
  XCircle,
  Loader2,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

export default function VerifyEmailConfirmPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [status, setStatus] = useState<
    "loading" | "success" | "error" | "expired" | "invalid"
  >("loading");
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    const verifyEmail = async () => {
      const token = searchParams.get("token");
      const userId = searchParams.get("userId");

      if (!token || !userId) {
        setStatus("invalid");
        setMessage(
          "Invalid verification link. Please check your email and try again."
        );
        return;
      }

      try {
        const response = await fetch("/api/auth/verify-email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ token, userId }),
        });

        const data = await response.json();

        if (response.ok) {
          setStatus("success");
          setMessage(
            data.message ||
              "Email verified successfully! You can now log in to your account."
          );

          // Redirect to login after 3 seconds
          setTimeout(() => {
            router.push("/login?verified=true");
          }, 3000);
        } else {
          // Handle specific error codes
          if (data.code === "TOKEN_EXPIRED") {
            setStatus("expired");
            setMessage(
              "Your verification link has expired. Please request a new one."
            );
          } else if (
            data.code === "INVALID_TOKEN" ||
            data.code === "TOKEN_USED"
          ) {
            setStatus("invalid");
            setMessage(
              data.error ||
                "This verification link is invalid or has already been used."
            );
          } else {
            setStatus("error");
            setMessage(
              data.error || "Failed to verify email. Please try again."
            );
          }
        }
      } catch (error) {
        console.error("Verification error:", error);
        setStatus("error");
        setMessage(
          "An error occurred while verifying your email. Please try again."
        );
      }
    };

    verifyEmail();
  }, [searchParams, router]);

  const renderContent = () => {
    switch (status) {
      case "loading":
        return (
          <div className="text-center">
            <div className="w-16 h-16 bg-scholarfrik-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Loader2 className="h-8 w-8 text-scholarfrik-accent animate-spin" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Verifying Your Email
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Please wait while we verify your email address...
            </p>
          </div>
        );

      case "success":
        return (
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Email Verified!
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{message}</p>

            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6 mb-6">
              <p className="text-sm text-green-800 dark:text-green-200">
                Your account is now active. Redirecting you to the login page...
              </p>
            </div>

            <Button
              onClick={() => router.push("/login")}
              className="bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white cursor-pointer"
            >
              <span>Go to Login</span>
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        );

      case "expired":
        return (
          <div className="text-center">
            <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Link Expired
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{message}</p>

            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6 mb-6">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                Verification links expire after 24 hours for security reasons.
                You can request a new verification email.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                onClick={() => router.push("/verify-email/pending")}
                variant="outline"
                className="border-scholarfrik-accent text-scholarfrik-accent hover:bg-scholarfrik-accent hover:text-white"
              >
                Request New Link
              </Button>
              <Button
                onClick={() => router.push("/login")}
                className="bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white cursor-pointer"
              >
                Go to Login
              </Button>
            </div>
          </div>
        );

      case "invalid":
      case "error":
        return (
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <XCircle className="h-8 w-8 text-red-600 dark:text-red-400" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Verification Failed
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{message}</p>

            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 mb-6">
              <p className="text-sm text-red-800 dark:text-red-200">
                This verification link may be invalid, expired, or already used.
                Please request a new verification email or contact support if
                the problem persists.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                onClick={() => router.push("/verify-email/pending")}
                variant="outline"
                className="border-scholarfrik-accent text-scholarfrik-accent hover:bg-scholarfrik-accent hover:text-white"
              >
                Request New Link
              </Button>
              <Button
                onClick={() => router.push("/signup")}
                className="bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white cursor-pointer"
              >
                Sign Up Again
              </Button>
            </div>
          </div>
        );
    }
  };

  return (
    <div>
      {renderContent()}

      {/* Help Section */}
      <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="text-center">
          <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
            Need Help?
          </h4>
          <p className="text-xs text-gray-600 dark:text-gray-300 mb-3">
            If you&apos;re having trouble verifying your email, contact our
            support team
          </p>
          <Link
            href="/contact"
            className="text-scholarfrik-accent hover:underline text-sm font-medium"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
