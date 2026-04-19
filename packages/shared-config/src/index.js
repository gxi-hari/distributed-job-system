"use strict";

const TOPICS = Object.freeze({
  notifications: "jobs.notifications",
  inventory: "jobs.inventory",
  analytics: "jobs.analytics",
  reports: "jobs.reports",
  retry: "jobs.retry",
  deadLetter: "jobs.dlq"
});

const SERVICES = Object.freeze({
  apiGateway: "api-gateway",
  jobProducer: "job-producer",
  workerService: "worker-service",
  retryProcessor: "retry-processor",
  dlqInspector: "dlq-inspector"
});

module.exports = {
  SERVICES,
  TOPICS
};
