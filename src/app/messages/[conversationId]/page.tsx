"use client";

import { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Container from "@/components/shared/Container";
import ConversationList from "@/components/messages/ConversationList";
import MessageBubble from "@/components/messages/MessageBubble";
import MessageInput from "@/components/messages/MessageInput";
import { ArrowLeft, Loader2, Video, Phone, MoreVertical } from "lucide-react";
import Link from "next/link";
import { generateUsername } from "@/lib/username-utils";

interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  created_at: string;
  read_at?: string | null;
  edited_at?: string | null;
  sender: {
    id: string;
    first_name: string;
    last_name: string;
    profile_picture_url?: string | null;
  };
}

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
}

export default function ConversationPage() {
  const params = useParams();
  const { data: session } = useSession();
  const conversationId = params.conversationId as string;

  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const isInitialLoad = useRef(true);
  const lastMessageCountRef = useRef(0);

  // Scroll to bottom only on initial load or when new messages are added
  useEffect(() => {
    if (isInitialLoad.current && messages.length > 0) {
      // Initial load - scroll to bottom
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "auto" });
        isInitialLoad.current = false;
        lastMessageCountRef.current = messages.length;
      }, 100);
    } else if (messages.length > lastMessageCountRef.current) {
      // New messages added - check if user is near bottom before scrolling
      const container = messagesContainerRef.current;
      if (container) {
        const isNearBottom =
          container.scrollHeight -
            container.scrollTop -
            container.clientHeight <
          200; // Within 200px of bottom

        if (isNearBottom) {
          // User is near bottom, scroll to show new message
          setTimeout(() => {
            messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
          }, 100);
        }
      }
      lastMessageCountRef.current = messages.length;
    }
  }, [messages]);

  // Fetch conversation and messages
  useEffect(() => {
    if (!conversationId || !session?.user?.id) return;

    // Reset scroll state when conversation changes
    isInitialLoad.current = true;
    lastMessageCountRef.current = 0;

    fetchConversation();
    fetchMessages();

    // Poll for new messages every 5 seconds
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, [conversationId, session?.user?.id]);

  const fetchConversation = async () => {
    try {
      const response = await fetch(`/api/conversations/${conversationId}`);
      if (!response.ok) throw new Error("Failed to fetch conversation");

      const data = await response.json();
      if (data.success) {
        setConversation(data.data);
      }
    } catch (err) {
      console.error("Error fetching conversation:", err);
      setError("Failed to load conversation");
    }
  };

  const fetchMessages = async () => {
    try {
      const response = await fetch(
        `/api/conversations/${conversationId}/messages?limit=100`
      );
      if (!response.ok) throw new Error("Failed to fetch messages");

      const data = await response.json();
      if (data.success) {
        setMessages(data.data);
        setError(null);
      }
    } catch (err) {
      console.error("Error fetching messages:", err);
      setError("Failed to load messages");
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (content: string) => {
    if (!conversationId || sending) return;

    setSending(true);
    try {
      const response = await fetch(
        `/api/conversations/${conversationId}/messages`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ content }),
        }
      );

      if (!response.ok) throw new Error("Failed to send message");

      const data = await response.json();
      if (data.success) {
        // Add new message to list
        setMessages((prev) => [...prev, data.data]);
        // Refresh conversation to update last_message_at
        fetchConversation();
        // Scroll to bottom after sending message
        setTimeout(() => {
          messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    } catch (err) {
      console.error("Error sending message:", err);
      alert("Failed to send message. Please try again.");
      throw err;
    } finally {
      setSending(false);
    }
  };

  if (!session?.user) {
    return null;
  }

  if (loading && !conversation) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-scholarfrik-accent" />
      </div>
    );
  }

  if (error && !conversation) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Container>
          <div className="max-w-7xl mx-auto py-6">
            <div className="text-center text-red-500">
              <p>{error}</p>
              <Link
                href="/messages"
                className="mt-4 inline-block text-scholarfrik-accent hover:underline"
              >
                Back to Messages
              </Link>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  const otherUser = conversation?.other_user;

  return (
    <div className="min-h-screen bg-white flex">
      {/* Conversation List - Hidden on mobile when viewing conversation */}
      <div className="hidden md:flex md:w-[400px] border-r border-gray-200 flex-col bg-white h-screen">
        <div className="p-4 border-b border-gray-200 bg-white">
          <h2 className="font-semibold text-gray-900">Conversations</h2>
        </div>
        <div className="flex-1 overflow-hidden">
          <ConversationList
            currentUserId={session.user.id}
            selectedConversationId={conversationId}
          />
        </div>
      </div>

      {/* Chat View */}
      <div className="flex-1 flex flex-col h-screen bg-white">
        {/* Chat Header */}
        <div className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 border-b border-gray-200 bg-white flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center space-x-1.5 sm:space-x-2 md:space-x-3 flex-1 min-w-0">
            <Link
              href="/messages"
              className="md:hidden p-2 sm:p-2.5 hover:bg-gray-100 active:bg-gray-200 rounded-full transition-colors cursor-pointer flex-shrink-0 -ml-1 sm:ml-0"
            >
              <ArrowLeft className="h-5 w-5 sm:h-5 sm:w-5 text-gray-700" />
            </Link>
            {otherUser && (
              <>
                <div className="relative flex-shrink-0">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-semibold overflow-hidden">
                    {otherUser.profile_picture_url ? (
                      <Image
                        src={otherUser.profile_picture_url}
                        alt={`${otherUser.first_name} ${otherUser.last_name}`}
                        width={32}
                        height={32}
                        className="rounded-full object-cover sm:w-10 sm:h-10"
                      />
                    ) : (
                      <span className="text-xs sm:text-sm">
                        {otherUser.first_name[0]}
                        {otherUser.last_name[0]}
                      </span>
                    )}
                  </div>
                  {/* Online status indicator - green dot */}
                  <div className="absolute bottom-0 right-0 h-2 w-2 sm:h-3 sm:w-3 bg-green-500 border border-white sm:border-2 sm:border-white rounded-full"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/profile/${otherUser.id}`}
                    className="text-xs sm:text-sm md:text-base font-semibold text-gray-900 hover:text-scholarfrik-accent transition-colors block truncate leading-tight"
                  >
                    <span className="hidden sm:inline">
                      {otherUser.first_name} {otherUser.last_name}
                    </span>
                    <span className="sm:hidden">{otherUser.first_name}</span>
                  </Link>
                  <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5">
                    <p className="text-[9px] sm:text-[10px] md:text-xs text-gray-500 truncate">
                      @
                      {otherUser.username ||
                        generateUsername(otherUser.first_name)}
                    </p>
                    <span className="text-[9px] sm:text-[10px] md:text-xs text-green-600 font-medium whitespace-nowrap">
                      • Online
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
          <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
            <button className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer">
              <Video className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
            </button>
            <button className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer">
              <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
            </button>
            <button className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer">
              <MoreVertical className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Messages Container */}
        <div
          ref={messagesContainerRef}
          className="flex-1 overflow-y-auto p-3 sm:p-4 bg-white"
        >
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <Loader2 className="h-6 w-6 animate-spin text-scholarfrik-accent" />
            </div>
          ) : messages.length === 0 ? (
            <div className="flex items-center justify-center h-full text-gray-500">
              <div className="text-center">
                <p>No messages yet</p>
                <p className="text-sm mt-2">Start the conversation!</p>
              </div>
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  id={message.id}
                  content={message.content}
                  sender={message.sender}
                  senderId={message.sender_id}
                  currentUserId={session.user.id}
                  createdAt={message.created_at}
                  readAt={message.read_at}
                  editedAt={message.edited_at}
                />
              ))}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Message Input */}
        <MessageInput
          onSend={handleSendMessage}
          disabled={sending || !conversation}
        />
      </div>
    </div>
  );
}
