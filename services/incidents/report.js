const { analyzeRootCause } = require("./rootCause");

function buildIncidentReport(text, severity, summary) {

  const root = analyzeRootCause(text);

  return `GuardianX AI Incident Report

Incident:
${text}

Severity:
${severity}

Summary:
${summary}

Probable Root Cause:
${root.probable}

Confidence:
${root.confidence}

Possible Causes:
• ${root.causes.join("\n• ")}

Recommended Next Step:
Begin investigation starting with the most probable root cause.`;
}

module.exports = {
  buildIncidentReport,
};
