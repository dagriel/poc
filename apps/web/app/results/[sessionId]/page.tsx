type ResultsPageProps = {
  params: {
    sessionId: string;
  };
};

const evidence = [
  "71% de erro em itens contextualizados",
  "tempo médio 43% acima do ideal",
  "baixa confiança recorrente nos acertos",
];

const profile = [
  { label: "Precisão", value: "Média" },
  { label: "Velocidade", value: "Baixa" },
  { label: "Consistência", value: "Média" },
  { label: "Interpretação", value: "Crítica" },
];

export default function ResultsPage({ params }: ResultsPageProps) {
  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-10 md:px-10">
      <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <section className="rounded-[28px] border border-white/10 bg-card/80 p-6 shadow-glow backdrop-blur md:p-8">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-accent">
            Diagnóstico gerado
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight text-foreground">
            Seu maior desperdício não é conteúdo. Você perde desempenho em matemática
            contextual por lentidão de interpretação.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
            Este insight combina erro, tempo e confiança. O padrão dominante mostra que
            você não está falhando apenas por conteúdo, mas por atraso na leitura e
            consolidação da estrutura matemática do problema.
          </p>

          <div className="mt-8 rounded-2xl border border-accent/20 bg-accent/5 p-5">
            <p className="text-sm font-semibold text-accent">Evidências</p>
            <ul className="mt-3 space-y-3 text-sm leading-7 text-slate-200">
              {evidence.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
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
                <strong>Tópico:</strong> interpretação contextual
              </p>
              <p>
                <strong>Dificuldade:</strong> média
              </p>
              <p>
                <strong>Tamanho:</strong> 8 questões
              </p>
              <p>
                <strong>Foco cognitivo:</strong> velocidade com limite rígido de tempo
              </p>
            </div>
            <p className="mt-5 text-sm leading-7 text-slate-200">
              Recomendamos esse bloco porque sua maior perda de pontos ocorreu quando a
              questão exigiu leitura contextual sob pressão de tempo.
            </p>
          </section>

          <section className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Sessão</p>
            <p className="mt-2 text-sm text-slate-300">{params.sessionId}</p>
          </section>
        </aside>
      </div>
    </main>
  );
}
