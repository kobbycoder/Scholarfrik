"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { Users } from "lucide-react";
import { SidebarCardSkeleton } from "@/components/ui/skeleton";

interface Colleague {
  id: string;
  first_name: string;
  last_name: string;
  profile_picture_url: string | null;
  email: string;
}

export default function ColleaguesSidebar() {
  const { data: session } = useSession();
  const [colleagues, setColleagues] = useState<Colleague[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session?.user?.id) {
      fetchColleagues();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  const fetchColleagues = async () => {
    try {
      const response = await fetch(
        `/api/users/${session?.user?.id}/following?limit=10`
      );
      if (!response.ok) {
        console.error("Failed to fetch colleagues:", await response.text());
        return;
      }

      const data = await response.json();

      // API returns shape: { success: true, data: [...] }
      let users: Colleague[] = [];
      if (Array.isArray(data?.data)) {
        users = data.data;
      } else if (Array.isArray(data?.users)) {
        users = data.users;
      }

      setColleagues(users);
    } catch (error) {
      console.error("Error fetching colleagues:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <SidebarCardSkeleton title items={5} />;
  }

  if (colleagues.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex items-center space-x-2 mb-3">
          <Users className="h-5 w-5 text-scholarfrik-accent" />
          <h3 className="font-semibold text-gray-900">Colleagues</h3>
        </div>
        <p className="text-sm text-gray-500">
          Start following people to see them here
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Users className="h-5 w-5 text-scholarfrik-accent" />
          <h3 className="font-semibold text-gray-900">Colleagues</h3>
        </div>
      </div>
      <ul className="p-2 space-y-1">
        {colleagues.map((colleague) => {
          const fullName = `${colleague.first_name} ${colleague.last_name}`;
          const initials = `${colleague.first_name[0]}${colleague.last_name[0]}`;

          return (
            <li key={colleague.id}>
              <Link
                href={`/profile/${colleague.id}`}
                className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="h-10 w-10 rounded-full bg-scholarfrik-accent flex items-center justify-center text-white font-semibold flex-shrink-0 overflow-hidden">
                  {colleague.profile_picture_url ? (
                    <Image
                      src={colleague.profile_picture_url}
                      alt={fullName}
                      width={40}
                      height={40}
                      className="rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-sm">{initials.toUpperCase()}</span>
                  )}
                </div>
                <span className="text-sm font-medium text-gray-900 truncate">
                  {fullName}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      {colleagues.length >= 10 && (
        <div className="px-4 py-2 border-t border-gray-200">
          <Link
            href={`/profile/${session?.user?.id}/following`}
            className="text-sm text-scholarfrik-accent hover:underline"
          >
            See all
          </Link>
        </div>
      )}
    </div>
  );
}
