-- =====================================================
-- Migration 001: Create Lookup/Reference Tables
-- Description: Creates all lookup tables for dynamic data
-- =====================================================

-- Enable UUID extension for generating unique IDs
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- Countries Table
-- =====================================================
CREATE TABLE IF NOT EXISTS countries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL UNIQUE,
    code VARCHAR(3) NOT NULL UNIQUE, -- ISO country code (e.g., 'GH', 'ZA', 'NG')
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_countries_code ON countries(code);
CREATE INDEX idx_countries_is_active ON countries(is_active);

-- =====================================================
-- Cities Table
-- =====================================================
CREATE TABLE IF NOT EXISTS cities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    country_id UUID NOT NULL REFERENCES countries(id) ON DELETE CASCADE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(name, country_id)
);

CREATE INDEX idx_cities_country_id ON cities(country_id);
CREATE INDEX idx_cities_is_active ON cities(is_active);

-- =====================================================
-- Universities Table
-- =====================================================
CREATE TABLE IF NOT EXISTS universities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(200) NOT NULL UNIQUE,
    abbreviation VARCHAR(20), -- e.g., 'UCT', 'UNILAG', 'KNUST'
    country_id UUID NOT NULL REFERENCES countries(id) ON DELETE RESTRICT,
    city_id UUID REFERENCES cities(id) ON DELETE SET NULL,
    website_url VARCHAR(500),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_universities_country_id ON universities(country_id);
CREATE INDEX idx_universities_city_id ON universities(city_id);
CREATE INDEX idx_universities_is_active ON universities(is_active);

-- =====================================================
-- Programs Table
-- =====================================================
CREATE TABLE IF NOT EXISTS programs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL UNIQUE,
    category VARCHAR(50), -- STEM, Arts, Business, Health, etc.
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_programs_category ON programs(category);
CREATE INDEX idx_programs_is_active ON programs(is_active);

-- =====================================================
-- Academic Years Table
-- =====================================================
CREATE TABLE IF NOT EXISTS academic_years (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(50) NOT NULL UNIQUE, -- e.g., '1st Year', '2nd Year', 'Graduate Student'
    level VARCHAR(20) NOT NULL CHECK (level IN ('undergraduate', 'graduate', 'phd')),
    order_sequence INTEGER NOT NULL UNIQUE, -- For sorting purposes
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_academic_years_level ON academic_years(level);
CREATE INDEX idx_academic_years_order ON academic_years(order_sequence);
CREATE INDEX idx_academic_years_is_active ON academic_years(is_active);

-- =====================================================
-- Achievement Types Table
-- =====================================================
CREATE TABLE IF NOT EXISTS achievement_types (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(50) NOT NULL UNIQUE, -- e.g., 'Scholarship', 'Award', 'Honor'
    description TEXT,
    icon VARCHAR(100), -- Icon name for UI (optional)
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_achievement_types_is_active ON achievement_types(is_active);

-- =====================================================
-- Networking Goal Types Table
-- =====================================================
CREATE TABLE IF NOT EXISTS networking_goal_types (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    icon VARCHAR(100), -- Icon name for UI (optional)
    order_sequence INTEGER NOT NULL UNIQUE, -- For sorting/display purposes
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_networking_goal_types_order ON networking_goal_types(order_sequence);
CREATE INDEX idx_networking_goal_types_is_active ON networking_goal_types(is_active);

-- =====================================================
-- Trigger Function: Update updated_at timestamp
-- =====================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to all lookup tables
CREATE TRIGGER update_countries_updated_at BEFORE UPDATE ON countries
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_cities_updated_at BEFORE UPDATE ON cities
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_universities_updated_at BEFORE UPDATE ON universities
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_programs_updated_at BEFORE UPDATE ON programs
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_academic_years_updated_at BEFORE UPDATE ON academic_years
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_achievement_types_updated_at BEFORE UPDATE ON achievement_types
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_networking_goal_types_updated_at BEFORE UPDATE ON networking_goal_types
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


