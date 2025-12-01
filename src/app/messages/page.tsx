import { redirect } from "next/navigation";
import { auth } from "@/auth";
import Container from "@/components/shared/Container";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import ConversationList from "@/components/messages/ConversationList";

export default async function MessagesPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/messages");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Container>
        <div className="max-w-7xl mx-auto py-6">
          {/* Breadcrumbs */}
          <div className="mb-4">
            <Breadcrumbs items={[{ label: "Messages", href: "/messages" }]} />
          </div>

          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-scholarfrik-primary">
              Messages
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Connect and chat with other students
            </p>
          </div>

          {/* Messages Layout */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="flex h-[calc(100vh-300px)] min-h-[600px]">
              {/* Conversation List */}
              <div className="w-full md:w-1/3 border-r border-gray-200 dark:border-gray-700 flex flex-col">
                <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="font-semibold text-gray-900 dark:text-white">
                    Conversations
                  </h2>
                </div>
                <div className="flex-1 overflow-hidden">
                  <ConversationList currentUserId={session.user.id} />
                </div>
              </div>

              {/* Chat View - Empty State */}
              <div className="hidden md:flex flex-1 items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="text-center p-8">
                  <div className="text-6xl mb-4">💬</div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    Select a conversation
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Choose a conversation from the list to start chatting
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
