"use client";

import { useRouter } from "next/navigation";
import EventRegistrationForm, { FormFieldConfig } from "./EventRegistrationForm";

interface EventPublicRegistrationPageProps {
  slug: string;
  title: string;
  eventId: string;
  fields: FormFieldConfig[];
}

export default function EventPublicRegistrationPage({
  slug,
  title,
  eventId,
  fields,
}: EventPublicRegistrationPageProps) {
  const router = useRouter();

  return (
    <section className="mx-auto max-w-xl space-y-6 py-8 px-3 sm:py-10">
      <div>
        <p className="text-sm font-medium text-scholarfrik-accent mb-1">
          Event registration
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{title}</h1>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <EventRegistrationForm
          eventId={eventId}
          fields={fields}
          currentUserId={null}
          onSuccess={() => router.push(`/events/${slug}/thanks`)}
        />
      </div>
    </section>
  );
}

