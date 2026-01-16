"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { MessageCircle, Mic } from "lucide-react";
import { ConversationListSkeleton } from "@/components/ui/skeleton";
import { generateUsername } from "@/lib/username-utils";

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
    username?: string | null;
  };
  last_message?: {
    id: string;
    content: string;
    sender_id: string;
    created_at: string;
    read_at?: string | null;
    message_type?: string;
  } | null;
  unread_count: number;
}

interface ConversationListProps {
  currentUserId: string;
  selectedConversationId?: string;
  searchQuery?: string;
}

export default function ConversationList({
  selectedConversationId,
  searchQuery = "",
}: ConversationListProps) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchConversations();
    // Poll for new conversations every 30 seconds
    const interval = setInterval(fetchConversations, 30000);
    return () => clearInterval(interval);
  }, [searchQuery]);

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
      <div className="p-4">
        <ConversationListSkeleton count={5} />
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
      <div className="flex flex-col items-center justify-center h-full text-gray-500 p-8">
        <MessageCircle className="h-12 w-12 mb-4 opacity-50" />
        <p className="text-center">No conversations yet</p>
        <p className="text-sm text-center mt-2">
          Start a conversation from a user&apos;s profile
        </p>
      </div>
    );
  }

  // Format timestamp helper
  const formatTimestamp = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      // Today - show time
      return format(date, "h:mm a");
    } else if (diffInHours < 48) {
      // Yesterday
      return "Yesterday";
    } else if (diffInHours < 168) {
      // This week - show day name
      return format(date, "EEEE");
    } else {
      // Older - show date
      return format(date, "d MMM");
    }
  };

  // Filter conversations based on search query
  const filteredConversations = conversations.filter((conv) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    const fullName =
      `${conv.other_user.first_name} ${conv.other_user.last_name}`.toLowerCase();
    return fullName.includes(query);
  });

  return (
    <div className="h-full overflow-y-auto">
      {filteredConversations.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full text-gray-500 p-8">
          <MessageCircle className="h-12 w-12 mb-4 opacity-50" />
          <p className="text-center">
            {searchQuery ? "No conversations found" : "No conversations yet"}
          </p>
        </div>
      ) : (
        filteredConversations.map((conversation) => {
          const otherUser = conversation.other_user;
          const isSelected = conversation.id === selectedConversationId;
          const hasUnread = conversation.unread_count > 0;
          const lastMessage = conversation.last_message;

          let lastMessagePreview = "No messages yet";
          let showMessageIcon = false;

          if (lastMessage) {
            if (
              lastMessage.message_type === "voice" ||
              lastMessage.content.includes("Voice message")
            ) {
              lastMessagePreview = "Voice message";
              showMessageIcon = true;
            } else if (
              lastMessage.message_type === "sticker" ||
              lastMessage.content.includes("Sticker")
            ) {
              lastMessagePreview = "Sticker";
            } else {
              lastMessagePreview =
                lastMessage.content.length > 50
                  ? lastMessage.content.substring(0, 50) + "..."
                  : lastMessage.content;
            }
          }

          return (
            <Link
              key={conversation.id}
              href={`/messages/${conversation.id}`}
              className={`block px-3 sm:px-4 py-2.5 sm:py-3 hover:bg-gray-50 transition-colors cursor-pointer border-b border-gray-100 ${
                isSelected ? "bg-scholarfrik-accent/5" : ""
              }`}
            >
              <div className="flex items-start space-x-2 sm:space-x-3">
                {/* Avatar */}
                <div className="flex-shrink-0 relative">
                  <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-semibold overflow-hidden">
                    {otherUser.profile_picture_url ? (
                      <Image
                        src={otherUser.profile_picture_url}
                        alt={`${otherUser.first_name} ${otherUser.last_name}`}
                        width={48}
                        height={48}
                        className="rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-sm">
                        {otherUser.first_name[0]}
                        {otherUser.last_name[0]}
                      </span>
                    )}
                  </div>
                  {/* Online status indicator - could be added later */}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5 sm:mb-1">
                    <div className="flex items-center space-x-1.5 sm:space-x-2 flex-1 min-w-0">
                      <h3
                        className={`text-xs sm:text-sm md:text-base font-semibold truncate leading-tight ${
                          hasUnread ? "text-gray-900" : "text-gray-900"
                        }`}
                      >
                        <span className="hidden sm:inline">{otherUser.first_name} {otherUser.last_name}</span>
                        <span className="sm:hidden">{otherUser.first_name}</span>
                      </h3>
                      {/* Pin icon - could be added later for pinned chats */}
                      {/* <Pin className="h-3 w-3 text-gray-400 flex-shrink-0" /> */}
                    </div>
                    {lastMessage && (
                      <span className="text-[9px] sm:text-[10px] md:text-xs text-gray-500 flex-shrink-0 ml-1 sm:ml-2">
                        {formatTimestamp(lastMessage.created_at)}
                      </span>
                    )}
                  </div>
                  <p className="text-[9px] sm:text-[10px] md:text-xs text-gray-500 truncate mb-0.5 sm:mb-1">
                    @{otherUser.username || generateUsername(otherUser.first_name)}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1.5 sm:space-x-2 flex-1 min-w-0">
                      {showMessageIcon && (
                        <Mic className="h-3 w-3 text-gray-400 flex-shrink-0" />
                      )}
                      <p
                        className={`text-xs sm:text-sm truncate ${
                          hasUnread
                            ? "font-medium text-gray-900"
                            : "text-gray-500"
                        }`}
                      >
                        {lastMessagePreview}
                      </p>
                    </div>
                    {hasUnread && (
                      <span className="flex-shrink-0 ml-1 sm:ml-2 h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-scholarfrik-accent text-white text-[10px] sm:text-xs font-semibold flex items-center justify-center">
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
        })
      )}
    </div>
  );
}
