"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { DiagnosticPlayer } from "@/features/diagnostic-session/components/diagnostic-player";
import { getSessionId, getUserId, saveSessionId } from "@/features/onboarding/storage";
import { apiClient } from "@/lib/api/client";
import type { QuestionListItem } from "@/lib/api/types";

export function DiagnosticSessionShell() {
  const [isLoading, setIsLoading] = useState(true);
  const [isCreatingSession, setIsCreatingSession] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [questions, setQuestions] = useState<QuestionListItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  const firstTopic = useMemo(() => questions[0]?.topic ?? "Aguardando questões", [questions]);

  useEffect(() => {
    async function bootstrapDiagnosticSession() {
      try {
        setIsLoading(true);
        setError(null);

        const userId = getUserId();
        if (!userId) {
          setError("Seu onboarding não foi encontrado. Refaça o início do diagnóstico.");
          return;
        }

        let currentSessionId = getSessionId();

        if (!currentSessionId) {
          setIsCreatingSession(true);
          const session = await apiClient.createSession({
            user_id: userId,
            total_questions: 20,
            recommendation_reason: "Sessão diagnóstica inicial da POC",
          });
          currentSessionId = session.id;
          saveSessionId(currentSessionId);
        }

        setSessionId(currentSessionId);

        const questionList = await apiClient.listQuestions();
        setQuestions(questionList);

        await apiClient.trackTelemetry({
          event_name: "session_started",
          user_id: userId,
          session_id: currentSessionId,
          payload: {
            source: "diagnostic_page",
            questions_loaded: questionList.length,
          },
        });
      } catch (err) {
        setError(
          err instanceof Error
            ? "Não foi possível preparar sua sessão diagnóstica."
            : "Erro inesperado ao carregar a sessão.",
        );
      } finally {
        setIsCreatingSession(false);
        setIsLoading(false);
      }
    }

    void bootstrapDiagnosticSession();
  }, []);

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-10 md:px-10">
      <div className="rounded-[28px] border border-white/10 bg-card/80 p-6 shadow-glow backdrop-blur md:p-8">
        <div className="flex flex-col gap-6 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-accent">
              Sessão diagnóstica
            </p>
            <h1 className="mt-3 text-3xl font-semibold text-foreground">
              20 questões para revelar seus gargalos invisíveis.
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
              Você não verá dashboards durante a sessão. O foco aqui é medir comportamento
              real de prova: tempo, confiança, consistência e padrão de erro.
            </p>
          </div>

          <div className="rounded-2xl border border-primary/20 bg-primary/10 px-4 py-3 text-sm text-primary">
            {isCreatingSession ? "criando sessão..." : "duração estimada: 30–60 min"}
          </div>
        </div>

        {error ? (
          <div className="mt-8 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-5 text-sm text-rose-200">
            {error}
          </div>
        ) : null}

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Questões</p>
            <p className="mt-2 text-2xl font-semibold text-foreground">
              {isLoading ? "..." : questions.length}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Tópicos</p>
            <p className="mt-2 text-2xl font-semibold text-foreground">Matemática ENEM</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Primeiro bloco</p>
            <p className="mt-2 text-2xl font-semibold text-foreground">{firstTopic}</p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-accent/20 bg-accent/5 p-5">
          <p className="text-sm font-semibold text-accent">O que será capturado</p>
          <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-300">
            <li>• tempo por questão</li>
            <li>• alternativa escolhida</li>
            <li>• nível de confiança</li>
            <li>• padrões de impulsividade e fragilidade</li>
          </ul>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <p className="text-sm font-semibold text-foreground">Sessão preparada</p>
          <p className="mt-2 text-sm leading-7 text-slate-300">
            {sessionId
              ? `Sessão ativa: ${sessionId}`
              : "Assim que a sessão for criada, o identificador aparecerá aqui."}
          </p>
          <p className="mt-2 text-sm leading-7 text-slate-300">
            {questions.length > 0
              ? "O próximo passo é transformar esta tela em player real de questão, consumindo GET /questions/{id} e POST /attempts."
              : "Quando as questões estiverem disponíveis, este bloco passa a refletir a preparação real do diagnóstico."}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/onboarding"
            className="text-sm font-medium text-slate-300 transition hover:text-foreground"
          >
            Revisar onboarding
          </Link>

          <Link
            href="/results/demo"
            className="inline-flex items-center justify-center rounded-2xl bg-primary px-6 py-4 text-sm font-semibold text-slate-950 transition hover:opacity-90"
          >
            Ver exemplo de resultado
          </Link>
        </div>

        {sessionId ? (
          <DiagnosticPlayer userId={getUserId() ?? ""} sessionId={sessionId} questions={questions} />
        ) : null}
      </div>
    </main>
  );
}
