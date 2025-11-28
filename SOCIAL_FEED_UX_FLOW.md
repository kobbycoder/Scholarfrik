# Scholarfrik Social Feed - UX Flow & Requirements

## 🎯 Design Decisions (Locked In)

### 1. Page Structure: Hybrid Approach (Option C)

- **Dashboard** = Control center/overview
- **Discover** = Main social feed + student search
- **Profile** = Personal posts + academic information

### 2. Feed Layout: Separate Tabs

- Not a mixed feed
- Clear separation between feed types
- Users choose their view preference

### 3. Connection Model: Follow System (Like X/Twitter)

- One-way following (not mutual connections required)
- User A can follow User B without approval
- User B doesn't need to follow back
- Simple "Follow/Unfollow" buttons
- Public follower/following counts

### 4. Post Visibility: Granular Control

- Users choose per post:
  - **Public** → Everyone can see
  - **Followers Only** → Only people who follow you
  - **Private** → Only you (draft/personal notes)
- Default: Public (encourage community engagement)
- Can edit visibility after posting

### 5. Discovery Algorithm: Academic-First

**Priority Order:**

1. **Same Program** → Students in your exact program/field
2. **Same University** → Peers at your institution
3. **Similar Programs** → Related academic fields
4. **Same Country/Region** → Geographic proximity
5. **Trending/Popular** → High engagement content

### 6. Mobile-First Design

- Responsive layouts from day one
- Touch-optimized interactions
- Mobile navigation patterns
- Progressive Web App considerations

---

## 📱 Page-by-Page Breakdown

### **DASHBOARD** (`/dashboard`)

**Purpose:** Quick overview and action center after login

**Layout:**

```
┌─────────────────────────────────────────────────────┐
│  Header: [Logo] [Search] [Notifications] [Avatar]   │
├─────────────────────────────────────────────────────┤
│  Welcome back, [Name]! 👋                           │
├──────────────────┬──────────────────────────────────┤
│                  │                                  │
│  Profile Status  │  Recent Activity                 │
│  ├─ Completion   │  ├─ New followers: 5             │
│  ├─ Connections  │  ├─ Post likes: 23               │
│  └─ Posts        │  └─ Comments: 8                  │
│                  │                                  │
├──────────────────┴──────────────────────────────────┤
│  Quick Actions                                      │
│  [Create Post] [Find Students] [View Profile]       │
├─────────────────────────────────────────────────────┤
│  Notifications (Recent 5)                           │
│  ○ Jane followed you                                │
│  ○ John liked your post                             │
│  ○ Mary commented on your post                      │
│  [View All Notifications]                           │
├─────────────────────────────────────────────────────┤
│  Suggested Connections (Same Program)               │
│  [Student Card 1] [Student Card 2] [Student Card 3] │
│  [View More in Discover →]                          │
├─────────────────────────────────────────────────────┤
│  Trending Topics                                    │
│  #MachineLearning (45 posts)                        │
│  #StudyAbroad (32 posts)                            │
│  #ResearchTips (28 posts)                           │
└─────────────────────────────────────────────────────┘
```

**Key Features:**

- ✅ Profile completion percentage
- ✅ Quick stats (connections, posts, engagement)
- ✅ Recent notifications (last 5)
- ✅ Suggested connections (same program/university)
- ✅ Quick action buttons
- ✅ Trending hashtags
- ✅ Clear CTA to Discover page

**Mobile Considerations:**

- Stack sections vertically
- Swipeable suggested connections
- Collapsible sections
- Bottom navigation for quick access

---

### **DISCOVER PAGE** (`/discover`)

**Purpose:** Main social hub - feed + student search

**Layout (Desktop):**

```
┌─────────────────────────────────────────────────────────────┐
│  Header: [Logo] [Search] [Notifications] [Avatar]           │
├─────────────────────────────────────────────────────────────┤
│  DISCOVER                                                    │
│  [Create Post Button - Floating/Modal]                       │
├─────────────────────────────────────────────────────────────┤
│  Tab Navigation:                                             │
│  [For You] [Following] [Trending] [Search Students]         │
├──────────────┬──────────────────────────────────────────────┤
│              │                                              │
│   Sidebar    │          Feed/Search Content                 │
│   (Filters)  │                                              │
│              │  [Feed content based on active tab]          │
│  Quick Info  │                                              │
│  ├─ Profile  │  [Post cards / Student cards]                │
│  ├─ Stats    │                                              │
│              │  [Infinite scroll]                           │
│  Trending    │                                              │
│  ├─ Tags     │                                              │
│  ├─ Topics   │                                              │
│              │                                              │
│  Suggested   │                                              │
│  ├─ Students │                                              │
│              │                                              │
└──────────────┴──────────────────────────────────────────────┘
```

**Tab Breakdown:**

#### **Tab 1: "For You"** (Personalized Feed)

**Algorithm Priority:**

1. Posts from people you follow
2. Posts from same program students
3. Posts from same university students
4. Popular posts in your interests
5. Trending content

**Filters Available:**

- Post type (all, achievement, resource, question, milestone, event)
- Time range (today, week, month, all time)

#### **Tab 2: "Following"** (Chronological)

**Content:**

- Only posts from people you follow
- Chronological order (newest first)
- No algorithm, pure timeline

**Empty State:**

- "You're not following anyone yet"
- Suggested students to follow (same program/uni)

#### **Tab 3: "Trending"** (Popular Content)

**Algorithm:**

- High engagement in last 24 hours
- Weighted by likes, comments, shares
- Bonus for posts from verified students

**Filters:**

- Last 24 hours
- Last 7 days
- Last 30 days

#### **Tab 4: "Search Students"** (Discovery)

**Content:**

- Student profile cards (not posts)
- Advanced search/filter panel

**Filters Panel:**

```
Search Students
├─ [Text Search Input]
├─ Program/Field
│  ├─ Computer Science
│  ├─ Engineering
│  └─ ... (autocomplete)
├─ University
│  ├─ MIT
│  ├─ Harvard
│  └─ ... (autocomplete)
├─ Location
│  ├─ Country
│  └─ City
├─ Academic Level
│  ├─ Undergraduate
│  ├─ Graduate
│  └─ PhD
├─ Networking Goals
│  ├─ Study Groups
│  ├─ Research Collab
│  └─ ... (checkboxes)
└─ [Apply Filters] [Reset]
```

**Results Display:**

- Grid of student profile cards
- Each card shows:
  - Avatar
  - Name
  - Program + University
  - Location
  - Networking goals (2-3 max)
  - Mutual connections (if any)
  - [Follow] button
  - [View Profile] button

**Mobile Layout (Discover):**

```
┌─────────────────────────┐
│  [☰] DISCOVER [🔔] [👤]  │
├─────────────────────────┤
│  [For You] [Following]  │
│  [Trending] [Search]    │
├─────────────────────────┤
│                         │
│  [Post Card]            │
│                         │
├─────────────────────────┤
│                         │
│  [Post Card]            │
│                         │
├─────────────────────────┤
│                         │
│  [Post Card]            │
│                         │
└─────────────────────────┘
  [Home] [Discover] [Create] [Profile]
```

- Full-width feed
- Swipeable tabs
- Bottom navigation
- Floating create post button

---

### **POST CREATION** (Modal/Page)

**Trigger Points:**

- Dashboard → "Create Post" button
- Discover → Floating "+ Create" button
- Profile → "Share something" prompt

**Modal Layout:**

```
┌───────────────────────────────────────────┐
│  Create Post                         [✕]  │
├───────────────────────────────────────────┤
│  [Avatar] What's on your mind, [Name]?    │
│                                           │
│  ┌─────────────────────────────────────┐ │
│  │ [Text area - 5000 chars]           │ │
│  │                                     │ │
│  │                                     │ │
│  │                                     │ │
│  └─────────────────────────────────────┘ │
│                                           │
│  Post Type:                               │
│  ○ General Update  ○ 🏆 Achievement       │
│  ○ 📚 Resource     ○ ❓ Question          │
│  ○ 🎯 Milestone    ○ 📅 Event             │
│                                           │
│  [📷 Add Image] [🔗 Add Link] [#️⃣ Add Tag]│
│                                           │
│  Visibility: [🌍 Public ▼]                │
│  ├─ 🌍 Public                             │
│  ├─ 👥 Followers Only                     │
│  └─ 🔒 Private                            │
│                                           │
│  ┌─────────────────────────────────────┐ │
│  │ Preview: [If image/link added]      │ │
│  └─────────────────────────────────────┘ │
│                                           │
│  [Cancel]              [Post] ────────────│
└───────────────────────────────────────────┘
```

**Features:**

- ✅ Character counter (0/5000)
- ✅ Real-time hashtag detection (#text → clickable)
- ✅ Image upload (optional, max 4 images)
- ✅ Link preview (auto-fetch title/image)
- ✅ Tag suggestions (from existing tags)
- ✅ Post type selector (affects styling/icon)
- ✅ Visibility dropdown (default: Public)
- ✅ Draft save (auto-save every 30s)

**Validation:**

- Content: 1-5000 characters
- Images: Max 4, PNG/JPG/GIF, 5MB each
- Tags: Max 10 per post, 2-50 chars each

---

### **POST CARD** (Component)

**Full Post Card Layout:**

```
┌───────────────────────────────────────────────┐
│  [Avatar] John Doe            [•••] Menu      │
│  Computer Science • MIT                       │
│  📍 Lagos, Nigeria                            │
│  2 hours ago • 🌍 Public                      │
├───────────────────────────────────────────────┤
│                                               │
│  Just finished my final project on Machine   │
│  Learning! Excited to share what I learned.   │
│  #MachineLearning #MIT #Achievement 🎉        │
│                                               │
│  [Image preview if any]                       │
│                                               │
├───────────────────────────────────────────────┤
│  👍 45 Likes    💬 12 Comments    🔄 5 Shares  │
├───────────────────────────────────────────────┤
│  [👍 Like] [💬 Comment] [🔄 Share] [📌 Save]   │
├───────────────────────────────────────────────┤
│  View all 12 comments ▼                       │
└───────────────────────────────────────────────┘
```

**Interaction States:**

**Like Button:**

- Not liked: Gray 👍
- Liked: Blue 👍 with animation
- Click toggles state
- Count updates in real-time

**Comment Button:**

- Click → Expands comment section below
- Shows comment input + existing comments
- Real-time updates

**Share Button:**

- Click → Opens share modal
  - Repost (share as-is)
  - Quote (add your own comment)
  - Copy link
  - Share externally (future: Twitter, etc.)

**Save Button:**

- Gray 📌 → Not saved
- Gold 📌 → Saved
- Quick toggle, no confirmation

**Menu (•••):**

- **Own posts:**
  - Edit post
  - Change visibility
  - Pin to profile
  - Delete post
- **Others' posts:**
  - Report post
  - Hide from feed
  - Mute user
  - Block user

**Post Types & Styling:**

```
General:     [No special styling, gray accent]
Achievement: [Gold/yellow accent, 🏆 icon]
Resource:    [Blue accent, 📚 icon]
Question:    [Purple accent, ❓ icon]
Milestone:   [Green accent, 🎯 icon]
Event:       [Red accent, 📅 icon]
```

---

### **COMMENT SECTION** (Expanded)

**Layout:**

```
┌───────────────────────────────────────────────┐
│  [Post Card - Collapsed]                      │
├───────────────────────────────────────────────┤
│  Comments (12)          [Sort: Recent ▼]      │
├───────────────────────────────────────────────┤
│  [Avatar] Write a comment...                  │
│  [Post Comment]                               │
├───────────────────────────────────────────────┤
│  [Avatar] Jane Smith • 1 hour ago             │
│  Great work! How long did it take? 🎉         │
│  👍 5 [Reply]                                 │
│  │                                            │
│  └─ [Avatar] John Doe • 45 min ago           │
│     Thanks! About 3 months total              │
│     👍 2 [Reply]                              │
├───────────────────────────────────────────────┤
│  [Avatar] Tom Wilson • 3 hours ago            │
│  This is amazing! Can you share resources?    │
│  👍 8 [Reply]                                 │
├───────────────────────────────────────────────┤
│  [Load more comments...]                      │
└───────────────────────────────────────────────┘
```

**Features:**

- ✅ Nested replies (1 level deep only)
- ✅ Like comments
- ✅ Sort: Recent | Top | Oldest
- ✅ Edit/delete own comments
- ✅ Tag users (@username)
- ✅ Real-time updates
- ✅ Pagination (load more)

---

### **PROFILE PAGE** (`/profile/[username]`)

**Layout:**

```
┌───────────────────────────────────────────────────┐
│  Header                                           │
├───────────────────────────────────────────────────┤
│  [Cover Image/Pattern]                            │
│  [Avatar]                                         │
│  John Doe                                         │
│  Computer Science • MIT • Nigeria                 │
│                                                   │
│  [Follow Button] [Message] [•••]                  │
│                                                   │
│  Following: 234  |  Followers: 567  |  Posts: 42  │
├───────────────────────────────────────────────────┤
│  Tab Navigation:                                  │
│  [Posts] [About] [Achievements] [Courses]         │
├───────────────────────────────────────────────────┤
│                                                   │
│  [Content based on active tab]                    │
│                                                   │
└───────────────────────────────────────────────────┘
```

**Posts Tab:**

- User's posts (chronological)
- Filter by post type
- Pinned posts at top
- Own profile: See private posts
- Others' profile: See public + followers-only (if following)

**About Tab:**

- Bio
- Academic info (program, university, level)
- Location
- Networking goals
- Research interests

**Achievements Tab:**

- Academic achievements
- Chronological list
- Visual badges/icons

**Courses Tab:**

- Course reviews
- Favorite courses
- Insights and recommendations

---

## 🔔 Notifications System

### **Notification Types:**

1. **Engagement Notifications**
   - `[User] liked your post`
   - `[User] commented on your post`
   - `[User] replied to your comment`
   - `[User] shared your post`

2. **Social Notifications**
   - `[User] started following you`
   - `[User] mentioned you in a post`
   - `[User] mentioned you in a comment`

3. **Milestone Notifications**
   - `Your post reached 50 likes!`
   - `You have 100 followers!`

### **Notification UI:**

```
┌─────────────────────────────────────┐
│  Notifications              [⚙️]     │
├─────────────────────────────────────┤
│  Today                              │
├─────────────────────────────────────┤
│  ○ [Avatar] Jane liked your post    │
│     "Just finished my final..."     │
│     2 min ago                       │
├─────────────────────────────────────┤
│  ✓ [Avatar] John commented          │
│     "Great work! How long..."       │
│     1 hour ago                      │
├─────────────────────────────────────┤
│  Yesterday                          │
├─────────────────────────────────────┤
│  ✓ [Avatar] Mary followed you       │
│     12 hours ago                    │
├─────────────────────────────────────┤
│  [Load more...]                     │
└─────────────────────────────────────┘
```

**Features:**

- ✅ Unread indicator (○ vs ✓)
- ✅ Click → Navigate to post/profile
- ✅ Mark as read automatically
- ✅ Mark all as read button
- ✅ Notification settings (⚙️)

---

## 🔍 Search & Discovery Algorithm

### **Feed Scoring Algorithm**

For "For You" tab:

```javascript
PostScore =
  FollowingBonus * 100 + // Posts from following get high priority
  SameProgramBonus * 80 + // Same program
  SameUniversityBonus * 60 + // Same university
  EngagementScore * 40 + // Likes + comments + shares
  RecencyScore * 30 + // Newer posts rank higher
  RelevanceScore * 20; // Based on user interests/activity
```

**Bonus Multipliers:**

- Following: 1.0 (if following author)
- Same Program: 1.0 (if exact program match)
- Same University: 1.0 (if same university)

**Engagement Score:**

```
EngagementScore =
  (Likes * 1) +
  (Comments * 3) +      // Comments worth more
  (Shares * 5) +        // Shares worth most
  (Views * 0.1)         // Views count less
```

**Recency Score:**

```
RecencyScore =
  1.0 (< 1 hour)
  0.8 (< 6 hours)
  0.6 (< 24 hours)
  0.4 (< 7 days)
  0.2 (< 30 days)
  0.1 (older)
```

### **Student Discovery Algorithm**

For "Search Students" tab:

**Ranking Factors:**

1. **Exact Match** (100 points)
   - Same program AND same university
2. **Program Match** (80 points)
   - Same program, different university
3. **University Match** (60 points)
   - Same university, different program
4. **Location Match** (40 points)
   - Same country or city
5. **Networking Goals** (30 points)
   - Matching networking goals
6. **Activity Score** (20 points)
   - Recently active users rank higher

**Suggested Connections:**

- Prioritize users you're not following yet
- Show mutual connections count
- Highlight shared interests/goals

---

## 📊 Analytics & Tracking

### **User Activity Tracking**

Track these events in `user_activity_log`:

**Engagement:**

- `view_post` → Post view (scroll into view)
- `like_post` → Post liked
- `unlike_post` → Post unliked
- `comment` → Comment added
- `share` → Post shared
- `save_post` → Post saved

**Social:**

- `follow` → Followed a user
- `unfollow` → Unfollowed a user
- `profile_view` → Viewed a profile

**Discovery:**

- `search` → Used search/filters
- `tab_switch` → Changed feed tab

**Use Cases:**

- Feed algorithm improvement
- Recommended content
- Analytics dashboard
- User engagement metrics

---

## 🎨 Design System

### **Color Palette**

```css
/* Primary Colors */
--scholarfrik-primary: #2c3e50; /* Deep blue */
--scholarfrik-secondary: #e67e22; /* African orange */
--scholarfrik-accent: #27ae60; /* Green */

/* Post Type Colors */
--post-general: #95a5a6; /* Gray */
--post-achievement: #f39c12; /* Gold */
--post-resource: #3498db; /* Blue */
--post-question: #9b59b6; /* Purple */
--post-milestone: #27ae60; /* Green */
--post-event: #e74c3c; /* Red */

/* UI Colors */
--bg-primary: #ffffff;
--bg-secondary: #f8f9fa;
--text-primary: #2c3e50;
--text-secondary: #7f8c8d;
--border: #e0e0e0;

/* Interaction Colors */
--like-color: #3498db;
--comment-color: #27ae60;
--share-color: #e67e22;
--save-color: #f39c12;
```

### **Typography**

```css
/* Headings */
h1: 32px, bold
h2: 24px, semibold
h3: 20px, semibold
h4: 18px, medium

/* Body */
body: 16px, regular
small: 14px, regular
tiny: 12px, regular

/* Post Content */
post-text: 16px, regular, line-height: 1.6
```

### **Spacing System**

```css
--space-xs: 4px;
--space-sm: 8px;
--space-md: 16px;
--space-lg: 24px;
--space-xl: 32px;
--space-2xl: 48px;
```

### **Component Sizes**

```css
/* Avatar Sizes */
--avatar-sm: 32px;
--avatar-md: 48px;
--avatar-lg: 64px;
--avatar-xl: 128px;

/* Button Sizes */
--btn-sm: height 32px, padding 8px 16px;
--btn-md: height 40px, padding 12px 24px;
--btn-lg: height 48px, padding 16px 32px;

/* Card Sizes */
--post-card: max-width 600px;
--student-card: 300px x 400px;
```

---

## 📱 Responsive Breakpoints

```css
/* Mobile First */
--mobile: 0px - 640px; /* Default */
--tablet: 641px - 1024px; /* Medium */
--desktop: 1025px - 1440px; /* Large */
--wide: 1441px+; /* Extra Large */
```

**Layout Adaptations:**

**Mobile (< 640px):**

- Single column layout
- Bottom navigation
- Floating action button
- Collapsible filters
- Swipeable tabs

**Tablet (641px - 1024px):**

- Two column (sidebar + feed)
- Collapsible sidebar
- Horizontal tabs

**Desktop (1025px+):**

- Three column (sidebar + feed + suggestions)
- Fixed sidebar
- Horizontal tabs
- Hover interactions

---

## ✅ Success Metrics

### **Engagement Metrics**

- Daily Active Users (DAU)
- Posts per user per week
- Comments per post (average)
- Likes per post (average)
- Follow/unfollow ratio

### **Discovery Metrics**

- Student profile views
- Follow conversions (profile view → follow)
- Search usage rate
- Filter usage patterns

### **Retention Metrics**

- 7-day retention
- 30-day retention
- Average session time
- Posts per returning user

### **Community Health**

- Report rate (should be low)
- User blocks (should be low)
- Active connections (should grow)
- Content diversity (post types)

---

## 🚀 Implementation Phases

### **Phase 1: Core Feed (Week 1-2)**

- ✅ Database migrations
- ⚪ Post CRUD API
- ⚪ Like/Comment API
- ⚪ Basic feed endpoint
- ⚪ Post card component
- ⚪ Create post modal
- ⚪ Feed display (For You tab only)

### **Phase 2: Social Features (Week 3-4)**

- ⚪ Follow system API
- ⚪ Following tab
- ⚪ Notifications API
- ⚪ Notification UI
- ⚪ Profile page with posts
- ⚪ Comment threading

### **Phase 3: Discovery (Week 5-6)**

- ⚪ Search students API
- ⚪ Filter system
- ⚪ Trending algorithm
- ⚪ Suggested connections
- ⚪ Student discovery UI

### **Phase 4: Polish (Week 7-8)**

- ⚪ Mobile optimization
- ⚪ Performance tuning
- ⚪ Real-time updates
- ⚪ Image uploads
- ⚪ Link previews
- ⚪ Analytics dashboard

---

## 🔐 Security & Privacy

### **Post Visibility Rules**

**Public Posts:**

- Visible to everyone (logged in or not)
- Shown in all feeds
- Searchable
- Can be shared

**Followers Only:**

- Only visible to followers
- Not in public search
- Can't be shared externally
- Shows "private" badge

**Private Posts:**

- Only visible to author
- Not in any feed
- Draft/personal notes
- Can convert to public later

### **Blocking & Muting**

**Block User:**

- Can't see your posts
- Can't follow you
- Can't comment on your posts
- Can't send messages
- Mutual block (both affected)

**Mute User:**

- Don't see their posts in feed
- Can still see on profile
- Silent (they don't know)
- Can unmute anytime

### **Content Moderation**

**Report Reasons:**

- Spam
- Harassment
- Inappropriate content
- Misinformation
- Violence
- Hate speech
- Other (with description)

**Moderation Flow:**

1. User reports post
2. Admin reviews report
3. Decision: Remove, hide, dismiss
4. User notified of action
5. Appeal process (future)

---

## 📝 Edge Cases & Error Handling

### **Empty States**

**No Posts in Feed:**

```
You're all caught up! 🎉
Follow more students to see their posts here.
[Find Students to Follow]
```

**No Followers:**

```
No followers yet
Start sharing great content to attract followers!
[Create Your First Post]
```

**No Following:**

```
You're not following anyone yet
Discover students with similar interests!
[Find Students]
```

**No Search Results:**

```
No students found matching your criteria
Try adjusting your filters or search terms.
[Reset Filters]
```

### **Error States**

**Post Failed:**

```
⚠️ Failed to create post
Check your connection and try again.
[Retry] [Save as Draft]
```

**Comment Failed:**

```
⚠️ Couldn't post comment
Please try again.
[Retry]
```

**Network Error:**

```
⚠️ Connection lost
Some content may not be up to date.
[Retry]
```

### **Loading States**

**Feed Loading:**

- Skeleton screens for posts
- 3-5 placeholder cards
- Smooth transitions

**Infinite Scroll:**

- Load more indicator at bottom
- Smooth loading animation
- "No more posts" message

**Action Loading:**

- Like: Optimistic update (instant)
- Comment: Spinner on button
- Post: Disable form + spinner

---

## 🎯 Next Steps

Now that we have the complete UX blueprint, we're ready to build!

**Order of Implementation:**

1. ✅ Database migrations (DONE)
2. 📝 API Routes (NEXT)
   - POST /api/posts
   - GET /api/feed
   - POST /api/posts/:id/like
   - POST /api/posts/:id/comments
   - POST /api/users/:id/follow
3. 🎨 UI Components
   - PostCard
   - CreatePostModal
   - CommentSection
   - FeedLayout
4. 🧪 Testing & Polish

Ready to start building the API routes? 🚀
