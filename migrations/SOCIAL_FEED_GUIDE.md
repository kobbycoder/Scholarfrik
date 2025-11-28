# Social Feed System - Migration Guide

## Overview

Migration 009 creates a comprehensive social feed system for Scholarfrik, enabling students to share posts, connect with peers, and engage with content.

## Tables Created

### Core Tables

#### 1. **posts**

- Primary table for all user-generated content
- Supports multiple post types: text, achievement, resource, question, milestone, event
- Includes rich media support (images, links)
- Visibility controls (public, connections, private)
- Engagement counters (likes, comments, shares, views)

#### 2. **post_likes**

- Tracks user likes on posts
- One like per user per post (enforced by unique constraint)
- Automatically updates post likes_count via triggers

#### 3. **post_comments**

- Stores comments with nested reply support (parent_comment_id)
- Soft delete support
- Like functionality on comments
- Max 2000 characters per comment

#### 4. **comment_likes**

- Tracks likes on comments
- Similar to post_likes but for comments

#### 5. **user_connections**

- Manages follow/connection relationships
- Status tracking (pending, accepted, blocked, rejected)
- Mutual connection detection
- Prevents self-following

### Supporting Tables

#### 6. **post_tags**

- Hashtag system for post categorization
- Case-insensitive tag search
- Max 50 characters per tag

#### 7. **saved_posts**

- User bookmarking system
- Quick access to saved content

#### 8. **post_shares**

- Tracks shares and reposts
- Supports quote sharing with comments
- External sharing tracking

#### 9. **post_reports**

- Content moderation system
- Multiple report reasons
- Admin review workflow
- Resolution tracking

#### 10. **user_activity_log**

- Analytics and engagement tracking
- Feed algorithm data
- Flexible JSONB metadata field

#### 11. **notifications**

- Real-time user notifications
- Multiple notification types
- Read/unread status tracking

## Automated Features

### Database Triggers

The migration includes triggers that automatically:

- Increment/decrement likes_count on posts
- Increment/decrement comments_count on posts
- Increment/decrement likes_count on comments
- Increment/decrement shares_count on posts
- Update updated_at timestamps

### Performance Optimizations

- 40+ indexes for fast queries
- Denormalized counters for quick access
- Composite indexes for common query patterns
- Partial indexes for specific conditions

## Key Features

### Post System

- **Content Length**: 1-5000 characters
- **Media Support**: Array of image/video URLs
- **Link Previews**: Title, description, image
- **Post Types**: Text, achievement, resource, question, milestone, event
- **Visibility**: Public, connections only, or private
- **Pinning**: Pin important posts to profile

### Engagement

- **Likes**: Simple one-click appreciation
- **Comments**: Nested replies (threaded discussions)
- **Shares**: Repost or quote with comment
- **Saves**: Bookmark for later reading

### Social Graph

- **Follow System**: One-way following
- **Connection Status**: Track pending/accepted connections
- **Mutual Detection**: Identify two-way connections
- **Block Feature**: Prevent unwanted interactions

### Moderation

- **User Reports**: Report inappropriate content
- **Admin Review**: Workflow for moderators
- **Content Hiding**: Hide problematic posts
- **Resolution Tracking**: Document moderation decisions

## Running the Migration

### Apply Migration

```bash
psql $DATABASE_URL -f migrations/009_create_social_feed_tables.sql
```

### Rollback Migration

```bash
psql $DATABASE_URL -f migrations/009_rollback_social_feed_tables.sql
```

### Verify Migration

```sql
-- Check if tables exist
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
AND table_name LIKE 'post%' OR table_name = 'user_connections'
ORDER BY table_name;

-- Check trigger count
SELECT COUNT(*) as trigger_count
FROM information_schema.triggers
WHERE trigger_schema = 'public';
```

## Database Relationships

```
users
  ├── posts (one-to-many)
  │   ├── post_likes (one-to-many)
  │   ├── post_comments (one-to-many)
  │   │   └── comment_likes (one-to-many)
  │   ├── post_tags (one-to-many)
  │   ├── saved_posts (one-to-many)
  │   ├── post_shares (one-to-many)
  │   └── post_reports (one-to-many)
  ├── user_connections (follower_id, following_id)
  ├── user_activity_log (one-to-many)
  └── notifications (one-to-many)
```

## Index Strategy

### Query Pattern Optimizations

- **Feed queries**: user_id + created_at
- **Engagement**: post_id indexes on all related tables
- **Social graph**: follower_id, following_id, status
- **Search**: tag indexes (case-insensitive)
- **Analytics**: activity_type, created_at

### Composite Indexes

- posts(user_id, created_at DESC) - User timeline
- post_comments(post_id, created_at DESC) - Comment threads
- user_connections(follower_id, status) - Following list
- saved_posts(user_id, created_at DESC) - Saved items

## Data Validation

### Constraints

- Post content: 1-5000 characters
- Comment content: 1-2000 characters
- Tags: 2-50 characters
- All counters: >= 0 (no negative values)
- Self-following prevented
- One like/save per user per post

### Check Constraints

- post_type: Limited to defined types
- visibility: public, connections, private
- report_reason: Predefined list
- notification_type: Predefined list

## Performance Considerations

### Write Operations

- Triggers add minimal overhead (~1-2ms per operation)
- Counters are cached, not recalculated
- Indexes maintained automatically

### Read Operations

- Most feed queries use covering indexes
- Denormalized counters eliminate COUNT() queries
- Composite indexes support common JOIN patterns

### Scaling

- Partitioning can be added later (by created_at)
- Archival strategy for old data
- Materialized views for trending/popular content

## Next Steps

1. **Test the migration** on development database
2. **Create seed data** for testing
3. **Build API endpoints** for CRUD operations
4. **Implement feed algorithm** using activity_log
5. **Add notification system** for real-time updates

## Troubleshooting

### If migration fails:

1. Check for existing tables: `\dt` in psql
2. Run rollback script
3. Check for constraint violations
4. Verify user table exists

### Common Issues:

- **uuid_generate_v4() not found**: Run `CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`
- **Trigger errors**: Check function syntax
- **Index creation slow**: Expected for large databases, be patient

## Security Notes

- All foreign keys use CASCADE for cleanup
- Soft deletes for comments (is_deleted flag)
- Report system for content moderation
- Visibility controls on posts
- Activity logging for audit trail

## Maintenance

### Regular Tasks

- Monitor index usage: Check pg_stat_user_indexes
- Clean up old activity logs (optional retention policy)
- Archive old posts if needed
- Review and resolve reports
- Update trending/popular materialized views

### Monitoring Queries

```sql
-- Most active users
SELECT user_id, COUNT(*) as post_count
FROM posts
WHERE created_at > NOW() - INTERVAL '30 days'
GROUP BY user_id
ORDER BY post_count DESC
LIMIT 10;

-- Engagement metrics
SELECT
  COUNT(*) as total_posts,
  SUM(likes_count) as total_likes,
  SUM(comments_count) as total_comments,
  AVG(likes_count) as avg_likes_per_post
FROM posts;

-- Popular tags
SELECT tag, COUNT(*) as usage_count
FROM post_tags
GROUP BY tag
ORDER BY usage_count DESC
LIMIT 20;
```

## API Integration Points

After running this migration, implement these API routes:

- `POST /api/posts` - Create post
- `GET /api/feed` - Get personalized feed
- `POST /api/posts/:id/like` - Like post
- `POST /api/posts/:id/comments` - Add comment
- `POST /api/connections/:userId` - Follow user
- `GET /api/notifications` - Get notifications

See API documentation for full endpoint specifications.
