"use strict";

function createLogger(serviceName) {
  return {
    info(message, meta = {}) {
      console.log(JSON.stringify({ level: "info", service: serviceName, message, ...meta }));
    },
    error(message, meta = {}) {
      console.error(JSON.stringify({ level: "error", service: serviceName, message, ...meta }));
    }
  };
}

module.exports = {
  createLogger
};
