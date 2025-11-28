"use client";

import { useState, useRef } from "react";
import { Send, X } from "lucide-react";

interface CommentInputProps {
  onSubmit: (content: string) => Promise<void>;
  placeholder?: string;
  replyingTo?: string | null;
  onCancelReply?: () => void;
  autoFocus?: boolean;
}

export default function CommentInput({
  onSubmit,
  placeholder = "Write a comment...",
  replyingTo,
  onCancelReply,
  autoFocus = false,
}: CommentInputProps) {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!content.trim() || loading) return;

    setLoading(true);
    try {
      await onSubmit(content.trim());
      setContent("");
      if (onCancelReply) onCancelReply();
    } catch (error) {
      console.error("Error submitting comment:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Submit on Cmd/Ctrl + Enter
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      {/* Reply indicator */}
      {replyingTo && (
        <div className="flex items-center justify-between mb-2 px-3 py-2 bg-blue-50 rounded-lg text-sm">
          <span className="text-blue-700">
            Replying to <strong>{replyingTo}</strong>
          </span>
          <button
            type="button"
            onClick={onCancelReply}
            className="text-blue-600 hover:text-blue-800 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Input */}
      <div className="flex items-end space-x-2">
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            autoFocus={autoFocus}
            rows={1}
            maxLength={1000}
            className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent resize-none outline-none transition-all"
            style={{
              minHeight: "44px",
              maxHeight: "120px",
              overflowY: content.length > 100 ? "auto" : "hidden",
            }}
          />

          {/* Character count */}
          {content.length > 800 && (
            <span
              className={`absolute bottom-2 right-14 text-xs ${
                content.length > 950
                  ? "text-red-500 font-semibold"
                  : "text-gray-400"
              }`}
            >
              {content.length}/1000
            </span>
          )}
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={!content.trim() || loading}
          className={`px-4 py-3 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 ${
            content.trim() && !loading
              ? "bg-scholarfrik-accent text-white hover:bg-scholarfrik-accent/90 hover:shadow-lg"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          {loading ? (
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
          ) : (
            <Send className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Hint */}
      <p className="text-xs text-gray-500 mt-2 ml-1">
        Press Cmd/Ctrl + Enter to post
      </p>
    </form>
  );
}
