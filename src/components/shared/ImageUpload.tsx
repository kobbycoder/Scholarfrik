"use client";

import { useState, useRef } from "react";
import { X, Upload, Loader2 } from "lucide-react";
import { compressImage, validateFile, isImageFile } from "@/lib/image-utils";

interface ImageUploadProps {
  value?: string; // Current image URL
  onChange: (url: string) => void;
  type: "profile" | "cover" | "post";
  label?: string;
  maxFiles?: number; // For post media (multiple files)
  accept?: string;
  disabled?: boolean;
}

export default function ImageUpload({
  value,
  onChange,
  type,
  label,
  maxFiles = 1,
  accept = "image/*,video/*",
  disabled = false,
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState<string | null>(value || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setError("");

    // Handle multiple files for posts
    if (type === "post" && maxFiles > 1) {
      const fileArray = Array.from(files).slice(0, maxFiles);
      const urls: string[] = [];

      for (const file of fileArray) {
        const validation = validateFile(file);
        if (!validation.valid) {
          setError(validation.error || "Invalid file");
          continue;
        }

        try {
          setUploading(true);
          const url = await uploadFile(file);
          urls.push(url);
        } catch (err) {
          setError(
            err instanceof Error ? err.message : "Failed to upload file"
          );
        }
      }

      setUploading(false);
      if (urls.length > 0) {
        // For posts, we'll handle multiple URLs differently
        // This component will be updated to handle arrays
        onChange(urls[0]); // For now, just use first
      }
      return;
    }

    // Single file upload
    const file = files[0];
    const validation = validateFile(file);
    if (!validation.valid) {
      setError(validation.error || "Invalid file");
      return;
    }

    // Create preview
    if (isImageFile(file)) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }

    try {
      setUploading(true);
      const url = await uploadFile(file);
      onChange(url);
      setPreview(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to upload file");
      setPreview(value || null);
    } finally {
      setUploading(false);
    }
  };

  const uploadFile = async (file: File): Promise<string> => {
    // Compress image if it's an image
    let fileToUpload = file;
    if (isImageFile(file)) {
      try {
        const compressed = await compressImage(file, {
          maxWidth: type === "cover" ? 1920 : 800,
          maxHeight: type === "cover" ? 1080 : 800,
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

    // Upload to API
    const formData = new FormData();
    formData.append("file", fileToUpload);
    formData.append("type", type);

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "Upload failed");
    }

    const data = await response.json();
    return data.url;
  };

  const handleRemove = () => {
    setPreview(null);
    onChange("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      {preview ? (
        <div className="relative">
          {isImageFile(new File([], "")) || preview.startsWith("data:image") ? (
            <div className="relative rounded-lg overflow-hidden border border-gray-200">
              <img
                src={preview}
                alt="Preview"
                className={`w-full object-cover ${
                  type === "cover" ? "h-48" : "h-32"
                }`}
              />
              {!disabled && (
                <button
                  type="button"
                  onClick={handleRemove}
                  className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          ) : (
            <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-gray-100 p-4">
              <video
                src={preview}
                controls
                className="w-full h-48 object-cover"
              />
              {!disabled && (
                <button
                  type="button"
                  onClick={handleRemove}
                  className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
            disabled
              ? "border-gray-200 bg-gray-50"
              : "border-gray-300 hover:border-scholarfrik-accent cursor-pointer"
          }`}
          onClick={() => !disabled && fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            onChange={handleFileSelect}
            className="hidden"
            disabled={disabled || uploading}
            multiple={type === "post" && maxFiles > 1}
          />
          {uploading ? (
            <div className="flex flex-col items-center">
              <Loader2 className="h-8 w-8 animate-spin text-scholarfrik-accent mb-2" />
              <p className="text-sm text-gray-600">Uploading...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <Upload className="h-8 w-8 text-gray-400 mb-2" />
              <p className="text-sm font-medium text-gray-700">
                Click to upload
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {type === "cover"
                  ? "Cover photo (recommended: 1920x1080)"
                  : type === "profile"
                    ? "Profile picture (recommended: 400x400)"
                    : "Images or videos"}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Max 4MB • JPEG, PNG, WebP, MP4
              </p>
            </div>
          )}
        </div>
      )}

      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
