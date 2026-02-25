import Container from "@/components/shared/Container";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function EventThanksPage({ params }: PageProps) {
  const { slug } = await params;

  return (
    <div className="min-h-screen bg-gray-50">
      <Container>
        <div className="mx-auto max-w-xl py-16 text-center space-y-6">
          <div className="flex justify-center">
            <CheckCircle2 className="h-16 w-16 text-green-500" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            You&apos;re registered!
          </h1>
          <p className="text-gray-600">
            We&apos;ve received your registration for this event. You&apos;ll get any
            important updates directly from the organizers.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-4">
            <Link
              href={`/events/${slug}`}
              className="inline-flex items-center justify-center rounded-lg bg-scholarfrik-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-scholarfrik-accent/90"
            >
              View event details
            </Link>
            <Link
              href="/posts?tab=events"
              className="inline-flex items-center justify-center rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Back to events
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}

