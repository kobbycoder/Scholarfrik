-- =====================================================
-- Migration 008: Add OAuth Support for NextAuth
-- Description: Adds OAuth accounts table and profile completion tracking
-- =====================================================

-- =====================================================
-- Add New Columns to Users Table
-- =====================================================

-- Add profile_completed flag (boolean version of profile_completion_percentage)
ALTER TABLE users ADD COLUMN IF NOT EXISTS profile_completed BOOLEAN DEFAULT FALSE;

-- Add is_verified as alias/helper for email_verified
ALTER TABLE users ADD COLUMN IF NOT EXISTS is_verified BOOLEAN DEFAULT FALSE;

-- Add oauth_provider field to track how user signed up
ALTER TABLE users ADD COLUMN IF NOT EXISTS oauth_provider VARCHAR(50);

-- Add quick access fields for academic info (avoids join for auth checks)
ALTER TABLE users ADD COLUMN IF NOT EXISTS program_of_study VARCHAR(200);
ALTER TABLE users ADD COLUMN IF NOT EXISTS university VARCHAR(200);
ALTER TABLE users ADD COLUMN IF NOT EXISTS location VARCHAR(200);
ALTER TABLE users ADD COLUMN IF NOT EXISTS academic_year VARCHAR(50);

-- Make password nullable for OAuth users
ALTER TABLE users ALTER COLUMN password_hash DROP NOT NULL;

-- Make country_id nullable for OAuth users (they provide location during profile completion)
ALTER TABLE users ALTER COLUMN country_id DROP NOT NULL;

-- Note: country_id and city_id will be populated during profile completion
-- when the user selects their location

-- =====================================================
-- Create Index for New Columns
-- =====================================================
CREATE INDEX IF NOT EXISTS idx_users_profile_completed ON users(profile_completed);
CREATE INDEX IF NOT EXISTS idx_users_is_verified ON users(is_verified);
CREATE INDEX IF NOT EXISTS idx_users_oauth_provider ON users(oauth_provider);

-- =====================================================
-- Sync is_verified with email_verified for existing users
-- =====================================================
UPDATE users SET is_verified = email_verified WHERE is_verified IS NULL;
UPDATE users SET profile_completed = (profile_completion_percentage = 100) WHERE profile_completed IS NULL;

-- =====================================================
-- OAuth Accounts Table
-- =====================================================
CREATE TABLE IF NOT EXISTS oauth_accounts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    provider VARCHAR(50) NOT NULL, -- 'google', 'github', etc.
    provider_account_id VARCHAR(255) NOT NULL,
    access_token TEXT,
    refresh_token TEXT,
    expires_at BIGINT,
    token_type VARCHAR(50),
    scope TEXT,
    id_token TEXT,
    session_state TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(provider, provider_account_id)
);

CREATE INDEX IF NOT EXISTS idx_oauth_accounts_user_id ON oauth_accounts(user_id);
CREATE INDEX IF NOT EXISTS idx_oauth_accounts_provider ON oauth_accounts(provider);

-- =====================================================
-- Add Trigger for oauth_accounts
-- =====================================================
CREATE TRIGGER update_oauth_accounts_updated_at BEFORE UPDATE ON oauth_accounts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- Create Sync Trigger for is_verified and email_verified
-- =====================================================
CREATE OR REPLACE FUNCTION sync_verification_status()
RETURNS TRIGGER AS $$
BEGIN
    -- Keep is_verified and email_verified in sync
    IF NEW.is_verified IS DISTINCT FROM OLD.is_verified THEN
        NEW.email_verified = NEW.is_verified;
        IF NEW.is_verified = TRUE AND NEW.email_verified_at IS NULL THEN
            NEW.email_verified_at = CURRENT_TIMESTAMP;
        END IF;
    END IF;
    
    IF NEW.email_verified IS DISTINCT FROM OLD.email_verified THEN
        NEW.is_verified = NEW.email_verified;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER sync_users_verification BEFORE INSERT OR UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION sync_verification_status();

-- =====================================================
-- Create Sync Trigger for profile_completed and profile_completion_percentage
-- =====================================================
CREATE OR REPLACE FUNCTION sync_profile_completion()
RETURNS TRIGGER AS $$
BEGIN
    -- Keep profile_completed and profile_completion_percentage in sync
    IF NEW.profile_completed IS DISTINCT FROM OLD.profile_completed THEN
        IF NEW.profile_completed = TRUE THEN
            NEW.profile_completion_percentage = 100;
            IF NEW.profile_completed_at IS NULL THEN
                NEW.profile_completed_at = CURRENT_TIMESTAMP;
            END IF;
        ELSE
            NEW.profile_completion_percentage = 0;
        END IF;
    END IF;
    
    IF NEW.profile_completion_percentage IS DISTINCT FROM OLD.profile_completion_percentage THEN
        IF NEW.profile_completion_percentage = 100 THEN
            NEW.profile_completed = TRUE;
        ELSIF NEW.profile_completion_percentage < 100 THEN
            NEW.profile_completed = FALSE;
        END IF;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER sync_users_profile_completion BEFORE INSERT OR UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION sync_profile_completion();

-- =====================================================
-- Comments for Documentation
-- =====================================================
COMMENT ON COLUMN users.profile_completed IS 'Whether user has completed their academic profile (required for OAuth users)';
COMMENT ON COLUMN users.is_verified IS 'Simplified verification flag synced with email_verified';
COMMENT ON COLUMN users.oauth_provider IS 'OAuth provider used for signup (google, github, etc.)';
COMMENT ON COLUMN users.program_of_study IS 'Quick access to program name (denormalized for auth performance)';
COMMENT ON COLUMN users.university IS 'Quick access to university name (denormalized for auth performance)';
COMMENT ON COLUMN users.location IS 'Quick access to location (denormalized for auth performance)';
COMMENT ON COLUMN users.academic_year IS 'Quick access to academic year (denormalized for auth performance)';
