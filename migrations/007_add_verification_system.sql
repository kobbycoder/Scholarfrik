-- =====================================================
-- Migration 007: Add Verification System Functions & Triggers
-- Description: Adds verification tracking tables, functions, and triggers
-- Note: Verification fields are already in users table (migration 002)
-- =====================================================

-- =====================================================
-- User Verifications Table (Track all verification attempts)
-- =====================================================
CREATE TABLE IF NOT EXISTS user_verifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    verification_type VARCHAR(50) NOT NULL 
        CHECK (verification_type IN ('email', 'profile', 'institution', 'peer', 'manual')),
    verified_by UUID REFERENCES users(id) ON DELETE SET NULL, -- For peer verification
    verified_by_admin UUID REFERENCES admin_users(id) ON DELETE SET NULL, -- For manual admin verification
    status VARCHAR(20) DEFAULT 'pending' 
        CHECK (status IN ('pending', 'approved', 'rejected', 'expired')),
    verification_data JSONB, -- Store additional verification info (e.g., institution email domain)
    notes TEXT,
    expires_at TIMESTAMP WITH TIME ZONE, -- For time-limited verifications
    verified_at TIMESTAMP WITH TIME ZONE,
    rejected_at TIMESTAMP WITH TIME ZONE,
    rejection_reason TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_user_verifications_user_id ON user_verifications(user_id);
CREATE INDEX idx_user_verifications_type ON user_verifications(verification_type);
CREATE INDEX idx_user_verifications_status ON user_verifications(status);
CREATE INDEX idx_user_verifications_verified_by ON user_verifications(verified_by);

-- =====================================================
-- Profile Completion Tracking Table
-- =====================================================
CREATE TABLE IF NOT EXISTS profile_completion_snapshots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    completion_percentage INTEGER NOT NULL CHECK (completion_percentage >= 0 AND completion_percentage <= 100),
    completed_sections JSONB, -- Track which sections are completed
    missing_sections JSONB, -- Track which sections are missing
    snapshot_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_profile_completion_user_id ON profile_completion_snapshots(user_id);
CREATE INDEX idx_profile_completion_date ON profile_completion_snapshots(snapshot_date);

-- =====================================================
-- Profile Completion Calculation Function
-- =====================================================
CREATE OR REPLACE FUNCTION calculate_profile_completion(user_uuid UUID)
RETURNS INTEGER AS $$
DECLARE
    completion_score INTEGER := 0;
    has_email BOOLEAN;
    has_name BOOLEAN;
    has_location BOOLEAN;
    has_academic_info BOOLEAN;
    has_university BOOLEAN;
    has_program BOOLEAN;
    has_academic_year BOOLEAN;
    has_profile_picture BOOLEAN;
    achievements_count INTEGER;
    courses_count INTEGER;
    networking_goals_count INTEGER;
    research_interests_count INTEGER;
BEGIN
    -- Check basic info (20 points)
    SELECT 
        email IS NOT NULL AND email != '',
        first_name IS NOT NULL AND first_name != '' AND last_name IS NOT NULL AND last_name != '',
        city_id IS NOT NULL OR country_id IS NOT NULL
    INTO has_email, has_name, has_location
    FROM users WHERE id = user_uuid;
    
    IF has_email THEN completion_score := completion_score + 5; END IF;
    IF has_name THEN completion_score := completion_score + 10; END IF;
    IF has_location THEN completion_score := completion_score + 5; END IF;
    
    -- Check academic info (40 points)
    SELECT 
        ai.id IS NOT NULL,
        ai.university_id IS NOT NULL,
        ai.program_id IS NOT NULL,
        ai.academic_year_id IS NOT NULL
    INTO has_academic_info, has_university, has_program, has_academic_year
    FROM users u
    LEFT JOIN academic_info ai ON ai.user_id = u.id
    WHERE u.id = user_uuid;
    
    IF has_academic_info THEN completion_score := completion_score + 10; END IF;
    IF has_university THEN completion_score := completion_score + 15; END IF;
    IF has_program THEN completion_score := completion_score + 10; END IF;
    IF has_academic_year THEN completion_score := completion_score + 5; END IF;
    
    -- Check profile picture (10 points)
    SELECT profile_picture_url IS NOT NULL AND profile_picture_url != ''
    INTO has_profile_picture
    FROM users WHERE id = user_uuid;
    
    IF has_profile_picture THEN completion_score := completion_score + 10; END IF;
    
    -- Check achievements (10 points)
    SELECT COUNT(*) INTO achievements_count
    FROM achievements
    WHERE user_id = user_uuid;
    
    IF achievements_count > 0 THEN completion_score := completion_score + 10; END IF;
    
    -- Check courses (10 points)
    SELECT COUNT(*) INTO courses_count
    FROM courses
    WHERE user_id = user_uuid;
    
    IF courses_count > 0 THEN completion_score := completion_score + 10; END IF;
    
    -- Check networking goals (10 points)
    SELECT COUNT(*) INTO networking_goals_count
    FROM networking_goals
    WHERE user_id = user_uuid AND is_active = TRUE;
    
    IF networking_goals_count > 0 THEN completion_score := completion_score + 10; END IF;
    
    -- Cap at 100
    IF completion_score > 100 THEN completion_score := 100; END IF;
    
    RETURN completion_score;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- Function to Auto-Update Verification Level
-- =====================================================
CREATE OR REPLACE FUNCTION update_user_verification_status()
RETURNS TRIGGER AS $$
DECLARE
    completion_pct INTEGER;
    has_academic_info BOOLEAN;
    email_domain TEXT;
BEGIN
    -- Calculate completion percentage
    completion_pct := calculate_profile_completion(NEW.id);
    
    -- Update completion percentage
    NEW.profile_completion_percentage := completion_pct;
    NEW.last_profile_update := CURRENT_TIMESTAMP;
    
    -- Auto-verify as student if profile is complete enough
    IF completion_pct >= 80 THEN
        -- Check if has academic info
        SELECT EXISTS(
            SELECT 1 FROM academic_info 
            WHERE user_id = NEW.id 
            AND university_id IS NOT NULL 
            AND program_id IS NOT NULL
        ) INTO has_academic_info;
        
        IF has_academic_info AND NEW.verification_level = 'basic' THEN
            NEW.verification_level := 'student_verified';
            NEW.is_verified_student := TRUE;
            NEW.verified_at := CURRENT_TIMESTAMP;
            NEW.verification_method := 'profile';
            
            -- Update profile_completed_at if not set
            IF NEW.profile_completed_at IS NULL THEN
                NEW.profile_completed_at := CURRENT_TIMESTAMP;
            END IF;
        END IF;
    END IF;
    
    -- Update trust score based on completion
    NEW.trust_score := completion_pct;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- Trigger to Auto-Update Verification on Profile Changes
-- =====================================================
DROP TRIGGER IF EXISTS trigger_update_user_verification ON users;
CREATE TRIGGER trigger_update_user_verification
    BEFORE UPDATE ON users
    FOR EACH ROW
    WHEN (
        OLD.first_name IS DISTINCT FROM NEW.first_name OR
        OLD.last_name IS DISTINCT FROM NEW.last_name OR
        OLD.city_id IS DISTINCT FROM NEW.city_id OR
        OLD.country_id IS DISTINCT FROM NEW.country_id OR
        OLD.profile_picture_url IS DISTINCT FROM NEW.profile_picture_url
    )
    EXECUTE FUNCTION update_user_verification_status();

-- =====================================================
-- Trigger for Academic Info Changes
-- =====================================================
CREATE OR REPLACE FUNCTION trigger_academic_info_update()
RETURNS TRIGGER AS $$
BEGIN
    -- Recalculate verification when academic info changes
    UPDATE users 
    SET profile_completion_percentage = calculate_profile_completion(NEW.user_id),
        last_profile_update = CURRENT_TIMESTAMP
    WHERE id = NEW.user_id;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_update_on_academic_info_change ON academic_info;
CREATE TRIGGER trigger_update_on_academic_info_change
    AFTER INSERT OR UPDATE ON academic_info
    FOR EACH ROW
    EXECUTE FUNCTION trigger_academic_info_update();

-- =====================================================
-- Trigger for Achievements, Courses, Networking Goals Changes
-- =====================================================
CREATE OR REPLACE FUNCTION trigger_profile_component_update()
RETURNS TRIGGER AS $$
DECLARE
    user_uuid UUID;
BEGIN
    -- Get user_id from the table that triggered this
    IF TG_TABLE_NAME = 'achievements' THEN
        user_uuid := NEW.user_id;
    ELSIF TG_TABLE_NAME = 'courses' THEN
        user_uuid := NEW.user_id;
    ELSIF TG_TABLE_NAME = 'networking_goals' THEN
        user_uuid := NEW.user_id;
    ELSIF TG_TABLE_NAME = 'research_interests' THEN
        user_uuid := NEW.user_id;
    END IF;
    
    -- Update user's completion percentage
    UPDATE users 
    SET profile_completion_percentage = calculate_profile_completion(user_uuid),
        last_profile_update = CURRENT_TIMESTAMP
    WHERE id = user_uuid;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply triggers to relevant tables
DROP TRIGGER IF EXISTS trigger_achievements_update ON achievements;
CREATE TRIGGER trigger_achievements_update
    AFTER INSERT OR UPDATE OR DELETE ON achievements
    FOR EACH ROW
    EXECUTE FUNCTION trigger_profile_component_update();

DROP TRIGGER IF EXISTS trigger_courses_update ON courses;
CREATE TRIGGER trigger_courses_update
    AFTER INSERT OR UPDATE OR DELETE ON courses
    FOR EACH ROW
    EXECUTE FUNCTION trigger_profile_component_update();

DROP TRIGGER IF EXISTS trigger_networking_goals_update ON networking_goals;
CREATE TRIGGER trigger_networking_goals_update
    AFTER INSERT OR UPDATE OR DELETE ON networking_goals
    FOR EACH ROW
    EXECUTE FUNCTION trigger_profile_component_update();

-- =====================================================
-- Apply Triggers for updated_at
-- =====================================================
CREATE TRIGGER update_user_verifications_updated_at BEFORE UPDATE ON user_verifications
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- Comments for Documentation
-- =====================================================
COMMENT ON COLUMN users.verification_level IS 'Verification tier: basic, student_verified, institution_verified';
COMMENT ON COLUMN users.profile_completion_percentage IS 'Percentage of profile completion (0-100)';
COMMENT ON COLUMN users.trust_score IS 'Trust score based on profile completeness and verification (0-100)';
COMMENT ON COLUMN users.is_verified_student IS 'True if user has completed student verification';
COMMENT ON FUNCTION calculate_profile_completion IS 'Calculates profile completion percentage based on filled sections';

