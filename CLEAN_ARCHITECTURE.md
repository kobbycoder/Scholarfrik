# Scholarfrik - Cleaned Architecture

## ✅ Refactored to Match Project Standards

### **Architecture Pattern**

```
Components/Pages
    ↓
API Routes (/app/api/...)
    ↓
Direct SQL Queries (using sql from @/lib/db)
```

**Optional:** Server Actions in `/actions/` for reusable query logic

---

## 📁 Files Structure

### **Kept Files:**

#### 1. **Types** (`src/types/social.ts`)
- All TypeScript interfaces and types
- Post, Comment, Like, Follow, Notification types
- API response types
- Pagination types

#### 2. **API Routes** (`src/app/api/`)

**Posts:**
- `POST /api/posts` - Create post
- `GET /api/posts?user_id={id}` - Get user posts
- `GET /api/posts/[id]` - Get single post
- `PATCH /api/posts/[id]` - Update post
- `DELETE /api/posts/[id]` - Delete post
- `POST /api/posts/[id]/like` - Like post
- `DELETE /api/posts/[id]/like` - Unlike post
- `GET /api/posts/[id]/comments` - Get comments
- `POST /api/posts/[id]/comments` - Add comment
- `POST /api/posts/[id]/save` - Save post
- `DELETE /api/posts/[id]/save` - Unsave post

**Feed:**
- `GET /api/feed?type={for_you|following|trending|saved}` - Get feed

**Social:**
- `POST /api/users/[id]/follow` - Follow user
- `DELETE /api/users/[id]/follow` - Unfollow user

**Discovery:**
- `GET /api/discover?type={search|suggested}` - Search/discover students

**Notifications:**
- `GET /api/notifications` - Get notifications
- `PATCH /api/notifications` - Mark all as read

#### 3. **Database** (`migrations/`)
- `009_create_social_feed_tables.sql` - 11 tables with triggers
- `009_rollback_social_feed_tables.sql` - Rollback script

---

### **Removed Files:**

❌ `src/lib/db/posts.ts` - Moved logic to API routes
❌ `src/lib/db/likes-comments.ts` - Moved logic to API routes
❌ `src/lib/db/follows.ts` - Moved logic to API routes
❌ `src/lib/db/feed.ts` - Moved logic to API routes
❌ `src/lib/db/notifications.ts` - Moved logic to API routes
❌ `src/lib/auth-options.ts` - Use `authConfig` directly

---

## 🛠️ How It Works Now

### **Example: Creating a Post**

**1. Component/Page:**
```typescript
// Component calls the API route
const response = await fetch('/api/posts', {
  method: 'POST',
  body: JSON.stringify({ content, post_type, visibility }),
});
```

**2. API Route:**
```typescript
// /app/api/posts/route.ts
import { sql } from '@/lib/db';

export async function POST(request: NextRequest) {
  const session = await getServerSession(authConfig);
  // ... validation ...
  
  // Direct SQL query
  const result = await sql`
    INSERT INTO posts (user_id, content, post_type, visibility)
    VALUES (${session.user.id}, ${content}, ${post_type}, ${visibility})
    RETURNING *
  `;
  
  return NextResponse.json({ success: true, data: result[0] });
}
```

---

## 💡 Optional: Server Actions Pattern

If you want reusable query logic, create functions in `/actions/`:

```typescript
// src/actions/posts.ts
"use server";

export async function createPost(data: CreatePostInput) {
  const response = await fetch(`${BASE_URL}/api/posts`, {
    method: 'POST',
    body: JSON.stringify(data),
  });
  return response.json();
}
```

Then components can call these instead of hitting the API directly.

---

## 📊 Database Tables

### **Core Tables:**
1. `posts` - User posts with engagement counters
2. `post_likes` - Like tracking (auto-updates counters)
3. `post_comments` - Comments with nested replies
4. `comment_likes` - Comment engagement
5. `user_connections` - Follow system
6. `post_tags` - Hashtags
7. `saved_posts` - Bookmarks
8. `post_shares` - Share tracking
9. `post_reports` - Content moderation
10. `user_activity_log` - Analytics
11. `notifications` - Real-time notifications

### **Automated Features:**
- ✅ Auto-increment/decrement engagement counters via triggers
- ✅ Auto-update timestamps
- ✅ Constraint validation
- ✅ Cascade deletion
- ✅ 40+ performance indexes

---

## 🔧 API Routes Pattern

All routes follow this structure:

```typescript
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth.config";
import { sql } from "@/lib/db";

export async function GET/POST/PATCH/DELETE(request: NextRequest) {
  try {
    // 1. Get session (if needed)
    const session = await getServerSession(authConfig);
    
    // 2. Validate input
    // ... validation logic ...
    
    // 3. Execute SQL query
    const result = await sql`YOUR QUERY HERE`;
    
    // 4. Return response
    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      { error: { message: "Error message", code: "ERROR_CODE" } },
      { status: 500 }
    );
  }
}
```

---

## 🚀 Next Steps

### **Ready to Use:**
1. ✅ Database tables created
2. ✅ API routes functional
3. ✅ Types defined
4. ✅ Authentication integrated

### **To Build:**
1. **UI Components:**
   - PostCard
   - CreatePostModal
   - FeedLayout
   - CommentSection
   - NotificationBell

2. **Pages:**
   - DiscoverPage (`/discover`)
   - ProfilePage updates (show posts)
   - Dashboard updates (show feed preview)

3. **Optional Enhancements:**
   - Server actions in `/actions/` for cleaner component code
   - Real-time updates (WebSockets)
   - Caching layer (Redis)
   - Rate limiting

---

## 📝 Key Differences from Original Implementation

| Aspect | Old (❌) | New (✅) |
|--------|---------|---------|
| Query Location | `src/lib/db/*.ts` | Directly in API routes |
| SQL Method | `@vercel/postgres` | `@/lib/db` (Neon) |
| Auth Import | `@/lib/auth-options` | `@/lib/auth.config` |
| Pattern | Helper functions | Direct SQL in routes |
| Actions | Not used | Optional (can add later) |

---

## 🎯 Benefits

✅ **Simpler:** All logic in one place (API route)
✅ **Consistent:** Follows existing project pattern  
✅ **Maintainable:** Easy to find and update queries  
✅ **Flexible:** Can extract to actions if needed later  
✅ **Type-safe:** TypeScript types still preserved

---

**Status:** ✅ Complete and ready for UI development!
**Date:** November 28, 2025

