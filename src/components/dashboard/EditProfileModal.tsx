"use client";

import { useState, useEffect, useRef } from "react";
import BaseModal from "@/components/modal/BaseModal";
import { Globe, FileText, Loader2, CheckCircle2, XCircle } from "lucide-react";
import { validateUsernameFormat } from "@/lib/username-utils";

interface EditProfileModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly initialData: {
    bio?: string;
    websiteUrl?: string;
    profilePicture?: string;
    coverPicture?: string;
    username?: string;
  };
  readonly onSuccess: () => void;
}

export default function EditProfileModal({
  isOpen,
  onClose,
  initialData,
  onSuccess,
}: EditProfileModalProps) {
  const [bio, setBio] = useState(initialData.bio || "");
  const [websiteUrl, setWebsiteUrl] = useState(initialData.websiteUrl || "");
  const [username, setUsername] = useState(initialData.username || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [usernameStatus, setUsernameStatus] = useState<{
    checking: boolean;
    available?: boolean;
    error?: string;
  }>({ checking: false });
  const usernameTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Reset username status when modal opens/closes
  useEffect(() => {
    if (!isOpen) {
      setUsernameStatus({ checking: false });
      if (usernameTimeoutRef.current) {
        clearTimeout(usernameTimeoutRef.current);
      }
    }
    // Initialize username from initialData
    if (isOpen) {
      setUsername(initialData.username || "");
    }
  }, [isOpen, initialData.username]);

  const maxBioLength = 500;
  const remainingChars = maxBioLength - bio.length;

  const getCharCountColor = () => {
    if (remainingChars < 50) return "text-red-500";
    if (remainingChars < 100) return "text-yellow-600";
    return "text-gray-500";
  };

  const checkUsernameAvailability = async (newUsername: string) => {
    const trimmed = newUsername.trim();
    const currentUsername = initialData.username?.trim();

    // Skip check if username hasn't changed
    if (trimmed === currentUsername) {
      setUsernameStatus({ checking: false, available: true });
      return;
    }

    if (!trimmed || trimmed.length < 3) {
      setUsernameStatus({ checking: false });
      return;
    }

    // Validate format first
    const formatValidation = validateUsernameFormat(trimmed);
    if (!formatValidation.valid) {
      setUsernameStatus({
        checking: false,
        available: false,
        error: formatValidation.error,
      });
      return;
    }

    setUsernameStatus({ checking: true });

    try {
      const response = await fetch(
        `/api/user/check-username?username=${encodeURIComponent(trimmed)}`
      );
      const data = await response.json();

      setUsernameStatus({
        checking: false,
        available: data.available,
        error: data.error,
      });
    } catch (err) {
      setUsernameStatus({
        checking: false,
        available: false,
        error: "Failed to check username",
      });
      console.error("Error checking username:", err);
    }
  };

  const handleUsernameChange = (value: string) => {
    setUsername(value);

    // Clear previous timeout
    if (usernameTimeoutRef.current) {
      clearTimeout(usernameTimeoutRef.current);
    }

    // Debounce username check
    usernameTimeoutRef.current = setTimeout(() => {
      checkUsernameAvailability(value);
    }, 500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation
    if (!bio.trim()) {
      setError("Bio is required");
      return;
    }

    if (bio.length > maxBioLength) {
      setError(`Bio must be ${maxBioLength} characters or less`);
      return;
    }

    if (websiteUrl?.trim()) {
      try {
        new URL(websiteUrl);
      } catch {
        setError(
          "Please enter a valid website URL (e.g., https://example.com)"
        );
        return;
      }
    }

    // Validate username if provided
    if (username?.trim()) {
      const trimmed = username.trim();
      const formatValidation = validateUsernameFormat(trimmed);
      if (!formatValidation.valid) {
        setError(formatValidation.error || "Invalid username format");
        return;
      }

      // Check availability if changed
      const currentUsername = initialData.username?.trim();
      if (trimmed !== currentUsername) {
        if (usernameStatus.checking) {
          setError("Please wait while we check username availability");
          return;
        }
        if (usernameStatus.available === false) {
          setError("Username is already taken");
          return;
        }
      }
    }

    setLoading(true);

    try {
      const response = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bio: bio.trim(),
          websiteUrl: websiteUrl.trim() || null,
          username: username.trim() || null,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to update profile");
      }

      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={loading ? () => {} : onClose}
      title="Edit Profile"
      size="lg"
      showCloseButton={!loading}
      preventClose={loading}
      footer={
        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end space-y-reverse space-y-2 sm:space-y-0 sm:space-x-3">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="w-full sm:w-auto px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors font-medium disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="edit-profile-form"
            disabled={loading || !bio.trim()}
            className={`w-full sm:w-auto px-6 py-2.5 rounded-lg bg-scholarfrik-accent text-white font-medium transition-all duration-300 ${
              loading || !bio.trim()
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-scholarfrik-accent/90 hover:shadow-lg cursor-pointer"
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Saving...
              </span>
            ) : (
              "Save Changes"
            )}
          </button>
        </div>
      }
    >
      <form
        id="edit-profile-form"
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        {/* Error Message */}
        {error && (
          <div className="p-3 sm:p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Username Field (Optional) */}
        <div>
          <label
            htmlFor="username"
            className="flex items-center text-sm font-medium text-gray-700 mb-2"
          >
            <FileText className="h-4 w-4 mr-1.5 text-scholarfrik-accent" />
            Username
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm">
              @
            </span>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => handleUsernameChange(e.target.value)}
              placeholder="JohnSchola"
              pattern="[a-zA-Z][a-zA-Z0-9_]{2,29}"
              title="3-30 characters, must start with a letter, only letters, numbers, and underscores"
              className={`w-full pl-8 pr-10 p-3 sm:p-3.5 border rounded-lg focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent outline-none text-sm sm:text-base ${
                usernameStatus.checking
                  ? "border-gray-300"
                  : usernameStatus.available === true
                    ? "border-green-500"
                    : usernameStatus.available === false &&
                        username !== initialData.username
                      ? "border-red-500"
                      : "border-gray-300"
              }`}
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              {usernameStatus.checking && (
                <Loader2 className="h-4 w-4 text-gray-400 animate-spin" />
              )}
              {!usernameStatus.checking &&
                usernameStatus.available === true &&
                username !== initialData.username && (
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                )}
              {!usernameStatus.checking &&
                usernameStatus.available === false &&
                username !== initialData.username && (
                  <XCircle className="h-4 w-4 text-red-500" />
                )}
            </div>
          </div>
          {usernameStatus.error && (
            <p className="mt-1 text-xs text-red-600">{usernameStatus.error}</p>
          )}
          {usernameStatus.available === false &&
            !usernameStatus.error &&
            username !== initialData.username && (
              <p className="mt-1 text-xs text-red-600">
                Username is already taken
              </p>
            )}
          {usernameStatus.available === true &&
            username !== initialData.username && (
              <p className="mt-1 text-xs text-green-600">
                Username is available
              </p>
            )}
          <p className="text-xs text-gray-500 mt-1.5">
            Optional - Leave empty to use FirstNameSchola format
          </p>
        </div>

        {/* Bio Field (Required) */}
        <div>
          <label
            htmlFor="bio"
            className="flex items-center text-sm font-medium text-gray-700 mb-2"
          >
            <FileText className="h-4 w-4 mr-1.5 text-scholarfrik-accent" />
            Bio <span className="text-red-500 ml-1">*</span>
          </label>
          <textarea
            id="bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell us about yourself, your academic interests, and goals..."
            className="w-full min-h-[120px] sm:min-h-[150px] p-3 sm:p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent resize-none outline-none text-sm sm:text-base"
            maxLength={maxBioLength}
            required
          />
          <div className="flex justify-between items-center mt-2">
            <span className="text-xs text-gray-500">Required field</span>
            <span
              className={`text-xs sm:text-sm font-medium ${getCharCountColor()}`}
            >
              {remainingChars} / {maxBioLength}
            </span>
          </div>
        </div>

        {/* Website URL Field (Optional) */}
        <div>
          <label
            htmlFor="website"
            className="flex items-center text-sm font-medium text-gray-700 mb-2"
          >
            <Globe className="h-4 w-4 mr-1.5 text-scholarfrik-accent" />
            Website URL
          </label>
          <input
            id="website"
            type="url"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            placeholder="https://yourwebsite.com"
            className="w-full p-3 sm:p-3.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent outline-none text-sm sm:text-base"
          />
          <p className="text-xs text-gray-500 mt-1.5">Optional</p>
        </div>

        {/* Info Note */}
        <div className="p-3 sm:p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-xs sm:text-sm text-blue-800">
            <strong>Tip:</strong> To change your profile picture or cover photo,
            hover over them on your profile page and click the camera icon.
          </p>
        </div>
      </form>
    </BaseModal>
  );
}
