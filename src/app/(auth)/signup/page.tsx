"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  SearchableSelect,
  SelectOption,
} from "@/components/ui/searchable-select";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { getAllLookupData } from "@/actions/lookup";
import type { Program, AcademicYear, University, City } from "@/types";
import Image from "next/image";
import { useModal } from "@/hooks/useModal";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    program: "",
    university: "",
    location: "",
    year: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [academicYears, setAcademicYears] = useState<AcademicYear[]>([]);
  const [universities, setUniversities] = useState<University[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const router = useRouter();
  const modal = useModal();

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

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      modal.showError(
        "Passwords Don't Match",
        "Please make sure both password fields match."
      );
      setIsLoading(false);
      return;
    }

    try {
      // Show loading modal
      modal.showLoading(
        "Creating Account...",
        "Please wait while we set up your account."
      );

      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password,
          program: formData.program,
          university: formData.university,
          location: formData.location,
          year: formData.year,
        }),
      });

      const data = await response.json();

      // Stop loading modal
      modal.stopLoading();

      if (!response.ok) {
        console.error("Signup error:", data);

        // Handle specific error codes with modals
        if (data.error?.code === "EMAIL_NOT_VERIFIED") {
          modal.showWarning(
            "Email Not Verified",
            data.error?.message ||
              "An account with this email exists but is not verified. Please check your email for the verification link."
          );
          // Redirect to verification page after showing message
          setTimeout(() => {
            router.push(
              `/verify-email/pending?email=${encodeURIComponent(formData.email)}`
            );
          }, 2000);
        } else if (data.error?.code === "EMAIL_EXISTS") {
          modal.showError(
            "Email Already Exists",
            data.error?.message ||
              "An account with this email already exists. Please login instead or use a different email address."
          );
        } else if (data.error?.code === "INVALID_PASSWORD") {
          modal.showError(
            "Invalid Password",
            data.error?.message ||
              "Password must be at least 8 characters with uppercase, lowercase, number, and special character."
          );
        } else if (data.error?.code === "INVALID_EMAIL") {
          modal.showError(
            "Invalid Email",
            data.error?.message || "Please enter a valid email address."
          );
        } else if (data.error?.code === "MISSING_FIELDS") {
          modal.showError(
            "Missing Information",
            data.error?.message || "Please fill in all required fields."
          );
        } else {
          modal.showError(
            "Signup Failed",
            data.error?.message || "Failed to create account. Please try again."
          );
        }
        setIsLoading(false);
        return;
      }

      console.log("Signup successful:", data);

      // Success - show success modal then redirect
      modal.showSuccess(
        "Account Created!",
        "Your account has been created successfully. Please check your email to verify your account.",
        3
      );

      // Redirect to verification page after a short delay
      setTimeout(() => {
        router.push(
          `/verify-email/pending?email=${encodeURIComponent(formData.email)}`
        );  
      }, 1500);
    } catch (err: unknown) {
      console.error("Signup error:", err);
      modal.stopLoading();
      modal.showError(
        "Connection Error",
        "Failed to create account. Please check your internet connection and try again."
      );
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);

    try {
      await signIn("google", {
        callbackUrl: "/complete-profile",
      });
    } catch (err: unknown) {
      console.error("Google sign-in error:", err);
      modal.showError(
        "Google Sign-In Failed",
        "Failed to sign in with Google. Please try again or use email signup."
      );
      setIsGoogleLoading(false);
    }
  };

  return (
    <div>
      <div className="text-center mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Join Scholarfrik
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 px-2">
          Create your account and connect with African students worldwide
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        {/* Personal Information */}
        <div className="space-y-3 sm:space-y-4">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
            Personal Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label
                htmlFor="firstName"
                className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2"
              >
                First Name *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Enter your first name"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="lastName"
                className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2"
              >
                Last Name *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Enter your last name"
                />
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2"
            >
              Email Address *
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="w-full pl-10 pr-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Enter your email address"
              />
            </div>
          </div>
        </div>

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
                  loadingData ? "Loading programs..." : "Select your program"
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
                  loadingData ? "Loading academic years..." : "Select your year"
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
                onChange={(value) => handleSelectChange("university", value)}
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
                  loadingData ? "Loading locations..." : "Select your location"
                }
                disabled={loadingData}
                icon={<MapPin className="h-4 w-4" />}
                name="location"
                required
              />
            </div>
          </div>
        </div>

        {/* Password Section */}
        <div className="space-y-3 sm:space-y-4">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
            Security
          </h3>

          <div>
            <label
              htmlFor="password"
              className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2"
            >
              Password *
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                required
                value={formData.password}
                onChange={handleInputChange}
                className="w-full pl-10 pr-12 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Create a strong password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2"
            >
              Confirm Password *
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                name="confirmPassword"
                required
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className="w-full pl-10 pr-12 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Confirm your password"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 text-white py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-semibold transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span className="text-sm sm:text-base">Creating Account...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <span className="text-sm sm:text-base">Create Account</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          )}
        </Button>

        {/* Login Link */}
        <div className="text-center">
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-scholarfrik-accent hover:underline font-medium"
            >
              Sign in here
            </Link>
          </p>
        </div>
      </form>

      {/* Social Signup Options */}
      <div className="mt-6 sm:mt-8">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300 dark:border-gray-600" />
          </div>
          <div className="relative flex justify-center text-xs sm:text-sm">
            <span className="px-2 bg-white dark:bg-black text-gray-500">
              Or sign up with
            </span>
          </div>
        </div>

        <div className="mt-4 sm:mt-6 grid grid-cols-1 gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleGoogleSignIn}
            disabled={isGoogleLoading || isLoading}
            className="w-full text-gray-900 dark:text-white py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGoogleLoading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-gray-900 dark:border-white border-t-transparent rounded-full animate-spin" />
                <span>Signing up...</span>
              </div>
            ) : (
              <>
                <Image
                  src="/images/google.png"
                  alt="Google"
                  width={20}
                  height={20}
                />
                Continue with Google
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
