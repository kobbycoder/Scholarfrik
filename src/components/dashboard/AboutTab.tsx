"use client";

interface AboutTabProps {
  readonly user: {
    program?: string;
    university?: string;
    location?: string;
    year?: string;
    bio?: string;
  };
  isOwnProfile?: boolean;
}

export default function AboutTab({ user }: AboutTabProps) {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Info Section - Mobile optimized */}
      <div>
        <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 px-1">
          Info
        </h3>
        <div className="space-y-2 sm:space-y-3">
          {user.program && (
            <div className="flex items-start space-x-2 sm:space-x-3 px-1">
              <span className="text-lg sm:text-xl">🎓</span>
              <p className="text-sm sm:text-base text-gray-900 flex-1">
                <span className="font-medium">{user.program}</span>
                {user.year && (
                  <>
                    {" "}
                    | <span className="text-gray-600">{user.year}</span>
                  </>
                )}
              </p>
            </div>
          )}

          {user.university && (
            <div className="flex items-start space-x-2 sm:space-x-3 px-1">
              <span className="text-lg sm:text-xl">🏛️</span>
              <p className="text-sm sm:text-base text-gray-900 flex-1">
                <span className="font-medium">{user.university}</span>
              </p>
            </div>
          )}

          {user.location && (
            <div className="flex items-start space-x-2 sm:space-x-3 px-1">
              <span className="text-lg sm:text-xl">📍</span>
              <p className="text-sm sm:text-base text-gray-900 flex-1">
                <span className="font-medium">{user.location}</span>
              </p>
            </div>
          )}

          {user.bio && (
            <div className="flex items-start space-x-2 sm:space-x-3 px-1">
              <span className="text-lg sm:text-xl">💡</span>
              <p className="text-sm sm:text-base text-gray-900 flex-1 leading-relaxed">
                {user.bio}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
