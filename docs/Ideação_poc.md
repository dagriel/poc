Perfeito.

Agora entramos na parte mais importante:

# transformar a ideia em algo que um estudante de Medicina realmente usaria amanhã.

A POC não deve provar:

* arquitetura;
* IA;
* escalabilidade.

Ela deve provar:

# “esse sistema melhora minha tomada de decisão de estudo”.

Então a POC precisa ser:

* extremamente enxuta;
* extremamente clara;
* extremamente focada no “momento wow”.

---

# 1. OBJETIVO DA POC

A POC existe para responder:

> “Um estudante competitivo sente valor real em um sistema que detecta desperdício de pontos e recomenda o próximo treino?”

---

# 2. O PERFIL IDEAL DO TESTE

## Usuário-alvo

Estudante:

* Medicina
* já estuda sério
* já resolve questões
* faixa ~680–780
* sente:

  * estagnação;
  * inconsistência;
  * perda por detalhe;
  * dificuldade em priorizar.

---

# 3. O QUE A POC PRECISA DEMONSTRAR

Somente 4 coisas:

---

# 3.1 O sistema “entende” o aluno

Exemplo:

> “Você está errando mais por interpretação do que por conteúdo.”

Isso gera percepção de inteligência.

---

# 3.2 O sistema identifica desperdício invisível

Exemplo:

* acerto lento;
* insegurança;
* erros fáceis.

---

# 3.3 O sistema reduz ambiguidade do estudo

Exemplo:

ANTES:

> “Não sei o que estudar.”

DEPOIS:

> “Faça 6 questões de geometria focando velocidade.”

---

# 3.4 O usuário quer voltar

Isso é o principal.

---

# 4. A POC NÃO PRECISA

NÃO precisa:

* parser automático;
* IA;
* TRI;
* centenas de dashboards;
* mobile;
* explicações gigantes;
* ML.

---

# 5. A MELHOR POC POSSÍVEL

Eu faria algo extremamente simples:

# “Coach Cognitivo ENEM”

---

# Fluxo:

## Usuário resolve:

* 15–30 questões.

O sistema:

* mede tempo;
* mede confiança;
* detecta padrão;
* entrega diagnóstico;
* sugere próxima sessão.

Fim.

---

# 6. O “MOMENTO WOW” DA POC

Isso precisa acontecer.

Exemplo:

---

## Diagnóstico WOW

> “Seu maior problema não é conteúdo.
>
> Você acerta matemática quando tem tempo.
>
> Mas perde desempenho em questões contextualizadas longas por lentidão de interpretação.”

OU:

> “Você está desperdiçando muitos pontos em questões fáceis por excesso de velocidade.”

OU:

> “Você domina geometria conceitualmente, mas seu tempo médio está 48% acima do ideal.”

---

# 7. COMO ESTRUTURAR A POC

---

# Módulo 1 — Sessão Diagnóstica

## Usuário resolve:

20 questões.

Misturar:

* fácil;
* média;
* contextual;
* cálculo;
* gráfico.

---

# Capturar:

* resposta;
* tempo;
* confiança.

---

# Módulo 2 — Diagnóstico

O sistema calcula:

* erro;
* lentidão;
* fragilidade;
* consistência.

---

# Módulo 3 — Recomendação

Sistema entrega:

* próxima sessão;
* foco;
* prioridade.

---

# 8. COMO ESCOLHER AS QUESTÕES DA POC

CRÍTICO.

Você NÃO quer:

* aleatório.

Você quer:

* diversidade cognitiva.

---

# Estrutura ideal

## 5 questões:

* interpretação contextual

## 5 questões:

* cálculo direto

## 5 questões:

* gráfico/tabela

## 5 questões:

* lógica/modelagem

---

# 9. O QUE A POC DEVE MEDIR

---

# 9.1 Accuracy

Óbvio.

---

# 9.2 Tempo

Mais importante do que parece.

---

# 9.3 Confiança

Escala:

* baixa
* média
* alta

---

# 9.4 Fragilidade

Muito importante.

---

# Fragile Correct

Acertou:

* lentamente;
* inseguro.

---

# 9.5 Impulsividade

Errou:

* rápido;
* com confiança alta.

---

# 10. A MELHOR UX PARA A POC

Simples.

---

# Home

Apenas:

* iniciar sessão diagnóstica.

---

# Questão

Somente:

* timer;
* questão;
* alternativas;
* confiança;
* responder.

---

# Resultado

Mostrar:

* perfil cognitivo;
* desperdícios;
* próxima ação.

---

# 11. O DIAGNÓSTICO DA POC

Não mostrar:

* dashboards gigantes.

Mostrar:

* insights fortes.

---

# Exemplo

## Diagnóstico principal

> “Seu maior desperdício está em interpretação matemática contextual.”

---

## Evidências

* 73% de erro em itens contextualizados
* tempo 41% acima da média
* confiança baixa recorrente

---

## Ação recomendada

> “Treine blocos curtos de interpretação contextual com limite rígido de tempo.”

---

# 12. O QUE VOCÊ PRECISA OBSERVAR NO TESTE

Mais importante que métricas.

Observe:

---

# O usuário:

* acredita no diagnóstico?
* sente que faz sentido?
* discorda?
* sente precisão?
* quer continuar usando?

---

# 13. O QUE SERIA UMA POC MUITO FORTE

O aluno terminar e dizer:

> “Caramba… eu nunca tinha percebido isso.”

Esse é o sinal.

---

# 14. STACK DA POC

---

# Frontend

Next.js

---

# Backend

FastAPI

---

# Banco

PostgreSQL

---

# Analytics

PostHog

---

# 15. COMO EU FARIA EM 14 DIAS

---

# Dias 1–3

* modelagem
* banco
* auth simples

---

# Dias 4–6

* importar 20–30 questões
* UI resolução

---

# Dias 7–9

* timer
* confiança
* attempts

---

# Dias 10–11

* diagnóstico

---

# Dias 12–13

* recomendação

---

# Dia 14

* teste com estudantes reais

---

# 16. O QUE NÃO FAZER NA POC

NÃO:

* super UI;
* design perfeito;
* IA tutor;
* parser automático;
* simulados gigantes;
* gamificação;
* rankings.

---

# 17. O QUE VOCÊ QUER APRENDER COM A POC

Você quer descobrir:

---

# 17.1 O diagnóstico gera confiança?

---

# 17.2 O usuário segue recomendação?

---

# 17.3 O usuário sente clareza?

---

# 17.4 O usuário volta?

---

# 18. A EVOLUÇÃO NATURAL APÓS A POC

Se funcionar:

---

# Fase seguinte

Adicionar:

* Natureza;
* revisão inteligente;
* sessões automáticas;
* Meta Medicina.

---

# 19. O VERDADEIRO PRODUTO DA POC

A POC não é:

* um app de questão.

É:

# um espelho cognitivo do estudante competitivo.

---

# 20. Minha recomendação final

Se fosse fazer AGORA:

## Eu construiria:

* uma sessão diagnóstica extremamente boa;
* com insights fortes;
* e recomendações simples.

Porque:

* isso valida o núcleo;
* isso reduz risco;
* isso testa retenção;
* isso testa percepção de inteligência;
* isso testa valor real.
