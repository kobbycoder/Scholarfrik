"use client";

import Image from "next/image";
import { formatDistanceToNow } from "date-fns";
import { Check, CheckCheck } from "lucide-react";

interface MessageBubbleProps {
  id: string;
  content: string;
  sender: {
    id: string;
    first_name: string;
    last_name: string;
    profile_picture_url?: string | null;
  };
  senderId: string;
  currentUserId: string;
  createdAt: string;
  readAt?: string | null;
  editedAt?: string | null;
}

export default function MessageBubble({
  content,
  sender,
  senderId,
  currentUserId,
  createdAt,
  readAt,
  editedAt,
}: MessageBubbleProps) {
  const isOwnMessage = senderId === currentUserId;
  const isRead = !!readAt;

  return (
    <div
      className={`flex items-end space-x-2 mb-4 ${
        isOwnMessage ? "flex-row-reverse space-x-reverse" : ""
      }`}
    >
      {/* Avatar - Only show for other user's messages */}
      {!isOwnMessage && (
        <div className="flex-shrink-0">
          <div className="h-8 w-8 rounded-full bg-scholarfrik-accent flex items-center justify-center text-white text-xs font-semibold overflow-hidden">
            {sender.profile_picture_url ? (
              <Image
                src={sender.profile_picture_url}
                alt={`${sender.first_name} ${sender.last_name}`}
                width={32}
                height={32}
                className="rounded-full object-cover"
              />
            ) : (
              <span>
                {sender.first_name[0]}
                {sender.last_name[0]}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Message Bubble */}
      <div
        className={`flex flex-col max-w-[70%] ${
          isOwnMessage ? "items-end" : "items-start"
        }`}
      >
        {/* Message Content */}
        <div
          className={`rounded-2xl px-4 py-2 ${
            isOwnMessage
              ? "bg-scholarfrik-accent text-white rounded-br-md"
              : "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-md"
          }`}
        >
          <p className="text-sm whitespace-pre-wrap break-words">{content}</p>
        </div>

        {/* Timestamp and Read Status */}
        <div
          className={`flex items-center space-x-1 mt-1 text-xs text-gray-500 dark:text-gray-400 ${
            isOwnMessage ? "flex-row-reverse space-x-reverse" : ""
          }`}
        >
          <span>
            {formatDistanceToNow(new Date(createdAt), { addSuffix: true })}
          </span>
          {editedAt && (
            <span className="italic text-gray-400 dark:text-gray-500">
              (edited)
            </span>
          )}
          {isOwnMessage && (
            <div className="ml-1">
              {isRead ? (
                <CheckCheck className="h-3 w-3 text-blue-500" />
              ) : (
                <Check className="h-3 w-3 text-gray-400" />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
