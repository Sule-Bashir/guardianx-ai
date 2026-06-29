const { generateIncidentAnalysis } = require("../ai/chat");

/**
 * GuardianX Incident Analyzer (AI-powered)
 * Turns raw incident text into structured intelligence
 */
async function analyzeIncident(text) {
  try {
    const aiResponse = await generateIncidentAnalysis(text);

    // Simple heuristic severity/priority layer on top
    const lower = text.toLowerCase();

    let severity = "Medium";
    let priority = "P2";

    const criticalSignals = [
      "down",
      "outage",
      "breach",
      "production",
      "database",
      "payment",
      "failed",
      "crash"
    ];

    const highSignals = [
      "error",
      "bug",
      "timeout",
      "slow",
      "latency",
      "issue"
    ];

    for (const word of criticalSignals) {
      if (lower.includes(word)) {
        severity = "Critical";
        priority = "P1";
        break;
      }
    }

    if (severity !== "Critical") {
      for (const word of highSignals) {
        if (lower.includes(word)) {
          severity = "High";
          priority = "P2";
          break;
        }
      }
    }

    return {
      severity,
      priority,
      analysis: aiResponse
    };

  } catch (error) {
    console.error("Analyzer Error:", error.message);

    return {
      severity: "Medium",
      priority: "P3",
      analysis: `
Incident analysis unavailable.

Fallback:
- Check system logs
- Verify service health
- Investigate manually
`
    };
  }
}

module.exports = {
  analyzeIncident,
};
