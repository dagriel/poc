FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app/apps/api

COPY apps/api/pyproject.toml /tmp/pyproject.toml

RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir /tmp/pyproject.toml[dev]

COPY apps/api /app/apps/api

EXPOSE 8000
