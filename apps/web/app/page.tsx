import Link from "next/link";

const benefits = [
  "Descubra gargalos invisíveis de performance em Matemática ENEM.",
  "Receba diagnóstico baseado em tempo, confiança e padrão de erro.",
  "Saia com uma próxima sessão recomendada, objetiva e acionável.",
];

export default function LandingPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-10 md:px-10">
      <header className="flex items-center justify-between border-b border-white/10 pb-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-accent">
            Coach Cognitivo ENEM Medicina
          </p>
          <h1 className="mt-2 text-xl font-semibold text-foreground">
            Sistema operacional de performance ENEM
          </h1>
        </div>
        <Link
          href="/onboarding"
          className="rounded-full border border-accent/40 bg-accent/10 px-5 py-2 text-sm font-semibold text-accent transition hover:bg-accent/20"
        >
          Iniciar diagnóstico
        </Link>
      </header>

      <section className="grid flex-1 items-center gap-12 py-16 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            POC v0.1 · foco brutal
          </span>

          <h2 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight text-foreground md:text-6xl">
            Descubra onde você realmente desperdiça pontos no ENEM.
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            O sistema analisa tempo, confiança e padrão de erro para identificar gargalos
            invisíveis de performance em estudantes competitivos de Medicina.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/onboarding"
              className="inline-flex items-center justify-center rounded-2xl bg-primary px-6 py-4 text-base font-semibold text-slate-950 transition hover:opacity-90"
            >
              Iniciar diagnóstico agora
            </Link>
            <Link
              href="#como-funciona"
              className="inline-flex items-center justify-center rounded-2xl border border-white/10 px-6 py-4 text-base font-semibold text-foreground transition hover:border-white/20 hover:bg-white/5"
            >
              Entender o método
            </Link>
          </div>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-card/80 p-6 shadow-glow backdrop-blur">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-muted">
            O que torna essa POC diferente
          </p>
          <ul className="mt-6 space-y-4">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-7 text-slate-200"
              >
                {benefit}
              </li>
            ))}
          </ul>

          <div
            id="como-funciona"
            className="mt-6 rounded-2xl border border-accent/20 bg-accent/5 p-5"
          >
            <p className="text-sm font-semibold text-accent">Fluxo da experiência</p>
            <p className="mt-2 text-sm leading-7 text-slate-300">
              Landing → onboarding → sessão diagnóstica → insight principal →
              recomendação da próxima sessão.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
