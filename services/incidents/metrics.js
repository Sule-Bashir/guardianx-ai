const { getAllIncidents } = require("./store");

function getMetrics() {

  const incidents = getAllIncidents();

  const metrics = {
    total: incidents.length,
    open: 0,
    investigating: 0,
    escalated: 0,
    resolved: 0,
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
  };

  for (const incident of incidents) {

    const status = (incident.status || "Open").toLowerCase();
    const severity = (incident.severity || "").toLowerCase();

    if (status === "open") metrics.open++;
    else if (status === "investigating") metrics.investigating++;
    else if (status === "escalated") metrics.escalated++;
    else if (status === "resolved") metrics.resolved++;

    if (severity === "critical") metrics.critical++;
    else if (severity === "high") metrics.high++;
    else if (severity === "medium") metrics.medium++;
    else if (severity === "low") metrics.low++;

  }

  return metrics;

}

module.exports = {
  getMetrics,
};
