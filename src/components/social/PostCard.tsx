"use client";

import { useState, Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { PostWithAuthor } from "@/types/social";
import { likePost, unlikePost, savePost, unsavePost } from "@/actions/social";
import CommentSection from "./CommentSection";
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreVertical,
  Pin,
  Globe,
  Users as UsersIcon,
  Lock,
  Edit,
  Trash2,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Menu, Transition } from "@headlessui/react";

interface PostCardProps {
  post: PostWithAuthor;
  onDelete?: () => void;
  currentUserId?: string;
}

export default function PostCard({
  post,
  onDelete,
  currentUserId,
}: PostCardProps) {
  const [liked, setLiked] = useState(post.is_liked_by_user || false);
  const [saved, setSaved] = useState(post.is_saved_by_user || false);
  const [likesCount, setLikesCount] = useState(post.likes_count);
  const [commentsCount, setCommentsCount] = useState(post.comments_count);
  const [showComments, setShowComments] = useState(false);
  const [loading, setLoading] = useState(false);

  const isOwnPost = currentUserId === post.user_id;

  // Handle like/unlike
  const handleLike = async () => {
    if (loading) return;
    setLoading(true);

    // Optimistic update
    const newLiked = !liked;
    setLiked(newLiked);
    setLikesCount(newLiked ? likesCount + 1 : likesCount - 1);

    const result = newLiked
      ? await likePost(post.id)
      : await unlikePost(post.id);

    if (!result.success) {
      // Revert on error
      setLiked(!newLiked);
      setLikesCount(newLiked ? likesCount - 1 : likesCount + 1);
      alert(result.error);
    }

    setLoading(false);
  };

  // Handle save/unsave
  const handleSave = async () => {
    if (loading) return;
    setLoading(true);

    // Optimistic update
    const newSaved = !saved;
    setSaved(newSaved);

    const result = newSaved
      ? await savePost(post.id)
      : await unsavePost(post.id);

    if (!result.success) {
      // Revert on error
      setSaved(!newSaved);
      alert(result.error);
    }

    setLoading(false);
  };

  // Get post type styling
  const getPostTypeConfig = () => {
    switch (post.post_type) {
      case "achievement":
        return {
          color: "text-yellow-600",
          bg: "bg-yellow-50",
          icon: "🏆",
          label: "Achievement",
        };
      case "resource":
        return {
          color: "text-blue-600",
          bg: "bg-blue-50",
          icon: "📚",
          label: "Resource",
        };
      case "question":
        return {
          color: "text-purple-600",
          bg: "bg-purple-50",
          icon: "❓",
          label: "Question",
        };
      case "milestone":
        return {
          color: "text-green-600",
          bg: "bg-green-50",
          icon: "🎯",
          label: "Milestone",
        };
      case "event":
        return {
          color: "text-red-600",
          bg: "bg-red-50",
          icon: "📅",
          label: "Event",
        };
      default:
        return {
          color: "text-gray-600",
          bg: "bg-gray-50",
          icon: "💬",
          label: "Post",
        };
    }
  };

  const typeConfig = getPostTypeConfig();

  // Get visibility icon
  const getVisibilityIcon = () => {
    switch (post.visibility) {
      case "public":
        return <Globe className="h-3 w-3" />;
      case "connections":
        return <UsersIcon className="h-3 w-3" />;
      case "private":
        return <Lock className="h-3 w-3" />;
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-300">
      {/* Post Header */}
      <div className="p-3 sm:p-4 border-b border-gray-100 dark:border-gray-700">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
            {/* Author Avatar */}
            <Link href={`/profile/${post.user_id}`} className="flex-shrink-0">
              <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-semibold cursor-pointer hover:ring-2 hover:ring-scholarfrik-accent/30 transition-all">
                {post.author.profile_picture_url ? (
                  <Image
                    src={post.author.profile_picture_url}
                    alt={`${post.author.first_name} ${post.author.last_name}`}
                    width={48}
                    height={48}
                    className="rounded-full"
                  />
                ) : (
                  <span>
                    {post.author.first_name[0]}
                    {post.author.last_name[0]}
                  </span>
                )}
              </div>
            </Link>

            {/* Author Info */}
            <div className="flex-1 min-w-0">
              <Link
                href={`/profile/${post.user_id}`}
                className="font-semibold text-scholarfrik-primary dark:text-scholarfrik-accent hover:text-scholarfrik-accent transition-colors"
              >
                {post.author.first_name} {post.author.last_name}
              </Link>
              <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                <span>
                  {formatDistanceToNow(new Date(post.created_at), {
                    addSuffix: true,
                  })}
                </span>
                <span>•</span>
                <div className="flex items-center space-x-1">
                  {getVisibilityIcon()}
                  <span className="capitalize">{post.visibility}</span>
                </div>
                {post.is_edited && (
                  <>
                    <span>•</span>
                    <span>Edited</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Post Menu */}
          <Menu as="div" className="relative">
            <Menu.Button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <MoreVertical className="h-5 w-5 text-gray-600 dark:text-gray-300" />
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
              <Menu.Items className="absolute right-0 mt-2 w-48 origin-top-right bg-white dark:bg-gray-800 rounded-lg shadow-lg ring-1 ring-black dark:ring-gray-700 ring-opacity-5 focus:outline-none z-10">
                {isOwnPost ? (
                  <>
                    <Menu.Item>
                      {({ active }) => (
                        <button
                          className={`${
                            active ? "bg-gray-100 dark:bg-gray-700" : ""
                          } flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300`}
                        >
                          <Edit className="h-4 w-4 mr-3" />
                          Edit Post
                        </button>
                      )}
                    </Menu.Item>
                    <Menu.Item>
                      {({ active }) => (
                        <button
                          className={`${
                            active ? "bg-gray-100 dark:bg-gray-700" : ""
                          } flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300`}
                        >
                          <Pin className="h-4 w-4 mr-3" />
                          {post.is_pinned
                            ? "Unpin from Profile"
                            : "Pin to Profile"}
                        </button>
                      )}
                    </Menu.Item>
                    <Menu.Item>
                      {({ active }) => (
                        <button
                          onClick={onDelete}
                          className={`${
                            active ? "bg-red-50 dark:bg-red-900/20" : ""
                          } flex items-center w-full px-4 py-2 text-sm text-red-600 dark:text-red-400`}
                        >
                          <Trash2 className="h-4 w-4 mr-3" />
                          Delete Post
                        </button>
                      )}
                    </Menu.Item>
                  </>
                ) : (
                  <>
                    <Menu.Item>
                      {({ active }) => (
                        <button
                          className={`${
                            active ? "bg-gray-100 dark:bg-gray-700" : ""
                          } flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300`}
                        >
                          Report Post
                        </button>
                      )}
                    </Menu.Item>
                    <Menu.Item>
                      {({ active }) => (
                        <button
                          className={`${
                            active ? "bg-gray-100 dark:bg-gray-700" : ""
                          } flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300`}
                        >
                          Hide from Feed
                        </button>
                      )}
                    </Menu.Item>
                  </>
                )}
              </Menu.Items>
            </Transition>
          </Menu>
        </div>

        {/* Post Type Badge */}
        {post.post_type !== "text" && (
          <div className="mt-3">
            <span
              className={`inline-flex items-center space-x-1 ${typeConfig.bg} ${typeConfig.color} px-3 py-1 rounded-full text-xs font-medium`}
            >
              <span>{typeConfig.icon}</span>
              <span>{typeConfig.label}</span>
            </span>
          </div>
        )}
      </div>

      {/* Post Content */}
      <div className="p-3 sm:p-4">
        <p className="text-gray-800 dark:text-gray-200 whitespace-pre-wrap leading-relaxed text-sm sm:text-base">
          {post.content}
        </p>

        {/* Media URLs */}
        {post.media_urls && post.media_urls.length > 0 && (
          <div
            className={`mt-4 grid gap-2 ${
              post.media_urls.length === 1
                ? "grid-cols-1"
                : post.media_urls.length === 2
                  ? "grid-cols-2"
                  : "grid-cols-2 sm:grid-cols-2"
            }`}
          >
            {post.media_urls.slice(0, 4).map((url, index) => {
              const isVideo =
                url.match(/\.(mp4|webm|mov)$/i) || url.includes("video");

              return (
                <div
                  key={index}
                  className="relative aspect-square rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700"
                >
                  {isVideo ? (
                    <video
                      src={url}
                      controls
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Image
                      src={url}
                      alt={`Post media ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Link Preview */}
        {post.link_url && (
          <a
            href={post.link_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:border-scholarfrik-accent transition-colors"
          >
            {post.link_image && (
              <div className="relative h-48 bg-gray-100 dark:bg-gray-700">
                <Image
                  src={post.link_image}
                  alt={post.link_title || "Link preview"}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div className="p-3">
              {post.link_title && (
                <h4 className="font-semibold text-scholarfrik-primary dark:text-scholarfrik-accent mb-1">
                  {post.link_title}
                </h4>
              )}
              {post.link_description && (
                <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                  {post.link_description}
                </p>
              )}
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                {post.link_url}
              </p>
            </div>
          </a>
        )}
      </div>

      {/* Engagement Stats */}
      <div className="px-3 sm:px-4 py-2 border-t border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between text-xs sm:text-sm text-gray-600 dark:text-gray-400 flex-wrap gap-2">
          <div className="flex items-center space-x-4">
            {likesCount > 0 && (
              <span className="hover:underline cursor-pointer">
                {likesCount} {likesCount === 1 ? "like" : "likes"}
              </span>
            )}
            {commentsCount > 0 && (
              <button
                onClick={() => setShowComments(!showComments)}
                className="hover:underline cursor-pointer"
              >
                {commentsCount} {commentsCount === 1 ? "comment" : "comments"}
              </button>
            )}
          </div>
          {post.shares_count > 0 && (
            <span className="hover:underline cursor-pointer">
              {post.shares_count} {post.shares_count === 1 ? "share" : "shares"}
            </span>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-3 sm:px-4 py-2 sm:py-3 border-t border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between gap-2 sm:gap-0">
          {/* Like Button */}
          <button
            onClick={handleLike}
            disabled={loading}
            className={`flex items-center space-x-1 sm:space-x-2 px-2 sm:px-4 py-2 rounded-lg transition-all duration-300 ${
              liked
                ? "text-red-500 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            <Heart
              className={`h-4 w-4 sm:h-5 sm:w-5 ${liked ? "fill-current" : ""}`}
              strokeWidth={liked ? 0 : 2}
            />
            <span className="font-medium text-xs sm:text-sm hidden sm:inline">
              {liked ? "Liked" : "Like"}
            </span>
          </button>

          {/* Comment Button */}
          <button
            onClick={() => setShowComments(!showComments)}
            className={`flex items-center space-x-1 sm:space-x-2 px-2 sm:px-4 py-2 rounded-lg transition-all duration-300 ${
              showComments
                ? "text-scholarfrik-accent bg-scholarfrik-accent/10 dark:bg-scholarfrik-accent/20"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="font-medium text-xs sm:text-sm hidden sm:inline">
              Comment
            </span>
          </button>

          {/* Share Button */}
          <button className="flex items-center space-x-1 sm:space-x-2 px-2 sm:px-4 py-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300">
            <Share2 className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="font-medium text-xs sm:text-sm hidden sm:inline">
              Share
            </span>
          </button>

          {/* Save Button */}
          <button
            onClick={handleSave}
            disabled={loading}
            className={`flex items-center space-x-1 sm:space-x-2 px-2 sm:px-4 py-2 rounded-lg transition-all duration-300 ${
              saved
                ? "text-scholarfrik-accent bg-scholarfrik-accent/10 dark:bg-scholarfrik-accent/20 hover:bg-scholarfrik-accent/20 dark:hover:bg-scholarfrik-accent/30"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            <Bookmark
              className={`h-4 w-4 sm:h-5 sm:w-5 ${saved ? "fill-current" : ""}`}
              strokeWidth={saved ? 0 : 2}
            />
            <span className="font-medium text-xs sm:text-sm hidden sm:inline">
              {saved ? "Saved" : "Save"}
            </span>
          </button>
        </div>
      </div>

      {/* Pinned Badge */}
      {post.is_pinned && (
        <div className="px-3 sm:px-4 pb-2">
          <div className="inline-flex items-center space-x-1 text-xs text-scholarfrik-accent bg-scholarfrik-accent/10 dark:bg-scholarfrik-accent/20 px-2 py-1 rounded">
            <Pin className="h-3 w-3" />
            <span>Pinned Post</span>
          </div>
        </div>
      )}

      {/* Comments Section */}
      {showComments && (
        <div className="px-3 sm:px-4 pb-4 border-t border-gray-100 dark:border-gray-700 pt-4">
          <CommentSection
            postId={post.id}
            initialCommentsCount={commentsCount}
            onCommentCountChange={(count) => setCommentsCount(count)}
          />
        </div>
      )}
    </div>
  );
}
