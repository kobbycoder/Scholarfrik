-- =====================================================
-- Migration 017: Add username column to users table
-- Description: Adds username field for custom usernames with validation
-- Dependencies: 002_create_core_tables.sql (users table)
-- =====================================================

-- Add username column to users table
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS username VARCHAR(30) UNIQUE;

-- Add index for username lookups
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);

-- Add constraint: username must be lowercase and valid format
-- Username rules: 3-30 characters, alphanumeric and underscore only, must start with letter
ALTER TABLE users
ADD CONSTRAINT IF NOT EXISTS username_format_check 
CHECK (
  username IS NULL OR (
    LENGTH(username) >= 3 AND 
    LENGTH(username) <= 30 AND
    username ~ '^[a-zA-Z][a-zA-Z0-9_]*$'
  )
);

-- Comments
COMMENT ON COLUMN users.username IS 'Unique username for the user (optional, falls back to FirstNameSchola format if not set)';

