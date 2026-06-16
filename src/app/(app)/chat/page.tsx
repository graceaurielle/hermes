import { requireAccess } from "@/lib/auth";
import ChatView from "@/features/chat/chat-view";

export default async function ChatPage() {
  await requireAccess("/chat");
  return <ChatView />;
}
