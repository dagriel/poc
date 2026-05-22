y.md
# Projeto Técnico — MVP v1 (Visão Startup)

## Sistema Adaptativo de Performance ENEM

### Foco inicial: Matemática ENEM Medicina

---

# 1. Objetivo Estratégico do MVP

O MVP NÃO existe para:

* ser um cursinho;
* competir com plataformas massivas;
* ensinar teoria completa;
* impressionar tecnicamente.

O MVP existe para validar UMA tese:

> “Diagnóstico cognitivo + recomendação adaptativa melhora a eficiência de estudo de estudantes competitivos.”

---

# 2. Objetivo de Negócio

## Validar:

* retenção;
* uso recorrente;
* percepção de valor;
* melhora percebida;
* dependência funcional.

---

# 3. Objetivo Técnico

Construir uma plataforma:

* extremamente enxuta;
* altamente instrumentada;
* capaz de coletar dados comportamentais valiosos.

---

# 4. Posicionamento do Produto

NÃO:

* app de questões
* cursinho digital
* IA educacional genérica

MAS:

# sistema operacional de performance ENEM

---

# 5. Escopo do MVP (Foco Brutal)

---

# Incluir SOMENTE

## Área

* Matemática

## Provas

* ENEM 2025

## Usuários

* estudantes Medicina

## Plataforma

* web responsiva

## Núcleo funcional

* resolver
* medir
* diagnosticar
* recomendar

---

# NÃO incluir

* Natureza
* Humanas
* Linguagens
* IA conversacional
* simulados gigantes
* TRI sofisticada
* mobile nativo
* gamificação pesada
* parser complexo
* ML real

---

# 6. Métrica Norte do MVP

A métrica principal NÃO é:

* número de usuários;
* número de questões.

---

# North Star Metric

> “Sessões adaptativas concluídas por usuário ativo por semana”

Porque isso mede:

* retenção;
* confiança na recomendação;
* utilidade percebida.

---

# 7. Hipóteses do MVP

---

# H1

Usuários valorizam diagnóstico baseado em:

* tempo;
* confiança;
* padrão de erro.

---

# H2

Usuários seguem recomendações automáticas.

---

# H3

Usuários retornam mais quando:

* o sistema reduz ambiguidade do estudo.

---

# H4

“Acerto frágil” gera percepção forte de inteligência do sistema.

---

# 8. Arquitetura Geral

```text id="gjt1az"
┌────────────────────┐
│     Frontend       │
│      Next.js       │
└─────────┬──────────┘
          │ HTTPS
┌─────────▼──────────┐
│      FastAPI       │
│   Application API  │
└─────────┬──────────┘
          │
┌─────────▼──────────┐
│    PostgreSQL      │
│   Core Database    │
└─────────┬──────────┘
          │
┌─────────▼──────────┐
│ Analytics Engine   │
│ Recommendation v1  │
└────────────────────┘
```

---

# 9. Stack Tecnológica

---

# Frontend

## Framework

Next.js

## Por quê

* velocidade;
* SSR opcional;
* deploy simples;
* excelente DX.

---

# Backend

## Framework

FastAPI

## Por quê

* analytics;
* tipagem;
* facilidade futura para ML;
* produtividade alta.

---

# Banco

## Banco principal

PostgreSQL

## Por quê

* analytics;
* joins;
* filtros;
* confiabilidade.

---

# Auth

## Plataforma

Supabase

Usar somente:

* auth;
* JWT;
* sessões.

---

# Infra

## Frontend

Vercel

## Backend

Railway

---

# 10. Arquitetura de Produto

---

# Core Principle

O sistema NÃO entrega:

* “conteúdo”.

O sistema entrega:

# decisão de estudo.

---

# Fluxo central

```text id="nslh1u"
resolver →
capturar comportamento →
diagnosticar →
recomendar próxima sessão
```

---

# 11. Módulos do MVP

---

# 11.1 Questions Module

Responsável por:

* servir questões;
* filtros;
* metadados.

---

# 11.2 Attempts Module

Responsável por:

* registrar comportamento;
* armazenar telemetria.

---

# 11.3 Diagnostics Module

Responsável por:

* detectar fragilidade;
* detectar lentidão;
* detectar tópicos críticos.

---

# 11.4 Recommendation Module

Responsável por:

* decidir próxima sessão ideal.

---

# 12. Modelo de Dados

---

# 12.1 Questions

```sql id="yup5qc"
CREATE TABLE questions (
  id UUID PRIMARY KEY,

  exam_year INT NOT NULL,

  question_number INT NOT NULL,

  subject TEXT NOT NULL,

  topic TEXT NOT NULL,

  cognitive_type TEXT NOT NULL,

  difficulty TEXT NOT NULL,

  stem_text TEXT NOT NULL,

  official_answer CHAR(1) NOT NULL,

  image_url TEXT,

  created_at TIMESTAMP DEFAULT NOW()
);
```

---

# 12.2 Alternatives

```sql id="sg8ebz"
CREATE TABLE alternatives (
  id UUID PRIMARY KEY,

  question_id UUID REFERENCES questions(id),

  letter CHAR(1) NOT NULL,

  content TEXT NOT NULL
);
```

---

# 12.3 Attempts

```sql id="v1iyh8"
CREATE TABLE attempts (
  id UUID PRIMARY KEY,

  user_id UUID NOT NULL,

  question_id UUID REFERENCES questions(id),

  selected_alternative CHAR(1),

  is_correct BOOLEAN NOT NULL,

  response_time_seconds INT NOT NULL,

  confidence_level INT NOT NULL,

  created_at TIMESTAMP DEFAULT NOW()
);
```

---

# 12.4 Sessions

```sql id="x9wnre"
CREATE TABLE sessions (
  id UUID PRIMARY KEY,

  user_id UUID NOT NULL,

  recommendation_reason TEXT,

  started_at TIMESTAMP,

  ended_at TIMESTAMP,

  total_questions INT,

  accuracy NUMERIC(5,2)
);
```

---

# 13. Taxonomia Mínima

NÃO sofisticar cedo.

---

# Topic

Exemplo:

* porcentagem
* função
* estatística
* geometria

---

# Cognitive Type

Apenas:

* interpretação
* cálculo
* gráfico
* lógica
* modelagem

---

# Difficulty

* fácil
* média
* difícil

---

# 14. Captura de Dados (CRÍTICO)

O verdadeiro ativo da startup começa aqui.

---

# Eventos

## Question Started

```json id="9knmh4"
{
  "event": "question_started",
  "user_id": "uuid",
  "question_id": "uuid"
}
```

---

## Question Answered

```json id="f38w3r"
{
  "event": "question_answered",
  "is_correct": true,
  "response_time_seconds": 87,
  "confidence_level": 2
}
```

---

## Recommendation Accepted

```json id="u3t2l1"
{
  "event": "recommendation_accepted"
}
```

---

# 15. Algoritmo de Diagnóstico

---

# Acerto Frágil

AF=(C=1)\land(T>T_i;\lor;Conf\leq2)

Onde:

* (C) = correto
* (T) = tempo usuário
* (T_i) = tempo ideal
* (Conf) = confiança

---

# Lentidão

L=T_u>P75(T_{topico})

---

# Tópico Fraco

Combinação:

* erro;
* lentidão;
* recorrência recente.

---

# 16. Recommendation Engine v1

SEM IA.

SEM ML.

Somente heurística.

---

# Fórmula

P=(E\times2)+(L\times1.5)+(R\times1.2)+(I\times1.0)

---

# Output

```json id="clj3j5"
{
  "session_type": "recovery",
  "topic": "geometria espacial",
  "questions": 8,
  "focus": "speed"
}
```

---

# 17. UX PRINCIPAL

---

# Tela Home

Mostrar:

* próxima sessão
* progresso semanal
* pontos críticos

Nada além disso.

---

# Tela Questão

## Header

* timer
* progresso

## Body

* enunciado
* imagem
* alternativas

## Footer

* confiança
* responder

---

# Pós-resposta

Mostrar:

* correta/incorreta
* explicação curta
* tempo ideal vs real
* motivo do treino recomendado

---

# 18. Explicações

CURTAS.

Estrutura:

```text id="x39rdi"
Alternativa B.

A questão exige interpretar proporcionalidade inversa no gráfico.

Erro comum:
assumir relação linear.
```

---

# 19. APIs

---

# GET `/questions`

Filtros:

* topic
* difficulty
* cognitive_type

---

# POST `/attempts`

Registra tentativa.

---

# GET `/diagnostics`

Retorna:

* weak_topics
* fragile_corrects
* avg_time
* performance_trend

---

# GET `/recommendations/next`

Retorna:

* bloco sugerido
* motivo
* foco

---

# 20. Analytics Layer

CRÍTICO PARA STARTUP.

---

# Métricas internas

## Retenção

D1/D7/D30

---

## Frequência

sessões/semana

---

## Recommendation Adoption Rate

```text id="jlwmql"
recommendations_accepted /
recommendations_generated
```

---

## Fragile Correct Reduction

Métrica central.

---

# 21. Instrumentação

Desde o primeiro dia.

---

# Ferramentas

## Produto

PostHog

OU

Mixpanel

---

# Eventos importantes

* session_started
* question_answered
* recommendation_accepted
* recommendation_ignored
* question_abandoned

---

# 22. Roadmap de Implementação

---

# Semana 1

Infra + banco + auth

---

# Semana 2

Questões + APIs

---

# Semana 3

Resolução + timer + attempts

---

# Semana 4

Diagnóstico básico

---

# Semana 5

Recommendation engine

---

# Semana 6

Analytics + deploy + polimento

---

# 23. Estratégia de Lançamento

---

# Alpha fechado

20–50 alunos Medicina.

---

# Objetivo

Observar:

* retenção;
* comportamento;
* uso real;
* feedback qualitativo.

---

# 24. Critérios de Sucesso

O MVP funciona se:

---

# Produto

## usuários retornam espontaneamente

## seguem recomendações

## percebem clareza de estudo

---

# Negócio

## retenção semanal > 35%

## 3+ sessões/semana

## usuários dizendo:

> “o sistema entende onde eu perco pontos”

---

# 25. O VERDADEIRO PRODUTO

O produto NÃO é:

* banco de questões.

É:

# infraestrutura de modelagem de performance cognitiva competitiva.

Questões são apenas:

* interface;
* combustível;
* mecanismo de observação comportamental.

---

# 26. O MAIOR CONSELHO TÉCNICO

Não construir:

* arquitetura gigante;
* abstrações excessivas;
* IA cedo;
* microserviços.

Construir:

* loop curto;
* feedback rápido;
* telemetria impecável;
* diagnóstico forte;
* recomendação útil.

Porque a startup morre ou vive em:

# retenção baseada em utilidade percebida.
