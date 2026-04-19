"use strict";

const JOB_TYPES = Object.freeze([
  "notification.send",
  "inventory.sync",
  "analytics.ingest",
  "report.generate"
]);

const JOB_STATUS = Object.freeze({
  accepted: "accepted",
  processing: "processing",
  completed: "completed",
  failed: "failed",
  retryScheduled: "retry_scheduled",
  deadLettered: "dead_lettered"
});

module.exports = {
  JOB_STATUS,
  JOB_TYPES
};
