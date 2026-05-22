import { z } from "zod";

export const onboardingSchema = z.object({
  targetCourse: z.literal("Medicina"),
  estimatedScoreRange: z.enum(["650-700", "700-750", "750-800", "800+"]),
  perceivedDifficulty: z.enum([
    "tempo",
    "interpretação",
    "consistência",
    "matemática",
    "ansiedade",
    "não sei",
  ]),
});

export type OnboardingFormValues = z.infer<typeof onboardingSchema>;
