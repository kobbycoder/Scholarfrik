import { NextRequest } from "next/server";
import { sql } from "@/lib/db";
import {
  verifyToken,
  TokenExpiredError,
  InvalidTokenError,
  AuthError,
} from "@/lib/auth";
import { apiError, apiSuccess } from "@/lib/api-helpers";

export async function GET(request: NextRequest) {
  try {
    // Get token from Authorization header
    const authHeader = request.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return apiError("Unauthorized - No token provided", 401, "UNAUTHORIZED");
    }

    const token = authHeader.substring(7);

    // Verify token
    let payload;
    try {
      payload = verifyToken(token);
    } catch (error) {
      if (error instanceof TokenExpiredError) {
        return apiError("Token has expired", 401, "TOKEN_EXPIRED");
      }
      if (error instanceof InvalidTokenError) {
        return apiError(error.message, 401, error.code);
      }
      if (error instanceof AuthError) {
        return apiError(error.message, error.statusCode, error.code);
      }
      return apiError("Invalid or expired token", 401, "INVALID_TOKEN");
    }

    // Get user from database
    const users = await sql`
      SELECT 
        id,
        email,
        first_name,
        last_name,
        profile_picture_url,
        email_verified,
        email_verified_at,
        current_status,
        profile_completion_percentage,
        verification_level,
        is_verified_student,
        trust_score,
        is_active,
        created_at,
        last_login_at
      FROM users
      WHERE id = ${payload.userId}
    `;

    if (users.length === 0) {
      return apiError("User not found", 404, "USER_NOT_FOUND");
    }

    const user = users[0];

    if (!user.is_active) {
      return apiError("Account is deactivated", 403, "ACCOUNT_DEACTIVATED");
    }

    // Get academic info if exists
    const academicInfo = await sql`
      SELECT 
        ai.program_id,
        ai.university_id,
        ai.academic_year_id,
        ai.specializations,
        p.name as program_name,
        u.name as university_name,
        ay.name as academic_year_name
      FROM academic_info ai
      LEFT JOIN programs p ON ai.program_id = p.id
      LEFT JOIN universities u ON ai.university_id = u.id
      LEFT JOIN academic_years ay ON ai.academic_year_id = ay.id
      WHERE ai.user_id = ${user.id}
    `;

    return apiSuccess({
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        profilePictureUrl: user.profile_picture_url,
        emailVerified: user.email_verified,
        emailVerifiedAt: user.email_verified_at,
        currentStatus: user.current_status,
        profileCompletionPercentage: user.profile_completion_percentage,
        verificationLevel: user.verification_level,
        isVerifiedStudent: user.is_verified_student,
        trustScore: user.trust_score,
        createdAt: user.created_at,
        lastLoginAt: user.last_login_at,
        academicInfo:
          academicInfo.length > 0
            ? {
                programId: academicInfo[0].program_id,
                programName: academicInfo[0].program_name,
                universityId: academicInfo[0].university_id,
                universityName: academicInfo[0].university_name,
                academicYearId: academicInfo[0].academic_year_id,
                academicYearName: academicInfo[0].academic_year_name,
                specializations: academicInfo[0].specializations,
              }
            : null,
      },
    });
  } catch (error) {
    // Handle known auth errors
    if (error instanceof AuthError) {
      return apiError(error.message, error.statusCode, error.code);
    }

    // Handle unknown errors
    console.error("Get user error:", error);
    return apiError("Internal server error", 500, "INTERNAL_ERROR");
  }
}
