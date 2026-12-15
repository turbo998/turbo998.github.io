FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    HOST=0.0.0.0 \
    PORT=8080

WORKDIR /app

RUN useradd --create-home --uid 10001 broker

COPY server.py /app/server.py
COPY store_scenarios.json /app/store_scenarios.json
COPY fallback_intel_cache.json /app/fallback_intel_cache.json

RUN chown -R broker:broker /app

USER broker

EXPOSE 8080

CMD ["python3", "/app/server.py", "--host", "0.0.0.0", "--port", "8080"]
