import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomUUID } from "node:crypto";

// Custom error classes for better error handling
export class AuthError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number = 401
  ) {
    super(message);
    this.name = "AuthError";
  }
}

export class TokenExpiredError extends AuthError {
  constructor(message: string = "Token has expired") {
    super(message, "TOKEN_EXPIRED", 401);
    this.name = "TokenExpiredError";
  }
}

export class InvalidTokenError extends AuthError {
  constructor(message: string = "Invalid token") {
    super(message, "INVALID_TOKEN", 401);
    this.name = "InvalidTokenError";
  }
}

export class PasswordError extends AuthError {
  constructor(message: string = "Password operation failed") {
    super(message, "PASSWORD_ERROR", 500);
    this.name = "PasswordError";
  }
}

// Validate JWT_SECRET is set
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET || JWT_SECRET === "your-secret-key-change-in-production") {
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "JWT_SECRET must be set in production environment. Please set a secure random string."
    );
  }
  console.warn(
    "⚠️  WARNING: Using default JWT_SECRET. This is insecure for production!"
  );
}

const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";
const DEFAULT_JWT_SECRET = "your-secret-key-change-in-production";

export interface JWTPayload {
  userId: string;
  email: string;
}

/**
 * Hash a password using bcrypt
 * @throws {PasswordError} If hashing fails
 */
export async function hashPassword(password: string): Promise<string> {
  if (!password || password.length === 0) {
    throw new PasswordError("Password cannot be empty");
  }

  try {
    const saltRounds = 12;
    const hash = await bcrypt.hash(password, saltRounds);

    if (!hash) {
      throw new PasswordError("Failed to generate password hash");
    }

    return hash;
  } catch (error) {
    if (error instanceof PasswordError) {
      throw error;
    }
    throw new PasswordError(
      `Password hashing failed: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
}

/**
 * Verify a password against a hash
 * @throws {PasswordError} If verification fails unexpectedly
 */
export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  if (!password || password.length === 0) {
    return false;
  }

  if (!hash || hash.length === 0) {
    throw new PasswordError("Hash cannot be empty");
  }

  try {
    return await bcrypt.compare(password, hash);
  } catch (error) {
    throw new PasswordError(
      `Password verification failed: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
}

/**
 * Generate a JWT token for a user
 * @throws {AuthError} If token generation fails
 */
export function generateToken(payload: JWTPayload): string {
  if (!payload.userId || !payload.email) {
    throw new AuthError(
      "Invalid payload: userId and email are required",
      "INVALID_PAYLOAD",
      400
    );
  }

  const secret: string = JWT_SECRET || DEFAULT_JWT_SECRET;

  if (!secret || secret.length === 0) {
    throw new AuthError(
      "JWT secret is not configured",
      "JWT_SECRET_MISSING",
      500
    );
  }

  try {
    const token = jwt.sign(payload, secret, {
      expiresIn: JWT_EXPIRES_IN,
    } as jwt.SignOptions);

    if (!token || typeof token !== "string") {
      throw new AuthError(
        "Failed to generate token",
        "TOKEN_GENERATION_FAILED",
        500
      );
    }

    return token;
  } catch (error) {
    if (error instanceof AuthError) {
      throw error;
    }
    throw new AuthError(
      `Token generation failed: ${error instanceof Error ? error.message : "Unknown error"}`,
      "TOKEN_GENERATION_FAILED",
      500
    );
  }
}

/**
 * Verify and decode a JWT token
 * @throws {TokenExpiredError} If token has expired
 * @throws {InvalidTokenError} If token is invalid or malformed
 * @throws {AuthError} For other authentication errors
 */
export function verifyToken(token: string): JWTPayload {
  if (!token || token.length === 0) {
    throw new InvalidTokenError("Token is required");
  }

  const secret = JWT_SECRET || DEFAULT_JWT_SECRET;

  try {
    const decoded = jwt.verify(token, secret);

    if (!decoded || typeof decoded !== "object") {
      throw new InvalidTokenError("Token payload is invalid");
    }

    // Type guard to ensure decoded is an object with the expected structure
    if (
      typeof decoded !== "object" ||
      decoded === null ||
      !("userId" in decoded) ||
      !("email" in decoded)
    ) {
      throw new InvalidTokenError("Token payload missing required fields");
    }

    const payload = decoded as JWTPayload;

    return {
      userId: payload.userId,
      email: payload.email,
    };
  } catch (error) {
    // Handle specific JWT errors
    if (error instanceof AuthError) {
      throw error;
    }

    if (error instanceof jwt.TokenExpiredError) {
      throw new TokenExpiredError(
        `Token expired at ${error.expiredAt.toISOString()}`
      );
    }

    if (error instanceof jwt.JsonWebTokenError) {
      throw new InvalidTokenError(`Invalid token: ${error.message}`);
    }

    if (error instanceof jwt.NotBeforeError) {
      throw new InvalidTokenError(
        `Token not active until ${error.date.toISOString()}`
      );
    }

    // Generic error fallback
    throw new InvalidTokenError(
      `Token verification failed: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
}

/**
 * Generate a random verification token for email verification
 * @throws {Error} If UUID generation fails
 */
export function generateVerificationToken(): string {
  try {
    return randomUUID();
  } catch (error) {
    throw new Error(
      `Failed to generate verification token: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
}
