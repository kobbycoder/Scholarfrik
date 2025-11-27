import { NextRequest } from "next/server";
import { sql } from "@/lib/db";
import { generateVerificationToken } from "@/lib/auth";
import { sendVerificationEmail } from "@/lib/email";
import { apiError, apiSuccess, isValidEmail } from "@/lib/api-helpers";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    // Validate email
    if (!email || !isValidEmail(email)) {
      return apiError("Valid email is required", 400, "INVALID_EMAIL");
    }

    // Find user by email
    const userRecords = await sql`
      SELECT id, email, first_name, email_verified
      FROM users
      WHERE email = ${email.toLowerCase().trim()}
      LIMIT 1
    `;

    if (userRecords.length === 0) {
      // Don't reveal if user exists or not for security
      return apiSuccess({
        message:
          "If an account with this email exists and is not verified, a verification email has been sent.",
      });
    }

    const user = userRecords[0];

    // Check if already verified
    if (user.email_verified) {
      return apiError(
        "Email is already verified. You can log in to your account.",
        400,
        "ALREADY_VERIFIED"
      );
    }

    // Check rate limiting - prevent spamming
    const recentTokens = await sql`
      SELECT created_at
      FROM email_verification_tokens
      WHERE user_id = ${user.id}
      ORDER BY created_at DESC
      LIMIT 1
    `;

    if (recentTokens.length > 0) {
      const lastTokenTime = new Date(recentTokens[0].created_at);
      const now = new Date();
      const diffMinutes = (now.getTime() - lastTokenTime.getTime()) / 1000 / 60;

      // Prevent sending more than 1 email per 2 minutes
      if (diffMinutes < 2) {
        return apiError(
          "Please wait a few minutes before requesting another verification email.",
          429,
          "RATE_LIMITED"
        );
      }
    }

    // Generate new verification token
    const verificationToken = generateVerificationToken();

    // Store new verification token (expires in 24 hours)
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 24);

    await sql`
      INSERT INTO email_verification_tokens (
        user_id,
        token,
        expires_at,
        created_at
      )
      VALUES (
        ${user.id},
        ${verificationToken},
        ${expiresAt.toISOString()},
        CURRENT_TIMESTAMP
      )
    `;

    // Send verification email
    const emailResult = await sendVerificationEmail({
      firstName: user.first_name,
      email: user.email,
      verificationToken,
      userId: user.id,
    });

    if (!emailResult.success) {
      console.error("Failed to send verification email:", emailResult.error);
      return apiError(
        "Failed to send verification email. Please try again later.",
        500,
        "EMAIL_SEND_FAILED"
      );
    }

    return apiSuccess({
      message: "Verification email sent successfully! Please check your inbox.",
    });
  } catch (error) {
    console.error("Resend verification error:", error);
    return apiError("Internal server error", 500, "INTERNAL_ERROR");
  }
}
