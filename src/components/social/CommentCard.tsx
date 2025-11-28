"use client";

import { useState, Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { CommentWithAuthor } from "@/types/social";
import { Heart, Reply, MoreVertical, Trash2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Menu, Transition } from "@headlessui/react";

interface CommentCardProps {
  comment: CommentWithAuthor;
  currentUserId?: string;
  onReply?: (commentId: string, authorName: string) => void;
  onDelete?: (commentId: string) => void;
  onLike?: (commentId: string, isLiked: boolean) => void;
}

export default function CommentCard({
  comment,
  currentUserId,
  onReply,
  onDelete,
  onLike,
}: CommentCardProps) {
  const [liked, setLiked] = useState(comment.is_liked_by_user || false);
  const [likesCount, setLikesCount] = useState(comment.likes_count);
  const [loading, setLoading] = useState(false);

  const isOwnComment = currentUserId === comment.user_id;

  const handleLike = async () => {
    if (loading || !onLike) return;
    setLoading(true);

    // Optimistic update
    const newLiked = !liked;
    setLiked(newLiked);
    setLikesCount(newLiked ? likesCount + 1 : likesCount - 1);

    await onLike(comment.id, newLiked);
    setLoading(false);
  };

  return (
    <div
      className={`flex space-x-3 ${comment.parent_comment_id ? "ml-12" : ""}`}
    >
      {/* Avatar */}
      <Link href={`/profile/${comment.user_id}`} className="flex-shrink-0">
        <div className="h-8 w-8 rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-semibold text-xs">
          {comment.author.profile_picture_url ? (
            <Image
              src={comment.author.profile_picture_url}
              alt={`${comment.author.first_name} ${comment.author.last_name}`}
              width={32}
              height={32}
              className="rounded-full"
            />
          ) : (
            <span>
              {comment.author.first_name[0]}
              {comment.author.last_name[0]}
            </span>
          )}
        </div>
      </Link>

      {/* Comment Content */}
      <div className="flex-1 min-w-0">
        <div className="bg-gray-50 rounded-lg px-3 py-2">
          {/* Header */}
          <div className="flex items-start justify-between mb-1">
            <div>
              <Link
                href={`/profile/${comment.user_id}`}
                className="font-semibold text-sm text-scholarfrik-primary hover:text-scholarfrik-accent transition-colors"
              >
                {comment.author.first_name} {comment.author.last_name}
              </Link>
              <span className="text-xs text-gray-500 ml-2">
                {formatDistanceToNow(new Date(comment.created_at), {
                  addSuffix: true,
                })}
              </span>
              {comment.is_edited && (
                <span className="text-xs text-gray-400 ml-1">(edited)</span>
              )}
            </div>

            {/* Menu */}
            {isOwnComment && (
              <Menu as="div" className="relative">
                <Menu.Button className="p-1 rounded-full hover:bg-gray-200 transition-colors">
                  <MoreVertical className="h-4 w-4 text-gray-600" />
                </Menu.Button>

                <Transition
                  as={Fragment}
                  enter="transition ease-out duration-100"
                  enterFrom="transform opacity-0 scale-95"
                  enterTo="transform opacity-100 scale-100"
                  leave="transition ease-in duration-75"
                  leaveFrom="transform opacity-100 scale-100"
                  leaveTo="transform opacity-0 scale-95"
                >
                  <Menu.Items className="absolute right-0 mt-2 w-48 origin-top-right bg-white rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
                    <Menu.Item>
                      {({ active }) => (
                        <button
                          onClick={() => onDelete?.(comment.id)}
                          className={`${
                            active ? "bg-red-50" : ""
                          } flex items-center w-full px-4 py-2 text-sm text-red-600`}
                        >
                          <Trash2 className="h-4 w-4 mr-3" />
                          Delete Comment
                        </button>
                      )}
                    </Menu.Item>
                  </Menu.Items>
                </Transition>
              </Menu>
            )}
          </div>

          {/* Content */}
          <p className="text-sm text-gray-800 whitespace-pre-wrap break-words">
            {comment.content}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4 mt-2 ml-3">
          {/* Like */}
          <button
            onClick={handleLike}
            disabled={loading}
            className={`flex items-center space-x-1 text-xs font-medium transition-colors ${
              liked ? "text-red-500" : "text-gray-600 hover:text-red-500"
            } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            <Heart
              className={`h-3.5 w-3.5 ${liked ? "fill-current" : ""}`}
              strokeWidth={liked ? 0 : 2}
            />
            {likesCount > 0 && <span>{likesCount}</span>}
          </button>

          {/* Reply */}
          {!comment.parent_comment_id && (
            <button
              onClick={() =>
                onReply?.(
                  comment.id,
                  `${comment.author.first_name} ${comment.author.last_name}`
                )
              }
              className="flex items-center space-x-1 text-xs font-medium text-gray-600 hover:text-scholarfrik-accent transition-colors"
            >
              <Reply className="h-3.5 w-3.5" />
              <span>Reply</span>
            </button>
          )}
        </div>

        {/* Replies */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-3 space-y-3">
            {comment.replies.map((reply) => (
              <CommentCard
                key={reply.id}
                comment={reply}
                currentUserId={currentUserId}
                onReply={onReply}
                onDelete={onDelete}
                onLike={onLike}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
