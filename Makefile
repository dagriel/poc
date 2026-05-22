.PHONY: setup up down logs api-shell db-shell web-shell migrate makemigrations lint format test

setup:
	copy .env.example .env

up:
	docker compose up --build

down:
	docker compose down

logs:
	docker compose logs -f

api-shell:
	docker compose exec api /bin/sh

db-shell:
	docker compose exec db psql -U $$POSTGRES_USER -d $$POSTGRES_DB

web-shell:
	docker compose exec web /bin/sh

migrate:
	docker compose exec api alembic upgrade head

makemigrations:
	docker compose exec api alembic revision --autogenerate -m "$(m)"

lint:
	docker compose exec api ruff check .
	docker compose exec web pnpm lint

format:
	docker compose exec api ruff format .
	docker compose exec web pnpm format

test:
	docker compose exec api pytest
	docker compose exec web pnpm test
