import Link from "next/link";
import { requireAccess } from "@/lib/auth";
import ClientSearch from "@/components/shared/client-search";

export default async function Vue360LandingPage() {
  await requireAccess("/vue-360");
  return (
    <div className="mx-auto max-w-2xl space-y-6 pt-10">
      <section className="rounded-[15px] bg-white p-8 text-center shadow-[0_0_2px_0_rgba(0,0,0,0.25)]">
        <h1 className="text-lg font-bold text-ink">Vue 360° Client</h1>
        <p className="mt-2 text-sm text-muted-soft">
          Recherche un client pour ouvrir sa fiche, ou prends un appel depuis la{" "}
          <Link href="/" className="text-brand underline underline-offset-2">
            file d&apos;attente
          </Link>
          .
        </p>

        <div className="mx-auto mt-6 max-w-md text-left">
          <ClientSearch placeholder="Nom, téléphone, email, code client…" />
        </div>
      </section>
    </div>
  );
}
