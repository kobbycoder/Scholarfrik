"use client";

import Image from "next/image";
import Link from "next/link";
import { NotificationWithActor } from "@/types/social";
import { formatDistanceToNow } from "date-fns";
import {
  Heart,
  MessageCircle,
  UserPlus,
  Reply,
  Share2,
  Mail,
} from "lucide-react";

interface NotificationItemProps {
  notification: NotificationWithActor;
  onRead?: (notificationId: string) => void;
}

export default function NotificationItem({
  notification,
  onRead,
}: NotificationItemProps) {
  const handleClick = () => {
    if (!notification.is_read && onRead) {
      onRead(notification.id);
    }
  };

  // Get icon based on notification type
  const getIcon = () => {
    const iconClass = "h-4 w-4";

    switch (notification.notification_type) {
      case "like":
        return <Heart className={`${iconClass} text-red-500`} />;
      case "comment":
        return <MessageCircle className={`${iconClass} text-blue-500`} />;
      case "reply":
        return <Reply className={`${iconClass} text-purple-500`} />;
      case "follow":
        return <UserPlus className={`${iconClass} text-green-500`} />;
      case "mention":
        return <MessageCircle className={`${iconClass} text-orange-500`} />;
      case "share":
        return <Share2 className={`${iconClass} text-indigo-500`} />;
      case "message":
        return <Mail className={`${iconClass} text-blue-600`} />;
      default:
        return <MessageCircle className={`${iconClass} text-gray-500`} />;
    }
  };

  // Get notification message
  const getMessage = () => {
    const actorName = `${notification.actor?.first_name} ${notification.actor?.last_name}`;

    switch (notification.notification_type) {
      case "like":
        return (
          <>
            <strong>{actorName}</strong> liked your post
          </>
        );
      case "comment":
        return (
          <>
            <strong>{actorName}</strong> commented on your post
          </>
        );
      case "reply":
        return (
          <>
            <strong>{actorName}</strong> replied to your comment
          </>
        );
      case "follow":
        return (
          <>
            <strong>{actorName}</strong> started following you
          </>
        );
      case "mention":
        return (
          <>
            <strong>{actorName}</strong> mentioned you in a comment
          </>
        );
      case "share":
        return (
          <>
            <strong>{actorName}</strong> shared your post
          </>
        );
      case "message":
        return (
          <>
            <strong>{actorName}</strong> sent you a message
          </>
        );
      default:
        return (
          <>
            <strong>{actorName}</strong> interacted with your content
          </>
        );
    }
  };

  // Get link to the relevant content
  const getLink = () => {
    if (notification.notification_type === "follow") {
      return `/profile/${notification.actor_id}`;
    }

    if (
      notification.notification_type === "message" &&
      notification.target_id
    ) {
      return `/messages/${notification.target_id}`;
    }

    // For now, just link to discover page
    return "/discover";
  };

  return (
    <Link
      href={getLink()}
      onClick={handleClick}
      className={`block px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 ${
        !notification.is_read ? "bg-blue-50" : ""
      }`}
    >
      <div className="flex items-start space-x-3">
        {/* Actor Avatar */}
        <div className="flex-shrink-0">
          <div className="h-10 w-10 rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-semibold">
            {notification.actor?.profile_picture_url ? (
              <Image
                src={notification.actor.profile_picture_url}
                alt={`${notification.actor?.first_name} ${notification.actor?.last_name}`}
                width={40}
                height={40}
                className="rounded-full"
              />
            ) : (
              <span>
                {notification.actor?.first_name?.[0]}
                {notification.actor?.last_name?.[0]}
              </span>
            )}
          </div>
        </div>

        {/* Notification Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <p className="text-sm text-gray-800">{getMessage()}</p>

            {/* Icon */}
            <div className="flex-shrink-0 ml-2">{getIcon()}</div>
          </div>

          {/* Content Preview for messages */}
          {notification.notification_type === "message" &&
            notification.content && (
              <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                {notification.content}
              </p>
            )}

          {/* Timestamp */}
          <p className="text-xs text-gray-500 mt-1">
            {formatDistanceToNow(new Date(notification.created_at), {
              addSuffix: true,
            })}
          </p>
        </div>

        {/* Unread Indicator */}
        {!notification.is_read && (
          <div className="flex-shrink-0">
            <div className="h-2 w-2 bg-scholarfrik-accent rounded-full"></div>
          </div>
        )}
      </div>
    </Link>
  );
}
