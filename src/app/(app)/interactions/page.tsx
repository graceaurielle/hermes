import { requireAccess } from "@/lib/auth";
import InteractionsView from "@/features/interactions/interactions-view";

export default async function InteractionsPage() {
  await requireAccess("/interactions");
  return <InteractionsView />;
}
