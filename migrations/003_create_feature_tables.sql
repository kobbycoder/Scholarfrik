-- =====================================================
-- Migration 003: Create Feature Tables
-- Description: Creates tables for achievements, courses, research interests, and networking goals
-- =====================================================

-- =====================================================
-- Achievements Table
-- =====================================================
CREATE TABLE IF NOT EXISTS achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    achievement_type_id UUID NOT NULL REFERENCES achievement_types(id) ON DELETE RESTRICT,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    date_received DATE,
    category VARCHAR(100),
    organization VARCHAR(200), -- Organization/institution that awarded this
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_achievements_user_id ON achievements(user_id);
CREATE INDEX idx_achievements_achievement_type_id ON achievements(achievement_type_id);
CREATE INDEX idx_achievements_date_received ON achievements(date_received);

-- =====================================================
-- Courses Table
-- =====================================================
CREATE TABLE IF NOT EXISTS courses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_name VARCHAR(200) NOT NULL,
    course_code VARCHAR(50),
    professor_name VARCHAR(200),
    description TEXT,
    is_favorite BOOLEAN DEFAULT FALSE,
    insights TEXT, -- Course insights and key takeaways
    resources_recommended JSONB, -- Flexible structure for books, links, materials
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_courses_user_id ON courses(user_id);
CREATE INDEX idx_courses_is_favorite ON courses(is_favorite);
CREATE INDEX idx_courses_course_code ON courses(course_code);

-- =====================================================
-- Research Interests Table
-- =====================================================
CREATE TABLE IF NOT EXISTS research_interests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    interest_area VARCHAR(200) NOT NULL,
    description TEXT,
    research_level VARCHAR(20) CHECK (research_level IN ('undergraduate', 'graduate', 'phd')),
    collaboration_open BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_research_interests_user_id ON research_interests(user_id);
CREATE INDEX idx_research_interests_research_level ON research_interests(research_level);
CREATE INDEX idx_research_interests_collaboration_open ON research_interests(collaboration_open);
CREATE INDEX idx_research_interests_interest_area ON research_interests(interest_area);

-- =====================================================
-- Networking Goals Table
-- Note: Max 5 goals per user enforced at application level
-- =====================================================
CREATE TABLE IF NOT EXISTS networking_goals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    networking_goal_type_id UUID NOT NULL REFERENCES networking_goal_types(id) ON DELETE RESTRICT,
    is_active BOOLEAN DEFAULT TRUE,
    priority_level INTEGER CHECK (priority_level >= 1 AND priority_level <= 5),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, networking_goal_type_id) -- Prevent duplicate goals per user
);

CREATE INDEX idx_networking_goals_user_id ON networking_goals(user_id);
CREATE INDEX idx_networking_goals_goal_type_id ON networking_goals(networking_goal_type_id);
CREATE INDEX idx_networking_goals_is_active ON networking_goals(is_active);
CREATE INDEX idx_networking_goals_priority_level ON networking_goals(priority_level);

-- =====================================================
-- Apply Triggers for updated_at
-- =====================================================
CREATE TRIGGER update_achievements_updated_at BEFORE UPDATE ON achievements
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_courses_updated_at BEFORE UPDATE ON courses
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_research_interests_updated_at BEFORE UPDATE ON research_interests
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_networking_goals_updated_at BEFORE UPDATE ON networking_goals
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


