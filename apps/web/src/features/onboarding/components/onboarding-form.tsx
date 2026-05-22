"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";

import { saveUserId } from "@/features/onboarding/storage";
import {
  onboardingSchema,
  type OnboardingFormValues,
} from "@/features/onboarding/schema";
import { apiClient } from "@/lib/api/client";

const scoreOptions: Array<OnboardingFormValues["estimatedScoreRange"]> = [
  "650-700",
  "700-750",
  "750-800",
  "800+",
];

const difficultyOptions: Array<OnboardingFormValues["perceivedDifficulty"]> = [
  "tempo",
  "interpretação",
  "consistência",
  "matemática",
  "ansiedade",
  "não sei",
];

export function OnboardingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const defaultValues = useMemo<OnboardingFormValues>(
    () => ({
      targetCourse: "Medicina",
      estimatedScoreRange: "750-800",
      perceivedDifficulty: "interpretação",
    }),
    [],
  );

  const form = useForm<OnboardingFormValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues,
    mode: "onChange",
  });

  const onSubmit = async (values: OnboardingFormValues) => {
    try {
      setIsSubmitting(true);
      setSubmitError(null);

      const user = await apiClient.createOnboardingUser({
        target_course: values.targetCourse,
        estimated_score_range: values.estimatedScoreRange,
        perceived_difficulty: values.perceivedDifficulty,
      });

      saveUserId(user.id);

      const params = new URLSearchParams({
        course: values.targetCourse,
        score: values.estimatedScoreRange,
        difficulty: values.perceivedDifficulty,
      });

      window.location.href = `/diagnostic?${params.toString()}`;
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? "Não foi possível iniciar seu diagnóstico agora."
          : "Erro inesperado ao iniciar diagnóstico.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-[28px] border border-white/10 bg-card/80 p-6 shadow-glow backdrop-blur md:p-8">
      <div className="mb-8">
        <p className="text-sm font-medium uppercase tracking-[0.22em] text-accent">
          Onboarding mínimo
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-foreground">
          Antes do diagnóstico, precisamos de 3 sinais rápidos.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
          Nada de cadastro longo. O objetivo aqui é contextualizar o diagnóstico e manter o
          foco total na percepção de valor.
        </p>
      </div>

      <form className="space-y-8" onSubmit={form.handleSubmit(onSubmit)}>
        <section>
          <label className="mb-3 block text-sm font-semibold text-foreground">
            Curso alvo
          </label>
          <div className="rounded-2xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm font-medium text-primary">
            Medicina
          </div>
        </section>

        <section>
          <label className="mb-3 block text-sm font-semibold text-foreground">
            Nota atual estimada
          </label>
          <div className="grid gap-3 md:grid-cols-2">
            {scoreOptions.map((option) => (
              <label
                key={option}
                className="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-slate-200 transition hover:border-accent/40 hover:bg-white/[0.05]"
              >
                <input
                  type="radio"
                  value={option}
                  className="h-4 w-4 accent-accent"
                  {...form.register("estimatedScoreRange")}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </section>

        <section>
          <label className="mb-3 block text-sm font-semibold text-foreground">
            Maior dificuldade percebida hoje
          </label>
          <div className="grid gap-3 md:grid-cols-2">
            {difficultyOptions.map((option) => (
              <label
                key={option}
                className="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm capitalize text-slate-200 transition hover:border-accent/40 hover:bg-white/[0.05]"
              >
                <input
                  type="radio"
                  value={option}
                  className="h-4 w-4 accent-accent"
                  {...form.register("perceivedDifficulty")}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </section>

        {submitError ? (
          <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
            {submitError}
          </div>
        ) : null}

        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className="text-sm font-medium text-slate-300 transition hover:text-foreground"
          >
            Voltar para a landing
          </Link>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center rounded-2xl bg-primary px-6 py-4 text-sm font-semibold text-slate-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Preparando diagnóstico..." : "Iniciar sessão diagnóstica"}
          </button>
        </div>
      </form>
    </div>
  );
}
