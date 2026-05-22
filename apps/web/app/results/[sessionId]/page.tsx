import { apiClient } from "@/lib/api/client";

type ResultsPageProps = {
  params: {
    sessionId: string;
  };
};

function formatPercentage(value: number) {
  return `${Math.round(value * 100)}%`;
}

export default async function ResultsPage({ params }: ResultsPageProps) {
  let diagnostic = null as
    | Awaited<ReturnType<typeof apiClient.getDiagnostics>>
    | null;

  try {
    diagnostic = await apiClient.getDiagnostics(params.sessionId);
  } catch {
    diagnostic = null;
  }

  if (!diagnostic) {
    return (
      <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-10 md:px-10">
        <section className="rounded-[28px] border border-amber-500/30 bg-amber-500/10 p-6">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-amber-200">
            Resultado indisponível
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-foreground">
            Ainda não foi possível gerar o diagnóstico desta sessão.
          </h1>
          <p className="mt-4 text-sm leading-8 text-slate-200">
            Isso normalmente acontece quando a sessão ainda não possui tentativas
            suficientes ou quando o backend não está acessível no ambiente atual.
          </p>
          <p className="mt-4 text-sm leading-8 text-slate-300">
            Sessão analisada: {params.sessionId}
          </p>
        </section>
      </main>
    );
  }

  const profile = [
    { label: "Precisão", value: formatPercentage(diagnostic.accuracy_rate) },
    { label: "Lentidão", value: formatPercentage(diagnostic.slow_rate) },
    {
      label: "Acerto frágil",
      value: formatPercentage(diagnostic.fragile_correct_rate),
    },
    {
      label: "Erro impulsivo",
      value: formatPercentage(diagnostic.impulsive_error_rate),
    },
  ];

  const evidence = [
    `${diagnostic.total_attempts} tentativas consideradas no diagnóstico`,
    `sinal dominante: ${diagnostic.strongest_signal}`,
    `foco recomendado: ${diagnostic.recommendation_focus}`,
  ];

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-10 md:px-10">
      <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <section className="rounded-[28px] border border-white/10 bg-card/80 p-6 shadow-glow backdrop-blur md:p-8">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-accent">
            Diagnóstico gerado
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight text-foreground">
            Seu principal sinal de perda hoje é: {diagnostic.strongest_signal}.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
            {diagnostic.explanation}
          </p>

          <div className="mt-8 rounded-2xl border border-accent/20 bg-accent/5 p-5">
            <p className="text-sm font-semibold text-accent">Evidências observadas</p>
            <ul className="mt-3 space-y-3 text-sm leading-7 text-slate-200">
              {evidence.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <p className="text-sm font-semibold text-foreground">Leitura do coach</p>
            <p className="mt-3 text-sm leading-8 text-slate-300">
              Seu padrão atual já permite recomendar uma próxima sessão com foco mais
              estreito. A prioridade não é fazer mais volume aleatório, mas atacar o tipo
              de perda que mais destrói pontos na prova.
            </p>
          </div>
        </section>

        <aside className="space-y-6">
          <section className="rounded-[28px] border border-white/10 bg-card/80 p-6 backdrop-blur">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-muted">
              Perfil resumido
            </p>
            <div className="mt-5 space-y-3">
              {profile.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
                >
                  <span className="text-sm text-slate-300">{item.label}</span>
                  <span className="text-sm font-semibold text-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[28px] border border-primary/20 bg-primary/10 p-6">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-primary">
              Próxima sessão recomendada
            </p>
            <div className="mt-4 space-y-3 text-sm leading-7 text-slate-100">
              <p>
                <strong>Tópico:</strong> {diagnostic.recommendation_topic}
              </p>
              <p>
                <strong>Dificuldade:</strong> {diagnostic.recommendation_difficulty}
              </p>
              <p>
                <strong>Tamanho:</strong> {diagnostic.recommendation_size} questões
              </p>
              <p>
                <strong>Foco cognitivo:</strong> {diagnostic.recommendation_focus}
              </p>
            </div>
          </section>

          <section className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Sessão</p>
            <p className="mt-2 text-sm text-slate-300">{diagnostic.session_id}</p>
            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-muted">
              Attempts analisadas
            </p>
            <p className="mt-2 text-sm text-slate-300">{diagnostic.total_attempts}</p>
          </section>
        </aside>
      </div>
    </main>
  );
}
