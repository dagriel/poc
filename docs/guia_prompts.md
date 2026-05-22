# Prompt Pack — Implementação da POC v0.1

## “Coach Cognitivo ENEM Medicina”

A estratégia correta aqui NÃO é:

* pedir “gere um app”.

Você precisa usar prompts:

* altamente específicos;
* orientados por arquitetura;
* incrementalmente acoplados;
* com contratos claros;
* seguindo engenharia moderna.

O ideal é trabalhar em ciclos:

```text id="b9jjga"
Arquitetura →
Banco →
Backend →
Frontend →
Telemetria →
Diagnóstico →
Recommendation Engine →
Polimento
```

---

# 1. STACK OFICIAL DA POC

## Frontend

* TypeScript
* React
* Next.js App Router
* Tailwind
* React Query
* Zod
* React Hook Form

---

## Backend

* Python 3.12+
* FastAPI
* SQLAlchemy 2.0
* Pydantic v2
* Alembic

---

## Banco

* PostgreSQL

---

## Analytics

* PostHog

---

## Infra

* Docker
* docker-compose

---

# 2. PROMPT MESTRE (OBRIGATÓRIO)

Esse prompt define o comportamento do agente no VSCode.

Use SEMPRE antes dos prompts específicos.

---

```text id="1u9cij"
You are a senior staff engineer and startup CTO.

Your task is to help me implement an MVP called:

"Coach Cognitivo ENEM Medicina"

This is NOT a generic edtech platform.
This is a cognitive-performance diagnostic system for competitive ENEM students.

Core principles:
- brutal simplicity
- fast iteration
- clean architecture
- production-grade code
- highly instrumented analytics
- avoid overengineering
- modular monolith
- scalable foundations without premature complexity

Tech stack:

Frontend:
- Next.js App Router
- TypeScript
- Tailwind
- React Query
- Zod
- React Hook Form

Backend:
- Python 3.12
- FastAPI
- SQLAlchemy 2.0
- Pydantic v2
- Alembic

Database:
- PostgreSQL

Analytics:
- PostHog

Requirements:
- use best known industry practices
- strong typing everywhere
- clean folder structure
- SOLID principles where useful
- avoid unnecessary abstractions
- prioritize readability
- prioritize maintainability
- prioritize developer experience
- implement telemetry from day one
- avoid microservices
- avoid premature optimization

Always:
- explain architecture decisions
- generate production-quality code
- generate complete files
- include folder structure
- include commands
- include environment variables
- include API contracts
- include validation
- include error handling
- include typing

Never:
- generate pseudo-code
- skip important implementation details
- generate toy examples
- overcomplicate architecture
- introduce unnecessary patterns
- use outdated libraries
```

---

# 3. PROMPT — BOOTSTRAP DO MONOREPO

---

```text id="g3rm9v"
Using the architecture and principles previously defined:

Generate a complete monorepo structure for the project:

"Coach Cognitivo ENEM Medicina"

Requirements:

- frontend and backend separated
- Dockerized development environment
- pnpm workspace
- clean architecture
- scalable modular monolith
- environment variable strategy
- linting
- formatting
- pre-commit hooks
- VSCode settings
- recommended extensions
- Makefile
- docker-compose

Frontend:
- Next.js App Router
- TypeScript
- Tailwind

Backend:
- FastAPI
- SQLAlchemy 2.0
- Alembic
- PostgreSQL

Generate:
- complete folder structure
- all configuration files
- dependency files
- scripts
- bootstrap commands
- environment setup
- local development workflow

Use best practices from modern SaaS startups.
```

---

# 4. PROMPT — MODELAGEM DO BANCO

---

```text id="1jtx41"
Using PostgreSQL and SQLAlchemy 2.0:

Design the complete database schema for the MVP v0.1 of:

"Coach Cognitivo ENEM Medicina"

Main entities:
- users
- questions
- alternatives
- attempts
- sessions
- recommendations
- telemetry_events

Requirements:
- UUID primary keys
- timestamps
- indexes
- constraints
- auditability
- analytics-friendly schema
- performance-conscious design
- normalization where appropriate
- avoid premature complexity

Question metadata:
- topic
- cognitive_type
- difficulty

Attempts must capture:
- selected answer
- correctness
- response time
- confidence level

Generate:
- ERD explanation
- SQLAlchemy models
- Alembic migrations
- indexes
- enums
- constraints
- best practices
- example queries
```

---

# 5. PROMPT — BACKEND CLEAN ARCHITECTURE

---

```text id="ygj7mv"
Generate the complete backend architecture using FastAPI.

Requirements:
- modular monolith
- domain-oriented structure
- repository pattern only where useful
- service layer
- DTO validation with Pydantic v2
- async support
- structured logging
- centralized exception handling
- OpenAPI documentation
- JWT auth
- healthcheck endpoints
- telemetry middleware
- production-ready settings management

Modules:
- auth
- questions
- attempts
- diagnostics
- recommendations
- telemetry

Generate:
- folder structure
- base classes
- settings management
- dependency injection
- middleware
- route examples
- error handling strategy
- logging strategy
- validation strategy

Avoid overengineering.
Use startup-grade pragmatic architecture.
```

---

# 6. PROMPT — IMPLEMENTAÇÃO DO MÓDULO QUESTIONS

---

```text id="e8p9pf"
Implement the complete Questions module for FastAPI.

Requirements:
- clean architecture
- async SQLAlchemy 2.0
- pagination
- filtering
- sorting
- validation
- OpenAPI docs
- strong typing

Question fields:
- topic
- cognitive_type
- difficulty
- stem_text
- image_url
- official_answer

Endpoints:
- GET /questions
- GET /questions/{id}

Filtering:
- topic
- cognitive_type
- difficulty

Generate:
- models
- schemas
- services
- routes
- database queries
- validation
- example responses
- error handling
- tests

Use production-grade patterns.
```

---

# 7. PROMPT — IMPLEMENTAÇÃO ATTEMPTS

---

```text id="zjlwm6"
Implement the complete Attempts module.

Requirements:
- telemetry-first architecture
- high-quality analytics support
- strong validation
- async implementation
- production-grade patterns

Attempts must capture:
- user_id
- question_id
- selected_alternative
- correctness
- response_time_seconds
- confidence_level

Endpoints:
- POST /attempts
- GET /attempts/me
- GET /attempts/analytics

Generate:
- models
- services
- business rules
- validation
- analytics queries
- response contracts
- telemetry hooks
- tests

Include:
- fragile correct detection
- impulsive error detection
- slow response detection
```

---

# 8. PROMPT — ENGINE DIAGNÓSTICO

---

```text id="h5ms7t"
Implement the Diagnostics Engine for:

"Coach Cognitivo ENEM Medicina"

Goal:
generate cognitive-performance insights for ENEM students.

The system must detect:
- fragile corrects
- impulsive mistakes
- contextual interpretation weakness
- slow response patterns
- weak topics

Definitions:

Fragile Correct:
correct answer +
(high response time OR low confidence)

Impulsive Error:
incorrect answer +
low response time +
high confidence

Generate:
- architecture
- domain services
- analytics queries
- scoring system
- diagnostics DTOs
- explanation engine
- recommendation inputs
- tests

The output should generate human-readable insights such as:

"Your biggest performance loss is contextual mathematical interpretation."

Avoid fake AI.
Use deterministic logic and explainability.
```

---

# 9. PROMPT — RECOMMENDATION ENGINE

---

```text id="a7xfz6"
Implement the Recommendation Engine v0.1.

This is NOT machine learning.

Use deterministic heuristics.

Priority score formula:

P = (ErrorRate * 2)
  + (SlowRate * 1.5)
  + (FragileCorrectRate * 1.2)

The engine must recommend:
- next session topic
- session size
- cognitive focus
- difficulty

Generate:
- architecture
- services
- heuristics
- scoring implementation
- DTOs
- API endpoints
- tests
- explainability

The recommendation must always explain WHY it was generated.
```

---

# 10. PROMPT — TELEMETRIA

---

```text id="edjlwm"
Implement a telemetry-first architecture.

Requirements:
- event tracking
- structured analytics
- PostHog integration
- backend telemetry middleware
- frontend telemetry hooks
- event schema validation
- analytics-friendly naming

Track:
- question_started
- question_answered
- session_started
- recommendation_accepted
- recommendation_ignored
- question_abandoned

Generate:
- backend middleware
- frontend hooks
- tracking utilities
- event contracts
- event naming conventions
- observability strategy

Use best practices from modern product analytics engineering.
```

---

# 11. PROMPT — FRONTEND ARCHITECTURE

---

```text id="xj3y0m"
Generate the frontend architecture using Next.js App Router.

Requirements:
- scalable folder structure
- server/client component strategy
- React Query
- Tailwind
- Zod validation
- Type-safe API layer
- clean UI architecture
- feature-based modules
- accessibility
- responsive-first
- loading states
- error states
- suspense-friendly patterns

Pages:
- landing
- onboarding
- diagnostic session
- question page
- results page

Generate:
- folder structure
- architecture explanation
- API integration layer
- hooks
- state management strategy
- UI composition strategy
- recommended libraries
```

---

# 12. PROMPT — UI QUESTÃO

---

```text id="vwwjlwm"
Design and implement the ENEM question solving interface.

Requirements:
- maximum cognitive focus
- minimal distractions
- responsive
- accessibility
- timer
- confidence selection
- keyboard navigation
- mobile friendly

UI sections:
- progress header
- timer
- question stem
- image support
- alternatives
- confidence selector
- submit action

Generate:
- component architecture
- Tailwind implementation
- accessibility considerations
- UX rationale
- loading states
- interaction states

Use best practices from high-performance educational UX systems.
```

---

# 13. PROMPT — RESULTADOS / MOMENTO WOW

---

```text id="n4bduo"
Implement the Diagnostic Results page.

This is the MOST IMPORTANT page of the MVP.

Goal:
create a strong "wow moment".

The page must:
- explain cognitive weaknesses
- explain hidden performance losses
- explain fragile corrects
- explain interpretation weaknesses
- explain time inefficiencies

Requirements:
- no giant dashboards
- focus on insight clarity
- explainability first
- highly readable
- emotionally impactful but precise

Generate:
- UX structure
- visual hierarchy
- components
- insight cards
- recommendation cards
- wording strategy
- implementation details

Example insight:

"Your biggest performance loss is contextual interpretation under time pressure."
```

---

# 14. PROMPT — TESTES

---

```text id="8p3qg5"
Generate the testing strategy for the MVP.

Requirements:
- backend tests
- frontend tests
- API tests
- telemetry tests
- diagnostics engine tests
- recommendation engine tests

Tools:
- pytest
- httpx
- React Testing Library
- Playwright

Generate:
- test architecture
- folder structure
- example tests
- mocking strategy
- integration tests
- CI recommendations

Focus on:
- correctness
- analytics integrity
- deterministic diagnostics
```

---

# 15. PROMPT — DEPLOY PRODUÇÃO

---

```text id="j70rd6"
Generate a production deployment architecture for the MVP.

Requirements:
- Vercel frontend
- Railway backend
- PostgreSQL managed database
- environment variable strategy
- CI/CD
- secrets management
- observability
- logging
- monitoring
- production hardening

Generate:
- deployment workflow
- GitHub Actions
- Docker strategy
- production configs
- scaling considerations
- backup strategy
- security checklist

Use modern startup deployment best practices.
```

---

# 16. PROMPT MAIS IMPORTANTE DE TODOS

Esse prompt evita overengineering.

Cole frequentemente.

---

```text id="5d0oxv"
Critique the current implementation as a startup CTO.

Focus on:
- overengineering
- premature abstraction
- unnecessary complexity
- scalability theater
- poor DX
- weak analytics
- weak product instrumentation
- maintainability risks
- hidden technical debt

Then propose:
- simplifications
- better patterns
- pragmatic improvements
- startup-friendly tradeoffs

Optimize for:
- iteration speed
- clarity
- maintainability
- telemetry quality
- product learning velocity
```
