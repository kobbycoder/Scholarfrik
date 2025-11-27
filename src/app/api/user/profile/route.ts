import { auth } from "@/auth";
import { sql } from "@/lib/db";
import { apiError, apiSuccess } from "@/lib/api-helpers";

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return apiError("Unauthorized", 401);
    }

    const userId = session.user.id;

    // Fetch user profile with related data
    const result = await sql`
      SELECT 
        u.id,
        u.email,
        u.first_name,
        u.last_name,
        u.program_of_study,
        u.university,
        u.location,
        u.academic_year,
        u.profile_picture_url,
        u.current_status,
        u.profile_completed,
        u.is_verified,
        co.name as country_name,
        ci.name as city_name
      FROM users u
      LEFT JOIN countries co ON u.country_id = co.id
      LEFT JOIN cities ci ON u.city_id = ci.id
      WHERE u.id = ${userId}
      LIMIT 1
    `;

    if (result.length === 0) {
      return apiError("User not found", 404);
    }

    const userProfile = result[0];

    return apiSuccess({
      user: {
        id: userProfile.id,
        email: userProfile.email,
        firstName: userProfile.first_name || "",
        lastName: userProfile.last_name || "",
        fullName:
          `${userProfile.first_name || ""} ${userProfile.last_name || ""}`.trim(),
        program: userProfile.program_of_study || "",
        university: userProfile.university || "",
        location:
          userProfile.location ||
          `${userProfile.city_name || ""}, ${userProfile.country_name || ""}`
            .trim()
            .replace(/, $/, ""),
        year: userProfile.academic_year || "",
        profilePicture: userProfile.profile_picture_url,
        status: userProfile.current_status,
        profileCompleted: userProfile.profile_completed || false,
        isVerified: userProfile.is_verified || false,
      },
    });
  } catch (error) {
    console.error("Error fetching user profile:", error);
    return apiError("Failed to fetch user profile", 500);
  }
}
