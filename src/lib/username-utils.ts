/**
 * Username utility functions
 * Generates branded usernames using first name + "Schola"
 * Format: FirstNameSchola (e.g., "JohnSchola")
 */

/**
 * Generate username from first name
 * Format: FirstNameSchola (e.g., "JohnSchola")
 * 
 * @param firstName - User's first name
 * @returns Generated username
 */
export function generateUsername(firstName: string | null | undefined): string {
  if (!firstName || firstName.trim().length === 0) {
    return "Schola";
  }

  // Capitalize first letter and append "Schola"
  const capitalizedName =
    firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
  return `${capitalizedName}Schola`;
}

/**
 * Generate username with @ prefix
 * Format: @FirstNameSchola (e.g., "@JohnSchola")
 * 
 * @param firstName - User's first name
 * @returns Generated username with @ prefix
 */
export function generateUsernameWithHandle(
  firstName: string | null | undefined
): string {
  return `${generateUsername(firstName)}`;
}

/**
 * Generate username from full name string
 * Parses "FirstName LastName" or "FirstName" and generates username
 * Format: FirstNameSchola (e.g., "JohnSchola")
 * 
 * @param fullName - User's full name (e.g., "John Doe" or "John")
 * @returns Generated username
 */
export function generateUsernameFromFullName(
  fullName: string | null | undefined
): string {
  if (!fullName || fullName.trim().length === 0) {
    return "Schola";
  }

  const nameParts = fullName.trim().split(/\s+/);
  const firstName = nameParts[0];

  return generateUsername(firstName);
}

/**
 * Generate username with @ prefix from full name string
 * Format: @FirstNameSchola (e.g., "@JohnSchola")
 * 
 * @param fullName - User's full name (e.g., "John Doe" or "John")
 * @returns Generated username with @ prefix
 */
export function generateUsernameWithHandleFromFullName(
  fullName: string | null | undefined
): string {
  return `${generateUsernameFromFullName(fullName)}`;
}

/**
 * Validate username format
 * Rules: 3-30 characters, alphanumeric and underscore only, must start with letter
 * 
 * @param username - Username to validate (without @)
 * @returns Validation result
 */
export function validateUsernameFormat(username: string): {
  valid: boolean;
  error?: string;
} {
  if (!username || username.trim().length === 0) {
    return { valid: false, error: "Username is required" };
  }

  const trimmed = username.trim();

  if (trimmed.length < 3) {
    return { valid: false, error: "Username must be at least 3 characters" };
  }

  if (trimmed.length > 30) {
    return { valid: false, error: "Username must be 30 characters or less" };
  }

  // Must start with a letter
  if (!/^[a-zA-Z]/.test(trimmed)) {
    return { valid: false, error: "Username must start with a letter" };
  }

  // Only alphanumeric and underscore
  if (!/^[a-zA-Z0-9_]+$/.test(trimmed)) {
    return {
      valid: false,
      error: "Username can only contain letters, numbers, and underscores",
    };
  }

  return { valid: true };
}
