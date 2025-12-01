"use client";

import { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Container from "@/components/shared/Container";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import ConversationList from "@/components/messages/ConversationList";
import MessageBubble from "@/components/messages/MessageBubble";
import MessageInput from "@/components/messages/MessageInput";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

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
    <div className="min-h-screen bg-gray-50">
      <Container>
        <div className="max-w-7xl mx-auto py-6">
          {/* Breadcrumbs */}
          <div className="mb-4">
            <Breadcrumbs
              items={[
                { label: "Messages", href: "/messages" },
                {
                  label: otherUser
                    ? `${otherUser.first_name} ${otherUser.last_name}`
                    : "Conversation",
                  href: `/messages/${conversationId}`,
                },
              ]}
            />
          </div>

          {/* Messages Layout */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="flex h-[calc(100vh-300px)] min-h-[600px]">
              {/* Conversation List - Hidden on mobile when viewing conversation */}
              <div className="hidden md:block w-1/3 border-r border-gray-200 dark:border-gray-700 flex flex-col">
                <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="font-semibold text-gray-900 dark:text-white">
                    Conversations
                  </h2>
                </div>
                <div className="flex-1 overflow-hidden">
                  <ConversationList
                    currentUserId={session.user.id}
                    selectedConversationId={conversationId}
                  />
                </div>
              </div>

              {/* Chat View */}
              <div className="flex-1 flex flex-col">
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Link
                      href="/messages"
                      className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                    >
                      <ArrowLeft className="h-5 w-5" />
                    </Link>
                    {otherUser && (
                      <>
                        <div className="h-10 w-10 rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-semibold overflow-hidden">
                          {otherUser.profile_picture_url ? (
                            <Image
                              src={otherUser.profile_picture_url}
                              alt={`${otherUser.first_name} ${otherUser.last_name}`}
                              width={40}
                              height={40}
                              className="rounded-full object-cover"
                            />
                          ) : (
                            <span>
                              {otherUser.first_name[0]}
                              {otherUser.last_name[0]}
                            </span>
                          )}
                        </div>
                        <div>
                          <Link
                            href={`/profile/${otherUser.id}`}
                            className="font-semibold text-gray-900 dark:text-white hover:text-scholarfrik-accent transition-colors"
                          >
                            {otherUser.first_name} {otherUser.last_name}
                          </Link>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            @{otherUser.email.split("@")[0]}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Messages Container */}
                <div
                  ref={messagesContainerRef}
                  className="flex-1 overflow-y-auto p-4 bg-gray-50 dark:bg-gray-900"
                >
                  {loading ? (
                    <div className="flex items-center justify-center h-full">
                      <Loader2 className="h-6 w-6 animate-spin text-scholarfrik-accent" />
                    </div>
                  ) : messages.length === 0 ? (
                    <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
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
          </div>
        </div>
      </Container>
    </div>
  );
}
