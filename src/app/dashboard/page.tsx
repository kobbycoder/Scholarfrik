"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { compressImage, validateFile, isImageFile } from "@/lib/image-utils";
import Container from "@/components/shared/Container";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import EditProfileModal from "@/components/dashboard/EditProfileModal";
import CreateContentModal from "@/components/dashboard/CreateContentModal";
import CreatePostModal from "@/components/social/CreatePostModal";
import PostsTab from "@/components/dashboard/PostsTab";
import AboutTab from "@/components/dashboard/AboutTab";
import ActivityTab from "@/components/dashboard/ActivityTab";
import {
  Edit,
  Globe,
  MapPin,
  GraduationCap,
  Building2,
  Calendar,
  Plus,
  Loader2,
  Camera,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

type TabType = "posts" | "about" | "activity";

interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  program: string;
  university: string;
  location: string;
  year: string;
  profilePicture?: string;
  coverPicture?: string;
  bio?: string;
  websiteUrl?: string;
  createdAt: Date;
  postsCount: number;
  followingCount: number;
  followersCount: number;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("posts");
  const [postsRefreshTrigger, setPostsRefreshTrigger] = useState(0);
  const profilePictureInputRef = useRef<HTMLInputElement>(null);
  const coverPictureInputRef = useRef<HTMLInputElement>(null);
  const [uploadingProfilePic, setUploadingProfilePic] = useState(false);
  const [uploadingCoverPic, setUploadingCoverPic] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated" && session?.user) {
      fetchUserProfile();
    }
  }, [status, session]);

  const fetchUserProfile = async () => {
    try {
      const response = await fetch("/api/user/profile");
      if (!response.ok) throw new Error("Failed to fetch profile");

      const data = await response.json();

      if (data.user) {
        // Add default stats if not present
        setUserProfile({
          ...data.user,
          postsCount: data.user.postsCount || 0,
          followingCount: data.user.followingCount || 0,
          followersCount: data.user.followersCount || 0,
        });
      }
    } catch (error) {
      console.error("Error fetching user profile:", error);
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-scholarfrik-accent animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!session?.user || !userProfile) {
    return null;
  }

  const user = userProfile;
  const initials = `${user.firstName[0]}${user.lastName[0]}`;

  const tabs = [
    { id: "posts" as TabType, label: "Posts" },
    { id: "about" as TabType, label: "About" },
    { id: "activity" as TabType, label: "Activity" },
  ];

  const handleCreateContent = (type: string) => {
    if (type === "post") {
      setIsPostModalOpen(true);
    }
    // Handle other content types later
  };

  const handleProfilePictureUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateFile(file);
    if (!validation.valid) {
      alert(validation.error || "Invalid file");
      return;
    }

    setUploadingProfilePic(true);

    try {
      // Compress if image
      let fileToUpload = file;
      if (isImageFile(file)) {
        try {
          const compressed = await compressImage(file, {
            maxWidth: 800,
            maxHeight: 800,
            quality: 0.85,
            maxSizeMB: 2,
          });
          fileToUpload = new File([compressed], file.name, {
            type: compressed.type,
          });
        } catch (err) {
          console.warn("Failed to compress image, uploading original:", err);
        }
      }

      // Upload
      const formData = new FormData();
      formData.append("file", fileToUpload);
      formData.append("type", "profile");

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Upload failed");
      }

      const data = await response.json();

      // Update profile
      const updateResponse = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          profilePicture: data.url,
        }),
      });

      if (!updateResponse.ok) {
        throw new Error("Failed to update profile");
      }

      // Refresh profile
      await fetchUserProfile();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to upload");
    } finally {
      setUploadingProfilePic(false);
      if (profilePictureInputRef.current) {
        profilePictureInputRef.current.value = "";
      }
    }
  };

  const handleCoverPictureUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateFile(file);
    if (!validation.valid) {
      alert(validation.error || "Invalid file");
      return;
    }

    setUploadingCoverPic(true);

    try {
      // Compress if image
      let fileToUpload = file;
      if (isImageFile(file)) {
        try {
          const compressed = await compressImage(file, {
            maxWidth: 1920,
            maxHeight: 1080,
            quality: 0.85,
            maxSizeMB: 2,
          });
          fileToUpload = new File([compressed], file.name, {
            type: compressed.type,
          });
        } catch (err) {
          console.warn("Failed to compress image, uploading original:", err);
        }
      }

      // Upload
      const formData = new FormData();
      formData.append("file", fileToUpload);
      formData.append("type", "cover");

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Upload failed");
      }

      const data = await response.json();

      // Update profile
      const updateResponse = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          coverPicture: data.url,
        }),
      });

      if (!updateResponse.ok) {
        throw new Error("Failed to update profile");
      }

      // Refresh profile
      await fetchUserProfile();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to upload");
    } finally {
      setUploadingCoverPic(false);
      if (coverPictureInputRef.current) {
        coverPictureInputRef.current.value = "";
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Container>
        <div className="max-w-4xl mx-auto py-4">
          <Breadcrumbs items={[{ label: "Profile", href: "/dashboard" }]} />
        </div>
        <div className="max-w-4xl mx-auto">
          {/* Floating Create Button */}
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="fixed bottom-6 right-6 z-40 flex items-center space-x-2 px-6 py-3 bg-scholarfrik-accent text-white rounded-full shadow-lg hover:bg-scholarfrik-accent/90 hover:shadow-xl transition-all duration-300 group"
          >
            <Plus className="h-5 w-5 group-hover:rotate-90 transition-transform duration-300" />
            <span className="hidden sm:inline font-medium">Create</span>
          </button>
          {/* Twitter-Style Profile Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-6">
            {/* Cover Photo */}
            <div className="relative h-48 sm:h-64 bg-gradient-to-r from-scholarfrik-primary to-scholarfrik-secondary group">
              {user.coverPicture ? (
                <Image
                  src={user.coverPicture}
                  alt="Cover"
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-white/30 text-sm">Cover Photo</p>
                </div>
              )}
              {/* Edit Cover Photo Overlay */}
              <input
                ref={coverPictureInputRef}
                type="file"
                accept="image/*"
                onChange={handleCoverPictureUpload}
                className="hidden"
                disabled={uploadingCoverPic}
              />
              <button
                onClick={() => coverPictureInputRef.current?.click()}
                disabled={uploadingCoverPic}
                className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer disabled:opacity-50"
                aria-label="Edit cover photo"
              >
                <div className="flex flex-col items-center space-y-2 text-white">
                  <div className="p-3 bg-black/50 rounded-full">
                    {uploadingCoverPic ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <Camera className="h-5 w-5" />
                    )}
                  </div>
                  <span className="text-sm font-medium">
                    {uploadingCoverPic ? "Uploading..." : "Edit cover photo"}
                  </span>
                </div>
              </button>
            </div>

            {/* Profile Content */}
            <div className="px-4 sm:px-6 pb-6">
              {/* Avatar & Edit Button */}
              <div className="flex items-end justify-between -mt-16 sm:-mt-20 mb-4">
                {/* Avatar */}
                <div className="relative group/avatar">
                  <div className="h-24 w-24 sm:h-32 sm:w-32 rounded-full bg-white p-1 shadow-lg">
                    <div className="h-full w-full rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-bold text-2xl sm:text-3xl overflow-hidden relative">
                      {user.profilePicture ? (
                        <Image
                          src={user.profilePicture}
                          alt={user.fullName}
                          width={128}
                          height={128}
                          className="rounded-full object-cover"
                        />
                      ) : (
                        <span>{initials}</span>
                      )}
                      {/* Edit Profile Picture Overlay */}
                      <input
                        ref={profilePictureInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleProfilePictureUpload}
                        className="hidden"
                        disabled={uploadingProfilePic}
                      />
                      <button
                        onClick={() => profilePictureInputRef.current?.click()}
                        disabled={uploadingProfilePic}
                        className="absolute inset-0 bg-black/0 group-hover/avatar:bg-black/50 transition-all duration-200 flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 cursor-pointer rounded-full disabled:opacity-50"
                        aria-label="Edit profile picture"
                      >
                        <div className="p-2 bg-black/50 rounded-full">
                          {uploadingProfilePic ? (
                            <Loader2 className="h-5 w-5 text-white animate-spin" />
                          ) : (
                            <Camera className="h-5 w-5 text-white" />
                          )}
                        </div>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Edit Profile Button */}
                <button
                  onClick={() => setIsEditModalOpen(true)}
                  className="flex items-center space-x-2 px-4 sm:px-6 py-2 border-2 border-scholarfrik-accent text-scholarfrik-accent rounded-full font-semibold hover:bg-scholarfrik-accent/10 transition-all duration-300 text-sm sm:text-base"
                >
                  <Edit className="h-4 w-4" />
                  <span className="hidden sm:inline">Edit Profile</span>
                  <span className="sm:hidden">Edit</span>
                </button>
              </div>

              {/* User Info */}
              <div className="space-y-3">
                {/* Name & Email */}
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    {user.fullName}
                  </h1>
                  <p className="text-gray-500 text-sm sm:text-base">
                    {user.email}
                  </p>
                </div>

                {/* Bio */}
                {user.bio ? (
                  <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                    {user.bio}
                  </p>
                ) : (
                  <p className="text-gray-400 italic text-sm">
                    No bio yet. Click Edit Profile to add one!
                  </p>
                )}

                {/* Meta Information */}
                <div className="flex flex-wrap gap-3 sm:gap-4 text-sm text-gray-600">
                  {user.program && (
                    <div className="flex items-center space-x-1.5">
                      <GraduationCap className="h-4 w-4 text-scholarfrik-accent" />
                      <span>{user.program}</span>
                    </div>
                  )}

                  {user.university && (
                    <div className="flex items-center space-x-1.5">
                      <Building2 className="h-4 w-4 text-scholarfrik-accent" />
                      <span>{user.university}</span>
                    </div>
                  )}

                  {user.location && (
                    <div className="flex items-center space-x-1.5">
                      <MapPin className="h-4 w-4 text-scholarfrik-accent" />
                      <span>{user.location}</span>
                    </div>
                  )}

                  {user.websiteUrl && (
                    <a
                      href={user.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1.5 text-scholarfrik-accent hover:underline"
                    >
                      <Globe className="h-4 w-4" />
                      <span>Website</span>
                    </a>
                  )}

                  {user.createdAt && (
                    <div className="flex items-center space-x-1.5">
                      <Calendar className="h-4 w-4 text-scholarfrik-accent" />
                      <span>
                        Joined{" "}
                        {formatDistanceToNow(new Date(user.createdAt), {
                          addSuffix: true,
                        })}
                      </span>
                    </div>
                  )}
                </div>

                {/* Stats */}
                <div className="flex items-center space-x-6 pt-3 border-t border-gray-100">
                  <div>
                    <span className="font-bold text-gray-900">
                      {user.postsCount || 0}
                    </span>{" "}
                    <span className="text-gray-600 text-sm">Posts</span>
                  </div>
                  <div>
                    <span className="font-bold text-gray-900">
                      {user.followingCount || 0}
                    </span>{" "}
                    <span className="text-gray-600 text-sm">Following</span>
                  </div>
                  <div>
                    <span className="font-bold text-gray-900">
                      {user.followersCount || 0}
                    </span>{" "}
                    <span className="text-gray-600 text-sm">Followers</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Tabs */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {/* Tab Navigation */}
            <div className="flex border-b border-gray-200">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 px-4 py-3 sm:py-4 font-medium transition-colors ${
                    activeTab === tab.id
                      ? "text-scholarfrik-accent border-b-2 border-scholarfrik-accent font-semibold"
                      : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="p-4 sm:p-6">
              {activeTab === "posts" && (
                <PostsTab
                  userId={user.id}
                  onCreatePost={() => setIsPostModalOpen(true)}
                  refreshTrigger={postsRefreshTrigger}
                />
              )}
              {activeTab === "about" && <AboutTab user={user} />}
              {activeTab === "activity" && <ActivityTab />}
            </div>
          </div>

          {/* Modals */}
          <EditProfileModal
            isOpen={isEditModalOpen}
            onClose={() => setIsEditModalOpen(false)}
            initialData={{
              bio: user.bio,
              websiteUrl: user.websiteUrl,
              profilePicture: user.profilePicture,
              coverPicture: user.coverPicture,
            }}
            onSuccess={() => {
              setIsEditModalOpen(false);
              fetchUserProfile(); // Refresh profile data
            }}
          />

          <CreateContentModal
            isOpen={isCreateModalOpen}
            onClose={() => setIsCreateModalOpen(false)}
            onSuccess={handleCreateContent}
          />

          <CreatePostModal
            isOpen={isPostModalOpen}
            onClose={() => setIsPostModalOpen(false)}
            onPostCreated={() => {
              setIsPostModalOpen(false);
              setActiveTab("posts"); // Switch to posts tab
              // Force refresh posts
              setPostsRefreshTrigger((prev) => prev + 1);
            }}
          />
        </div>
      </Container>
    </div>
  );
}
