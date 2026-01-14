-- =====================================================
-- Migration 016: Create Pages/Communities System
-- Description: Allows users to create pages that others can follow
-- =====================================================

-- =====================================================
-- Pages Table
-- Users can create pages (communities, groups, etc.)
-- =====================================================
CREATE TABLE IF NOT EXISTS pages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    creator_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    name VARCHAR(200) NOT NULL,
    slug VARCHAR(200) NOT NULL UNIQUE, -- URL-friendly identifier
    description TEXT,
    category VARCHAR(50), -- 'study_group', 'university', 'program', 'community', 'organization'
    profile_picture_url VARCHAR(500),
    cover_picture_url VARCHAR(500),
    
    -- Page settings
    is_public BOOLEAN DEFAULT TRUE,
    is_verified BOOLEAN DEFAULT FALSE,
    
    -- Engagement counters
    followers_count INTEGER DEFAULT 0 CHECK (followers_count >= 0),
    posts_count INTEGER DEFAULT 0 CHECK (posts_count >= 0),
    
    -- Metadata
    website_url VARCHAR(500),
    location VARCHAR(200),
    
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_pages_creator_id ON pages(creator_id);
CREATE INDEX idx_pages_slug ON pages(slug);
CREATE INDEX idx_pages_category ON pages(category);
CREATE INDEX idx_pages_is_active ON pages(is_active);
CREATE INDEX idx_pages_is_public ON pages(is_public);
CREATE INDEX idx_pages_followers_count ON pages(followers_count DESC);

-- =====================================================
-- Page Followers Table
-- Tracks which users follow which pages
-- =====================================================
CREATE TABLE IF NOT EXISTS page_followers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    page_id UUID NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(page_id, user_id) -- One follow per user per page
);

CREATE INDEX idx_page_followers_page_id ON page_followers(page_id);
CREATE INDEX idx_page_followers_user_id ON page_followers(user_id);
CREATE INDEX idx_page_followers_user_page ON page_followers(user_id, page_id);

-- =====================================================
-- Page Posts Table (Optional - if pages can have their own posts)
-- For now, we'll link regular posts to pages via a page_id field
-- =====================================================
-- Note: We can add page_id to posts table later if needed
-- ALTER TABLE posts ADD COLUMN page_id UUID REFERENCES pages(id) ON DELETE SET NULL;

-- =====================================================
-- Triggers for automatic counter updates
-- =====================================================

-- Update page followers_count when a follower is added
CREATE OR REPLACE FUNCTION increment_page_followers()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE pages 
    SET followers_count = followers_count + 1,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = NEW.page_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_increment_page_followers
    AFTER INSERT ON page_followers
    FOR EACH ROW
    EXECUTE FUNCTION increment_page_followers();

-- Update page followers_count when a follower is removed
CREATE OR REPLACE FUNCTION decrement_page_followers()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE pages 
    SET followers_count = GREATEST(0, followers_count - 1),
        updated_at = CURRENT_TIMESTAMP
    WHERE id = OLD.page_id;
    RETURN OLD;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_decrement_page_followers
    AFTER DELETE ON page_followers
    FOR EACH ROW
    EXECUTE FUNCTION decrement_page_followers();

-- Update updated_at timestamp automatically
CREATE TRIGGER update_pages_updated_at
    BEFORE UPDATE ON pages
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- Comments for Documentation
-- =====================================================
COMMENT ON TABLE pages IS 'User-created pages/communities that others can follow';
COMMENT ON TABLE page_followers IS 'Tracks which users follow which pages';
COMMENT ON COLUMN pages.slug IS 'URL-friendly identifier for the page (e.g., "computer-science-ug")';
COMMENT ON COLUMN pages.category IS 'Type of page: study_group, university, program, community, organization';

