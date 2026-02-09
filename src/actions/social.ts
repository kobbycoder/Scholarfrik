"use server";

import { BASE_URL } from "@/constants";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import {
  PostType,
  PostVisibility,
  PostWithAuthor,
  CommentWithAuthor,
  NotificationWithActor,
  PaginatedResult,
  ApiResponse,
} from "@/types/social";

// Helper to get auth headers for server-side fetch
async function getAuthHeaders() {
  const cookieStore = await cookies();
  const allCookies = cookieStore.getAll();
  const cookieHeader = allCookies
    .map((cookie) => `${cookie.name}=${cookie.value}`)
    .join("; ");

  return {
    "Content-Type": "application/json",
    Cookie: cookieHeader,
  };
}

// =====================================================
// POST ACTIONS
// =====================================================

/**
 * Create a new post
 */
export async function createPost(data: {
  content: string;
  post_type?: PostType;
  visibility?: PostVisibility;
  media_urls?: string[];
  link_url?: string;
  link_title?: string;
  link_description?: string;
  link_image?: string;
}) {
  try {
    const headers = await getAuthHeaders();
    const response = await fetch(`${BASE_URL}/api/posts`, {
      method: "POST",
      headers,
      body: JSON.stringify(data),
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error?.message || "Failed to create post",
      };
    }

    // Revalidate relevant paths
    revalidatePath("/discover");
    revalidatePath("/discover");

    return {
      success: true,
      data: result.data,
    };
  } catch (error) {
    console.error("Error creating post:", error);
    return {
      success: false,
      error: "Failed to create post. Please try again.",
    };
  }
}

/**
 * Get posts for a specific user
 */
export async function getUserPosts(
  userId: string,
  options: {
    limit?: number;
    offset?: number;
    post_type?: PostType;
  } = {}
): Promise<ApiResponse<PaginatedResult<PostWithAuthor>>> {
  try {
    const params = new URLSearchParams({
      user_id: userId,
      limit: options.limit?.toString() || "20",
      offset: options.offset?.toString() || "0",
    });

    if (options.post_type) {
      params.append("post_type", options.post_type);
    }

    const headers = await getAuthHeaders();
    const response = await fetch(`${BASE_URL}/api/posts?${params}`, {
      method: "GET",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error,
      };
    }

    return {
      success: true,
      data: {
        data: result.data,
        pagination: result.pagination,
      },
    };
  } catch (error) {
    console.error("Error fetching user posts:", error);
    return {
      success: false,
      error: { message: "Failed to fetch posts", code: "FETCH_ERROR" },
    };
  }
}

/**
 * Get a single post by ID
 */
export async function getPost(
  postId: string
): Promise<ApiResponse<PostWithAuthor>> {
  try {
    const headers = await getAuthHeaders();
    const response = await fetch(`${BASE_URL}/api/posts/${postId}`, {
      method: "GET",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error,
      };
    }

    return {
      success: true,
      data: result.data,
    };
  } catch (error) {
    console.error("Error fetching post:", error);
    return {
      success: false,
      error: { message: "Failed to fetch post", code: "FETCH_ERROR" },
    };
  }
}

/**
 * Update a post
 */
export async function updatePost(
  postId: string,
  updates: {
    content?: string;
    post_type?: PostType;
    visibility?: PostVisibility;
    media_urls?: string[];
    link_url?: string;
    is_pinned?: boolean;
  }
) {
  try {
    const headers = await getAuthHeaders();
    const response = await fetch(`${BASE_URL}/api/posts/${postId}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify(updates),
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error?.message || "Failed to update post",
      };
    }

    // Revalidate relevant paths
    revalidatePath("/discover");
    revalidatePath("/profile");

    return {
      success: true,
      data: result.data,
    };
  } catch (error) {
    console.error("Error updating post:", error);
    return {
      success: false,
      error: "Failed to update post. Please try again.",
    };
  }
}

/**
 * Delete a post
 */
export async function deletePost(postId: string) {
  try {
    const headers = await getAuthHeaders();
    const response = await fetch(`${BASE_URL}/api/posts/${postId}`, {
      method: "DELETE",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error?.message || "Failed to delete post",
      };
    }

    // Revalidate relevant paths
    revalidatePath("/discover");
    revalidatePath("/profile");
    revalidatePath("/discover");

    return {
      success: true,
      message: result.message,
    };
  } catch (error) {
    console.error("Error deleting post:", error);
    return {
      success: false,
      error: "Failed to delete post. Please try again.",
    };
  }
}

// =====================================================
// LIKE ACTIONS
// =====================================================

/**
 * Like a post
 */
export async function likePost(postId: string) {
  try {
    const headers = await getAuthHeaders();
    const response = await fetch(`${BASE_URL}/api/posts/${postId}/like`, {
      method: "POST",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error?.message || "Failed to like post",
      };
    }

    // Revalidate to update like count
    revalidatePath("/discover");

    return {
      success: true,
      data: result.data,
    };
  } catch (error) {
    console.error("Error liking post:", error);
    return {
      success: false,
      error: "Failed to like post. Please try again.",
    };
  }
}

/**
 * Unlike a post
 */
export async function unlikePost(postId: string) {
  try {
    const headers = await getAuthHeaders();
    const response = await fetch(`${BASE_URL}/api/posts/${postId}/like`, {
      method: "DELETE",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error?.message || "Failed to unlike post",
      };
    }

    // Revalidate to update like count
    revalidatePath("/discover");

    return {
      success: true,
      message: result.message,
    };
  } catch (error) {
    console.error("Error unliking post:", error);
    return {
      success: false,
      error: "Failed to unlike post. Please try again.",
    };
  }
}

// =====================================================
// COMMENT ACTIONS
// =====================================================

/**
 * Get comments for a post
 */
export async function getPostComments(
  postId: string,
  options: {
    limit?: number;
    offset?: number;
    sort?: "recent" | "top" | "oldest";
  } = {}
): Promise<ApiResponse<PaginatedResult<CommentWithAuthor>>> {
  try {
    const params = new URLSearchParams({
      limit: options.limit?.toString() || "20",
      offset: options.offset?.toString() || "0",
      sort: options.sort || "recent",
    });

    const headers = await getAuthHeaders();
    const response = await fetch(
      `${BASE_URL}/api/posts/${postId}/comments?${params}`,
      {
        method: "GET",
        headers,
        cache: "no-store",
      }
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error,
      };
    }

    return {
      success: true,
      data: {
        data: result.data,
        pagination: result.pagination,
      },
    };
  } catch (error) {
    console.error("Error fetching comments:", error);
    return {
      success: false,
      error: { message: "Failed to fetch comments", code: "FETCH_ERROR" },
    };
  }
}

/**
 * Add a comment to a post
 */
export async function addComment(data: {
  postId: string;
  content: string;
  parent_comment_id?: string;
}) {
  try {
    const headers = await getAuthHeaders();
    const response = await fetch(
      `${BASE_URL}/api/posts/${data.postId}/comments`,
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          content: data.content,
          parent_comment_id: data.parent_comment_id,
        }),
        cache: "no-store",
      }
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error?.message || "Failed to add comment",
      };
    }

    // Revalidate to show new comment
    revalidatePath("/discover");

    return {
      success: true,
      data: result.data,
      message: result.message,
    };
  } catch (error) {
    console.error("Error adding comment:", error);
    return {
      success: false,
      error: "Failed to add comment. Please try again.",
    };
  }
}

// =====================================================
// SAVE/BOOKMARK ACTIONS
// =====================================================

/**
 * Save a post
 */
export async function savePost(postId: string) {
  try {
    const headers = await getAuthHeaders();
    const response = await fetch(`${BASE_URL}/api/posts/${postId}/save`, {
      method: "POST",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error?.message || "Failed to save post",
      };
    }

    return {
      success: true,
      message: result.message,
    };
  } catch (error) {
    console.error("Error saving post:", error);
    return {
      success: false,
      error: "Failed to save post. Please try again.",
    };
  }
}

/**
 * Unsave a post
 */
export async function unsavePost(postId: string) {
  try {
    const headers = await getAuthHeaders();
    const response = await fetch(`${BASE_URL}/api/posts/${postId}/save`, {
      method: "DELETE",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error?.message || "Failed to unsave post",
      };
    }

    return {
      success: true,
      message: result.message,
    };
  } catch (error) {
    console.error("Error unsaving post:", error);
    return {
      success: false,
      error: "Failed to unsave post. Please try again.",
    };
  }
}

/**
 * Share a post (repost or quote)
 */
export async function sharePost(postId: string, shareComment?: string) {
  try {
    const headers = await getAuthHeaders();
    const response = await fetch(`${BASE_URL}/api/posts/${postId}/share`, {
      method: "POST",
      headers,
      body: JSON.stringify({ share_comment: shareComment || null }),
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error?.message || "Failed to share post",
      };
    }

    // Revalidate to update share count
    revalidatePath("/discover");
    revalidatePath("/discover");

    return {
      success: true,
      message: result.message,
    };
  } catch (error) {
    console.error("Error sharing post:", error);
    return {
      success: false,
      error: "Failed to share post. Please try again.",
    };
  }
}

/**
 * Unshare a post
 */
export async function unsharePost(postId: string) {
  try {
    const headers = await getAuthHeaders();
    const response = await fetch(`${BASE_URL}/api/posts/${postId}/share`, {
      method: "DELETE",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error?.message || "Failed to unshare post",
      };
    }

    // Revalidate to update share count
    revalidatePath("/discover");
    revalidatePath("/discover");

    return {
      success: true,
      message: result.message,
    };
  } catch (error) {
    console.error("Error unsharing post:", error);
    return {
      success: false,
      error: "Failed to unshare post. Please try again.",
    };
  }
}

// =====================================================
// FEED ACTIONS
// =====================================================

/**
 * Get feed posts
 */
export async function getFeed(
  type: "for_you" | "following" | "trending" | "saved" | "all",
  options: {
    limit?: number;
    offset?: number;
    post_type?: PostType;
    time_range?: string;
    hashtag?: string;
  } = {}
): Promise<ApiResponse<PostWithAuthor[]>> {
  try {
    const params = new URLSearchParams({
      type,
      limit: options.limit?.toString() || "20",
      offset: options.offset?.toString() || "0",
    });

    if (options.post_type) {
      params.append("post_type", options.post_type);
    }
    if (options.time_range) {
      params.append("time_range", options.time_range);
    }
    if (options.hashtag) {
      params.append("hashtag", options.hashtag);
    }

    const headers = await getAuthHeaders();
    const response = await fetch(`${BASE_URL}/api/feed?${params}`, {
      method: "GET",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error,
      };
    }

    return {
      success: true,
      data: result.data,
    };
  } catch (error) {
    console.error("Error fetching feed:", error);
    return {
      success: false,
      error: { message: "Failed to fetch feed", code: "FETCH_ERROR" },
    };
  }
}

// =====================================================
// FOLLOW ACTIONS
// =====================================================

/**
 * Follow a user
 */
export async function followUser(userId: string) {
  try {
    const headers = await getAuthHeaders();
    const response = await fetch(`${BASE_URL}/api/users/${userId}/follow`, {
      method: "POST",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error?.message || "Failed to follow user",
      };
    }

    // Revalidate relevant paths
    revalidatePath("/discover");
    revalidatePath("/profile");

    return {
      success: true,
      data: result.data,
      message: result.message,
    };
  } catch (error) {
    console.error("Error following user:", error);
    return {
      success: false,
      error: "Failed to follow user. Please try again.",
    };
  }
}

/**
 * Unfollow a user
 */
export async function unfollowUser(userId: string) {
  try {
    const headers = await getAuthHeaders();
    const response = await fetch(`${BASE_URL}/api/users/${userId}/follow`, {
      method: "DELETE",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error?.message || "Failed to unfollow user",
      };
    }

    // Revalidate relevant paths
    revalidatePath("/discover");
    revalidatePath("/profile");

    return {
      success: true,
      message: result.message,
    };
  } catch (error) {
    console.error("Error unfollowing user:", error);
    return {
      success: false,
      error: "Failed to unfollow user. Please try again.",
    };
  }
}

// =====================================================
// DISCOVER ACTIONS
// =====================================================

/**
 * Search students
 */
export async function searchStudents(
  options: {
    type?: "search" | "suggested";
    search_text?: string;
    city?: string;
    program?: string;
    university?: string;
    country?: string;
    limit?: number;
    offset?: number;
  } = {}
) {
  try {
    const params = new URLSearchParams({
      type: options.type || "search",
      limit: options.limit?.toString() || "20",
      offset: options.offset?.toString() || "0",
    });

    if (options.search_text) params.append("search_text", options.search_text);
    if (options.city) params.append("city", options.city);
    if (options.program) params.append("program", options.program);
    if (options.university) params.append("university", options.university);
    if (options.country) params.append("country", options.country);

    const headers = await getAuthHeaders();
    const response = await fetch(`${BASE_URL}/api/discover?${params}`, {
      method: "GET",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error,
      };
    }

    return {
      success: true,
      data: result.data,
      type: result.type,
    };
  } catch (error) {
    console.error("Error searching students:", error);
    return {
      success: false,
      error: { message: "Failed to search students", code: "FETCH_ERROR" },
    };
  }
}

// =====================================================
// NOTIFICATION ACTIONS
// =====================================================

/**
 * Get notifications
 */
export async function getNotifications(
  options: {
    limit?: number;
    offset?: number;
    unread_only?: boolean;
  } = {}
): Promise<
  ApiResponse<{
    data: NotificationWithActor[];
    unread_count: number;
  }>
> {
  try {
    const params = new URLSearchParams({
      limit: options.limit?.toString() || "20",
      offset: options.offset?.toString() || "0",
    });

    if (options.unread_only) {
      params.append("unread_only", "true");
    }

    const headers = await getAuthHeaders();
    const response = await fetch(`${BASE_URL}/api/notifications?${params}`, {
      method: "GET",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error,
      };
    }

    return {
      success: true,
      data: {
        data: result.data,
        unread_count: result.unread_count,
      },
    };
  } catch (error) {
    console.error("Error fetching notifications:", error);
    return {
      success: false,
      error: { message: "Failed to fetch notifications", code: "FETCH_ERROR" },
    };
  }
}

/**
 * Mark all notifications as read
 */
export async function markAllNotificationsRead() {
  try {
    const headers = await getAuthHeaders();
    const response = await fetch(`${BASE_URL}/api/notifications`, {
      method: "PATCH",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error?.message || "Failed to mark notifications as read",
      };
    }

    // Revalidate notifications
    revalidatePath("/discover");

    return {
      success: true,
      message: result.message,
      count: result.count,
    };
  } catch (error) {
    console.error("Error marking notifications as read:", error);
    return {
      success: false,
      error: "Failed to mark notifications as read. Please try again.",
    };
  }
}
