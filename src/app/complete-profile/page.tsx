"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import {
  SearchableSelect,
  SelectOption,
} from "@/components/ui/searchable-select";
import { GraduationCap, MapPin, ArrowRight } from "lucide-react";
import { getAllLookupData } from "@/actions/lookup";
import type { Program, AcademicYear, University, City } from "@/types";

export default function CompleteProfilePage() {
  const [formData, setFormData] = useState({
    program: "",
    university: "",
    location: "",
    year: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [programs, setPrograms] = useState<Program[]>([]);
  const [academicYears, setAcademicYears] = useState<AcademicYear[]>([]);
  const [universities, setUniversities] = useState<University[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const router = useRouter();
  const { update } = useSession();

  // Fetch lookup data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAllLookupData();
        setPrograms(data.programs);
        setAcademicYears(data.academicYears);
        setUniversities(data.universities);
        setCities(data.cities);
      } catch (error) {
        console.error("Error loading lookup data:", error);
      } finally {
        setLoadingData(false);
      }
    };

    fetchData();
  }, []);

  // Transform data into SelectOption format
  const programOptions = useMemo<SelectOption[]>(
    () =>
      programs.map((program) => ({
        value: program.name,
        label: program.name,
        subLabel: program.category,
      })),
    [programs]
  );

  const yearOptions = useMemo<SelectOption[]>(
    () =>
      academicYears.map((year) => ({
        value: year.name,
        label: year.name,
      })),
    [academicYears]
  );

  const universityOptions = useMemo<SelectOption[]>(
    () =>
      universities.map((university) => ({
        value: university.name,
        label: university.name,
        subLabel: university.abbreviation || undefined,
      })),
    [universities]
  );

  const cityOptions = useMemo<SelectOption[]>(
    () =>
      cities.map((city) => ({
        value: `${city.name}, ${city.country_name}`,
        label: city.name,
        subLabel: city.country_name,
      })),
    [cities]
  );

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/user/complete-profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to complete profile");
      }

      // Update the session with new profile completion status
      await update({
        profileCompleted: true,
      });

      // Small delay to ensure session is updated
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Redirect to dashboard
      router.push("/dashboard");
      router.refresh();
    } catch (err: unknown) {
      console.error("Profile completion error:", err);
      setError("Failed to complete profile. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center py-6 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full space-y-6 sm:space-y-8">
        <div className="bg-white dark:bg-black rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 md:p-8">
          <div className="text-center mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Complete Your Profile
            </h1>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 px-2">
              Please provide your academic information to access the platform
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 sm:p-4">
                <p className="text-xs sm:text-sm text-red-800 dark:text-red-200">
                  {error}
                </p>
              </div>
            )}

            {/* Academic Information */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                Academic Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label
                    htmlFor="program"
                    className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2"
                  >
                    Program of Study *
                  </label>
                  <SearchableSelect
                    options={programOptions}
                    value={formData.program}
                    onChange={(value) => handleSelectChange("program", value)}
                    placeholder={
                      loadingData
                        ? "Loading programs..."
                        : "Select your program"
                    }
                    disabled={loadingData}
                    icon={<GraduationCap className="h-4 w-4" />}
                    name="program"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="year"
                    className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2"
                  >
                    Academic Year *
                  </label>
                  <SearchableSelect
                    options={yearOptions}
                    value={formData.year}
                    onChange={(value) => handleSelectChange("year", value)}
                    placeholder={
                      loadingData
                        ? "Loading academic years..."
                        : "Select your year"
                    }
                    disabled={loadingData}
                    name="year"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label
                    htmlFor="university"
                    className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2"
                  >
                    University/Institution *
                  </label>
                  <SearchableSelect
                    options={universityOptions}
                    value={formData.university}
                    onChange={(value) =>
                      handleSelectChange("university", value)
                    }
                    placeholder={
                      loadingData
                        ? "Loading universities..."
                        : "Select your university"
                    }
                    disabled={loadingData}
                    icon={<GraduationCap className="h-4 w-4" />}
                    name="university"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="location"
                    className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2"
                  >
                    Location *
                  </label>
                  <SearchableSelect
                    options={cityOptions}
                    value={formData.location}
                    onChange={(value) => handleSelectChange("location", value)}
                    placeholder={
                      loadingData
                        ? "Loading locations..."
                        : "Select your location"
                    }
                    disabled={loadingData}
                    icon={<MapPin className="h-4 w-4" />}
                    name="location"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading || loadingData}
              className="w-full bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-semibold transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span className="text-sm sm:text-base">Completing...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <span className="text-sm sm:text-base">Complete Profile</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
