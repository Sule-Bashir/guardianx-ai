function summarizeIncident(text) {

  const input = text.toLowerCase();

  if (input.includes("database")) {
    return "Production database is unavailable.";
  }

  if (input.includes("server")) {
    return "Production server is unavailable.";
  }

  if (input.includes("api")) {
    return "API service is unavailable.";
  }

  if (input.includes("payment")) {
    return "Payment service is failing.";
  }

  return "Operational incident detected.";

}

module.exports = {
  summarizeIncident,
};
