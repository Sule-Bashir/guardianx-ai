const { getIncident } = require("../incidents/store");

function buildIncidentDetails(id) {
  const incident = getIncident(id);

  if (!incident) {
    return "❌ Incident not found.";
  }

  let text = "";

  text += "📝 Incident Details\n\n";
  text += `ID: ${incident.id}\n`;
  text += `Severity: ${incident.severity}\n`;
  text += `Status: ${incident.status}\n`;
  text += `Assignee: ${incident.assignee || "Unassigned"}\n`;
  text += `Summary: ${incident.summary}\n`;
  text += `Created: ${incident.createdAt}\n\n`;

  text += "Timeline\n";

  for (const event of incident.timeline || []) {
    text += `• ${event.time} — ${event.action}\n`;
  }

  return text;
}

module.exports = {
  buildIncidentDetails,
};
