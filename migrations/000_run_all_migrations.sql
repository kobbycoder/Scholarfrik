-- =====================================================
-- Master Migration File
-- Description: Runs all migrations in order
-- Usage: Run this file in your Neon PostgreSQL database
-- =====================================================

-- Run migrations in order:
-- 1. Lookup tables
\i migrations/001_create_lookup_tables.sql

-- 2. Core tables (users, admin_users, academic_info)
\i migrations/002_create_core_tables.sql

-- 3. Feature tables (achievements, courses, research_interests, networking_goals)
\i migrations/003_create_feature_tables.sql

-- 4. Relationship tables (study_groups, connections, messages, search_history)
\i migrations/004_create_relationship_tables.sql

-- 5. Seed data for lookup tables
\i migrations/005_seed_lookup_data.sql

-- 6. Verification system (functions, triggers, tracking tables)
-- Note: Must run after 002-004 as it depends on those tables
\i migrations/007_add_verification_system.sql

-- 7. OAuth support (Google, GitHub, etc.)
\i migrations/008_add_oauth_support.sql

-- 8. Social Feed System (posts, likes, comments, connections, notifications)
-- Note: Must run after 002 as it depends on users table
\i migrations/009_create_social_feed_tables.sql

-- 9. Add profile fields (bio, website_url, cover_picture_url) to users table
\i migrations/011_add_profile_fields.sql

