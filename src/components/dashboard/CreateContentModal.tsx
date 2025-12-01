"use client";

import BaseModal from "@/components/modal/BaseModal";
import {
  MessageSquare,
  Lightbulb,
  Users,
  Briefcase,
  GraduationCap,
  Trophy,
} from "lucide-react";

type ContentType =
  | "post"
  | "research"
  | "study_group"
  | "opportunity"
  | "achievement"
  | "course";

interface CreateContentModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onSuccess: (type: ContentType) => void;
}

export default function CreateContentModal({
  isOpen,
  onClose,
  onSuccess,
}: CreateContentModalProps) {
  const contentTypes = [
    {
      type: "post" as ContentType,
      icon: MessageSquare,
      title: "Post",
      description: "Share thoughts, questions, or updates",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
    },
    {
      type: "research" as ContentType,
      icon: Lightbulb,
      title: "Research Interest",
      description: "Share your research area and find collaborators",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      textColor: "text-purple-600",
    },
    {
      type: "study_group" as ContentType,
      icon: Users,
      title: "Study Group",
      description: "Create a study group for your courses",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      textColor: "text-green-600",
    },
    {
      type: "opportunity" as ContentType,
      icon: Briefcase,
      title: "Opportunity",
      description: "Share scholarships, internships, or events",
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
      textColor: "text-orange-600",
    },
    {
      type: "achievement" as ContentType,
      icon: Trophy,
      title: "Achievement",
      description: "Celebrate your academic accomplishments",
      color: "from-yellow-500 to-yellow-600",
      bgColor: "bg-yellow-50",
      textColor: "text-yellow-600",
    },
    {
      type: "course" as ContentType,
      icon: GraduationCap,
      title: "Course Review",
      description: "Share insights about courses you've taken",
      color: "from-indigo-500 to-indigo-600",
      bgColor: "bg-indigo-50",
      textColor: "text-indigo-600",
    },
  ];

  const handleSelect = (type: ContentType) => {
    onSuccess(type);
    onClose();
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Create Something New"
      size="lg"
      showCloseButton={true}
    >
      <div className="space-y-4">
        <p className="text-gray-600 text-sm sm:text-base">
          Choose what you&apos;d like to share with the Scholarfrik community
        </p>

        {/* Content Type Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {contentTypes.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.type}
                onClick={() => handleSelect(item.type)}
                className="group relative overflow-hidden rounded-xl border-2 border-gray-200 hover:border-scholarfrik-accent bg-white p-4 sm:p-5 text-left transition-all duration-300 hover:shadow-lg"
              >
                {/* Icon */}
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-lg ${item.bgColor} mb-3 transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className={`h-6 w-6 ${item.textColor}`} />
                </div>

                {/* Content */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1 text-base sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Hover Effect */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                />
              </button>
            );
          })}
        </div>

        {/* Info */}
        <div className="p-3 sm:p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-xs sm:text-sm text-blue-800">
            <strong>Tip:</strong> Share valuable content to build your profile
            and connect with peers!
          </p>
        </div>
      </div>
    </BaseModal>
  );
}
