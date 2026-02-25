"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, Users } from "lucide-react";

type EventRow = {
  id: string;
  title: string;
  slug?: string | null;
  city?: string | null;
  venue?: string | null;
  event_date: string;
  start_time?: string | null;
  end_time?: string | null;
  audience_tags?: string[] | null;
  banner_image_url?: string | null;
  flyer_image_url?: string | null;
  is_online?: boolean;
  created_at: string;
};

export default function EventsListClient() {
  const [events, setEvents] = useState<EventRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch("/api/events?limit=50");
        const data = await res.json();
        if (data.success && Array.isArray(data.data)) {
          setEvents(data.data);
        }
      } catch (e) {
        setError(`Failed to load events. ${e}`);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-64 animate-pulse rounded-xl bg-gray-200" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-center text-amber-800">
        {error}. Events will appear here once the database is set up.
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-12 text-center">
        <Calendar className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-4 text-lg font-semibold text-gray-700">No events yet</h3>
        <p className="mt-2 text-gray-600">
          Upcoming events from our partners will appear here. Check back later.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      {events.map((event) => {
        const dateStr = event.event_date
          ? new Date(event.event_date + "Z").toLocaleDateString(undefined, {
              month: "short",
              day: "numeric",
              year: "numeric",
            })
          : "";
        const timeStr = [event.start_time, event.end_time].filter(Boolean).join(" – ");
        const tags = event.audience_tags ?? [];
        const href = event.slug ? `/events/${event.slug}` : `/events/${event.id}`;
        return (
          <div
            key={event.id}
            className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            <Link href={href} className="block">
              <div className="relative aspect-[2.5/1] w-full bg-gray-100">
                {event.banner_image_url ? (
                  <Image
                    src={event.banner_image_url}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-gray-400">
                    <Calendar className="h-12 w-12" />
                  </div>
                )}
                {event.is_online && (
                  <span className="absolute right-3 top-3 rounded-full bg-blue-600 px-2 py-1 text-xs font-medium text-white">
                    Online
                  </span>
                )}
              </div>
            </Link>
            <div className="p-6">
              <Link href={href}>
                <h3 className="text-xl font-bold text-gray-900 hover:text-scholarfrik-accent">
                  {event.title}
                </h3>
              </Link>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500">
                {dateStr && (
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {dateStr}
                    {timeStr && ` · ${timeStr}`}
                  </span>
                )}
                {(event.venue || event.city) && (
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {[event.venue, event.city].filter(Boolean).join(", ")}
                  </span>
                )}
              </div>
              {tags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {tags.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              <Link
                href={`/events/${event.id}`}
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-scholarfrik-accent hover:underline"
              >
                View event
                <Users className="h-4 w-4" />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
