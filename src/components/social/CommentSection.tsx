"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import CommentCard from "./CommentCard";
import CommentInput from "./CommentInput";
import { addComment, getPostComments } from "@/actions/social";
import { CommentWithAuthor } from "@/types/social";
import { MessageCircle } from "lucide-react";
import { CommentListSkeleton } from "@/components/ui/skeleton";

interface CommentSectionProps {
  postId: string;
  initialCommentsCount?: number;
  onCommentCountChange?: (count: number) => void;
}

export default function CommentSection({
  postId,
  onCommentCountChange,
}: CommentSectionProps) {
  const { data: session } = useSession();
  const [comments, setComments] = useState<CommentWithAuthor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [replyingTo, setReplyingTo] = useState<{
    commentId: string;
    authorName: string;
  } | null>(null);
  const [sortBy, setSortBy] = useState<"recent" | "top" | "oldest">("recent");

  // Load comments
  const loadComments = async () => {
    setLoading(true);
    setError(null);

    const result = await getPostComments(postId, {
      limit: 50,
      sort: sortBy,
    });

    if (result.success && result.data) {
      setComments(result.data.data);
      if (onCommentCountChange) {
        onCommentCountChange(result.data.pagination.total);
      }
    } else {
      setError(result.error?.message || "Failed to load comments");
    }

    setLoading(false);
  };

  useEffect(() => {
    loadComments();
  }, [postId, sortBy]);

  // Handle new comment
  const handleSubmitComment = async (content: string) => {
    if (!session?.user?.id) {
      alert("Please login to comment");
      return;
    }

    const result = await addComment({
      postId,
      content,
      parent_comment_id: replyingTo?.commentId,
    });

    if (result.success) {
      // Reload comments to get the new one
      await loadComments();
      setReplyingTo(null);
    } else {
      alert(result.error || "Failed to add comment");
    }
  };

  // Handle delete comment
  const handleDeleteComment = async (commentId: string) => {
    if (!confirm("Are you sure you want to delete this comment?")) return;

    // TODO: Implement delete comment API
    console.log("Delete comment:", commentId);
  };

  // Handle like comment
  const handleLikeComment = async (commentId: string, isLiked: boolean) => {
    // TODO: Implement like comment API
    console.log("Like comment:", commentId, isLiked);
  };

  if (loading && comments.length === 0) {
    return <CommentListSkeleton count={3} />;
  }

  if (error) {
    return (
      <div className="py-8 text-center">
        <p className="text-sm text-red-600 mb-4">{error}</p>
        <button
          onClick={loadComments}
          className="text-sm text-scholarfrik-accent hover:underline"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with sort options */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-scholarfrik-primary dark:text-scholarfrik-accent flex items-center">
          <MessageCircle className="h-5 w-5 mr-2" />
          Comments ({comments.length})
        </h3>

        {/* Sort options */}
        {comments.length > 0 && (
          <div className="flex items-center space-x-2">
            {["recent", "top", "oldest"].map((sort) => (
              <button
                key={sort}
                onClick={() => setSortBy(sort as typeof sortBy)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                  sortBy === sort
                    ? "bg-scholarfrik-accent text-white"
                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                {sort.charAt(0).toUpperCase() + sort.slice(1)}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Comment Input */}
      <CommentInput
        onSubmit={handleSubmitComment}
        placeholder={
          replyingTo
            ? `Reply to ${replyingTo.authorName}...`
            : "Write a comment..."
        }
        replyingTo={replyingTo?.authorName || null}
        onCancelReply={() => setReplyingTo(null)}
      />

      {/* Comments List */}
      {comments.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <MessageCircle className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-3" />
          <p className="text-gray-600 dark:text-gray-400 font-medium mb-1">No comments yet</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Be the first to comment!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => (
            <CommentCard
              key={comment.id}
              comment={comment}
              currentUserId={session?.user?.id}
              onReply={(commentId, authorName) =>
                setReplyingTo({ commentId, authorName })
              }
              onDelete={handleDeleteComment}
              onLike={handleLikeComment}
            />
          ))}
        </div>
      )}

      {/* Load more (if needed) */}
      {comments.length >= 50 && (
        <button
          onClick={loadComments}
          className="w-full py-3 text-sm font-medium text-scholarfrik-accent hover:bg-scholarfrik-accent/5 rounded-lg transition-colors"
        >
          Load more comments
        </button>
      )}
    </div>
  );
}
