# Coach Cognitivo ENEM Medicina

POC v0.1 de um sistema de diagnóstico cognitivo para estudantes competitivos de ENEM Medicina.

## Stack

### Frontend
- Next.js App Router
- TypeScript
- Tailwind CSS

### Backend
- FastAPI
- SQLAlchemy 2.0
- Alembic
- Pydantic v2

### Banco
- PostgreSQL

### Infra
- Docker
- Docker Compose
- Makefile

## Estrutura

```text
apps/
  api/   # FastAPI + SQLAlchemy + Alembic
  web/   # Next.js App Router
docs/    # notas de produto, planejamento e prompts
```

## Pré-requisitos

- Docker
- Docker Compose
- Make

## Setup rápido

1. Copie as variáveis de ambiente:
   ```bash
   make setup
   ```

2. Suba o ambiente completo, aplique migrations e carregue as questões seed:
   ```bash
   make bootstrap
   ```

## URLs locais

- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- Healthcheck: http://localhost:8000/api/v1/health
- OpenAPI: http://localhost:8000/docs

## Comandos úteis

### Subir ambiente em foreground
```bash
make up
```

### Derrubar ambiente
```bash
make down
```

### Ver logs
```bash
make logs
```

### Aplicar migrations
```bash
make migrate
```

### Recarregar seed de questões
```bash
make seed
```

### Reset completo do ambiente local
```bash
make reset
```

### Shell da API
```bash
make api-shell
```

### Shell do frontend
```bash
make web-shell
```

## Variáveis de ambiente importantes

### Frontend
- `NEXT_PUBLIC_API_BASE_URL`
  - usada no browser
  - valor local padrão: `http://localhost:8000/api/v1`

- `API_INTERNAL_BASE_URL`
  - usada em chamadas server-side do Next.js dentro do container `web`
  - valor local padrão: `http://api:8000/api/v1`

### Backend
- `DATABASE_URL`
- `ALEMBIC_DATABASE_URL`
- `BACKEND_CORS_ORIGINS`
- `JWT_SECRET_KEY`
- `POSTHOG_API_KEY`
- `TELEMETRY_ENABLED`

## Fluxo principal da POC

1. usuário preenche onboarding
2. frontend cria usuário
3. frontend cria sessão diagnóstica
4. frontend busca questões
5. usuário responde questões com tempo e confiança
6. backend registra attempts
7. página de resultados consulta o diagnóstico da sessão
8. frontend mostra insight principal e recomendação da próxima sessão

## Observações operacionais

- o frontend roda em dois contextos:
  - browser/client-side
  - server-side no container do Next.js
- por isso existem duas URLs de API:
  - `NEXT_PUBLIC_API_BASE_URL`
  - `API_INTERNAL_BASE_URL`

- o `docker-compose.yml` usa healthchecks para:
  - banco PostgreSQL
  - API FastAPI
- o serviço `web` aguarda a API ficar saudável antes de subir

- se o banco estiver vazio, a sessão diagnóstica não terá questões
- `make bootstrap` resolve o setup local completo mais comum
- `make reset` recria o ambiente local do zero, reaplica migrations e recarrega os seeds

## Troubleshooting rápido

### `Não foi possível iniciar seu diagnóstico agora`
- aplique migrations:
  ```bash
  make migrate
  ```

### `Nenhuma questão foi encontrada para esta sessão diagnóstica`
- recarregue os dados seed:
  ```bash
  make seed
  ```

### `Resultado indisponível`
- confirme que:
  - a API está saudável em `http://localhost:8000/api/v1/health`
  - `API_INTERNAL_BASE_URL` está configurada para `http://api:8000/api/v1`
  - o serviço `web` subiu após a API ficar saudável

## Estado atual validado

- onboarding funcional
- sessão diagnóstica funcional
- attempts persistidas no PostgreSQL
- diagnóstico funcional
- resultados renderizados no frontend
- integração SSR do Next.js com backend corrigida
