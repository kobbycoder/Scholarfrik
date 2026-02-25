import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Container from "@/components/shared/Container";
import { auth } from "@/auth";
import EventDetailClient from "@/components/events/EventDetailClient";
import { sql } from "@/lib/db";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const rows = await sql`
      SELECT title, description
      FROM events
      WHERE is_published = TRUE
        AND (slug = ${slug} OR id::text = ${slug})
      LIMIT 1
    `;
    if (!rows?.length) return { title: "Event | Scholarfrik" };
    const e = rows[0] as { title: string; description: string | null };
    return {
      title: `${e.title} | Events | Scholarfrik`,
      description: e.description ?? undefined,
    };
  } catch {
    return { title: "Event | Scholarfrik" };
  }
}

export default async function EventDetailPage({ params }: Props) {
  const session = await auth();
  const { slug } = await params;

  let event: Record<string, unknown> | null = null;
  let formFields: Record<string, unknown>[] = [];

  try {
    const rows = await sql`
      SELECT *
      FROM events
      WHERE is_published = TRUE
        AND (slug = ${slug} OR id::text = ${slug})
      LIMIT 1
    `;
    if (rows.length === 0) notFound();
    event = rows[0] as Record<string, unknown>;

    const fields = await sql`
      SELECT id, sort_order, field_key, label, field_type, placeholder, is_required, options, help_text
      FROM event_registration_form_fields WHERE event_id = ${event.id}
      ORDER BY sort_order ASC, created_at ASC
    `;
    formFields = fields as Record<string, unknown>[];
  } catch (err) {
    console.error("Error loading event:", err);
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Container>
        <EventDetailClient
          event={event}
          formFields={formFields}
          currentUserId={session?.user?.id ?? null}
        />
      </Container>
    </div>
  );
}

