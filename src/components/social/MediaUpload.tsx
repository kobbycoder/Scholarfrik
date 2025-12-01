"use client";

import { useState, useRef } from "react";
import { Upload, X, Loader2, Image as ImageIcon, Video } from "lucide-react";
import { compressImage, validateFile, isImageFile } from "@/lib/image-utils";

interface MediaUploadProps {
  mediaUrls: string[];
  onChange: (urls: string[]) => void;
  maxFiles?: number;
  disabled?: boolean;
}

export default function MediaUpload({
  mediaUrls,
  onChange,
  maxFiles = 4,
  disabled = false,
}: MediaUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setError("");

    const remainingSlots = maxFiles - mediaUrls.length;
    if (remainingSlots <= 0) {
      setError(`Maximum ${maxFiles} files allowed`);
      return;
    }

    const fileArray = Array.from(files).slice(0, remainingSlots);
    const newUrls: string[] = [];

    setUploading(true);

    for (const file of fileArray) {
      const validation = validateFile(file);
      if (!validation.valid) {
        setError(validation.error || "Invalid file");
        continue;
      }

      try {
        const url = await uploadFile(file);
        newUrls.push(url);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to upload file");
      }
    }

    setUploading(false);

    if (newUrls.length > 0) {
      onChange([...mediaUrls, ...newUrls]);
    }

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const uploadFile = async (file: File): Promise<string> => {
    // Compress image if it's an image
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

    // Upload to API
    const formData = new FormData();
    formData.append("file", fileToUpload);
    formData.append("type", "post");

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

  const handleRemove = (index: number) => {
    onChange(mediaUrls.filter((_, i) => i !== index));
  };

  const canAddMore = mediaUrls.length < maxFiles;

  return (
    <div className="space-y-3">
      {/* Upload Button */}
      {canAddMore && (
        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
            disabled || uploading
              ? "border-gray-200 bg-gray-50 cursor-not-allowed"
              : "border-gray-300 hover:border-scholarfrik-accent cursor-pointer"
          }`}
          onClick={() =>
            !disabled && !uploading && fileInputRef.current?.click()
          }
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,video/*"
            onChange={handleFileSelect}
            className="hidden"
            disabled={disabled || uploading}
            multiple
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
                Add Images or Videos
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {maxFiles - mediaUrls.length} of {maxFiles} slots remaining
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Max 4MB per file • JPEG, PNG, WebP, MP4
              </p>
            </div>
          )}
        </div>
      )}

      {/* Media Preview Grid */}
      {mediaUrls.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {mediaUrls.map((url, index) => {
            const isVideo =
              url.match(/\.(mp4|webm|mov)$/i) || url.includes("video");

            return (
              <div key={index} className="relative group">
                {isVideo ? (
                  <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-gray-100">
                    <video
                      src={url}
                      className="w-full h-40 object-cover"
                      controls
                    />
                    {!disabled && (
                      <button
                        type="button"
                        onClick={() => handleRemove(index)}
                        className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                    <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/50 text-white text-xs rounded flex items-center space-x-1">
                      <Video className="h-3 w-3" />
                      <span>Video</span>
                    </div>
                  </div>
                ) : (
                  <div className="relative rounded-lg overflow-hidden border border-gray-200">
                    <img
                      src={url}
                      alt={`Media ${index + 1}`}
                      className="w-full h-40 object-cover"
                    />
                    {!disabled && (
                      <button
                        type="button"
                        onClick={() => handleRemove(index)}
                        className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                    <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/50 text-white text-xs rounded flex items-center space-x-1">
                      <ImageIcon className="h-3 w-3" />
                      <span>Image</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}
    </div>
  );
}
