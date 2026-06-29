async function generateIncidentAnalysis(text) {
  const lower = text.toLowerCase();

  let rootCause = "Unknown system anomaly detected.";
  let impact = "Service disruption may be occurring.";
  let steps = [
    "Check system logs",
    "Verify recent deployments",
    "Inspect database/service health",
    "Alert on-call engineer"
  ];

  if (lower.includes("database")) {
    rootCause = "Database connection failure or overload.";
    impact = "Core application services may be unavailable.";
  }

  if (lower.includes("payment")) {
    rootCause = "Payment service degradation or API failure.";
    impact = "Users cannot complete transactions.";
  }

  if (lower.includes("down") || lower.includes("outage")) {
    rootCause = "Possible infrastructure outage or service crash.";
    impact = "System-wide service interruption.";
  }

  return `
🔍 Likely Root Cause:
${rootCause}

📊 Business Impact:
${impact}

🧭 Recommended Actions:
• ${steps[0]}
• ${steps[1]}
• ${steps[2]}
• ${steps[3]}
`;
}

module.exports = {
  generateIncidentAnalysis,
};
