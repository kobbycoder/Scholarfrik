"use client";

import { useState } from "react";
import { Search, MoreVertical, MessageCircle } from "lucide-react";
import ConversationList from "./ConversationList";

interface MessagesClientProps {
  currentUserId: string;
  userName?: string | null;
}

export default function MessagesClient({
  currentUserId,
  userName = "User",
}: MessagesClientProps) {
  const [activeTab, setActiveTab] = useState<"all" | "groups" | "contacts">(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const firstName = userName?.split(" ")[0] || "User";

  return (
    <div className="min-h-screen bg-white flex">
      {/* Conversation List Sidebar */}
      <div className="w-full md:w-[400px] border-r border-gray-200 flex flex-col bg-white h-screen">
        {/* Header */}
        <div className="p-3 sm:p-4 border-b border-gray-200 bg-white">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <h1 className="text-base sm:text-lg font-semibold text-gray-900">
              Hello, <span className="font-bold">{firstName}</span>
            </h1>
            <div className="flex items-center space-x-1 sm:space-x-2">
              <button
                onClick={() => setShowSearch(!showSearch)}
                className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
              >
                <Search className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
              </button>
              <button className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer">
                <MoreVertical className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Search Input - Shown when search button is clicked */}
          {showSearch && (
            <div className="mb-2 sm:mb-3">
              <div className="relative">
                <Search className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400" />
                <input
                  id="search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search conversations..."
                  className="w-full pl-8 sm:pl-9 pr-3 sm:pr-4 py-1.5 sm:py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent text-sm bg-gray-50"
                  autoFocus
                />
              </div>
            </div>
          )}

          {/* Tabs */}
          <div className="flex space-x-0.5 sm:space-x-1 bg-gray-100 rounded-lg p-0.5 sm:p-1">
            <button
              onClick={() => setActiveTab("all")}
              className={`flex-1 px-2 sm:px-4 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeTab === "all"
                  ? "bg-white text-scholarfrik-accent shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              All Chats
            </button>
            <button
              onClick={() => setActiveTab("groups")}
              className={`flex-1 px-2 sm:px-4 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeTab === "groups"
                  ? "bg-white text-scholarfrik-accent shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Groups
            </button>
            <button
              onClick={() => setActiveTab("contacts")}
              className={`flex-1 px-2 sm:px-4 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeTab === "contacts"
                  ? "bg-white text-scholarfrik-accent shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Contacts
            </button>
          </div>
        </div>

        {/* Conversation List */}
        <div className="flex-1 overflow-hidden">
          {activeTab === "all" && (
            <ConversationList
              currentUserId={currentUserId}
              searchQuery={searchQuery}
              selectedConversationId={undefined}
            />
          )}
          {activeTab === "groups" && (
            <div className="flex flex-col items-center justify-center h-full text-gray-500 p-8">
              <MessageCircle className="h-12 w-12 mb-4 opacity-50" />
              <p className="text-center">No groups yet</p>
            </div>
          )}
          {activeTab === "contacts" && (
            <div className="flex flex-col items-center justify-center h-full text-gray-500 p-8">
              <MessageCircle className="h-12 w-12 mb-4 opacity-50" />
              <p className="text-center">No contacts yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Empty Chat View - Desktop Only */}
      <div className="hidden md:flex flex-1 items-center justify-center bg-gray-50">
        <div className="text-center p-8">
          <div className="text-6xl mb-4">💬</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Select a conversation
          </h3>
          <p className="text-gray-600">
            Choose a conversation from the list to start chatting
          </p>
        </div>
      </div>
    </div>
  );
}
