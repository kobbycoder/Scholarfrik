import { redirect } from "next/navigation";
import { auth } from "@/auth";
import DiscoverSearchClient from "@/components/social/DiscoverSearchClient";

export default async function DiscoverSearchPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?callbackUrl=/discover/search");
  }
  return <DiscoverSearchClient />;
}
