const fs = require("fs");
const path = require("path");

const DB_FILE = path.join(__dirname, "../../data/incidents.json");

function loadIncidents() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, "[]");
    }

    return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  } catch (err) {
    console.error("Error loading incidents:", err);
    return [];
  }
}

function saveIncidents(incidents) {
  fs.writeFileSync(DB_FILE, JSON.stringify(incidents, null, 2));
}

function createIncident(incident) {
  const incidents = loadIncidents();

  incident.timeline = [
    {
      action: "Incident detected",
      time: new Date().toISOString(),
    },
  ];

  incidents.push(incident);

  saveIncidents(incidents);

  return incident;
}

function getIncident(id) {
  const incidents = loadIncidents();
  return incidents.find(i => i.id == id);
}

function getAllIncidents() {
  return loadIncidents();
}

function updateStatus(id, status) {
  const incidents = loadIncidents();

  const incident = incidents.find(i => i.id == id);

  if (incident) {
    incident.status = status;

    if (!incident.timeline) {
      incident.timeline = [];
    }

    incident.timeline.push({
      action: status,
      time: new Date().toISOString(),
    });

    saveIncidents(incidents);
  }
  return incident;
}
function assignIncident(id, assignee) {

  const incidents = loadIncidents();

  const incident = incidents.find(i => i.id == id);

  if (!incident) return null;

  incident.assignee = assignee;

  if (!incident.timeline) {
    incident.timeline = [];
  }

  incident.timeline.push({
    action: `Assigned to ${assignee}`,
    time: new Date().toISOString(),
  });

  saveIncidents(incidents);

  return incident;
}
function addNote(id, note) {
  const incidents = loadIncidents();

  const incident = incidents.find(i => i.id == id);

  if (!incident) return null;

  if (!incident.notes) {
    incident.notes = [];
  }

  incident.notes.push({
    note,
    time: new Date().toISOString(),
  });

  saveIncidents(incidents);

  return incident;
}
module.exports = {
  createIncident,
  getIncident,
  getAllIncidents,
  updateStatus,
  assignIncident,
  addNote
};
