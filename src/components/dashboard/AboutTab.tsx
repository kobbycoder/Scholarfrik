"use client";

import {
  GraduationCap,
  Building2,
  MapPin,
  Calendar,
  Trophy,
  BookOpen,
  Lightbulb,
  Target,
} from "lucide-react";

interface AboutTabProps {
  readonly user: {
    program?: string;
    university?: string;
    location?: string;
    year?: string;
    bio?: string;
  };
}

export default function AboutTab({ user }: AboutTabProps) {
  return (
    <div className="space-y-6">
      {/* Bio Section */}
      {user.bio && (
        <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
            <BookOpen className="h-5 w-5 mr-2 text-scholarfrik-accent" />
            About
          </h3>
          <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
            {user.bio}
          </p>
        </div>
      )}

      {/* Academic Information */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <GraduationCap className="h-5 w-5 mr-2 text-scholarfrik-accent" />
          Academic Information
        </h3>

        <div className="space-y-4">
          {user.program && (
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-500">Program of Study</p>
                <p className="font-medium text-gray-900">{user.program}</p>
              </div>
            </div>
          )}

          {user.university && (
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
                <Building2 className="h-5 w-5 text-purple-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-500">University</p>
                <p className="font-medium text-gray-900">{user.university}</p>
              </div>
            </div>
          )}

          {user.location && (
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center">
                <MapPin className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-500">Location</p>
                <p className="font-medium text-gray-900">{user.location}</p>
              </div>
            </div>
          )}

          {user.year && (
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-orange-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-500">Academic Year</p>
                <p className="font-medium text-gray-900">{user.year}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Achievements - Coming Soon */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Trophy className="h-5 w-5 mr-2 text-scholarfrik-accent" />
          Achievements
        </h3>
        <div className="text-center py-8">
          <Trophy className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 text-sm">
            No achievements added yet. Start sharing your accomplishments!
          </p>
        </div>
      </div>

      {/* Research Interests - Coming Soon */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Lightbulb className="h-5 w-5 mr-2 text-scholarfrik-accent" />
          Research Interests
        </h3>
        <div className="text-center py-8">
          <Lightbulb className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 text-sm">
            No research interests added yet. Share what you&apos;re working on!
          </p>
        </div>
      </div>

      {/* Networking Goals - Coming Soon */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Target className="h-5 w-5 mr-2 text-scholarfrik-accent" />
          Networking Goals
        </h3>
        <div className="text-center py-8">
          <Target className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 text-sm">
            No networking goals set yet. Define your connection objectives!
          </p>
        </div>
      </div>
    </div>
  );
}
