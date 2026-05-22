# Planejamento Completo da POC

## Sistema Adaptativo de Performance ENEM

### POC v0.1 — “Coach Cognitivo ENEM Medicina”

---

# 1. OBJETIVO REAL DA POC

A POC NÃO existe para validar:

* arquitetura escalável;
* IA;
* parser;
* crescimento.

Ela existe para validar:

> “Um estudante competitivo percebe valor em diagnóstico cognitivo orientado por comportamento?”

---

# 2. RESULTADO ESPERADO

Após 20–30 questões, o usuário deve pensar:

> “Esse sistema identificou desperdícios que eu nunca tinha percebido.”

Esse é o objetivo central.

---

# 3. HIPÓTESE PRINCIPAL

## H1

Diagnóstico baseado em:

* tempo;
* confiança;
* padrão de erro;
* tipo cognitivo

gera:

* percepção de inteligência;
* clareza;
* direção de estudo.

---

# 4. ESCOPO EXATO DA POC

---

# Área

* Matemática

---

# Base

* ENEM 2025

---

# Quantidade

* 20–30 questões

---

# Usuários

* 5–20 estudantes Medicina

---

# Plataforma

* web responsiva

---

# Duração do teste

* 30–60 minutos

---

# 5. EXPERIÊNCIA COMPLETA DA POC

---

# Fluxo geral

```text id="gksxgi"
Landing →
Onboarding →
Sessão diagnóstica →
Diagnóstico →
Recomendação →
Feedback qualitativo
```

---

# 6. LANDING PAGE

Objetivo:

* contextualizar;
* criar expectativa;
* gerar curiosidade.

---

# Headline sugerida

> “Descubra onde você realmente desperdiça pontos no ENEM.”

---

# Subheadline

> “O sistema analisa tempo, confiança e padrão de erro para identificar gargalos invisíveis de performance.”

---

# CTA

```text id="rrzt0v"
Iniciar diagnóstico
```

---

# 7. ONBOARDING

Mínimo possível.

---

# Perguntas

## 1. Curso alvo

* Medicina

---

## 2. Nota atual estimada

* 650–700
* 700–750
* 750–800
* 800+

---

## 3. Maior dificuldade percebida

* tempo
* interpretação
* consistência
* matemática
* ansiedade
* não sei

---

# NÃO perguntar:

* cadastro enorme;
* perfil detalhado;
* rotina.

---

# 8. ESTRUTURA DA SESSÃO DIAGNÓSTICA

CRÍTICO.

A sessão precisa revelar padrões.

---

# Quantidade ideal

20 questões.

---

# Distribuição

| Tipo                     | Quantidade |
| ------------------------ | ---------- |
| Interpretação contextual | 5          |
| Cálculo direto           | 5          |
| Gráfico/Tabela           | 5          |
| Modelagem/Lógica         | 5          |

---

# Dificuldade

| Nível   | Quantidade |
| ------- | ---------- |
| Fácil   | 6          |
| Média   | 10         |
| Difícil | 4          |

---

# 9. TELEMETRIA DA QUESTÃO

Cada questão registra:

---

# Dados obrigatórios

## Tempo

* start timestamp
* submit timestamp

---

## Resposta

* alternativa escolhida

---

## Resultado

* correto/incorreto

---

## Confiança

Escala simples:

| Valor | Significado |
| ----- | ----------- |
| 1     | chutei      |
| 2     | inseguro    |
| 3     | razoável    |
| 4     | confiante   |

---

# Dados derivados

## Fragilidade

## Impulsividade

## Lentidão

## Consistência

---

# 10. UX DA QUESTÃO

Minimalista.

---

# Layout

## Header

```text id="rzgyr8"
Questão 07/20
Tempo: 01:42
```

---

## Body

* enunciado
* imagem/tabela
* alternativas

---

## Footer

### Confiança

```text id="50m7gf"
( ) Chutei
( ) Inseguro
( ) Razoável
( ) Confiante
```

---

## CTA

```text id="7k11z2"
Responder
```

---

# 11. O QUE A POC NÃO DEVE MOSTRAR DURANTE A SESSÃO

NÃO mostrar:

* dashboards;
* análise;
* estatísticas.

Porque:

* distrai;
* quebra fluxo cognitivo.

---

# 12. MOTOR DIAGNÓSTICO

Aqui está o coração da POC.

---

# 12.1 Variáveis principais

## Accuracy

```text id="k3jj2y"
acertos / total
```

---

## Avg Time

```text id="hfp16z"
tempo_total / questões
```

---

## Fragile Correct Rate

FCR=\frac{Acertos;Frageis}{Acertos;Totais}

---

## Impulsivity Rate

IR=\frac{Erros;Rapidos}{Erros;Totais}

---

## Contextual Difficulty

Erro em:

* interpretação;
* texto longo;
* gráfico.

---

# 13. DETECÇÕES IMPORTANTES

---

# 13.1 Acerto Frágil

Definição:

AF=(Correto=1)\land(T>T_i;\lor;Conf\leq2)

---

# Insight gerado

> “Você acerta, mas com baixa estabilidade.”

---

# 13.2 Impulsividade

Imp=(Erro=1)\land(T<T_{min})\land(Conf\geq3)

---

# Insight

> “Você toma decisões rápidas demais em questões fáceis.”

---

# 13.3 Lentidão Contextual

Questões contextualizadas:

* tempo alto;
* erro alto.

---

# Insight

> “Seu maior gargalo está em interpretação matemática contextual.”

---

# 14. TELA DE RESULTADO (MOMENTO WOW)

Essa tela define a POC.

---

# Estrutura

---

# 14.1 Insight principal

APENAS UM.

Exemplo:

> “Seu maior desperdício não é conteúdo.
>
> Você perde desempenho em matemática contextual por lentidão de interpretação.”

---

# 14.2 Evidências

```text id="j1df7z"
- 71% de erro em itens contextualizados
- tempo 43% acima do ideal
- baixa confiança recorrente
```

---

# 14.3 Perfil resumido

Exemplo:

| Dimensão      | Resultado |
| ------------- | --------- |
| Precisão      | Média     |
| Velocidade    | Baixa     |
| Consistência  | Média     |
| Interpretação | Crítica   |

---

# 14.4 Próxima sessão recomendada

Exemplo:

```text id="18z24u"
Treino recomendado:
- 8 questões
- interpretação contextual
- dificuldade média
- limite rígido de tempo
```

---

# 15. O QUE VOCÊ QUER OUVIR DO USUÁRIO

Após a POC:

---

# Sinais positivos

## “Isso faz muito sentido.”

## “Nunca tinha percebido isso.”

## “Ele acertou meu problema.”

## “Eu usaria isso.”

---

# Sinais ruins

## “Parece só um dashboard.”

## “Não mudou nada.”

## “Eu já sabia disso.”

---

# 16. ARQUITETURA TÉCNICA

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

# 17. MODELAGEM DE DADOS

---

# Questions

```sql id="zjlwmn"
questions
- id
- topic
- cognitive_type
- difficulty
- stem
- answer
```

---

# Attempts

```sql id="0u0r1h"
attempts
- user_id
- question_id
- selected_answer
- is_correct
- response_time
- confidence
```

---

# Sessions

```sql id="p57v0l"
sessions
- user_id
- started_at
- ended_at
- insight_generated
```

---

# 18. ALGORITMO DE RECOMENDAÇÃO

Extremamente simples.

---

# Fórmula

P=(Erro\times2)+(Lentidao\times1.5)+(Fragilidade\times1.2)

---

# Output

Sistema escolhe:

* tópico;
* tipo cognitivo;
* foco.

---

# 19. MÉTRICAS DA POC

---

# Produto

## Completion Rate

Quantos terminam.

---

## Recommendation Acceptance

Quantos iniciam treino sugerido.

---

## Return Rate

Quantos voltam.

---

# Qualitativas

## percepção de precisão

## sensação de clareza

## sensação de descoberta

---

# 20. ROTEIRO DE TESTE COM USUÁRIOS

---

# Antes

Perguntar:

> “Qual você acha que é seu maior problema hoje?”

---

# Depois

Perguntar:

* o diagnóstico fez sentido?
* o que surpreendeu?
* usaria semanalmente?
* pagaria?
* qual parte mais útil?

---

# 21. ROADMAP DA POC

---

# Semana 1

Infra + banco + auth

---

# Semana 2

UI resolução

---

# Semana 3

telemetria + attempts

---

# Semana 4

diagnóstico + insights

---

# Semana 5

recomendação

---

# Semana 6

testes reais

---

# 22. O MAIOR RISCO DA POC

O sistema parecer:

* genérico;
* superficial;
* “mais um dashboard”.

---

# 23. O MAIOR OBJETIVO

O usuário precisa sentir:

> “Esse sistema enxerga meu comportamento de prova melhor do que eu mesmo.”

---

# 24. O VERDADEIRO SUCESSO DA POC

Não é:

* arquitetura bonita;
* código;
* dashboards.

É:

# o usuário confiar no diagnóstico.
