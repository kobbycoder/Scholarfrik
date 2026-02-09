import { redirect } from "next/navigation";

// Discover redirects to Posts (single feed page)
export default function DiscoverPage() {
  redirect("/posts");
}
