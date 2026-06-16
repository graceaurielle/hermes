import { requireAccess } from "@/lib/auth";
import SettingsForm from "@/features/parametres/settings-form";

export default async function ParametresPage() {
  await requireAccess("/parametres");
  return <SettingsForm />;
}
