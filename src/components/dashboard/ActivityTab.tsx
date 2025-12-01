"use client";

import {
  Heart,
  MessageSquare,
  UserPlus,
  Repeat2,
  Clock,
  Eye,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface Activity {
  id: string;
  type: string;
  description: string;
  timestamp: Date;
}

export default function ActivityTab() {
  // This will be populated with real data from API later
  const activities: Activity[] = [];

  const activityIcons: Record<string, React.ElementType> = {
    like_post: Heart,
    comment: MessageSquare,
    follow: UserPlus,
    share: Repeat2,
    view_post: Eye,
    search: Clock,
    profile_view: Eye,
  };

  const activityColors: Record<string, string> = {
    like_post: "bg-red-50 text-red-600",
    comment: "bg-blue-50 text-blue-600",
    follow: "bg-green-50 text-green-600",
    share: "bg-purple-50 text-purple-600",
    view_post: "bg-gray-50 text-gray-600",
    search: "bg-yellow-50 text-yellow-600",
    profile_view: "bg-purple-50 text-purple-600",
  };

  if (activities.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-8 sm:p-12">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No activity yet
          </h3>
          <p className="text-gray-500 text-sm sm:text-base mb-6">
            Start engaging with the community to see your activity here!
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button className="px-4 py-2 bg-scholarfrik-accent text-white rounded-lg font-medium hover:bg-scholarfrik-accent/90 transition-colors text-sm">
              Create a Post
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm">
              Find Students
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {activities.map((activity) => {
        const Icon = activityIcons[activity.type] || Clock;
        const colorClass =
          activityColors[activity.type] || "bg-gray-50 text-gray-600";

        return (
          <div
            key={activity.id}
            className="bg-white border border-gray-200 rounded-xl p-4 hover:border-scholarfrik-accent/50 transition-colors"
          >
            <div className="flex items-start space-x-3">
              <div
                className={`flex-shrink-0 w-10 h-10 rounded-lg ${colorClass} flex items-center justify-center`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900">{activity.description}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {formatDistanceToNow(new Date(activity.timestamp), {
                    addSuffix: true,
                  })}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
