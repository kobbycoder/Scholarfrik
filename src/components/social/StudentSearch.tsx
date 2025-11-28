"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import StudentCard from "./StudentCard";
import { searchStudents } from "@/actions/social";
import { Search, Loader2, Users } from "lucide-react";

type SearchType = "search" | "suggested";

interface Student {
  id: string;
  first_name: string;
  last_name: string;
  profile_picture_url: string | null;
  email: string;
  program_name?: string;
  university_name?: string;
  country_name?: string;
  city_name?: string;
  mutual_connections_count?: number;
  match_reason?: string;
}

interface StudentSearchProps {
  initialType?: SearchType;
}

export default function StudentSearch({
  initialType = "suggested",
}: StudentSearchProps) {
  const { data: session } = useSession();
  const currentUserId = session?.user?.id;

  const [searchType, setSearchType] = useState<SearchType>(initialType);
  const [searchText, setSearchText] = useState("");
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load students
  const loadStudents = async () => {
    setLoading(true);
    setError(null);

    const result = await searchStudents({
      type: searchType,
      search_text: searchText || undefined,
      limit: 20,
    });

    if (result.success && result.data) {
      setStudents(result.data);
    } else {
      setError(result.error?.message || "Failed to load students");
    }

    setLoading(false);
  };

  // Load on mount and when search type changes
  useEffect(() => {
    loadStudents();
  }, [searchType]);

  // Handle search submit
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchText.trim()) {
      setSearchType("search");
      loadStudents();
    }
  };

  // Handle follow change
  const handleFollowChange = () => {
    // Optionally refresh the list
    loadStudents();
  };

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Search className="h-6 w-6 text-scholarfrik-accent" />
          <h3 className="text-xl font-bold text-scholarfrik-primary">
            {searchType === "suggested"
              ? "Suggested Connections"
              : "Search Students"}
          </h3>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="flex space-x-3">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search by name, program, or university..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent outline-none transition-all"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-scholarfrik-accent text-white rounded-lg hover:bg-scholarfrik-accent/90 transition-colors font-medium"
            >
              Search
            </button>
          </div>

          {/* Toggle View */}
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={() => {
                setSearchType("suggested");
                setSearchText("");
              }}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                searchType === "suggested"
                  ? "bg-scholarfrik-accent text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Suggested for You
            </button>
            <button
              type="button"
              onClick={() => setSearchType("search")}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                searchType === "search"
                  ? "bg-scholarfrik-accent text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Search All
            </button>
          </div>
        </form>
      </div>

      {/* Results */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Loader2 className="h-12 w-12 animate-spin text-scholarfrik-accent mx-auto mb-4" />
            <p className="text-gray-600">
              {searchType === "suggested"
                ? "Finding students for you..."
                : "Searching..."}
            </p>
          </div>
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={loadStudents}
            className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      ) : students.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <Users className="h-16 w-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            {searchType === "suggested"
              ? "No suggestions yet"
              : "No students found"}
          </h3>
          <p className="text-gray-600 text-sm">
            {searchType === "suggested"
              ? "We'll show you personalized suggestions once more students join"
              : "Try adjusting your search or use different keywords"}
          </p>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-600">
              {students.length} {students.length === 1 ? "student" : "students"}{" "}
              found
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {students.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                currentUserId={currentUserId}
                onFollowChange={handleFollowChange}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
