import { NextRequest } from "next/server";
import { sql } from "@/lib/db";
import { apiError, apiSuccess } from "@/lib/api-helpers";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { token, userId } = body;

    // Validate required fields
    if (!token || !userId) {
      return apiError("Token and user ID are required", 400, "MISSING_FIELDS");
    }

    // Verify token from email_verification_tokens table
    const tokenRecords = await sql`
      SELECT 
        evt.id,
        evt.user_id,
        evt.expires_at,
        evt.verified_at,
        u.id as user_exists,
        u.email_verified
      FROM email_verification_tokens evt
      INNER JOIN users u ON evt.user_id = u.id
      WHERE evt.token = ${token} AND evt.user_id = ${userId}
      ORDER BY evt.created_at DESC
      LIMIT 1
    `;

    if (tokenRecords.length === 0) {
      return apiError("Invalid verification token", 400, "INVALID_TOKEN");
    }

    const tokenRecord = tokenRecords[0];

    // Check if token has already been used
    if (tokenRecord.verified_at) {
      return apiError(
        "This verification token has already been used",
        400,
        "TOKEN_USED"
      );
    }

    // Check if token has expired
    const expiresAt = new Date(tokenRecord.expires_at);
    if (expiresAt < new Date()) {
      return apiError("Verification token has expired", 400, "TOKEN_EXPIRED");
    }

    // Check if user is already verified
    if (tokenRecord.email_verified) {
      return apiSuccess({
        message: "Email already verified",
        verified: true,
      });
    }

    // Update email verification status in users table
    const updatedUser = await sql`
      UPDATE users
      SET 
        email_verified = true,
        is_verified = true,
        email_verified_at = CURRENT_TIMESTAMP,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ${userId}
      RETURNING id, email, email_verified, email_verified_at
    `;

    if (updatedUser.length === 0) {
      return apiError("Failed to verify email", 500, "VERIFICATION_FAILED");
    }

    // Mark token as verified
    await sql`
      UPDATE email_verification_tokens
      SET verified_at = CURRENT_TIMESTAMP
      WHERE token = ${token} AND user_id = ${userId}
    `;

    return apiSuccess({
      message:
        "Email verified successfully! You can now log in to your account.",
      user: {
        id: updatedUser[0].id,
        email: updatedUser[0].email,
        emailVerified: updatedUser[0].email_verified,
        emailVerifiedAt: updatedUser[0].email_verified_at,
      },
    });
  } catch (error) {
    console.error("Email verification error:", error);
    return apiError("Internal server error", 500, "INTERNAL_ERROR");
  }
}
