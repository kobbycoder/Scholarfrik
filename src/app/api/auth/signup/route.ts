import { NextRequest } from "next/server";
import { sql } from "@/lib/db";
import {
  hashPassword,
  generateVerificationToken,
  AuthError,
  PasswordError,
} from "@/lib/auth";
import { sendVerificationEmail } from "@/lib/email";
import {
  apiError,
  apiSuccess,
  isValidEmail,
  isValidPassword,
} from "@/lib/api-helpers";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log("📥 Signup request received:", {
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      hasPassword: !!body.password,
      program: body.program,
      university: body.university,
      location: body.location,
      year: body.year,
    });

    const {
      firstName,
      lastName,
      username,
      email,
      password,
      program,
      university,
      location,
      year,
    } = body;

    // Validate required fields
    if (!firstName || !lastName || !email || !password) {
      console.error("❌ Missing required fields:", {
        firstName: !!firstName,
        lastName: !!lastName,
        email: !!email,
        password: !!password,
      });
      return apiError("Missing required fields", 400, "MISSING_FIELDS");
    }

    // Validate and set username (use generated if not provided)
    let finalUsername = username?.trim();
    if (!finalUsername) {
      // Generate username from first name
      const capitalizedFirstName =
        firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
      finalUsername = `${capitalizedFirstName}Schola`;
    }

    // Validate username format
    if (finalUsername.length < 3 || finalUsername.length > 30) {
      return apiError(
        "Username must be between 3 and 30 characters",
        400,
        "INVALID_USERNAME"
      );
    }
    if (!/^[a-zA-Z][a-zA-Z0-9_]*$/.test(finalUsername)) {
      return apiError(
        "Username must start with a letter and contain only letters, numbers, and underscores",
        400,
        "INVALID_USERNAME"
      );
    }

    // Check if username is already taken (case-insensitive)
    const existingUsername = await sql`
      SELECT id FROM users WHERE LOWER(username) = LOWER(${finalUsername}) LIMIT 1
    `;
    if (existingUsername.length > 0) {
      return apiError("Username is already taken", 400, "USERNAME_TAKEN");
    }

    // Validate email format
    if (!isValidEmail(email)) {
      console.error("❌ Invalid email format:", email);
      return apiError("Invalid email format", 400, "INVALID_EMAIL");
    }

    // Validate password strength
    const passwordValidation = isValidPassword(password);
    if (!passwordValidation.valid) {
      console.error("❌ Invalid password:", passwordValidation.message);
      return apiError(
        passwordValidation.message || "Invalid password",
        400,
        "INVALID_PASSWORD"
      );
    }

    // Check if user already exists
    const existingUser = await sql`
      SELECT id, email_verified FROM users WHERE email = ${email.toLowerCase().trim()}
    `;

    if (existingUser.length > 0) {
      // If user exists but hasn't verified email, allow resending verification
      if (!existingUser[0].email_verified) {
        return apiError(
          "An account with this email already exists but is not verified. Please check your email for the verification link or request a new one.",
          409,
          "EMAIL_NOT_VERIFIED"
        );
      }
      return apiError(
        "User with this email already exists",
        409,
        "EMAIL_EXISTS"
      );
    }

    // Hash password
    let passwordHash: string;
    try {
      passwordHash = await hashPassword(password);
    } catch (error) {
      if (error instanceof PasswordError) {
        console.error("Password hashing error:", error);
        return apiError("Failed to process password", 500, "PASSWORD_ERROR");
      }
      throw error;
    }

    // Generate email verification token
    let verificationToken: string;
    try {
      verificationToken = generateVerificationToken();
    } catch (error) {
      console.error("Token generation error:", error);
      return apiError(
        "Failed to generate verification token",
        500,
        "TOKEN_GENERATION_FAILED"
      );
    }

    // Parse location to get city and country
    let cityId = null;
    let countryId = null;

    if (location) {
      // Location format is "City Name, Country Name"
      const [cityName, countryName] = location
        .split(", ")
        .map((s: string) => s.trim());

      // Get country_id
      if (countryName) {
        const countryResult = await sql`
          SELECT id FROM countries WHERE name ILIKE ${countryName} LIMIT 1
        `;
        if (countryResult.length > 0) {
          countryId = countryResult[0].id;
        }
      }

      // Get city_id
      if (cityName && countryId) {
        const cityResult = await sql`
          SELECT id FROM cities WHERE name ILIKE ${cityName} AND country_id = ${countryId} LIMIT 1
        `;
        if (cityResult.length > 0) {
          cityId = cityResult[0].id;
        }
      }
    }

    // Create user
    const newUser = await sql`
      INSERT INTO users (
        email,
        password_hash,
        first_name,
        last_name,
        username,
        country_id,
        city_id,
        program_of_study,
        university,
        location,
        academic_year,
        email_verified,
        is_verified,
        profile_completed,
        created_at,
        updated_at
      )
      VALUES (
        ${email.toLowerCase().trim()},
        ${passwordHash},
        ${firstName.trim()},
        ${lastName.trim()},
        ${finalUsername},
        ${countryId},
        ${cityId},
        ${program || null},
        ${university || null},
        ${location || null},
        ${year || null},
        false,
        false,
        false,
        CURRENT_TIMESTAMP,
        CURRENT_TIMESTAMP
      )
      RETURNING id, email, first_name, last_name, username, email_verified, created_at
    `;

    if (newUser.length === 0) {
      return apiError("Failed to create user", 500, "CREATE_FAILED");
    }

    const userId = newUser[0].id;

    // Create academic info if provided
    if (program || university || year) {
      // Get program_id
      let programId = null;
      if (program) {
        const programResult = await sql`
          SELECT id FROM programs WHERE name ILIKE ${program} LIMIT 1
        `;
        if (programResult.length > 0) {
          programId = programResult[0].id;
        }
      }

      // Get university_id
      let universityId = null;
      if (university) {
        const universityResult = await sql`
          SELECT id FROM universities WHERE name ILIKE ${university} LIMIT 1
        `;
        if (universityResult.length > 0) {
          universityId = universityResult[0].id;
        }
      }

      // Get academic_year_id
      let academicYearId = null;
      if (year) {
        const yearResult = await sql`
          SELECT id FROM academic_years WHERE name = ${year} LIMIT 1
        `;
        if (yearResult.length > 0) {
          academicYearId = yearResult[0].id;
        }
      }

      await sql`
        INSERT INTO academic_info (
          user_id,
          program_id,
          university_id,
          academic_year_id,
          created_at,
          updated_at
        )
        VALUES (
          ${userId},
          ${programId},
          ${universityId},
          ${academicYearId},
          CURRENT_TIMESTAMP,
          CURRENT_TIMESTAMP
        )
      `;
    }

    // Store verification token in database (expires in 24 hours)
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
        ${userId},
        ${verificationToken},
        ${expiresAt.toISOString()},
        CURRENT_TIMESTAMP
      )
    `;

    // Send verification email
    const emailResult = await sendVerificationEmail({
      firstName: newUser[0].first_name,
      email: newUser[0].email,
      verificationToken,
      userId: userId,
    });

    console.log("📧 Email result:", emailResult);

    if (!emailResult.success) {
      console.error("❌ Failed to send verification email:", emailResult.error);
      // Don't fail the signup if email fails, but log it
      // User can request a new verification email later
    } else {
      console.log(
        "✅ Verification email sent successfully to:",
        newUser[0].email
      );
    }

    console.log("✅ Signup successful for user:", newUser[0].id);

    return apiSuccess(
      {
        message:
          "Account created successfully! Please check your email to verify your account.",
        user: {
          id: newUser[0].id,
          email: newUser[0].email,
          firstName: newUser[0].first_name,
          lastName: newUser[0].last_name,
          emailVerified: newUser[0].email_verified,
        },
      },
      201
    );
  } catch (error) {
    // Handle known auth errors
    if (error instanceof AuthError) {
      return apiError(error.message, error.statusCode, error.code);
    }

    if (error instanceof PasswordError) {
      console.error("Password error:", error);
      return apiError("Failed to process password", 500, "PASSWORD_ERROR");
    }

    // Handle unknown errors
    console.error("Signup error:", error);
    return apiError("Internal server error", 500, "INTERNAL_ERROR");
  }
}
