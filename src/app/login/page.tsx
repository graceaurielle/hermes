"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const DEMO_ACCOUNTS = [
  { label: "Admin — Dorine Gambela", email: "dorine@hermes.ci", password: "admin123" },
  { label: "Conseiller — Kadi Koné", email: "conseiller@hermes.ci", password: "conseiller123" },
  { label: "Superviseur — Marc Aka", email: "superviseur@hermes.ci", password: "superviseur123" },
  { label: "Technicien — David Grasso", email: "technicien@hermes.ci", password: "technicien123" },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        setError(data?.error ?? "Connexion impossible");
        return;
      }
      router.push("/");
      router.refresh();
    } catch {
      setError("Connexion impossible");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      {/* Panneau marque */}
      <div className="relative hidden flex-col justify-between bg-linear-to-br from-ink to-ink-soft p-12 text-white lg:flex">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-[6px] bg-brand text-[10px] font-bold lowercase">
            orange
          </span>
          <span className="font-brand text-2xl font-bold uppercase text-brand">Hermès</span>
        </div>
        <div>
          <h1 className="text-3xl font-bold leading-tight">
            Console du centre d&apos;appels
          </h1>
          <p className="mt-3 max-w-sm text-white/70">
            Gérez la file d&apos;attente, les vues 360° clients et les réclamations
            depuis un seul espace.
          </p>
        </div>
        <p className="text-xs text-white/40">© 2026 Hermès · Orange CI</p>
      </div>

      {/* Formulaire */}
      <div className="flex items-center justify-center bg-page p-6">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <span className="grid h-8 w-8 place-items-center rounded-[6px] bg-brand text-[9px] font-bold lowercase text-white">
              orange
            </span>
            <span className="font-brand text-lg font-bold uppercase text-brand">Hermès</span>
          </div>

          <h2 className="text-xl font-bold text-ink">Connexion</h2>
          <p className="mt-1 text-sm text-muted-soft">Accède à ton espace de travail.</p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-bold text-ink">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="prenom@hermes.ci"
                autoComplete="email"
                className="w-full rounded-[10px] border border-black/10 bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-brand"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-ink">Mot de passe</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                className="w-full rounded-[10px] border border-black/10 bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-brand"
              />
            </div>

            {error ? <p className="text-sm text-danger">{error}</p> : null}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-[10px] bg-linear-to-r from-brand to-brand-light py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {loading ? "Connexion…" : "Se connecter"}
            </button>
          </form>

          <div className="mt-8">
            <p className="text-xs font-bold text-muted-soft">Comptes de démonstration</p>
            <div className="mt-2 grid gap-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => {
                    setEmail(acc.email);
                    setPassword(acc.password);
                    setError(null);
                  }}
                  className="rounded-[10px] border border-black/5 bg-white px-3 py-2 text-left text-xs transition-colors hover:bg-brand-soft"
                >
                  <span className="block font-bold text-ink">{acc.label}</span>
                  <span className="block text-muted-soft">{acc.email}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
