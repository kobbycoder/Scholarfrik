-- =====================================================
-- Migration 002: Create Core Tables
-- Description: Creates users, admin_users, and academic_info tables
-- =====================================================

-- =====================================================
-- Users Table (Regular Users/Students)
-- Note: Email accepts both school (.edu, .ac, etc.) and personal emails
-- No domain restrictions - students can use any valid email address
-- =====================================================
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) NOT NULL UNIQUE, -- Accepts any valid email (school or personal)
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    profile_picture_url VARCHAR(500),
    email_type VARCHAR(20), -- Optional: 'school' or 'personal' (for analytics, not enforced)
    alternate_email VARCHAR(255), -- Optional: For students who want to provide both emails
    current_status VARCHAR(20) DEFAULT 'active' CHECK (current_status IN ('active', 'completed', 'on_hold')),
    city_id UUID REFERENCES cities(id) ON DELETE SET NULL,
    country_id UUID NOT NULL REFERENCES countries(id) ON DELETE RESTRICT,
    email_verified BOOLEAN DEFAULT FALSE,
    email_verified_at TIMESTAMP WITH TIME ZONE,
    
    -- Verification System Fields
    verification_level VARCHAR(20) DEFAULT 'basic' 
        CHECK (verification_level IN ('basic', 'student_verified', 'institution_verified')),
    profile_completion_percentage INTEGER DEFAULT 0 
        CHECK (profile_completion_percentage >= 0 AND profile_completion_percentage <= 100),
    student_id_number VARCHAR(50), -- Optional student ID for verification
    is_verified_student BOOLEAN DEFAULT FALSE,
    verified_at TIMESTAMP WITH TIME ZONE,
    verification_method VARCHAR(50), -- 'email', 'profile', 'institution', 'manual', etc.
    trust_score INTEGER DEFAULT 0 
        CHECK (trust_score >= 0 AND trust_score <= 100),
    last_profile_update TIMESTAMP WITH TIME ZONE,
    profile_completed_at TIMESTAMP WITH TIME ZONE,
    
    is_active BOOLEAN DEFAULT TRUE,
    last_login_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_country_id ON users(country_id);
CREATE INDEX idx_users_city_id ON users(city_id);
CREATE INDEX idx_users_email_verified ON users(email_verified);
CREATE INDEX idx_users_is_active ON users(is_active);
CREATE INDEX idx_users_current_status ON users(current_status);
CREATE INDEX idx_users_email_type ON users(email_type); -- For analytics on school vs personal emails
CREATE INDEX idx_users_verification_level ON users(verification_level);
CREATE INDEX idx_users_is_verified_student ON users(is_verified_student);
CREATE INDEX idx_users_profile_completion ON users(profile_completion_percentage);
CREATE INDEX idx_users_trust_score ON users(trust_score);

-- =====================================================
-- Admin Users Table (Separate from regular users)
-- =====================================================
CREATE TABLE IF NOT EXISTS admin_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role VARCHAR(50) DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin', 'moderator')),
    is_active BOOLEAN DEFAULT TRUE,
    last_login_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_admin_users_email ON admin_users(email);
CREATE INDEX idx_admin_users_role ON admin_users(role);
CREATE INDEX idx_admin_users_is_active ON admin_users(is_active);

-- =====================================================
-- Academic Info Table (One-to-One with Users)
-- =====================================================
CREATE TABLE IF NOT EXISTS academic_info (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    program_id UUID REFERENCES programs(id) ON DELETE SET NULL,
    university_id UUID REFERENCES universities(id) ON DELETE SET NULL,
    academic_year_id UUID REFERENCES academic_years(id) ON DELETE SET NULL,
    specializations TEXT[], -- Array of specializations
    graduation_year INTEGER,
    academic_level VARCHAR(20) CHECK (academic_level IN ('undergraduate', 'graduate', 'phd')),
    
    -- Department/School Insights
    department_strengths TEXT,
    department_challenges TEXT,
    university_resources TEXT,
    faculty_feedback TEXT,
    department_culture TEXT,
    
    -- Program Insights
    program_experience TEXT,
    advice_for_students TEXT,
    program_highlights TEXT,
    program_challenges TEXT,
    improvement_areas TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_academic_info_user_id ON academic_info(user_id);
CREATE INDEX idx_academic_info_program_id ON academic_info(program_id);
CREATE INDEX idx_academic_info_university_id ON academic_info(university_id);
CREATE INDEX idx_academic_info_academic_year_id ON academic_info(academic_year_id);
CREATE INDEX idx_academic_info_academic_level ON academic_info(academic_level);

-- =====================================================
-- Email Verification Tokens Table
-- =====================================================
CREATE TABLE IF NOT EXISTS email_verification_tokens (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token VARCHAR(255) NOT NULL UNIQUE,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    verified_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_email_verification_tokens_user_id ON email_verification_tokens(user_id);
CREATE INDEX idx_email_verification_tokens_token ON email_verification_tokens(token);
CREATE INDEX idx_email_verification_tokens_expires_at ON email_verification_tokens(expires_at);

-- =====================================================
-- Password Reset Tokens Table
-- =====================================================
CREATE TABLE IF NOT EXISTS password_reset_tokens (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token VARCHAR(255) NOT NULL UNIQUE,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    used_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_password_reset_tokens_user_id ON password_reset_tokens(user_id);
CREATE INDEX idx_password_reset_tokens_token ON password_reset_tokens(token);
CREATE INDEX idx_password_reset_tokens_expires_at ON password_reset_tokens(expires_at);

-- =====================================================
-- Apply Triggers for updated_at
-- =====================================================
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_admin_users_updated_at BEFORE UPDATE ON admin_users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_academic_info_updated_at BEFORE UPDATE ON academic_info
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

