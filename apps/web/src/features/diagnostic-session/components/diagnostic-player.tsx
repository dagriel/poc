"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { apiClient } from "@/lib/api/client";
import type { AttemptResponse, QuestionResponse } from "@/lib/api/types";

type DiagnosticPlayerProps = {
  userId: string;
  sessionId: string;
  questions: Array<{
    id: string;
    topic: string;
    cognitive_type: string;
    difficulty: string;
    stem_preview: string;
  }>;
};

const confidenceLabels = [
  "Muito baixa",
  "Baixa",
  "Média",
  "Alta",
  "Muito alta",
] as const;

export function DiagnosticPlayer({
  userId,
  sessionId,
  questions,
}: DiagnosticPlayerProps) {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [question, setQuestion] = useState<QuestionResponse | null>(null);
  const [selectedAlternative, setSelectedAlternative] = useState<string>("");
  const [confidenceLevel, setConfidenceLevel] = useState<number>(3);
  const [startedAt, setStartedAt] = useState<number>(Date.now());
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isLoadingQuestion, setIsLoadingQuestion] = useState(false);
  const [isSubmittingAttempt, setIsSubmittingAttempt] = useState(false);
  const [attemptResult, setAttemptResult] = useState<AttemptResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const currentQuestionRef = questions[currentIndex];
  const isFinished = currentIndex >= questions.length;

  const progressLabel = useMemo(() => {
    if (questions.length === 0) return "0/0";
    return `${Math.min(currentIndex + 1, questions.length)}/${questions.length}`;
  }, [currentIndex, questions.length]);

  useEffect(() => {
    if (!currentQuestionRef) return;

    let isMounted = true;

    async function loadQuestion() {
      try {
        setIsLoadingQuestion(true);
        setError(null);
        setAttemptResult(null);
        setSelectedAlternative("");
        setConfidenceLevel(3);

        const response = await apiClient.getQuestion(currentQuestionRef.id);
        if (!isMounted) return;

        setQuestion(response);
        setStartedAt(Date.now());
        setElapsedSeconds(0);

        await apiClient.trackTelemetry({
          event_name: "question_started",
          user_id: userId,
          session_id: sessionId,
          payload: {
            question_id: currentQuestionRef.id,
            position: currentIndex + 1,
            topic: currentQuestionRef.topic,
            cognitive_type: currentQuestionRef.cognitive_type,
            difficulty: currentQuestionRef.difficulty,
          },
        });
      } catch (err) {
        if (!isMounted) return;
        setError(
          err instanceof Error
            ? "Não foi possível carregar a questão atual."
            : "Erro inesperado ao carregar questão.",
        );
      } finally {
        if (isMounted) setIsLoadingQuestion(false);
      }
    }

    void loadQuestion();

    return () => {
      isMounted = false;
    };
  }, [currentIndex, currentQuestionRef, sessionId, userId]);

  useEffect(() => {
    if (!question) return;

    const timer = window.setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - startedAt) / 1000));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [question, startedAt]);

  async function handleSubmitAttempt() {
    if (!question || !selectedAlternative) {
      setError("Selecione uma alternativa antes de continuar.");
      return;
    }

    try {
      setIsSubmittingAttempt(true);
      setError(null);

      const responseTimeSeconds = Math.max(1, Math.floor((Date.now() - startedAt) / 1000));

      const result = await apiClient.createAttempt({
        user_id: userId,
        session_id: sessionId,
        question_id: question.id,
        selected_alternative: selectedAlternative,
        response_time_seconds: responseTimeSeconds,
        confidence_level: confidenceLevel,
      });

      setAttemptResult(result);

      await apiClient.trackTelemetry({
        event_name: "question_answered",
        user_id: userId,
        session_id: sessionId,
        payload: {
          question_id: question.id,
          selected_alternative: selectedAlternative,
          confidence_level: confidenceLevel,
          response_time_seconds: responseTimeSeconds,
          is_correct: result.is_correct,
          position: currentIndex + 1,
        },
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? "Não foi possível registrar sua resposta."
          : "Erro inesperado ao enviar tentativa.",
      );
    } finally {
      setIsSubmittingAttempt(false);
    }
  }

  function handleNextQuestion() {
    setAttemptResult(null);

    if (currentIndex >= questions.length - 1) {
      router.push(`/results/${sessionId}`);
      return;
    }

    setCurrentIndex((previous) => previous + 1);
  }

  if (questions.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-sm text-amber-100">
        Nenhuma questão foi encontrada para esta sessão diagnóstica.
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="mt-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
          Sessão concluída
        </p>
        <h2 className="mt-3 text-2xl font-semibold text-foreground">
          Todas as tentativas desta sessão foram registradas.
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-300">
          O próximo passo é conectar esta finalização à tela de resultados reais com
          diagnósticos e recomendações geradas a partir das tentativas capturadas.
        </p>
      </div>
    );
  }

  return (
    <section className="mt-10 rounded-[28px] border border-white/10 bg-card/70 p-6 shadow-glow backdrop-blur md:p-8">
      <div className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-accent">Questão atual</p>
          <h2 className="mt-2 text-2xl font-semibold text-foreground">
            {currentQuestionRef.topic}
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            {progressLabel} • {currentQuestionRef.cognitive_type} • dificuldade{" "}
            {currentQuestionRef.difficulty}
          </p>
        </div>

        <div className="rounded-2xl border border-primary/20 bg-primary/10 px-4 py-3 text-sm text-primary">
          Tempo corrido: {elapsedSeconds}s
        </div>
      </div>

      {error ? (
        <div className="mt-6 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">
          {error}
        </div>
      ) : null}

      {isLoadingQuestion || !question ? (
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm text-slate-300">
          Carregando questão...
        </div>
      ) : (
        <>
          <div className="mt-8 space-y-6">
            <div>
              <p className="text-sm font-semibold text-foreground">Enunciado</p>
              <p className="mt-3 whitespace-pre-line text-sm leading-8 text-slate-200">
                {question.stem_text}
              </p>
            </div>

            {question.image_url ? (
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300">
                Imagem de apoio: {question.image_url}
              </div>
            ) : null}

            <div>
              <p className="text-sm font-semibold text-foreground">Alternativas</p>
              <div className="mt-4 grid gap-3">
                {question.alternatives.map((alternative) => (
                  <label
                    key={alternative.letter}
                    className="flex cursor-pointer gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-200 transition hover:border-accent/40 hover:bg-white/[0.05]"
                  >
                    <input
                      type="radio"
                      name="selected-alternative"
                      value={alternative.letter}
                      checked={selectedAlternative === alternative.letter}
                      onChange={(event) => setSelectedAlternative(event.target.value)}
                      className="mt-1 h-4 w-4 accent-accent"
                    />
                    <span>
                      <strong className="text-foreground">{alternative.letter}.</strong>{" "}
                      {alternative.content}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-foreground">Nível de confiança</p>
              <div className="mt-4 grid gap-3 md:grid-cols-5">
                {confidenceLabels.map((label, index) => {
                  const value = index + 1;

                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setConfidenceLevel(value)}
                      className={`rounded-2xl border px-4 py-3 text-sm transition ${
                        confidenceLevel === value
                          ? "border-accent bg-accent/10 text-accent"
                          : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-accent/40"
                      }`}
                    >
                      {value} — {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-400">
              Responda com honestidade. Tempo e confiança são parte central do diagnóstico.
            </p>

            {attemptResult ? (
              <button
                type="button"
                onClick={handleNextQuestion}
                className="inline-flex items-center justify-center rounded-2xl bg-primary px-6 py-4 text-sm font-semibold text-slate-950 transition hover:opacity-90"
              >
                Próxima questão
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmitAttempt}
                disabled={isSubmittingAttempt}
                className="inline-flex items-center justify-center rounded-2xl bg-primary px-6 py-4 text-sm font-semibold text-slate-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmittingAttempt ? "Registrando resposta..." : "Confirmar resposta"}
              </button>
            )}
          </div>

          {attemptResult ? (
            <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-100">
              Resposta registrada. Correção detectada:{" "}
              <strong>{attemptResult.is_correct ? "acertou" : "errou"}</strong>.
            </div>
          ) : null}
        </>
      )}
    </section>
  );
}
