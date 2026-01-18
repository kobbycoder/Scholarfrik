"use client";

import { useState, Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { PostWithAuthor } from "@/types/social";
import { likePost, unlikePost, savePost, unsavePost } from "@/actions/social";
import CommentSection from "./CommentSection";
import ImageLightbox from "./ImageLightbox";
import SharePostModal from "./SharePostModal";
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
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [shareModalOpen, setShareModalOpen] = useState(false);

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

  // Handle share button click - opens share modal for external platforms
  const handleShareClick = () => {
    setShareModalOpen(true);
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
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300">
      {/* Post Header */}
      <div className="p-3 sm:p-4 border-b border-gray-100">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
            {/* Author Avatar */}
            <Link href={`/profile/${post.user_id}`} className="flex-shrink-0">
              <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-semibold cursor-pointer hover:ring-2 hover:ring-scholarfrik-accent/30 transition-all overflow-hidden">
                {post.author.profile_picture_url ? (
                  <Image
                    src={post.author.profile_picture_url}
                    alt={`${post.author.first_name} ${post.author.last_name}`}
                    width={48}
                    height={48}
                    className="rounded-full w-full h-full object-cover"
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
                className="font-semibold text-scholarfrik-primary hover:text-scholarfrik-accent transition-colors cursor-pointer"
              >
                {post.author.first_name} {post.author.last_name}
              </Link>
              <div className="flex items-center space-x-2 text-xs text-gray-500">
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
            <Menu.Button className="p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer">
              <MoreVertical className="h-5 w-5 text-gray-600" />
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
                {isOwnPost ? (
                  <>
                    <Menu.Item>
                      {({ active }) => (
                        <button
                          className={`${
                            active ? "bg-gray-100" : ""
                          } flex items-center w-full px-4 py-2 text-sm text-gray-700 cursor-pointer`}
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
                            active ? "bg-gray-100" : ""
                          } flex items-center w-full px-4 py-2 text-sm text-gray-700 cursor-pointer`}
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
                            active ? "bg-red-50" : ""
                          } flex items-center w-full px-4 py-2 text-sm text-red-600 cursor-pointer`}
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
                            active ? "bg-gray-100" : ""
                          } flex items-center w-full px-4 py-2 text-sm text-gray-700 cursor-pointer`}
                        >
                          Report Post
                        </button>
                      )}
                    </Menu.Item>
                    <Menu.Item>
                      {({ active }) => (
                        <button
                          className={`${
                            active ? "bg-gray-100" : ""
                          } flex items-center w-full px-4 py-2 text-sm text-gray-700 cursor-pointer`}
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
        <p className="text-gray-800 whitespace-pre-wrap leading-relaxed text-sm sm:text-base">
          {post.content}
        </p>

        {/* Media URLs */}
        {post.media_urls && post.media_urls.length > 0 && (
          <div className="mt-4">
            {/* Separate images and videos */}
            {(() => {
              const images = post.media_urls.filter(
                (url) =>
                  !url.match(/\.(mp4|webm|mov)$/i) && !url.includes("video")
              );
              const videos = post.media_urls.filter(
                (url) =>
                  url.match(/\.(mp4|webm|mov)$/i) || url.includes("video")
              );

              // Standard height for all media (400px)
              const mediaHeight = "h-96";

              return (
                <>
                  {/* Images Grid */}
                  {images.length > 0 && (
                    <div
                      className={`grid gap-2 ${
                        images.length === 1
                          ? "grid-cols-1"
                          : images.length === 2
                            ? "grid-cols-2"
                            : "grid-cols-2"
                      }`}
                    >
                      {images.slice(0, 4).map((url, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            setLightboxIndex(
                              images.findIndex((img) => img === url)
                            );
                            setLightboxOpen(true);
                          }}
                          className={`relative ${mediaHeight} rounded-lg overflow-hidden bg-gray-100 hover:opacity-90 transition-opacity cursor-pointer group`}
                        >
                          <Image
                            src={url}
                            alt={`Post image ${index + 1}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 50vw, 33vw"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                        </button>
                      ))}
                      {images.length > 4 && (
                        <button
                          onClick={() => {
                            setLightboxIndex(0);
                            setLightboxOpen(true);
                          }}
                          className={`relative ${mediaHeight} rounded-lg overflow-hidden bg-gray-900/80 hover:bg-gray-900/90 transition-colors cursor-pointer flex items-center justify-center text-white font-semibold`}
                        >
                          <span className="text-lg">
                            +{images.length - 4} more
                          </span>
                        </button>
                      )}
                    </div>
                  )}

                  {/* Videos */}
                  {videos.length > 0 && (
                    <div
                      className={`${images.length > 0 ? "mt-2" : ""} grid gap-2 ${
                        videos.length === 1 ? "grid-cols-1" : "grid-cols-1"
                      }`}
                    >
                      {videos.map((url, index) => (
                        <div
                          key={`video-${index}`}
                          className={`relative w-full ${mediaHeight} rounded-lg overflow-hidden bg-gray-100`}
                        >
                          <video
                            src={url}
                            controls
                            className="w-full h-full object-contain"
                            preload="metadata"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        )}

        {/* Image Lightbox */}
        {post.media_urls && (
          <ImageLightbox
            images={post.media_urls.filter(
              (url) =>
                !url.match(/\.(mp4|webm|mov)$/i) && !url.includes("video")
            )}
            initialIndex={lightboxIndex}
            isOpen={lightboxOpen}
            onClose={() => setLightboxOpen(false)}
          />
        )}

        {/* Link Preview */}
        {post.link_url && (
          <a
            href={post.link_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block border border-gray-200 rounded-lg overflow-hidden hover:border-scholarfrik-accent transition-colors cursor-pointer"
          >
            {post.link_image && (
              <div className="relative h-48 bg-gray-100">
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
                <h4 className="font-semibold text-scholarfrik-primary mb-1">
                  {post.link_title}
                </h4>
              )}
              {post.link_description && (
                <p className="text-sm text-gray-600 line-clamp-2">
                  {post.link_description}
                </p>
              )}
              <p className="text-xs text-gray-400 mt-2">{post.link_url}</p>
            </div>
          </a>
        )}
      </div>

      {/* Engagement Stats */}
      <div className="px-3 sm:px-4 py-2 border-t border-gray-100">
        <div className="flex items-center justify-between text-xs sm:text-sm text-gray-600 flex-wrap gap-2">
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
      <div className="px-3 sm:px-4 py-2 sm:py-3 border-t border-gray-100">
        <div className="flex items-center justify-between gap-2 sm:gap-0">
          {/* Like Button */}
          <button
            onClick={handleLike}
            disabled={loading}
            className={`flex items-center space-x-1 sm:space-x-2 px-2 sm:px-4 py-2 rounded-lg transition-all duration-300 ${
              liked
                ? "text-red-500 bg-red-50 hover:bg-red-100"
                : "text-gray-600 hover:bg-gray-100"
            } ${loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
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
            className={`flex items-center space-x-1 sm:space-x-2 px-2 sm:px-4 py-2 rounded-lg transition-all duration-300 cursor-pointer ${
              showComments
                ? "text-scholarfrik-accent bg-scholarfrik-accent/10"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="font-medium text-xs sm:text-sm hidden sm:inline">
              Comment
            </span>
          </button>

          {/* Share Button */}
          <button
            onClick={handleShareClick}
            disabled={loading}
            className="flex items-center space-x-1 sm:space-x-2 px-2 sm:px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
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
                ? "text-scholarfrik-accent bg-scholarfrik-accent/10 hover:bg-scholarfrik-accent/20"
                : "text-gray-600 hover:bg-gray-100"
            } ${loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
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
          <div className="inline-flex items-center space-x-1 text-xs text-scholarfrik-accent bg-scholarfrik-accent/10 px-2 py-1 rounded">
            <Pin className="h-3 w-3" />
            <span>Pinned Post</span>
          </div>
        </div>
      )}

      {/* Comments Section */}
      {showComments && (
        <div className="px-3 sm:px-4 pb-4 border-t border-gray-100 pt-4">
          <CommentSection
            postId={post.id}
            initialCommentsCount={commentsCount}
            onCommentCountChange={(count) => setCommentsCount(count)}
          />
        </div>
      )}

      {/* Share Post Modal */}
      <SharePostModal
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        post={post}
      />
    </div>
  );
}
