"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, Users, ArrowLeft } from "lucide-react";
import EventRegistrationForm, { FormFieldConfig } from "./EventRegistrationForm";

interface EventDetailClientProps {
  event: Record<string, unknown> | null;
  formFields: Record<string, unknown>[];
  currentUserId: string | null;
}

function formatTime(t: unknown): string {
  if (t == null) return "";
  if (typeof t === "string") {
    const match = t.match(/^(\d{2}):(\d{2})/);
    if (match) return `${match[1]}:${match[2]}`;
    return t;
  }
  return String(t);
}

export default function EventDetailClient({
  event,
  formFields,
  currentUserId,
}: EventDetailClientProps) {
  if (!event) return null;

  const title = (event.title as string) ?? "Event";
  const description = (event.description as string) ?? "";
  const city = (event.city as string) ?? "";
  const venue = (event.venue as string) ?? "";
  const eventDate = event.event_date as string | undefined;
  const startTime = event.start_time;
  const endTime = event.end_time;
  const audienceTags = (event.audience_tags as string[] | null) ?? [];
  const bannerImageUrl = (event.banner_image_url as string) ?? "";
  const flyerImageUrl = (event.flyer_image_url as string) ?? "";
  const eventId = event.id as string;

  const fields: FormFieldConfig[] = formFields.map((f) => ({
    id: (f.id as string) ?? "",
    sort_order: f.sort_order as number | undefined,
    field_key: (f.field_key as string) ?? "",
    label: (f.label as string) ?? "",
    field_type: (f.field_type as FormFieldConfig["field_type"]) ?? "input",
    placeholder: (f.placeholder as string | null) ?? null,
    is_required: (f.is_required as boolean | undefined) ?? true,
    options: (f.options as FormFieldConfig["options"]) ?? null,
    help_text: (f.help_text as string | null) ?? null,
  }));

  const dateStr = eventDate
    ? new Date(eventDate + "Z").toLocaleDateString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";
  const timeStr = [formatTime(startTime), formatTime(endTime)].filter(Boolean).join(" – ");

  return (
    <div className="py-8 lg:py-12">
      <Link
        href="/events"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-scholarfrik-accent"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to events
      </Link>

      <h1 className="text-3xl font-bold text-gray-900 lg:text-4xl">{title}</h1>

      {/* Banner (wide aspect) */}
      {bannerImageUrl && (
        <div className="relative mt-6 aspect-[2.5/1] w-full overflow-hidden rounded-xl bg-gray-200">
          <Image
            src={bannerImageUrl}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
        </div>
      )}

      {/* Details: Date, Venue, City, Audience tags */}
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
        {dateStr && (
          <span className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-scholarfrik-accent" />
            {dateStr}
            {timeStr && ` · ${timeStr}`}
          </span>
        )}
        {(venue || city) && (
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-scholarfrik-accent" />
            {[venue, city].filter(Boolean).join(", ")}
          </span>
        )}
        {audienceTags.length > 0 && (
          <span className="flex items-center gap-1.5">
            <Users className="h-4 w-4 text-scholarfrik-accent" />
            {audienceTags.join(", ")}
          </span>
        )}
      </div>

      {/* Audience tags as pills */}
      {audienceTags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {audienceTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-scholarfrik-accent/10 px-3 py-1 text-xs font-medium text-scholarfrik-accent"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Description */}
      {description && (
        <div className="mt-6 prose prose-gray max-w-none">
          <p className="whitespace-pre-wrap text-gray-700">{description}</p>
        </div>
      )}

      {/* Flyer (below description) */}
      {flyerImageUrl && (
        <div className="mt-8 flex justify-center">
          <div className="relative aspect-[3/4] w-full max-w-md overflow-hidden rounded-xl border border-gray-200 bg-gray-100">
            <Image
              src={flyerImageUrl}
              alt="Event flyer"
              fill
              className="object-contain"
              sizes="(max-width: 448px) 100vw, 448px"
            />
          </div>
        </div>
      )}

      {/* Registration form */}
      <div className="mt-10 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <EventRegistrationForm
          eventId={eventId}
          fields={fields}
          currentUserId={currentUserId}
        />
      </div>
    </div>
  );
}
