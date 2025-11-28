# Scholarfrik Social Feed API Routes

Complete API documentation for the social feed system.

## 📋 Table of Contents

- [Posts](#posts)
- [Feed](#feed)
- [Social](#social)
- [Discover](#discover)
- [Notifications](#notifications)

---

## Posts

### Create Post
```
POST /api/posts
Authorization: Required
Content-Type: application/json
```

**Request Body:**
```json
{
  "content": "Post content (1-5000 chars)",
  "post_type": "text|achievement|resource|question|milestone|event",
  "visibility": "public|connections|private",
  "media_urls": ["url1", "url2"], // optional, max 4
  "link_url": "https://example.com", // optional
  "link_title": "Link Title", // optional
  "link_description": "Description", // optional
  "link_image": "https://image.url" // optional
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "user_id": "uuid",
    "content": "Post content",
    "post_type": "text",
    "visibility": "public",
    "likes_count": 0,
    "comments_count": 0,
    "created_at": "2025-01-01T00:00:00Z"
  }
}
```

---

### Get User Posts
```
GET /api/posts?user_id={userId}&limit=20&offset=0&post_type=achievement
Authorization: Optional (affects visibility)
```

**Query Parameters:**
- `user_id` (required): User ID to fetch posts for
- `limit` (optional): Number of posts (default: 20)
- `offset` (optional): Pagination offset (default: 0)
- `post_type` (optional): Filter by post type

**Response (200):**
```json
{
  "success": true,
  "data": [{
    "id": "uuid",
    "content": "Post content",
    "author": {
      "id": "uuid",
      "first_name": "John",
      "last_name": "Doe",
      "profile_picture_url": "https://..."
    },
    "is_liked_by_user": true,
    "is_saved_by_user": false,
    "likes_count": 45,
    "comments_count": 12
  }],
  "pagination": {
    "total": 100,
    "limit": 20,
    "offset": 0,
    "has_more": true
  }
}
```

---

### Get Single Post
```
GET /api/posts/{id}
Authorization: Optional
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "content": "Post content",
    "author": { ... },
    "is_liked_by_user": false,
    "is_saved_by_user": false
  }
}
```

---

### Update Post
```
PATCH /api/posts/{id}
Authorization: Required (must be post author)
Content-Type: application/json
```

**Request Body:**
```json
{
  "content": "Updated content",
  "visibility": "connections",
  "is_pinned": true
}
```

**Response (200):**
```json
{
  "success": true,
  "data": { /* updated post */ }
}
```

---

### Delete Post
```
DELETE /api/posts/{id}
Authorization: Required (must be post author)
```

**Response (200):**
```json
{
  "success": true,
  "message": "Post deleted successfully"
}
```

---

### Like Post
```
POST /api/posts/{id}/like
Authorization: Required
```

**Response (200):**
```json
{
  "success": true,
  "message": "Post liked successfully",
  "data": {
    "id": "uuid",
    "post_id": "uuid",
    "user_id": "uuid",
    "created_at": "2025-01-01T00:00:00Z"
  }
}
```

---

### Unlike Post
```
DELETE /api/posts/{id}/like
Authorization: Required
```

**Response (200):**
```json
{
  "success": true,
  "message": "Post unliked successfully"
}
```

---

### Get Post Comments
```
GET /api/posts/{id}/comments?limit=20&offset=0&sort=recent
Authorization: Optional
```

**Query Parameters:**
- `limit` (optional): Number of comments (default: 20)
- `offset` (optional): Pagination offset (default: 0)
- `sort` (optional): Sort order (recent|top|oldest, default: recent)

**Response (200):**
```json
{
  "success": true,
  "data": [{
    "id": "uuid",
    "content": "Comment content",
    "author": {
      "id": "uuid",
      "first_name": "Jane",
      "last_name": "Smith"
    },
    "likes_count": 5,
    "replies": [{
      "id": "uuid",
      "content": "Reply content",
      "author": { ... }
    }],
    "is_liked_by_user": false,
    "created_at": "2025-01-01T00:00:00Z"
  }],
  "pagination": { ... }
}
```

---

### Add Comment
```
POST /api/posts/{id}/comments
Authorization: Required
Content-Type: application/json
```

**Request Body:**
```json
{
  "content": "Comment content (1-2000 chars)",
  "parent_comment_id": "uuid" // optional, for replies
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Comment added successfully",
  "data": {
    "id": "uuid",
    "content": "Comment content",
    "created_at": "2025-01-01T00:00:00Z"
  }
}
```

---

### Save Post
```
POST /api/posts/{id}/save
Authorization: Required
```

**Response (200):**
```json
{
  "success": true,
  "message": "Post saved successfully"
}
```

---

### Unsave Post
```
DELETE /api/posts/{id}/save
Authorization: Required
```

**Response (200):**
```json
{
  "success": true,
  "message": "Post unsaved successfully"
}
```

---

## Feed

### Get Feed
```
GET /api/feed?type=for_you&limit=20&offset=0&post_type=all&time_range=all
Authorization: Required (except trending)
```

**Query Parameters:**
- `type` (required): Feed type (for_you|following|trending|saved)
- `limit` (optional): Number of posts (default: 20)
- `offset` (optional): Pagination offset (default: 0)
- `post_type` (optional): Filter by post type
- `time_range` (optional): For trending (24h|7d|30d), for others (today|week|month|all)

**Response (200):**
```json
{
  "success": true,
  "feed_type": "for_you",
  "data": [{ /* post with author */ }],
  "pagination": { ... }
}
```

**Feed Types:**

1. **for_you** - Personalized feed (auth required)
   - Algorithm: Following > Same Program > Same University > Engagement > Recency

2. **following** - Chronological feed from followed users (auth required)

3. **trending** - Popular posts in timeframe (public)
   - Sort by engagement score

4. **saved** - User's saved posts (auth required)

---

## Social

### Follow User
```
POST /api/users/{id}/follow
Authorization: Required
```

**Response (200):**
```json
{
  "success": true,
  "message": "User followed successfully",
  "data": {
    "id": "uuid",
    "follower_id": "uuid",
    "following_id": "uuid",
    "is_mutual": false,
    "created_at": "2025-01-01T00:00:00Z"
  }
}
```

---

### Unfollow User
```
DELETE /api/users/{id}/follow
Authorization: Required
```

**Response (200):**
```json
{
  "success": true,
  "message": "User unfollowed successfully"
}
```

---

## Discover

### Search Students
```
GET /api/discover?type=search&search_text=computer&program=&university=&limit=20
Authorization: Required
```

**Query Parameters:**
- `type` (optional): search|suggested (default: search)
- `search_text` (optional): Search query
- `program` (optional): Filter by program
- `university` (optional): Filter by university
- `country` (optional): Filter by country
- `city` (optional): Filter by city
- `academic_level` (optional): Filter by level
- `limit` (optional): Number of results (default: 20)
- `offset` (optional): Pagination offset (default: 0)

**Response (200):**
```json
{
  "success": true,
  "type": "search",
  "data": [{
    "id": "uuid",
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "profile_picture_url": "https://...",
    "program": "Computer Science",
    "university": "MIT",
    "country": "USA",
    "city": "Boston",
    "match_score": 80,
    "networking_goals": ["Study Groups", "Research Collab"]
  }],
  "pagination": { ... }
}
```

---

### Get Suggested Connections
```
GET /api/discover?type=suggested&limit=10
Authorization: Required
```

**Response (200):**
```json
{
  "success": true,
  "type": "suggested",
  "data": [{
    "id": "uuid",
    "first_name": "Jane",
    "last_name": "Smith",
    "match_reason": "same_program",
    "mutual_connections_count": 3
  }]
}
```

---

## Notifications

### Get Notifications
```
GET /api/notifications?limit=20&offset=0&unread_only=false
Authorization: Required
```

**Query Parameters:**
- `limit` (optional): Number of notifications (default: 20)
- `offset` (optional): Pagination offset (default: 0)
- `unread_only` (optional): Only unread notifications (default: false)

**Response (200):**
```json
{
  "success": true,
  "unread_count": 5,
  "data": [{
    "id": "uuid",
    "notification_type": "like",
    "actor": {
      "id": "uuid",
      "first_name": "John",
      "last_name": "Doe",
      "profile_picture_url": "https://..."
    },
    "target_id": "post_uuid",
    "target_type": "post",
    "is_read": false,
    "created_at": "2025-01-01T00:00:00Z"
  }],
  "pagination": { ... }
}
```

**Notification Types:**
- `like` - Someone liked your post
- `comment` - Someone commented on your post
- `reply` - Someone replied to your comment
- `follow` - Someone followed you
- `share` - Someone shared your post
- `mention` - Someone mentioned you
- `connection_accepted` - Connection request accepted

---

### Mark All Notifications as Read
```
PATCH /api/notifications
Authorization: Required
```

**Response (200):**
```json
{
  "success": true,
  "message": "5 notification(s) marked as read",
  "count": 5
}
```

---

## Error Responses

All endpoints return standardized error responses:

```json
{
  "error": {
    "message": "Human-readable error message",
    "code": "ERROR_CODE"
  }
}
```

**Common Error Codes:**
- `UNAUTHORIZED` (401) - Missing or invalid authentication
- `FORBIDDEN` (403) - Insufficient permissions
- `NOT_FOUND` (404) - Resource not found
- `VALIDATION_ERROR` (400) - Invalid input data
- `SERVER_ERROR` (500) - Internal server error

---

## Rate Limiting

**Not yet implemented. Recommended limits:**
- Create post: 10 per hour
- Like/unlike: 100 per hour
- Comment: 30 per hour
- Follow/unfollow: 50 per hour
- API calls: 1000 per hour

---

## Authentication

All protected endpoints require a valid session cookie from NextAuth.js.

The session is verified using:
```typescript
const session = await getServerSession(authOptions);
```

User ID is accessed via `session.user.id`.

---

## Testing the APIs

### Using cURL

```bash
# Get trending feed (public)
curl http://localhost:3000/api/feed?type=trending&time_range=24h

# Create post (requires auth cookie)
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -H "Cookie: next-auth.session-token=YOUR_TOKEN" \
  -d '{"content": "Hello World!", "post_type": "text", "visibility": "public"}'

# Like a post
curl -X POST http://localhost:3000/api/posts/POST_ID/like \
  -H "Cookie: next-auth.session-token=YOUR_TOKEN"
```

### Using Postman/Insomnia

1. Import the API routes as a collection
2. Set base URL: `http://localhost:3000`
3. Add authentication cookie to requests
4. Test each endpoint

---

## Next Steps

- [ ] Add rate limiting
- [ ] Add caching (Redis)
- [ ] Add real-time updates (WebSockets)
- [ ] Add analytics tracking
- [ ] Add comprehensive error logging
- [ ] Add API versioning (/api/v1/...)

---

**Created:** 2025-11-28
**Last Updated:** 2025-11-28
**Version:** 1.0

