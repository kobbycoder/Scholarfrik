import { redirect } from "next/navigation";
import { auth } from "@/auth";
import MessagesClient from "@/components/messages/MessagesClient";

export default async function MessagesPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/messages");
  }

  return (
    <MessagesClient
      currentUserId={session.user.id}
      userName={session.user.name || "User"}
    />
  );
}
