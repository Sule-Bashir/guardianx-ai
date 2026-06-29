function analyzeRootCause(text) {

  const report = text.toLowerCase();

  if (
    report.includes("database") ||
    report.includes("postgres") ||
    report.includes("mysql")
  ) {

    return {
      probable: "Database service outage",
      confidence: "92%",
      causes: [
        "Database server unavailable",
        "Connection pool exhausted",
        "Storage or disk issue",
        "Unexpected restart"
      ]
    };

  }

  if (
    report.includes("payment") ||
    report.includes("checkout")
  ) {

    return {
      probable: "Payment service failure",
      confidence: "90%",
      causes: [
        "Gateway timeout",
        "Payment provider unavailable",
        "API authentication failure",
        "High transaction load"
      ]
    };

  }

  if (
    report.includes("api") ||
    report.includes("service")
  ) {

    return {
      probable: "Backend API failure",
      confidence: "88%",
      causes: [
        "Application crash",
        "Deployment issue",
        "High CPU usage",
        "Dependency unavailable"
      ]
    };

  }

  return {
    probable: "Unknown",
    confidence: "40%",
    causes: [
      "Further investigation required"
    ]
  };

}

module.exports = {
  analyzeRootCause,
};
