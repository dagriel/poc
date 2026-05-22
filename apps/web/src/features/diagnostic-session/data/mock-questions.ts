export type MockQuestion = {
  id: string;
  topic: string;
  cognitiveType: string;
  difficulty: "fácil" | "média" | "difícil";
  stemText: string;
  alternatives: Array<{
    letter: "A" | "B" | "C" | "D" | "E";
    content: string;
  }>;
};

export const mockQuestions: MockQuestion[] = [
  {
    id: "0f6b2ea2-6fc3-4400-81af-0c17786ce93f",
    topic: "porcentagem",
    cognitiveType: "interpretação",
    difficulty: "média",
    stemText:
      "Uma loja concede 20% de desconto em um produto de R$ 90,00 e depois mais 10% sobre o novo valor. Qual é o preço final pago pelo cliente?",
    alternatives: [
      { letter: "A", content: "R$ 72,90" },
      { letter: "B", content: "R$ 64,80" },
      { letter: "C", content: "R$ 70,20" },
      { letter: "D", content: "R$ 71,10" },
      { letter: "E", content: "R$ 68,40" },
    ],
  },
  {
    id: "dce2d893-5d68-4ce0-b376-a4dc6eb6f216",
    topic: "gráficos",
    cognitiveType: "gráfico",
    difficulty: "média",
    stemText:
      "Um gráfico mostra o crescimento de uma população de bactérias dobrando a cada hora. Se havia 200 bactérias às 8h, quantas haverá às 11h?",
    alternatives: [
      { letter: "A", content: "800" },
      { letter: "B", content: "1.200" },
      { letter: "C", content: "1.600" },
      { letter: "D", content: "2.400" },
      { letter: "E", content: "3.200" },
    ],
  },
  {
    id: "191ed205-d10f-4d4c-bac5-6dc877f8c6c0",
    topic: "geometria",
    cognitiveType: "modelagem",
    difficulty: "difícil",
    stemText:
      "Uma caixa d'água cilíndrica tem raio interno de 1,5 m e altura de 2 m. Considerando π = 3, o volume máximo da caixa, em litros, é:",
    alternatives: [
      { letter: "A", content: "9.000" },
      { letter: "B", content: "10.500" },
      { letter: "C", content: "12.000" },
      { letter: "D", content: "13.500" },
      { letter: "E", content: "15.000" },
    ],
  },
];
