# Distributed Job System

This repository contains a high-scale, industry-style distributed background job processing system built in the JavaScript ecosystem. The business workflows are intentionally dummy, but the architecture is modeled after production patterns used for asynchronous processing, retries, dead-letter queues, observability, and horizontal scaling.

## Goals

- Build a resume-worthy distributed systems project in Node.js.
- Model real-world async workflows such as notifications, inventory sync, analytics ingestion, and report generation.
- Emphasize scalability, reliability, and observability over domain complexity.
- Keep the setup local-first with Docker Compose so the project is easy to demo.

## Planned Architecture

### Core Services

- `api-gateway`: Accepts external job requests, validates payloads, and exposes health endpoints.
- `job-producer`: Publishes normalized job events to Kafka topics.
- `worker-service`: Consumes jobs, processes them concurrently, and emits success/failure signals.
- `retry-processor`: Applies retry policies with exponential backoff and republishes eligible jobs.
- `dlq-inspector`: Captures dead-letter events for analysis, replay, and audit.

### Shared Packages

- `shared-config`: Centralizes environment handling, topic names, and runtime tuning.
- `shared-contracts`: Defines event schemas and job payload shapes.
- `shared-observability`: Provides structured logging and Prometheus metrics helpers.
- `shared-kafka`: Wraps Kafka client creation and producer/consumer conventions.

### Infrastructure

- Kafka for distributed job transport.
- PostgreSQL for job metadata, audit history, and replay records.
- Redis for idempotency, backoff scheduling support, or fast coordination.
- Prometheus and Grafana for metrics and dashboards.
- Docker Compose for local orchestration.

## Repository Layout

```text
apps/
  api-gateway/
  job-producer/
  worker-service/
  retry-processor/
  dlq-inspector/
packages/
  shared-config/
  shared-contracts/
  shared-kafka/
  shared-observability/
infra/
  compose/
  grafana/
  prometheus/
docs/
  architecture/
  api/
  runbooks/
scripts/
```

## Scale Story

This project is intended to demonstrate how a Node.js platform can be structured to support:

- High-throughput asynchronous job ingestion.
- Partitioned Kafka topics and horizontally scaled consumers.
- Concurrent worker execution with controlled backpressure.
- Retry pipelines, dead-letter queues, and operational visibility.
- Production-style metrics, dashboards, and local load testing.

## Next Milestones

1. Create service entry points and shared package scaffolding.
2. Add Docker Compose for Kafka, Redis, PostgreSQL, Prometheus, and Grafana.
3. Implement job submission and event publishing flow.
4. Add worker concurrency, retry logic, and dead-letter handling.
5. Introduce metrics, dashboards, and a load generation script.
