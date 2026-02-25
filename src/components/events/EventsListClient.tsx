"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, MapPin, Users } from "lucide-react";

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

function formatTimeRange(start?: string | null, end?: string | null): string {
  const format = (t: string | null | undefined): string => {
    if (!t || typeof t !== "string") return "";
    const match = /^(\d{1,2}):(\d{2})(?::(\d{2}))?/.exec(t);
    if (!match) return t;
    const [, h, m] = match;
    const date = new Date(2000, 0, 1, Number.parseInt(h ?? "0", 10), Number.parseInt(m ?? "0", 10));
    return date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit", hour12: true });
  };
  const parts = [start, end].map(format).filter(Boolean);
  return parts.join(" – ");
}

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
        let dateStr = "";
        if (event.event_date) {
          const d = new Date(event.event_date);
          if (!Number.isNaN(d.getTime())) {
            dateStr = d.toLocaleDateString(undefined, {
              month: "short",
              day: "numeric",
              year: "numeric",
            });
          }
        }
        const timeStr = formatTimeRange(event.start_time, event.end_time);
        const tags = event.audience_tags ?? [];
        const href = event.slug ? `/events/${event.slug}` : `/events/${event.id}`;
        return (
          <div
            key={event.id}
            className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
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
            <div className="flex flex-1 flex-col p-4 sm:p-5 gap-3 min-h-0">
              <Link href={href} className="block min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 hover:text-scholarfrik-accent line-clamp-2 leading-snug">
                  {event.title}
                </h3>
              </Link>

              <div className="flex flex-col gap-1.5 text-xs text-gray-600">
                {dateStr && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 flex-shrink-0 text-scholarfrik-accent" aria-hidden />
                    <span>{dateStr}</span>
                  </div>
                )}
                {timeStr && (
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 flex-shrink-0 text-scholarfrik-accent" aria-hidden />
                    <span className="font-medium text-gray-700">{timeStr}</span>
                  </div>
                )}
                {(event.venue || event.city) && (
                  <div className="flex items-center gap-2 min-w-0">
                    <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-scholarfrik-accent" aria-hidden />
                    <span className="truncate">
                      {[event.venue, event.city].filter(Boolean).join(", ")}
                    </span>
                  </div>
                )}
              </div>

              {tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {tags.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-scholarfrik-accent/10 px-2 py-0.5 text-[11px] font-medium text-scholarfrik-accent"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-auto pt-1.5 border-t border-gray-100">
                <Link
                  href={href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-scholarfrik-accent hover:text-scholarfrik-accent/80 transition-colors"
                >
                  View event
                  <Users className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
