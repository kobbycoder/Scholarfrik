"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { MessageCircle, Loader2 } from "lucide-react";

interface Conversation {
  id: string;
  created_at: string;
  updated_at: string;
  last_message_at?: string | null;
  other_user: {
    id: string;
    first_name: string;
    last_name: string;
    profile_picture_url?: string | null;
    email: string;
  };
  last_message?: {
    id: string;
    content: string;
    sender_id: string;
    created_at: string;
    read_at?: string | null;
  } | null;
  unread_count: number;
}

interface ConversationListProps {
  currentUserId: string;
  selectedConversationId?: string;
}

export default function ConversationList({
  selectedConversationId,
}: ConversationListProps) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchConversations();
    // Poll for new conversations every 30 seconds
    const interval = setInterval(fetchConversations, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchConversations = async () => {
    try {
      const response = await fetch("/api/conversations");
      if (!response.ok) throw new Error("Failed to fetch conversations");

      const data = await response.json();
      if (data.success) {
        setConversations(data.data);
        setError(null);
      }
    } catch (err) {
      console.error("Error fetching conversations:", err);
      setError("Failed to load conversations");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-6 w-6 animate-spin text-scholarfrik-accent" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full text-red-500">
        <p>{error}</p>
      </div>
    );
  }

  if (conversations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-500 dark:text-gray-400 p-8">
        <MessageCircle className="h-12 w-12 mb-4 opacity-50" />
        <p className="text-center">No conversations yet</p>
        <p className="text-sm text-center mt-2">
          Start a conversation from a user&apos;s profile
        </p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto">
      {conversations.map((conversation) => {
        const otherUser = conversation.other_user;
        const isSelected = conversation.id === selectedConversationId;
        const hasUnread = conversation.unread_count > 0;
        const lastMessagePreview = conversation.last_message
          ? conversation.last_message.content.length > 50
            ? conversation.last_message.content.substring(0, 50) + "..."
            : conversation.last_message.content
          : "No messages yet";

        return (
          <Link
            key={conversation.id}
            href={`/messages/${conversation.id}`}
            className={`block p-4 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${
              isSelected ? "bg-scholarfrik-accent/5" : ""
            }`}
          >
            <div className="flex items-start space-x-3">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="h-12 w-12 rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-semibold overflow-hidden">
                  {otherUser.profile_picture_url ? (
                    <Image
                      src={otherUser.profile_picture_url}
                      alt={`${otherUser.first_name} ${otherUser.last_name}`}
                      width={48}
                      height={48}
                      className="rounded-full object-cover"
                    />
                  ) : (
                    <span>
                      {otherUser.first_name[0]}
                      {otherUser.last_name[0]}
                    </span>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                    {otherUser.first_name} {otherUser.last_name}
                  </h3>
                  {conversation.last_message && (
                    <span className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0 ml-2">
                      {formatDistanceToNow(
                        new Date(conversation.last_message.created_at),
                        { addSuffix: true }
                      )}
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <p
                    className={`text-sm truncate ${
                      hasUnread
                        ? "font-medium text-gray-900 dark:text-white"
                        : "text-gray-600 dark:text-gray-400"
                    }`}
                  >
                    {lastMessagePreview}
                  </p>
                  {hasUnread && (
                    <span className="flex-shrink-0 ml-2 h-5 w-5 rounded-full bg-scholarfrik-accent text-white text-xs font-semibold flex items-center justify-center">
                      {conversation.unread_count > 9
                        ? "9+"
                        : conversation.unread_count}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
