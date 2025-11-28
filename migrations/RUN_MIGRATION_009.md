# Running Migration 009: Social Feed System

## Quick Start

### Option 1: Run Single Migration (Recommended for Development)

```bash
# Navigate to project root
cd /path/to/scholarfrik

# Run the migration
psql $DATABASE_URL -f migrations/009_create_social_feed_tables.sql
```

### Option 2: Run All Migrations (For Fresh Database)

```bash
# Run all migrations including the new one
psql $DATABASE_URL -f migrations/000_run_all_migrations.sql
```

### Option 3: Use Neon SQL Editor

1. Go to [Neon Console](https://console.neon.tech/)
2. Select your project
3. Open SQL Editor
4. Copy and paste contents of `009_create_social_feed_tables.sql`
5. Click "Run"

## Verification

After running the migration, verify it worked:

```sql
-- Check if all tables were created
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND (
  table_name LIKE 'post%' 
  OR table_name = 'user_connections'
  OR table_name = 'notifications'
  OR table_name = 'user_activity_log'
  OR table_name = 'saved_posts'
)
ORDER BY table_name;

-- Expected output (11 tables):
-- comment_likes
-- notifications
-- post_comments
-- post_likes
-- post_reports
-- post_shares
-- post_tags
-- posts
-- saved_posts
-- user_activity_log
-- user_connections
```

### Check Triggers

```sql
-- Verify triggers were created
SELECT trigger_name, event_object_table, action_timing, event_manipulation
FROM information_schema.triggers
WHERE trigger_schema = 'public'
AND event_object_table IN ('posts', 'post_likes', 'post_comments', 'comment_likes', 'post_shares')
ORDER BY event_object_table, trigger_name;

-- Expected: ~11 triggers
```

### Check Indexes

```sql
-- Count indexes on new tables
SELECT tablename, COUNT(*) as index_count
FROM pg_indexes
WHERE schemaname = 'public'
AND (
  tablename LIKE 'post%'
  OR tablename = 'user_connections'
  OR tablename = 'notifications'
)
GROUP BY tablename
ORDER BY tablename;
```

## Test with Sample Data

```sql
-- 1. Create a test post
INSERT INTO posts (user_id, content, post_type, visibility)
VALUES (
  (SELECT id FROM users LIMIT 1), -- Use first user
  'Hello Scholarfrik! This is my first post! #test',
  'text',
  'public'
)
RETURNING *;

-- 2. Like the post
INSERT INTO post_likes (post_id, user_id)
VALUES (
  (SELECT id FROM posts ORDER BY created_at DESC LIMIT 1),
  (SELECT id FROM users LIMIT 1)
);

-- 3. Verify like counter was updated
SELECT id, content, likes_count, comments_count
FROM posts
ORDER BY created_at DESC
LIMIT 1;

-- Expected: likes_count = 1
```

## Rollback (If Needed)

If something goes wrong, you can roll back:

```bash
psql $DATABASE_URL -f migrations/009_rollback_social_feed_tables.sql
```

⚠️ **Warning**: This will delete all social feed data!

## Common Issues

### Issue 1: uuid_generate_v4() does not exist

**Solution:**
```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
```

### Issue 2: Permission Denied

**Solution:** Make sure your database user has CREATE privileges:
```sql
GRANT CREATE ON SCHEMA public TO your_user;
```

### Issue 3: Tables Already Exist

**Solution:** Either:
- Run rollback first, then migration
- Or manually drop conflicting tables

## Next Steps

After successful migration:

1. ✅ Database is ready
2. 🔄 Create API endpoints (`/api/posts`, `/api/feed`, etc.)
3. 🎨 Build UI components (PostCard, CreatePost, Feed)
4. 🧪 Write tests
5. 🚀 Deploy to production

## Migration Summary

**Created:**
- 11 new tables
- 40+ indexes
- 11 database triggers
- 9 trigger functions
- Comprehensive constraints and validations

**Features Enabled:**
- ✅ Post creation and management
- ✅ Like/comment system
- ✅ Follow/connection system
- ✅ Hashtag support
- ✅ Saved posts
- ✅ Share/repost functionality
- ✅ Content moderation
- ✅ Activity tracking
- ✅ Notifications

## Support

For issues or questions:
- Check `SOCIAL_FEED_GUIDE.md` for detailed documentation
- Review schema in `009_create_social_feed_tables.sql`
- Check existing migrations for patterns

---

**Migration Version:** 009
**Created:** 2025
**Status:** ✅ Ready to run


