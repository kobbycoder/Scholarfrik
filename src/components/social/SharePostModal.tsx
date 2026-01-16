"use client";

import { useState, useEffect } from "react";
import { 
  Twitter, 
  Facebook, 
  Linkedin, 
  MessageCircle, 
  Link as LinkIcon,
  Copy,
  Check,
  Share2
} from "lucide-react";
import BaseModal from "@/components/modal/BaseModal";
import { PostWithAuthor } from "@/types/social";

interface SharePostModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly post: PostWithAuthor;
}

export default function SharePostModal({
  isOpen,
  onClose,
  post,
}: SharePostModalProps) {
  const [copied, setCopied] = useState(false);
  const [canUseWebShare, setCanUseWebShare] = useState(false);

  useEffect(() => {
    // Check if Web Share API is available (mobile devices)
    if (typeof navigator !== "undefined" && "share" in navigator) {
      setCanUseWebShare(true);
    }
  }, []);

  const postUrl = typeof window !== "undefined" 
    ? `${window.location.origin}/posts/${post.id}`
    : "";
  
  const postTitle = post.content.slice(0, 100) + (post.content.length > 100 ? "..." : "");
  const shareText = `${postTitle} - Shared from Scholarfrik`;

  // Web Share API (mobile native sharing)
  const handleWebShare = async () => {
    if (!canUseWebShare || !navigator.share) return;

    try {
      await navigator.share({
        title: "Check out this post on Scholarfrik",
        text: postTitle,
        url: postUrl,
      });
      onClose();
    } catch (error) {
      // User cancelled or error occurred
      if (error instanceof Error && error.name !== "AbortError") {
        console.error("Error sharing:", error);
      }
    }
  };

  // Copy link to clipboard
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(postUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
      alert("Failed to copy link. Please try again.");
    }
  };

  // Social media share functions
  const shareToTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(postUrl)}`;
    window.open(url, "_blank", "width=550,height=420");
    onClose();
  };

  const shareToFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`;
    window.open(url, "_blank", "width=550,height=420");
    onClose();
  };

  const shareToLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(postUrl)}`;
    window.open(url, "_blank", "width=550,height=420");
    onClose();
  };

  const shareToWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(shareText + " " + postUrl)}`;
    window.open(url, "_blank");
    onClose();
  };

  const shareToTelegram = () => {
    const url = `https://t.me/share/url?url=${encodeURIComponent(postUrl)}&text=${encodeURIComponent(shareText)}`;
    window.open(url, "_blank");
    onClose();
  };

  const socialPlatforms = [
    {
      name: "Twitter",
      icon: Twitter,
      color: "bg-blue-500 hover:bg-blue-600",
      onClick: shareToTwitter,
    },
    {
      name: "Facebook",
      icon: Facebook,
      color: "bg-blue-600 hover:bg-blue-700",
      onClick: shareToFacebook,
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      color: "bg-blue-700 hover:bg-blue-800",
      onClick: shareToLinkedIn,
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      color: "bg-green-500 hover:bg-green-600",
      onClick: shareToWhatsApp,
    },
    {
      name: "Telegram",
      icon: MessageCircle,
      color: "bg-blue-400 hover:bg-blue-500",
      onClick: shareToTelegram,
    },
  ];

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Share Post"
      size="md"
    >
      <div className="space-y-6 py-4">
        {/* Native Share (Mobile) */}
        {canUseWebShare && (
          <div>
            <button
              onClick={handleWebShare}
              className="w-full flex items-center justify-center space-x-3 px-4 py-3 bg-scholarfrik-accent text-white rounded-lg hover:bg-scholarfrik-accent/90 transition-colors font-medium"
            >
              <Share2 className="h-5 w-5" />
              <span>Share via...</span>
            </button>
            <p className="text-xs text-gray-500 text-center mt-2">
              Opens your device&apos;s share menu
            </p>
          </div>
        )}

        {/* Social Media Platforms */}
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            Share to social media
          </h3>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
            {socialPlatforms.map((platform) => {
              const Icon = platform.icon;
              return (
                <button
                  key={platform.name}
                  onClick={platform.onClick}
                  className={`flex flex-col items-center justify-center space-y-2 p-4 ${platform.color} text-white rounded-lg transition-all transform hover:scale-105 active:scale-95`}
                  aria-label={`Share to ${platform.name}`}
                >
                  <Icon className="h-6 w-6" />
                  <span className="text-xs font-medium">{platform.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Copy Link */}
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            Or copy link
          </h3>
          <div className="flex items-center space-x-2">
            <div className="flex-1 flex items-center space-x-2 px-3 py-2 bg-gray-100 rounded-lg border border-gray-200">
              <LinkIcon className="h-4 w-4 text-gray-500 flex-shrink-0" />
              <input
                type="text"
                value={postUrl}
                readOnly
                className="flex-1 bg-transparent text-sm text-gray-700 outline-none truncate"
              />
            </div>
            <button
              onClick={handleCopyLink}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors font-medium ${
                copied
                  ? "bg-green-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  <span className="text-sm">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span className="text-sm hidden sm:inline">Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Post Preview */}
        <div className="pt-4 border-t border-gray-200">
          <div className="text-xs text-gray-500 mb-2">Preview:</div>
          <div className="bg-gray-50 rounded-lg p-3 space-y-2">
            <div className="flex items-center space-x-2">
              {post.author.profile_picture_url && (
                <img
                  src={post.author.profile_picture_url}
                  alt={post.author.first_name}
                  className="h-8 w-8 rounded-full"
                />
              )}
              <div>
                <div className="text-sm font-medium text-gray-900">
                  {post.author.first_name} {post.author.last_name}
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-700 line-clamp-2">
              {post.content}
            </p>
          </div>
        </div>
      </div>
    </BaseModal>
  );
}

