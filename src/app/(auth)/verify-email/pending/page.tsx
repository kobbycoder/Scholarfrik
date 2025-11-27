"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Mail, RefreshCw, AlertCircle, CheckCircle } from "lucide-react";

export default function VerifyEmailPendingPage() {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState<string>("");
  const [isResending, setIsResending] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const emailParam = searchParams.get("email");
    if (emailParam) {
      setEmail(emailParam);
    }
  }, [searchParams]);

  const handleResendEmail = async () => {
    if (!email) {
      setError("Email address is required. Please sign up again.");
      return;
    }

    setIsResending(true);
    setError("");
    setEmailSent(false);

    try {
      const response = await fetch("/api/auth/resend-verification", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.code === "RATE_LIMITED") {
          setError(
            "Please wait a few minutes before requesting another email."
          );
        } else if (data.code === "ALREADY_VERIFIED") {
          setError("Your email is already verified. You can log in now.");
        } else {
          setError(data.error || "Failed to resend email. Please try again.");
        }
        return;
      }

      setEmailSent(true);

      // Reset success message after 5 seconds
      setTimeout(() => {
        setEmailSent(false);
      }, 5000);
    } catch (err) {
      console.error("Resend email error:", err);
      setError("Failed to resend email. Please try again later.");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div>
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-scholarfrik-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Mail className="h-8 w-8 text-scholarfrik-accent" />
        </div>

        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Check Your Email
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          We&apos;ve sent a verification link to
        </p>
        {email && (
          <p className="text-scholarfrik-accent font-medium mt-1">{email}</p>
        )}
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-6">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <Mail className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800 dark:text-blue-200">
              Verification Email Sent
            </h3>
            <div className="mt-2 text-sm text-blue-700 dark:text-blue-300">
              <p>
                Please check your email inbox and click the verification link to
                activate your account. The link will expire in 24 hours.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="text-center">
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
            Didn&apos;t receive the email? Check your spam folder or
          </p>

          <Button
            onClick={handleResendEmail}
            disabled={isResending || !email}
            variant="outline"
            className="w-full border border-scholarfrik-accent text-scholarfrik-accent hover:bg-scholarfrik-accent hover:text-white transition-all duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isResending ? (
              <div className="flex items-center justify-center gap-2">
                <RefreshCw className="h-4 w-4 animate-spin" />
                Resending...
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <RefreshCw className="h-4 w-4" />
                Resend Verification Email
              </div>
            )}
          </Button>

          {emailSent && (
            <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                <p className="text-sm text-green-800 dark:text-green-200">
                  Verification email sent successfully!
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-800 dark:text-red-200">
                  {error}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Wrong email address?{" "}
            <Link
              href="/signup"
              className="text-scholarfrik-accent hover:underline font-medium"
            >
              Sign up again
            </Link>
          </p>
        </div>
      </div>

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
