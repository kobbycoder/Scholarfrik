-- =====================================================
-- Migration 009: Create Social Feed & Posts System
-- Description: Creates tables for posts, likes, comments, connections, and saved posts
-- Dependencies: 002_create_core_tables.sql (users table)
-- =====================================================

-- =====================================================
-- Posts Table
-- Stores all user posts/updates
-- =====================================================
CREATE TABLE IF NOT EXISTS posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL CHECK (LENGTH(content) >= 1 AND LENGTH(content) <= 5000),
    
    -- Post classification
    post_type VARCHAR(50) DEFAULT 'text' 
        CHECK (post_type IN ('text', 'achievement', 'resource', 'question', 'milestone', 'event')),
    visibility VARCHAR(20) DEFAULT 'public' 
        CHECK (visibility IN ('public', 'connections', 'private')),
    
    -- Rich content fields
    media_urls TEXT[], -- Array of image/video URLs
    link_url VARCHAR(1000),
    link_title VARCHAR(200),
    link_description TEXT,
    link_image VARCHAR(1000),
    
    -- Post metadata
    is_pinned BOOLEAN DEFAULT FALSE,
    is_edited BOOLEAN DEFAULT FALSE,
    edited_at TIMESTAMP WITH TIME ZONE,
    
    -- Engagement counters (denormalized for performance)
    likes_count INTEGER DEFAULT 0 CHECK (likes_count >= 0),
    comments_count INTEGER DEFAULT 0 CHECK (comments_count >= 0),
    shares_count INTEGER DEFAULT 0 CHECK (shares_count >= 0),
    views_count INTEGER DEFAULT 0 CHECK (views_count >= 0),
    
    -- Moderation
    is_reported BOOLEAN DEFAULT FALSE,
    is_hidden BOOLEAN DEFAULT FALSE,
    hidden_reason TEXT,
    hidden_at TIMESTAMP WITH TIME ZONE,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for posts table
CREATE INDEX idx_posts_user_id ON posts(user_id);
CREATE INDEX idx_posts_created_at ON posts(created_at DESC);
CREATE INDEX idx_posts_post_type ON posts(post_type);
CREATE INDEX idx_posts_visibility ON posts(visibility);
CREATE INDEX idx_posts_is_pinned ON posts(is_pinned) WHERE is_pinned = TRUE;
CREATE INDEX idx_posts_likes_count ON posts(likes_count DESC);
CREATE INDEX idx_posts_user_created ON posts(user_id, created_at DESC);

-- =====================================================
-- Post Likes Table
-- Tracks which users liked which posts
-- =====================================================
CREATE TABLE IF NOT EXISTS post_likes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(post_id, user_id) -- One like per user per post
);

-- Indexes for post_likes table
CREATE INDEX idx_post_likes_post_id ON post_likes(post_id);
CREATE INDEX idx_post_likes_user_id ON post_likes(user_id);
CREATE INDEX idx_post_likes_created_at ON post_likes(created_at DESC);

-- =====================================================
-- Post Comments Table
-- Stores comments on posts with nested reply support
-- =====================================================
CREATE TABLE IF NOT EXISTS post_comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    parent_comment_id UUID REFERENCES post_comments(id) ON DELETE CASCADE, -- NULL for top-level comments
    content TEXT NOT NULL CHECK (LENGTH(content) >= 1 AND LENGTH(content) <= 2000),
    
    -- Engagement
    likes_count INTEGER DEFAULT 0 CHECK (likes_count >= 0),
    
    -- Moderation
    is_edited BOOLEAN DEFAULT FALSE,
    edited_at TIMESTAMP WITH TIME ZONE,
    is_deleted BOOLEAN DEFAULT FALSE,
    deleted_at TIMESTAMP WITH TIME ZONE,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for post_comments table
CREATE INDEX idx_post_comments_post_id ON post_comments(post_id);
CREATE INDEX idx_post_comments_user_id ON post_comments(user_id);
CREATE INDEX idx_post_comments_parent_id ON post_comments(parent_comment_id);
CREATE INDEX idx_post_comments_created_at ON post_comments(created_at DESC);
CREATE INDEX idx_post_comments_post_created ON post_comments(post_id, created_at DESC);

-- =====================================================
-- Comment Likes Table
-- Tracks likes on comments
-- =====================================================
CREATE TABLE IF NOT EXISTS comment_likes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    comment_id UUID NOT NULL REFERENCES post_comments(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(comment_id, user_id)
);

-- Indexes for comment_likes table
CREATE INDEX idx_comment_likes_comment_id ON comment_likes(comment_id);
CREATE INDEX idx_comment_likes_user_id ON comment_likes(user_id);

-- =====================================================
-- User Connections Table
-- Manages follow/connection relationships between users
-- =====================================================
CREATE TABLE IF NOT EXISTS user_connections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    follower_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE, -- User who is following
    following_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE, -- User being followed
    status VARCHAR(20) DEFAULT 'accepted' 
        CHECK (status IN ('pending', 'accepted', 'blocked', 'rejected')),
    
    -- For mutual connections (optional)
    is_mutual BOOLEAN DEFAULT FALSE,
    
    -- Timestamps
    requested_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    accepted_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(follower_id, following_id), -- One connection per pair
    CHECK (follower_id != following_id) -- Can't follow yourself
);

-- Indexes for user_connections table
CREATE INDEX idx_connections_follower_id ON user_connections(follower_id);
CREATE INDEX idx_connections_following_id ON user_connections(following_id);
CREATE INDEX idx_connections_status ON user_connections(status);
CREATE INDEX idx_connections_follower_status ON user_connections(follower_id, status);
CREATE INDEX idx_connections_following_status ON user_connections(following_id, status);
CREATE INDEX idx_connections_mutual ON user_connections(is_mutual) WHERE is_mutual = TRUE;

-- =====================================================
-- Post Tags Table
-- Categorizes posts with hashtags
-- =====================================================
CREATE TABLE IF NOT EXISTS post_tags (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    tag VARCHAR(50) NOT NULL CHECK (LENGTH(tag) >= 2 AND LENGTH(tag) <= 50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(post_id, tag)
);

-- Indexes for post_tags table
CREATE INDEX idx_post_tags_post_id ON post_tags(post_id);
CREATE INDEX idx_post_tags_tag ON post_tags(tag);
CREATE INDEX idx_post_tags_tag_lower ON post_tags(LOWER(tag)); -- Case-insensitive search

-- =====================================================
-- Saved Posts Table
-- Users can save/bookmark posts for later
-- =====================================================
CREATE TABLE IF NOT EXISTS saved_posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(user_id, post_id)
);

-- Indexes for saved_posts table
CREATE INDEX idx_saved_posts_user_id ON saved_posts(user_id);
CREATE INDEX idx_saved_posts_post_id ON saved_posts(post_id);
CREATE INDEX idx_saved_posts_user_created ON saved_posts(user_id, created_at DESC);

-- =====================================================
-- Post Shares Table
-- Tracks when users share/repost content
-- =====================================================
CREATE TABLE IF NOT EXISTS post_shares (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    share_type VARCHAR(20) DEFAULT 'repost' 
        CHECK (share_type IN ('repost', 'quote', 'external')),
    share_comment TEXT, -- Optional comment when sharing
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for post_shares table
CREATE INDEX idx_post_shares_post_id ON post_shares(post_id);
CREATE INDEX idx_post_shares_user_id ON post_shares(user_id);
CREATE INDEX idx_post_shares_created_at ON post_shares(created_at DESC);

-- =====================================================
-- Post Reports Table
-- Content moderation and reporting system
-- =====================================================
CREATE TABLE IF NOT EXISTS post_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    reporter_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    reason VARCHAR(100) NOT NULL 
        CHECK (reason IN ('spam', 'harassment', 'inappropriate', 'misinformation', 'violence', 'hate_speech', 'other')),
    description TEXT,
    status VARCHAR(20) DEFAULT 'pending' 
        CHECK (status IN ('pending', 'reviewing', 'resolved', 'dismissed')),
    
    -- Admin action
    reviewed_by UUID REFERENCES users(id) ON DELETE SET NULL,
    reviewed_at TIMESTAMP WITH TIME ZONE,
    resolution_notes TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for post_reports table
CREATE INDEX idx_post_reports_post_id ON post_reports(post_id);
CREATE INDEX idx_post_reports_reporter_id ON post_reports(reporter_id);
CREATE INDEX idx_post_reports_status ON post_reports(status);
CREATE INDEX idx_post_reports_created_at ON post_reports(created_at DESC);

-- =====================================================
-- User Activity Log Table
-- Tracks user engagement for analytics and feed algorithm
-- =====================================================
CREATE TABLE IF NOT EXISTS user_activity_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    activity_type VARCHAR(50) NOT NULL 
        CHECK (activity_type IN ('view_post', 'like_post', 'comment', 'share', 'follow', 'search', 'profile_view')),
    target_id UUID, -- ID of the post/user/etc being interacted with
    target_type VARCHAR(50), -- 'post', 'user', 'comment', etc
    metadata JSONB, -- Additional flexible data
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for user_activity_log table
CREATE INDEX idx_activity_log_user_id ON user_activity_log(user_id);
CREATE INDEX idx_activity_log_activity_type ON user_activity_log(activity_type);
CREATE INDEX idx_activity_log_created_at ON user_activity_log(created_at DESC);
CREATE INDEX idx_activity_log_user_created ON user_activity_log(user_id, created_at DESC);
CREATE INDEX idx_activity_log_target ON user_activity_log(target_type, target_id);

-- =====================================================
-- Notifications Table
-- Real-time notifications for user activities
-- =====================================================
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE, -- Recipient
    actor_id UUID REFERENCES users(id) ON DELETE CASCADE, -- Person who triggered the notification
    notification_type VARCHAR(50) NOT NULL 
        CHECK (notification_type IN ('like', 'comment', 'follow', 'mention', 'share', 'reply', 'connection_accepted')),
    target_id UUID, -- ID of the post/comment/etc
    target_type VARCHAR(50), -- 'post', 'comment', 'user'
    content TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for notifications table
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);
CREATE INDEX idx_notifications_user_unread ON notifications(user_id, is_read) WHERE is_read = FALSE;
CREATE INDEX idx_notifications_created_at ON notifications(created_at DESC);
CREATE INDEX idx_notifications_user_created ON notifications(user_id, created_at DESC);

-- =====================================================
-- Triggers for automatic counter updates
-- =====================================================

-- Update post likes_count when a like is added
CREATE OR REPLACE FUNCTION increment_post_likes()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE posts 
    SET likes_count = likes_count + 1,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = NEW.post_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_increment_post_likes
    AFTER INSERT ON post_likes
    FOR EACH ROW
    EXECUTE FUNCTION increment_post_likes();

-- Update post likes_count when a like is removed
CREATE OR REPLACE FUNCTION decrement_post_likes()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE posts 
    SET likes_count = GREATEST(0, likes_count - 1),
        updated_at = CURRENT_TIMESTAMP
    WHERE id = OLD.post_id;
    RETURN OLD;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_decrement_post_likes
    AFTER DELETE ON post_likes
    FOR EACH ROW
    EXECUTE FUNCTION decrement_post_likes();

-- Update post comments_count when a comment is added
CREATE OR REPLACE FUNCTION increment_post_comments()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE posts 
    SET comments_count = comments_count + 1,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = NEW.post_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_increment_post_comments
    AFTER INSERT ON post_comments
    FOR EACH ROW
    EXECUTE FUNCTION increment_post_comments();

-- Update post comments_count when a comment is deleted
CREATE OR REPLACE FUNCTION decrement_post_comments()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE posts 
    SET comments_count = GREATEST(0, comments_count - 1),
        updated_at = CURRENT_TIMESTAMP
    WHERE id = OLD.post_id;
    RETURN OLD;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_decrement_post_comments
    AFTER DELETE ON post_comments
    FOR EACH ROW
    EXECUTE FUNCTION decrement_post_comments();

-- Update comment likes_count when a like is added
CREATE OR REPLACE FUNCTION increment_comment_likes()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE post_comments 
    SET likes_count = likes_count + 1,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = NEW.comment_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_increment_comment_likes
    AFTER INSERT ON comment_likes
    FOR EACH ROW
    EXECUTE FUNCTION increment_comment_likes();

-- Update comment likes_count when a like is removed
CREATE OR REPLACE FUNCTION decrement_comment_likes()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE post_comments 
    SET likes_count = GREATEST(0, likes_count - 1),
        updated_at = CURRENT_TIMESTAMP
    WHERE id = OLD.comment_id;
    RETURN OLD;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_decrement_comment_likes
    AFTER DELETE ON comment_likes
    FOR EACH ROW
    EXECUTE FUNCTION decrement_comment_likes();

-- Update post shares_count when a share is added
CREATE OR REPLACE FUNCTION increment_post_shares()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE posts 
    SET shares_count = shares_count + 1,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = NEW.post_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_increment_post_shares
    AFTER INSERT ON post_shares
    FOR EACH ROW
    EXECUTE FUNCTION increment_post_shares();

-- Update post shares_count when a share is removed
CREATE OR REPLACE FUNCTION decrement_post_shares()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE posts 
    SET shares_count = GREATEST(0, shares_count - 1),
        updated_at = CURRENT_TIMESTAMP
    WHERE id = OLD.post_id;
    RETURN OLD;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_decrement_post_shares
    AFTER DELETE ON post_shares
    FOR EACH ROW
    EXECUTE FUNCTION decrement_post_shares();

-- Update updated_at timestamp automatically
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_posts_updated_at
    BEFORE UPDATE ON posts
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_post_comments_updated_at
    BEFORE UPDATE ON post_comments
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_connections_updated_at
    BEFORE UPDATE ON user_connections
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- Comments
-- =====================================================
COMMENT ON TABLE posts IS 'Stores all user posts and updates';
COMMENT ON TABLE post_likes IS 'Tracks user likes on posts';
COMMENT ON TABLE post_comments IS 'Stores comments with nested reply support';
COMMENT ON TABLE comment_likes IS 'Tracks likes on comments';
COMMENT ON TABLE user_connections IS 'Manages follow/connection relationships';
COMMENT ON TABLE post_tags IS 'Categorizes posts with hashtags';
COMMENT ON TABLE saved_posts IS 'User bookmarked posts';
COMMENT ON TABLE post_shares IS 'Tracks post shares and reposts';
COMMENT ON TABLE post_reports IS 'Content moderation and reporting';
COMMENT ON TABLE user_activity_log IS 'Tracks user engagement for analytics';
COMMENT ON TABLE notifications IS 'Real-time user notifications';


