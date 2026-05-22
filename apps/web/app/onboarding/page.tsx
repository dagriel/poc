import Link from "next/link";

import { OnboardingForm } from "@/features/onboarding/components/onboarding-form";

export default function OnboardingPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-10 md:px-10">
      <div className="mb-8 flex items-center justify-between">
        <Link
          href="/"
          className="text-sm font-medium text-slate-300 transition hover:text-foreground"
        >
          ← Voltar
        </Link>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
          etapa 1 de 3
        </p>
      </div>

      <OnboardingForm />
    </main>
  );
}
