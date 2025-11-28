-- =====================================================
-- Migration 009 Rollback: Drop Social Feed & Posts System
-- Description: Safely drops all social feed tables and their dependencies
-- =====================================================

-- Drop triggers first
DROP TRIGGER IF EXISTS trigger_increment_post_likes ON post_likes;
DROP TRIGGER IF EXISTS trigger_decrement_post_likes ON post_likes;
DROP TRIGGER IF EXISTS trigger_increment_post_comments ON post_comments;
DROP TRIGGER IF EXISTS trigger_decrement_post_comments ON post_comments;
DROP TRIGGER IF EXISTS trigger_increment_comment_likes ON comment_likes;
DROP TRIGGER IF EXISTS trigger_decrement_comment_likes ON comment_likes;
DROP TRIGGER IF EXISTS trigger_increment_post_shares ON post_shares;
DROP TRIGGER IF EXISTS trigger_decrement_post_shares ON post_shares;
DROP TRIGGER IF EXISTS update_posts_updated_at ON posts;
DROP TRIGGER IF EXISTS update_post_comments_updated_at ON post_comments;
DROP TRIGGER IF EXISTS update_user_connections_updated_at ON user_connections;

-- Drop functions
DROP FUNCTION IF EXISTS increment_post_likes();
DROP FUNCTION IF EXISTS decrement_post_likes();
DROP FUNCTION IF EXISTS increment_post_comments();
DROP FUNCTION IF EXISTS decrement_post_comments();
DROP FUNCTION IF EXISTS increment_comment_likes();
DROP FUNCTION IF EXISTS decrement_comment_likes();
DROP FUNCTION IF EXISTS increment_post_shares();
DROP FUNCTION IF EXISTS decrement_post_shares();
DROP FUNCTION IF EXISTS update_updated_at_column();

-- Drop tables in reverse order of dependencies
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS user_activity_log CASCADE;
DROP TABLE IF EXISTS post_reports CASCADE;
DROP TABLE IF EXISTS post_shares CASCADE;
DROP TABLE IF EXISTS saved_posts CASCADE;
DROP TABLE IF EXISTS post_tags CASCADE;
DROP TABLE IF EXISTS user_connections CASCADE;
DROP TABLE IF EXISTS comment_likes CASCADE;
DROP TABLE IF EXISTS post_comments CASCADE;
DROP TABLE IF EXISTS post_likes CASCADE;
DROP TABLE IF EXISTS posts CASCADE;

-- Verification message
DO $$
BEGIN
    RAISE NOTICE 'Social feed tables rolled back successfully';
END $$;


