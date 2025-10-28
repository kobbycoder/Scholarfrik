"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Mail, RefreshCw } from "lucide-react";

export default function VerifyEmailPage() {
  const [isResending, setIsResending] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleResendEmail = async () => {
    setIsResending(true);

    // TODO: Implement actual resend logic
    console.log("Resending verification email...");

    // Simulate API call
    setTimeout(() => {
      setIsResending(false);
      setEmailSent(true);
    }, 2000);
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
          We&apos;ve sent a verification link to your email address
        </p>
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
            disabled={isResending}
            variant="outline"
            className="w-full border border-scholarfrik-accent text-scholarfrik-accent hover:bg-scholarfrik-accent hover:text-white transition-all duration-300"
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
              <p className="text-sm text-green-800 dark:text-green-200">
                ✅ Verification email sent successfully!
              </p>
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
            If you&apos;re having trouble verifying your email, contact our support
            team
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
