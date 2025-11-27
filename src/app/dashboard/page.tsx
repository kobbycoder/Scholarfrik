"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Container from "@/components/shared/Container";
import { User, GraduationCap, MapPin, Calendar } from "lucide-react";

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
  bio?: string;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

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
        setUserProfile(data.user);
      }
    } catch (error) {
      console.error("Error fetching user profile:", error);
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-scholarfrik-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading...</p>
        </div>
      </div>
    );
  }

  if (!session?.user) {
    return null;
  }

  if (!userProfile) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <Container>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Unable to Load Profile
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              We couldn&apos;t load your profile data. Please try refreshing the
              page.
            </p>
            <button
              onClick={() => globalThis.location.reload()}
              className="bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white py-2 px-6 rounded-lg font-medium transition-colors"
            >
              Refresh Page
            </button>
          </div>
        </Container>
      </div>
    );
  }

  const user = userProfile;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Container>
        <div className="py-8">
          {/* Welcome Header */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 mb-8">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-scholarfrik-accent rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Welcome back, {user.firstName}!
                </h1>
                <p className="text-gray-600 dark:text-gray-300">
                  Ready to connect with fellow African students?
                </p>
              </div>
            </div>
          </div>

          {/* User Profile Card */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Your Profile
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <User className="h-5 w-5 text-scholarfrik-accent" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Full Name
                    </p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {user.firstName} {user.lastName}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <GraduationCap className="h-5 w-5 text-scholarfrik-accent" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Program
                    </p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {user.program || "Not specified"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-scholarfrik-accent" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Location
                    </p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {user.location || "Not specified"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-scholarfrik-accent" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Academic Year
                    </p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {user.year || "Not specified"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 text-center">
              <div className="w-12 h-12 bg-scholarfrik-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-6 w-6 text-scholarfrik-accent" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Find Students
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                Connect with students in your program or university
              </p>
              <button className="w-full bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white py-2 px-4 rounded-lg font-medium transition-colors cursor-pointer">
                Start Searching
              </button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 text-center">
              <div className="w-12 h-12 bg-scholarfrik-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="h-6 w-6 text-scholarfrik-secondary" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Study Groups
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                Join or create study groups for your courses
              </p>
              <button className="w-full bg-scholarfrik-secondary hover:bg-scholarfrik-secondary/90 text-white py-2 px-4 rounded-lg font-medium transition-colors cursor-pointer">
                Browse Groups
              </button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 text-center">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Research Collaboration
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                Find research partners and academic mentors
              </p>
              <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium transition-colors cursor-pointer">
                Explore Research
              </button>
            </div>
          </div>

          {/* Coming Soon Notice */}
          <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-200 mb-2">
              🚀 Full Platform Coming Soon!
            </h3>
            <p className="text-blue-800 dark:text-blue-300">
              We&apos;re working hard to bring you the complete Scholarfrik
              experience. The full search functionality, study groups, and
              messaging features will be available soon!
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
