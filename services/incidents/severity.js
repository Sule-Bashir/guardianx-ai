const KEYWORDS = {
  Critical: [
    "production",
    "database",
    "payment",
    "payments",
    "breach",
    "outage",
    "down",
    "offline",
    "crash",
    "critical",
    "ransomware"
  ],

  High: [
    "failed",
    "failure",
    "timeout",
    "latency",
    "error",
    "bug",
    "incident",
    "service unavailable"
  ],

  Medium: [
    "slow",
    "warning",
    "retry",
    "delay",
    "performance"
  ]
};

function calculateSeverity(text = "") {
  const message = text.toLowerCase();

  for (const word of KEYWORDS.Critical) {
    if (message.includes(word)) {
      return {
        severity: "Critical",
        priority: "P1",
        score: 100
      };
    }
  }

  for (const word of KEYWORDS.High) {
    if (message.includes(word)) {
      return {
        severity: "High",
        priority: "P2",
        score: 75
      };
    }
  }

  for (const word of KEYWORDS.Medium) {
    if (message.includes(word)) {
      return {
        severity: "Medium",
        priority: "P3",
        score: 50
      };
    }
  }

  return {
    severity: "Low",
    priority: "P4",
    score: 25
  };
}

module.exports = {
  calculateSeverity
};
