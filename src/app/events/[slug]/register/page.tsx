import { notFound } from "next/navigation";
import Container from "@/components/shared/Container";
import EventPublicRegistrationPage from "@/components/events/EventPublicRegistrationPage";
import { sql } from "@/lib/db";
import { FormFieldConfig } from "@/components/events/EventRegistrationForm";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function EventRegisterPage({ params }: PageProps) {
  const { slug } = await params;

  let event: Record<string, unknown> | null = null;
  let formFields: FormFieldConfig[] = [];

  try {
    const rows = await sql`
      SELECT * FROM events WHERE slug = ${slug} AND is_published = TRUE
    `;
    if (!rows.length) notFound();
    event = rows[0] as Record<string, unknown>;

    const fields = await sql`
      SELECT id, sort_order, field_key, label, field_type, placeholder, is_required, options, help_text
      FROM event_registration_form_fields
      WHERE event_id = ${event.id}
      ORDER BY sort_order ASC, created_at ASC
    `;

    formFields = (fields as Record<string, unknown>[]).map((f) => ({
      id: (f.id as string) ?? "",
      sort_order: (f.sort_order as number | undefined) ?? 0,
      field_key: (f.field_key as string) ?? "",
      label: (f.label as string) ?? "",
      field_type: (f.field_type as FormFieldConfig["field_type"]) ?? "input",
      placeholder: (f.placeholder as string | null) ?? null,
      is_required: (f.is_required as boolean | undefined) ?? true,
      options: (f.options as FormFieldConfig["options"]) ?? null,
      help_text: (f.help_text as string | null) ?? null,
    }));
  } catch (error) {
    console.error("Error loading event registration page:", error);
    notFound();
  }

  const eventId = event?.id as string | undefined;
  const title = (event?.title as string) ?? "Event registration";

  if (!eventId) notFound();

  return (
    <div className="min-h-screen bg-gray-50">
      <Container>
        <EventPublicRegistrationPage
          slug={slug}
          title={title}
          eventId={eventId}
          fields={formFields}
        />
      </Container>
    </div>
  );
}

