// =====================================================
// Social Feed TypeScript Types
// Matches the database schema from migration 009
// =====================================================

// =====================================================
// Post Types
// =====================================================

export type PostType =
  | "text"
  | "achievement"
  | "resource"
  | "question"
  | "milestone"
  | "event";
export type PostVisibility = "public" | "connections" | "private";

export interface Post {
  id: string;
  user_id: string;
  content: string;
  post_type: PostType;
  visibility: PostVisibility;
  media_urls: string[] | null;
  link_url: string | null;
  link_title: string | null;
  link_description: string | null;
  link_image: string | null;
  is_pinned: boolean;
  is_edited: boolean;
  edited_at: Date | null;
  likes_count: number;
  comments_count: number;
  shares_count: number;
  views_count: number;
  is_reported: boolean;
  is_hidden: boolean;
  hidden_reason: string | null;
  hidden_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface PostWithAuthor extends Post {
  author: {
    id: string;
    first_name: string;
    last_name: string;
    username?: string | null;
    profile_picture_url: string | null;
    email: string;
  };
  is_liked_by_user?: boolean;
  is_saved_by_user?: boolean;
  is_shared_by_user?: boolean;
}

export interface CreatePostInput {
  user_id: string;
  content: string;
  post_type?: PostType;
  visibility?: PostVisibility;
  media_urls?: string[];
  link_url?: string;
  link_title?: string;
  link_description?: string;
  link_image?: string;
}

export interface UpdatePostInput {
  content?: string;
  post_type?: PostType;
  visibility?: PostVisibility;
  media_urls?: string[];
  link_url?: string;
  is_pinned?: boolean;
}

// =====================================================
// Like Types
// =====================================================

export interface PostLike {
  id: string;
  post_id: string;
  user_id: string;
  created_at: Date;
}

// =====================================================
// Comment Types
// =====================================================

export interface PostComment {
  id: string;
  post_id: string;
  user_id: string;
  parent_comment_id: string | null;
  content: string;
  likes_count: number;
  is_edited: boolean;
  edited_at: Date | null;
  is_deleted: boolean;
  deleted_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface CommentWithAuthor extends PostComment {
  author: {
    id: string;
    first_name: string;
    last_name: string;
    username?: string | null;
    profile_picture_url: string | null;
  };
  replies?: CommentWithAuthor[];
  is_liked_by_user?: boolean;
}

export interface CreateCommentInput {
  post_id: string;
  user_id: string;
  content: string;
  parent_comment_id?: string;
}

// =====================================================
// Connection/Follow Types
// =====================================================

export type ConnectionStatus = "pending" | "accepted" | "blocked" | "rejected";

export interface UserConnection {
  id: string;
  follower_id: string; // User who is following
  following_id: string; // User being followed
  status: ConnectionStatus;
  is_mutual: boolean;
  requested_at: Date;
  accepted_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface FollowStats {
  followers_count: number;
  following_count: number;
  is_following?: boolean;
  is_followed_by?: boolean;
}

// =====================================================
// Tag Types
// =====================================================

export interface PostTag {
  id: string;
  post_id: string;
  tag: string;
  created_at: Date;
}

// =====================================================
// Saved Post Types
// =====================================================

export interface SavedPost {
  id: string;
  user_id: string;
  post_id: string;
  created_at: Date;
}

// =====================================================
// Share Types
// =====================================================

export type ShareType = "repost" | "quote" | "external";

export interface PostShare {
  id: string;
  post_id: string;
  user_id: string;
  share_type: ShareType;
  share_comment: string | null;
  created_at: Date;
}

// =====================================================
// Report Types
// =====================================================

export type ReportReason =
  | "spam"
  | "harassment"
  | "inappropriate"
  | "misinformation"
  | "violence"
  | "hate_speech"
  | "other";

export type ReportStatus = "pending" | "reviewing" | "resolved" | "dismissed";

export interface PostReport {
  id: string;
  post_id: string;
  reporter_id: string;
  reason: ReportReason;
  description: string | null;
  status: ReportStatus;
  reviewed_by: string | null;
  reviewed_at: Date | null;
  resolution_notes: string | null;
  created_at: Date;
  updated_at: Date;
}

// =====================================================
// Activity Log Types
// =====================================================

export type ActivityType =
  | "view_post"
  | "like_post"
  | "comment"
  | "share"
  | "follow"
  | "search"
  | "profile_view";

export interface UserActivity {
  id: string;
  user_id: string;
  activity_type: ActivityType;
  target_id: string | null;
  target_type: string | null;
  metadata: Record<string, unknown> | null;
  created_at: Date;
}

// =====================================================
// Notification Types
// =====================================================

export type NotificationType =
  | "like"
  | "comment"
  | "follow"
  | "mention"
  | "share"
  | "reply"
  | "connection_accepted"
  | "message";

export interface Notification {
  id: string;
  user_id: string; // Recipient
  actor_id: string | null; // Person who triggered the notification
  notification_type: NotificationType;
  target_id: string | null;
  target_type: string | null;
  content: string | null;
  is_read: boolean;
  read_at: Date | null;
  created_at: Date;
}

export interface NotificationWithActor extends Notification {
  actor: {
    id: string;
    first_name: string;
    last_name: string;
    profile_picture_url: string | null;
  } | null;
}

// =====================================================
// Feed Types
// =====================================================

export interface FeedOptions {
  user_id: string;
  limit?: number;
  offset?: number;
  post_type?: PostType;
  time_range?: "today" | "week" | "month" | "all";
}

export interface FollowingFeedOptions extends FeedOptions {
  following_only: true;
}

export interface TrendingFeedOptions {
  limit?: number;
  offset?: number;
  time_range?: "24h" | "7d" | "30d";
}

export interface SearchStudentsOptions {
  search_text?: string;
  program?: string;
  university?: string;
  country?: string;
  city?: string;
  academic_level?: string;
  networking_goals?: string[];
  limit?: number;
  offset?: number;
  exclude_user_id?: string; // Don't show current user
}

// =====================================================
// Pagination Types
// =====================================================

export interface PaginatedResult<T> {
  data: T[];
  pagination: {
    total: number;
    limit: number;
    offset: number;
    has_more: boolean;
  };
}

// =====================================================
// Page/Community Types
// =====================================================

export type PageCategory =
  | "study_group"
  | "university"
  | "program"
  | "community"
  | "organization";

export interface Page {
  id: string;
  creator_id: string;
  name: string;
  slug: string;
  description: string | null;
  category: PageCategory | null;
  profile_picture_url: string | null;
  cover_picture_url: string | null;
  is_public: boolean;
  is_verified: boolean;
  followers_count: number;
  posts_count: number;
  website_url: string | null;
  location: string | null;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

// Preview type for API responses (subset of Page fields)
export interface PagePreview {
  id: string;
  name: string;
  description: string | null;
  profile_picture_url: string | null;
  cover_picture_url: string | null;
  followers_count: number;
  category: PageCategory | null;
  slug: string;
  created_at: Date;
}

// Page with followed_at timestamp (for user's followed pages)
export interface PageWithFollowedAt extends PagePreview {
  followed_at: Date; // When user followed this page
}

export interface CreatePageInput {
  name: string;
  slug: string;
  description?: string;
  category?: PageCategory;
  profile_picture_url?: string;
  cover_picture_url?: string;
  is_public?: boolean;
  website_url?: string;
  location?: string;
}

export interface UpdatePageInput {
  name?: string;
  description?: string;
  category?: PageCategory;
  profile_picture_url?: string;
  cover_picture_url?: string;
  is_public?: boolean;
  website_url?: string;
  location?: string;
}

// =====================================================
// API Response Types
// =====================================================

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code?: string;
  };
}
