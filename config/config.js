module.exports = {
  APP_NAME: "GuardianX AI",
  VERSION: "1.0.0",

  INCIDENT_LEVELS: {
    CRITICAL: "Critical",
    HIGH: "High",
    MEDIUM: "Medium",
    LOW: "Low"
  },

  PRIORITY: {
    Critical: "P1",
    High: "P2",
    Medium: "P3",
    Low: "P4"
  },

  COMPANY: "GuardianX Labs",

  AI_MODEL: process.env.OPENAI_MODEL || "gpt-4.1-mini"
};
