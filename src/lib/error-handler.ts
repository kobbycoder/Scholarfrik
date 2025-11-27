import { AuthError, TokenExpiredError, InvalidTokenError, PasswordError } from "./auth";

export interface ApiErrorResponse {
  error: {
    message: string;
    code?: string;
  };
}

/**
 * Centralized error handler that maps API errors to user-friendly messages
 */
export class ErrorHandler {
  /**
   * Get user-friendly error message from error code
   */
  static getErrorMessage(code: string, defaultMessage?: string): string {
    const errorMessages: Record<string, string> = {
      // Authentication errors
      MISSING_FIELDS: "Please fill in all required fields",
      INVALID_EMAIL: "Please enter a valid email address",
      INVALID_PASSWORD: "Password must be at least 8 characters with uppercase, lowercase, and numbers",
      EMAIL_EXISTS: "An account with this email already exists",
      INVALID_CREDENTIALS: "Invalid email or password",
      ACCOUNT_DEACTIVATED: "Your account has been deactivated. Please contact support.",
      UNAUTHORIZED: "You need to be logged in to access this",
      INVALID_TOKEN: "Your session is invalid. Please log in again.",
      TOKEN_EXPIRED: "Your session has expired. Please log in again.",
      
      // Verification errors
      USER_NOT_FOUND: "User account not found",
      VERIFICATION_FAILED: "Email verification failed. Please try again.",
      TOKEN_USED: "This verification link has already been used",
      
      // Password errors
      PASSWORD_ERROR: "There was an issue processing your password. Please try again.",
      
      // General errors
      CREATE_FAILED: "Failed to create account. Please try again.",
      INTERNAL_ERROR: "Something went wrong. Please try again later.",
      MISSING_COUNTRY: "Please select your country",
    };

    return errorMessages[code] || defaultMessage || "An error occurred. Please try again.";
  }

  /**
   * Handle API error response and return user-friendly message
   */
  static handleApiError(error: unknown): { title: string; message: string } {
    // Handle AuthError instances
    if (error instanceof AuthError) {
      return {
        title: "Authentication Error",
        message: this.getErrorMessage(error.code, error.message),
      };
    }

    if (error instanceof TokenExpiredError) {
      return {
        title: "Session Expired",
        message: this.getErrorMessage("TOKEN_EXPIRED"),
      };
    }

    if (error instanceof InvalidTokenError) {
      return {
        title: "Invalid Session",
        message: this.getErrorMessage("INVALID_TOKEN"),
      };
    }

    if (error instanceof PasswordError) {
      return {
        title: "Password Error",
        message: this.getErrorMessage("PASSWORD_ERROR"),
      };
    }

    // Handle API error responses
    if (error && typeof error === "object" && "error" in error) {
      const apiError = error as ApiErrorResponse;
      const code = apiError.error?.code || "INTERNAL_ERROR";
      const message = apiError.error?.message || this.getErrorMessage(code);

      return {
        title: "Error",
        message: this.getErrorMessage(code, message),
      };
    }

    // Handle Error instances
    if (error instanceof Error) {
      return {
        title: "Error",
        message: error.message || this.getErrorMessage("INTERNAL_ERROR"),
      };
    }

    // Fallback
    return {
      title: "Error",
      message: this.getErrorMessage("INTERNAL_ERROR"),
    };
  }

  /**
   * Handle fetch API errors
   */
  static async handleFetchError(response: Response): Promise<{ title: string; message: string }> {
    try {
      const data = await response.json();
      return this.handleApiError(data);
    } catch {
      // If response is not JSON, use status code
      const statusMessages: Record<number, string> = {
        400: "Invalid request. Please check your input.",
        401: "You need to be logged in to access this.",
        403: "You don't have permission to perform this action.",
        404: "The requested resource was not found.",
        409: "A conflict occurred. This may already exist.",
        500: "Server error. Please try again later.",
      };

      return {
        title: "Error",
        message: statusMessages[response.status] || this.getErrorMessage("INTERNAL_ERROR"),
      };
    }
  }
}

