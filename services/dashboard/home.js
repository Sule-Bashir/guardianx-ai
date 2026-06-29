const { getAllIncidents } = require("../incidents/store");

function buildDashboard() {
  const incidents = getAllIncidents();

  if (!incidents.length) {
    return "📊 GuardianX Dashboard\nNo incidents recorded.";
  }

  const stats = {
    Open: 0,
    Investigating: 0,
    Escalated: 0,
    Resolved: 0,
    Critical: 0,
    High: 0,
    Medium: 0,
    Low: 0,
  };

  incidents.forEach((i) => {
    if (stats[i.status] !== undefined) stats[i.status]++;
    if (stats[i.severity] !== undefined) stats[i.severity]++;
  });

  let text = "";

  text += "📊 GuardianX Dashboard\n\n";

  text += `Total Incidents: ${incidents.length}\n`;
  text += `Open: ${stats.Open}\n`;
  text += `Investigating: ${stats.Investigating}\n`;
  text += `Escalated: ${stats.Escalated}\n`;
  text += `Resolved: ${stats.Resolved}\n\n`;

  text += `Critical: ${stats.Critical}\n`;
  text += `High: ${stats.High}\n`;
  text += `Medium: ${stats.Medium}\n`;
  text += `Low: ${stats.Low}\n`;

  text += "\n------------------------\n";

  incidents.forEach((incident) => {
    text += `\n• ${incident.id}\n`;
    text += `Severity: ${incident.severity}\n`;
    text += `Status: ${incident.status}\n`;

    if (incident.timeline?.length) {
      const last = incident.timeline[incident.timeline.length - 1];
      text += `Last Update: ${last.action}\n`;
    }
  });

  return text;
}

module.exports = {
  buildDashboard,
};
