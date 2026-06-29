const incidents = new Map();

function openIncident(id) {
  incidents.set(id, {
    status: "Open",
    openedAt: new Date().toISOString(),
  });
}

function updateIncident(id, status) {
  const incident = incidents.get(id);

  if (!incident) return;

  incident.status = status;
  incident.updatedAt = new Date().toISOString();
}

function getIncident(id) {
  return incidents.get(id);
}

module.exports = {
  openIncident,
  updateIncident,
  getIncident,
};
