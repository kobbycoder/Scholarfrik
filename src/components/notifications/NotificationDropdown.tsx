"use client";

import { useState, useEffect, Fragment } from "react";
import { Menu, Transition } from "@headlessui/react";
import { Bell, Loader2, Check } from "lucide-react";
import NotificationItem from "./NotificationItem";
import { getNotifications, markAllNotificationsRead } from "@/actions/social";
import { NotificationWithActor } from "@/types/social";

interface NotificationDropdownProps {
  className?: string;
}

export default function NotificationDropdown({
  className = "",
}: NotificationDropdownProps) {
  const [notifications, setNotifications] = useState<NotificationWithActor[]>(
    []
  );
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Load notifications
  const loadNotifications = async () => {
    setLoading(true);

    const result = await getNotifications({
      limit: 20,
      unread_only: false,
    });

    if (result.success && result.data) {
      setNotifications(result.data.data);
      setUnreadCount(result.data.unread_count);
    }

    setLoading(false);
  };

  // Load on mount
  useEffect(() => {
    loadNotifications();
  }, []);

  // Load when dropdown opens
  useEffect(() => {
    if (isOpen) {
      loadNotifications();
    }
  }, [isOpen]);

  // Mark notification as read
  const handleMarkAsRead = (notificationId: string) => {
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.id === notificationId ? { ...notif, is_read: true } : notif
      )
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));
  };

  // Mark all as read
  const handleMarkAllAsRead = async () => {
    const result = await markAllNotificationsRead();

    if (result.success) {
      setNotifications((prev) =>
        prev.map((notif) => ({ ...notif, is_read: true }))
      );
      setUnreadCount(0);
    }
  };

  return (
    <Menu as="div" className={`relative ${className}`}>
      {({ open }) => {
        // Update isOpen state when menu opens/closes
        if (open !== isOpen) {
          setIsOpen(open);
        }

        return (
          <>
            {/* Bell Button */}
            <Menu.Button className="relative p-2 rounded-full hover:bg-scholarfrik-secondary/20 transition-all duration-300 group">
              <Bell
                className={`h-5 w-5 ${
                  open
                    ? "text-scholarfrik-accent"
                    : "text-scholarfrik-white group-hover:text-scholarfrik-accent"
                } transition-colors duration-300`}
              />

              {/* Unread Badge */}
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </Menu.Button>

            {/* Dropdown */}
            <Transition
              as={Fragment}
              enter="transition ease-out duration-200"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-150"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <Menu.Items className="absolute right-0 mt-2 w-96 origin-top-right bg-white rounded-xl shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none overflow-hidden z-50">
                {/* Header */}
                <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between bg-gray-50">
                  <h3 className="text-lg font-bold text-scholarfrik-primary flex items-center">
                    <Bell className="h-5 w-5 mr-2" />
                    Notifications
                  </h3>

                  {/* Mark all as read */}
                  {unreadCount > 0 && (
                    <button
                      onClick={handleMarkAllAsRead}
                      className="text-xs text-scholarfrik-accent hover:text-scholarfrik-accent/80 font-medium flex items-center space-x-1 transition-colors"
                    >
                      <Check className="h-3 w-3" />
                      <span>Mark all read</span>
                    </button>
                  )}
                </div>

                {/* Notifications List */}
                <div className="max-h-[500px] overflow-y-auto">
                  {loading && notifications.length === 0 ? (
                    <div className="py-12 text-center">
                      <Loader2 className="h-8 w-8 animate-spin text-scholarfrik-accent mx-auto mb-2" />
                      <p className="text-sm text-gray-600">
                        Loading notifications...
                      </p>
                    </div>
                  ) : notifications.length === 0 ? (
                    <div className="py-12 text-center">
                      <Bell className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-600 font-medium mb-1">
                        No notifications yet
                      </p>
                      <p className="text-sm text-gray-500">
                        We&apos;ll notify you when something happens
                      </p>
                    </div>
                  ) : (
                    <>
                      {notifications.map((notification) => (
                        <Menu.Item key={notification.id}>
                          {() => (
                            <NotificationItem
                              notification={notification}
                              onRead={handleMarkAsRead}
                            />
                          )}
                        </Menu.Item>
                      ))}
                    </>
                  )}
                </div>

                {/* Footer */}
                {notifications.length > 0 && (
                  <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
                    <button className="text-sm text-scholarfrik-accent hover:text-scholarfrik-accent/80 font-medium w-full text-center transition-colors">
                      View all notifications
                    </button>
                  </div>
                )}
              </Menu.Items>
            </Transition>
          </>
        );
      }}
    </Menu>
  );
}
