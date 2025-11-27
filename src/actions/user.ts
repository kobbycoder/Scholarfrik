"use server";

import { BASE_URL } from "@/constants";

export interface UserData {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  profile_completed: boolean;
  is_verified: boolean;
}

/**
 * Find user by email
 */
export async function findUserByEmail(email: string): Promise<UserData | null> {
  try {
    const response = await fetch(`${BASE_URL}/api/user/find-by-email`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data.user || null;
  } catch (error) {
    console.error("Error finding user by email:", error);
    return null;
  }
}

/**
 * Verify user password
 */
export async function verifyUserPassword(
  email: string,
  password: string
): Promise<UserData | null> {
  try {
    const response = await fetch(`${BASE_URL}/api/user/verify-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data.user || null;
  } catch (error) {
    console.error("Error verifying password:", error);
    return null;
  }
}

/**
 * Create a new user (OAuth signup)
 */
export async function createOAuthUser(
  email: string,
  firstName: string,
  lastName: string,
  provider: string
): Promise<UserData | null> {
  try {
    const response = await fetch(`${BASE_URL}/api/user/oauth/create-user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, firstName, lastName, provider }),
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data.user || null;
  } catch (error) {
    console.error("Error creating OAuth user:", error);
    return null;
  }
}

/**
 * Check if OAuth account is linked
 */
export async function isOAuthAccountLinked(
  provider: string,
  providerAccountId: string
): Promise<boolean> {
  try {
    const response = await fetch(`${BASE_URL}/api/user/oauth/check-account`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ provider, providerAccountId }),
      cache: "no-store",
    });

    if (!response.ok) {
      return false;
    }

    const data = await response.json();
    return data.isLinked || false;
  } catch (error) {
    console.error("Error checking OAuth account:", error);
    return false;
  }
}

export interface LinkOAuthAccountParams {
  userId: string;
  provider: string;
  providerAccountId: string;
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: number;
  tokenType?: string;
  scope?: string;
  idToken?: string;
}

/**
 * Link OAuth account to user
 */
export async function linkOAuthAccount(
  params: LinkOAuthAccountParams
): Promise<boolean> {
  try {
    const response = await fetch(`${BASE_URL}/api/user/oauth/link-account`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(params),
      cache: "no-store",
    });

    if (!response.ok) {
      return false;
    }

    const data = await response.json();
    return data.success || false;
  } catch (error) {
    console.error("Error linking OAuth account:", error);
    return false;
  }
}

export interface HandleGoogleSignInParams {
  email: string;
  name: string;
  provider: string;
  providerAccountId: string;
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: number;
  tokenType?: string;
  scope?: string;
  idToken?: string;
}

/**
 * Handle Google OAuth sign-in (create user and link account if needed)
 */
export async function handleGoogleSignIn(
  params: HandleGoogleSignInParams
): Promise<{
  success: boolean;
  user?: UserData;
  error?: string;
}> {
  try {
    const { email, name, provider, providerAccountId } = params;

    // Check if user exists
    let user = await findUserByEmail(email);

    if (user) {
      // User exists, check if OAuth account is linked
      const isLinked = await isOAuthAccountLinked(provider, providerAccountId);

      if (!isLinked) {
        // Link OAuth account
        const linked = await linkOAuthAccount({
          userId: user.id,
          provider,
          providerAccountId,
          accessToken: params.accessToken,
          refreshToken: params.refreshToken,
          expiresAt: params.expiresAt,
          tokenType: params.tokenType,
          scope: params.scope,
          idToken: params.idToken,
        });

        if (!linked) {
          return {
            success: false,
            error: "Failed to link OAuth account",
          };
        }
      }

      return {
        success: true,
        user,
      };
    } else {
      // New user - create account
      const [firstName, ...lastNameParts] = name.split(" ");
      const lastName = lastNameParts.join(" ");

      user = await createOAuthUser(email, firstName, lastName || "", provider);

      if (!user) {
        return {
          success: false,
          error: "Failed to create user",
        };
      }

      // Link OAuth account
      const linked = await linkOAuthAccount({
        userId: user.id,
        provider,
        providerAccountId,
        accessToken: params.accessToken,
        refreshToken: params.refreshToken,
        expiresAt: params.expiresAt,
        tokenType: params.tokenType,
        scope: params.scope,
        idToken: params.idToken,
      });

      if (!linked) {
        return {
          success: false,
          error: "Failed to link OAuth account",
        };
      }

      return {
        success: true,
        user,
      };
    }
  } catch (error) {
    console.error("Error handling Google sign-in:", error);
    return {
      success: false,
      error: "An error occurred during sign-in",
    };
  }
}

/**
 * Update user profile with academic information
 */
export async function updateUserProfile(
  userId: string,
  program: string,
  university: string,
  location: string,
  year: string
): Promise<boolean> {
  try {
    const response = await fetch(`${BASE_URL}/api/user/update-profile`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId,
        program,
        university,
        location,
        year,
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      return false;
    }

    const data = await response.json();
    return data.success || false;
  } catch (error) {
    console.error("Error updating profile:", error);
    return false;
  }
}
