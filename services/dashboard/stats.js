const { getAllIncidents } = require("../incidents/store");

function dashboardStats() {
  const incidents = getAllIncidents();

  return {
    total: incidents.length,
    open: incidents.filter(i => i.status === "Open").length,
    investigating: incidents.filter(i => i.status === "Investigating").length,
    escalated: incidents.filter(i => i.status === "Escalated").length,
    resolved: incidents.filter(i => i.status === "Resolved").length,
    critical: incidents.filter(i => i.severity === "Critical").length,
    high: incidents.filter(i => i.severity === "High").length,
    medium: incidents.filter(i => i.severity === "Medium").length,
    low: incidents.filter(i => i.severity === "Low").length,
  };
}

module.exports = {
  dashboardStats,
};
