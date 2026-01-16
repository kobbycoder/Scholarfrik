"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Loader2, Mic, Paperclip } from "lucide-react";

interface MessageInputProps {
  onSend: (content: string) => Promise<void>;
  disabled?: boolean;
  placeholder?: string;
}

export default function MessageInput({
  onSend,
  disabled = false,
  placeholder = "Type a message...",
}: MessageInputProps) {
  const [content, setContent] = useState("");
  const [sending, setSending] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        120
      )}px`;
    }
  }, [content]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || sending || disabled) return;

    const messageContent = content.trim();
    setContent("");
    setSending(true);

    try {
      await onSend(messageContent);
      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    } catch (error) {
      // Restore content on error
      setContent(messageContent);
      console.error("Error sending message:", error);
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-end space-x-1.5 sm:space-x-2 p-2.5 sm:p-3 md:p-4 border-t border-gray-200 bg-white"
    >
      {/* Microphone Button */}
      <button
        type="button"
        className="flex-shrink-0 p-1.5 sm:p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
      >
        <Mic className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
      </button>

      {/* Message Input */}
      <div className="flex-1 relative">
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled || sending}
          rows={1}
          className="w-full px-3 py-2 sm:px-4 sm:py-3 pr-10 sm:pr-12 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent resize-none bg-gray-50 text-gray-900 placeholder-gray-500 text-sm sm:text-base"
          style={{ minHeight: "40px", maxHeight: "120px" }}
        />
      </div>

      {/* Attachment and Send Buttons */}
      <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
        <button
          type="button"
          className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
        >
          <Paperclip className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
        </button>
        <button
          type="submit"
          disabled={!content.trim() || sending || disabled}
          className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-scholarfrik-accent text-white flex items-center justify-center hover:bg-scholarfrik-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {sending ? (
            <Loader2 className="h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
          ) : (
            <Send className="h-4 w-4 sm:h-5 sm:w-5" />
          )}
        </button>
      </div>
    </form>
  );
}
