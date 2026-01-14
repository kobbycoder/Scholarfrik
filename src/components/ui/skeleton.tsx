import { cn } from "@/lib/utils";

// =====================================================
// Base Skeleton Component
// =====================================================

interface SkeletonProps {
  className?: string;
  variant?: "default" | "circular" | "rounded";
  width?: string | number;
  height?: string | number;
}

export function Skeleton({
  className,
  variant = "default",
  width,
  height,
}: SkeletonProps) {
  const variantClasses = {
    default: "rounded",
    circular: "rounded-full",
    rounded: "rounded-lg",
  };

  return (
    <div
      className={cn(
        "animate-pulse bg-gray-200 dark:bg-gray-700",
        variantClasses[variant],
        className
      )}
      style={{
        width: width
          ? typeof width === "number"
            ? `${width}px`
            : width
          : undefined,
        height: height
          ? typeof height === "number"
            ? `${height}px`
            : height
          : undefined,
      }}
    />
  );
}

// =====================================================
// Post Card Skeleton
// =====================================================

interface PostCardSkeletonProps {
  className?: string;
  showMedia?: boolean;
}

export function PostCardSkeleton({
  className,
  showMedia = false,
}: PostCardSkeletonProps) {
  return (
    <div
      className={cn(
        "bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700",
        className
      )}
    >
      {/* Header */}
      <div className="p-3 sm:p-4 border-b border-gray-100 dark:border-gray-700">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
            <Skeleton
              variant="circular"
              width={40}
              height={40}
              className="sm:w-12 sm:h-12 flex-shrink-0"
            />
            <div className="flex-1 min-w-0 space-y-2">
              <Skeleton height={16} width="40%" />
              <Skeleton height={12} width="60%" />
            </div>
          </div>
          <Skeleton width={24} height={24} variant="rounded" />
        </div>
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4 space-y-3">
        <div className="space-y-2">
          <Skeleton height={16} width="100%" />
          <Skeleton height={16} width="95%" />
          <Skeleton height={16} width="80%" />
        </div>

        {/* Media */}
        {showMedia && (
          <div className="grid grid-cols-2 gap-2 mt-4">
            <Skeleton height={200} variant="rounded" />
            <Skeleton height={200} variant="rounded" />
          </div>
        )}
      </div>

      {/* Engagement Stats */}
      <div className="px-3 sm:px-4 py-2 border-t border-gray-100 dark:border-gray-700">
        <Skeleton height={14} width="30%" />
      </div>

      {/* Action Buttons */}
      <div className="px-3 sm:px-4 py-2 sm:py-3 border-t border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between gap-2">
          <Skeleton height={36} width="20%" variant="rounded" />
          <Skeleton height={36} width="20%" variant="rounded" />
          <Skeleton height={36} width="20%" variant="rounded" />
          <Skeleton height={36} width="20%" variant="rounded" />
        </div>
      </div>
    </div>
  );
}

// =====================================================
// Post Feed Skeleton (Multiple Posts)
// =====================================================

interface PostFeedSkeletonProps {
  count?: number;
  className?: string;
  showMedia?: boolean;
}

export function PostFeedSkeleton({
  count = 3,
  className,
  showMedia = false,
}: PostFeedSkeletonProps) {
  return (
    <div className={cn("space-y-4 sm:space-y-6", className)}>
      {Array.from({ length: count }).map((_, index) => (
        <PostCardSkeleton
          key={index}
          showMedia={showMedia && index % 3 === 0}
        />
      ))}
    </div>
  );
}

// =====================================================
// User/Profile Skeleton
// =====================================================

interface UserSkeletonProps {
  showDescription?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function UserSkeleton({
  showDescription = false,
  size = "md",
  className,
}: UserSkeletonProps) {
  const sizeClasses = {
    sm: { avatar: 32, name: 14, desc: 12 },
    md: { avatar: 40, name: 16, desc: 14 },
    lg: { avatar: 48, name: 18, desc: 14 },
  };

  const sizes = sizeClasses[size];

  return (
    <div className={cn("flex items-center space-x-2 sm:space-x-3", className)}>
      <Skeleton
        variant="circular"
        width={sizes.avatar}
        height={sizes.avatar}
        className="flex-shrink-0"
      />
      <div className="flex-1 min-w-0 space-y-1.5">
        <Skeleton height={sizes.name} width="60%" />
        {showDescription && <Skeleton height={sizes.desc} width="80%" />}
      </div>
    </div>
  );
}

// =====================================================
// User List Skeleton
// =====================================================

interface UserListSkeletonProps {
  count?: number;
  showDescription?: boolean;
  className?: string;
}

export function UserListSkeleton({
  count = 5,
  showDescription = false,
  className,
}: UserListSkeletonProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {Array.from({ length: count }).map((_, index) => (
        <UserSkeleton key={index} showDescription={showDescription} />
      ))}
    </div>
  );
}

// =====================================================
// Sidebar Card Skeleton
// =====================================================

interface SidebarCardSkeletonProps {
  title?: boolean;
  items?: number;
  className?: string;
}

export function SidebarCardSkeleton({
  title = true,
  items = 3,
  className,
}: SidebarCardSkeletonProps) {
  return (
    <div
      className={cn(
        "bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden",
        className
      )}
    >
      {title && (
        <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
          <Skeleton height={18} width="40%" />
        </div>
      )}
      <div className="p-2 space-y-1">
        {Array.from({ length: items }).map((_, index) => (
          <div key={index} className="px-3 py-2">
            <UserSkeleton size="sm" />
          </div>
        ))}
      </div>
    </div>
  );
}

// =====================================================
// Profile Header Skeleton
// =====================================================

export function ProfileHeaderSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
      {/* Cover Photo */}
      <div className="relative h-48 sm:h-64 bg-gray-200 dark:bg-gray-700">
        <Skeleton
          height="100%"
          width="100%"
          variant="rounded"
          className="rounded-none"
        />
      </div>

      {/* Profile Content */}
      <div className="px-4 sm:px-6 pb-6">
        <div className="flex items-end justify-between -mt-16 sm:-mt-20 mb-4">
          <Skeleton
            variant="circular"
            width={96}
            height={96}
            className="sm:w-32 sm:h-32"
          />
          <Skeleton height={40} width={120} variant="rounded" />
        </div>

        <div className="space-y-3">
          <div className="space-y-2">
            <Skeleton height={28} width="40%" />
            <Skeleton height={16} width="30%" />
          </div>
          <Skeleton height={16} width="100%" />
          <Skeleton height={16} width="80%" />

          {/* Meta Info */}
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Skeleton height={16} width={100} variant="rounded" />
            <Skeleton height={16} width={120} variant="rounded" />
            <Skeleton height={16} width={90} variant="rounded" />
          </div>

          {/* Stats */}
          <div className="flex items-center space-x-6 pt-3 border-t border-gray-100 dark:border-gray-700">
            <Skeleton height={20} width={60} />
            <Skeleton height={20} width={60} />
            <Skeleton height={20} width={60} />
          </div>
        </div>
      </div>
    </div>
  );
}

// =====================================================
// Search Input Skeleton
// =====================================================

export function SearchInputSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <Skeleton
        height={40}
        width="100%"
        variant="rounded"
        className="rounded-full"
      />
    </div>
  );
}

// =====================================================
// Post Something Card Skeleton
// =====================================================

export function PostSomethingCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4 mb-4 sm:mb-6">
      <div className="flex items-center space-x-2 sm:space-x-3">
        <Skeleton
          variant="circular"
          width={32}
          height={32}
          className="sm:w-10 sm:h-10 flex-shrink-0"
        />
        <Skeleton
          height={40}
          width="100%"
          variant="rounded"
          className="rounded-full"
        />
        <Skeleton
          width={32}
          height={32}
          variant="rounded"
          className="flex-shrink-0"
        />
      </div>
    </div>
  );
}

// =====================================================
// Table Skeleton
// =====================================================

interface TableSkeletonProps {
  rows?: number;
  columns?: number;
  className?: string;
}

export function TableSkeleton({
  rows = 5,
  columns = 4,
  className,
}: TableSkeletonProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {/* Header */}
      <div className="flex space-x-4 pb-2 border-b border-gray-200 dark:border-gray-700">
        {Array.from({ length: columns }).map((_, index) => (
          <Skeleton key={index} height={16} width="100%" />
        ))}
      </div>
      {/* Rows */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex space-x-4 py-2">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <Skeleton key={colIndex} height={16} width="100%" />
          ))}
        </div>
      ))}
    </div>
  );
}

// =====================================================
// Student Card Skeleton
// =====================================================

export function StudentCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
      <div className="flex items-start space-x-3">
        <Skeleton
          variant="circular"
          width={48}
          height={48}
          className="flex-shrink-0"
        />
        <div className="flex-1 min-w-0 space-y-2">
          <Skeleton height={18} width="60%" />
          <Skeleton height={14} width="80%" />
          <Skeleton height={14} width="50%" />
          <Skeleton
            height={32}
            width="100%"
            variant="rounded"
            className="mt-2"
          />
        </div>
      </div>
    </div>
  );
}

// =====================================================
// Student List Skeleton
// =====================================================

interface StudentListSkeletonProps {
  count?: number;
  className?: string;
}

export function StudentListSkeleton({
  count = 5,
  className,
}: StudentListSkeletonProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {Array.from({ length: count }).map((_, index) => (
        <StudentCardSkeleton key={index} />
      ))}
    </div>
  );
}

// =====================================================
// Trending Topics Skeleton
// =====================================================

export function TrendingTopicsSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
      <div className="mb-4">
        <Skeleton height={20} width="40%" />
      </div>
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="flex items-center justify-between p-3">
            <div className="flex items-center space-x-3 flex-1">
              <Skeleton width={20} height={20} variant="rounded" />
              <Skeleton height={16} width="40%" />
            </div>
            <Skeleton height={20} width={60} variant="rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

// =====================================================
// Comment Skeleton
// =====================================================

export function CommentSkeleton() {
  return (
    <div className="flex items-start space-x-3 py-3">
      <Skeleton
        variant="circular"
        width={32}
        height={32}
        className="flex-shrink-0"
      />
      <div className="flex-1 space-y-2">
        <Skeleton height={16} width="30%" />
        <Skeleton height={14} width="100%" />
        <Skeleton height={14} width="80%" />
      </div>
    </div>
  );
}

// =====================================================
// Comment List Skeleton
// =====================================================

interface CommentListSkeletonProps {
  count?: number;
  className?: string;
}

export function CommentListSkeleton({
  count = 3,
  className,
}: CommentListSkeletonProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {Array.from({ length: count }).map((_, index) => (
        <CommentSkeleton key={index} />
      ))}
    </div>
  );
}

// =====================================================
// Conversation List Skeleton
// =====================================================

export function ConversationListSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
        >
          <Skeleton
            variant="circular"
            width={48}
            height={48}
            className="flex-shrink-0"
          />
          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex items-center justify-between">
              <Skeleton height={16} width="40%" />
              <Skeleton height={12} width={60} variant="rounded" />
            </div>
            <Skeleton height={14} width="80%" />
          </div>
        </div>
      ))}
    </div>
  );
}

// =====================================================
// Grid Skeleton
// =====================================================

interface GridSkeletonProps {
  items?: number;
  columns?: 1 | 2 | 3 | 4;
  className?: string;
}

export function GridSkeleton({
  items = 6,
  columns = 3,
  className,
}: GridSkeletonProps) {
  const gridCols = {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <div className={cn("grid gap-4 sm:gap-6", gridCols[columns], className)}>
      {Array.from({ length: items }).map((_, index) => (
        <div
          key={index}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 sm:p-6"
        >
          <div className="space-y-3">
            <Skeleton height={20} width="60%" />
            <Skeleton height={16} width="100%" />
            <Skeleton height={16} width="80%" />
          </div>
        </div>
      ))}
    </div>
  );
}
