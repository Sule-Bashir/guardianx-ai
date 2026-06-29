require("dotenv").config();

const { App } = require("@slack/bolt");

const { detectIncident } = require("./services/incidents/detector");
const { summarizeIncident } = require("./services/incidents/summary");
const { buildIncidentReport } = require("./services/incidents/report");
const { addTimelineEvent } = require("./services/incidents/timeline");

const {
  createIncident,
  assignIncident,
  addNote,
} = require("./services/incidents/store");

const {
  incidentBlocks,
} = require("./services/slack/blocks");

const {
  registerSlackActions,
} = require("./services/slack/actions");

const {
  buildDashboard,
} = require("./services/dashboard/home");

const {
  buildIncidentDetails,
} = require("./services/dashboard/details");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN,
});

/* ---------------- REGISTER ACTIONS ---------------- */

registerSlackActions(app);

/* ---------------- CORE ---------------- */

async function processMessage(text, say) {

  const command = text.trim().toLowerCase();

  /* ---------- Dashboard ---------- */

  if (command === "dashboard") {

    await say({
      text: buildDashboard(),
    });

    return;

  }

  /* ---------- Details ---------- */

  if (command.startsWith("details ")) {

    const id = command.replace("details ", "").trim();

    await say({
      text: buildIncidentDetails(id),
    });

    return;

  }

const noteMatch = text.match(/^note\s+(\d+)\s+(.+)$/i);

if (noteMatch) {

  const incidentId = noteMatch[1];
  const note = noteMatch[2];

  const incident = addNote(incidentId, note);

  if (!incident) {
    await say({
      text: `❌ Incident ${incidentId} not found.`,
    });
    return;
  }

  await say({
    text: `📝 Note added to Incident ${incidentId}.`,
  });

  return;
}

  /* ---------- Assign ---------- */

  const assignMatch = text.match(/^assign\s+(\d+)\s+(.+)$/i);

  if (assignMatch) {

    const incidentId = assignMatch[1];
    const assignee = assignMatch[2];

    const incident = assignIncident(
      incidentId,
      assignee
    );

    if (!incident) {

      await say({
        text: `❌ Incident ${incidentId} not found.`,
      });

      return;

    }

    await say({
      text: `👤 Incident ${incidentId} assigned to ${assignee}.`,
    });

    return;

  }

  /* ---------- Notes ---------- */

  const noteMatch = text.match(/^note\s+(\d+)\s+(.+)$/i);

  if (noteMatch) {

    const incidentId = noteMatch[1];
    const note = noteMatch[2];

    const incident = addNote(
      incidentId,
      note
    );

    if (!incident) {

      await say({
        text: `❌ Incident ${incidentId} not found.`,
      });

      return;

    }

    await say({
      text: `📝 Note added to Incident ${incidentId}.`,
    });

    return;

  }

  /* ---------- Detect Incident ---------- */

  const incident = detectIncident(text);

  if (!incident.isIncident) {

    await say({
      text:
`👋 GuardianX AI is online.

Try:
• Production database is down

Commands:
• dashboard
• details <incident-id>
• assign <incident-id> @username
• note <incident-id> <message>`
    });

    return;

  }

  const incidentId = Date.now().toString();

  const summary = summarizeIncident(text);

  const report = buildIncidentReport(
    text,
    incident.level,
    summary
  );

  createIncident({

    id: incidentId,

    level: incident.level,

    severity: incident.level,

    status: "Open",

    summary,

    source: text,

    createdAt: new Date().toISOString(),

  });

  addTimelineEvent(
    incidentId,
    "Incident detected"
  );

  await say({

    text: report,

    blocks: incidentBlocks(
      incidentId,
      incident.level,
      report
    ),

  });

}

/* ---------------- DIRECT MESSAGES ---------------- */

app.message(async ({ message, say }) => {

  if (message.subtype) return;

  const text = message.text || "";

  console.log("DM:", text);

  await processMessage(text, say);

});

/* ---------------- APP MENTIONS ---------------- */

app.event("app_mention", async ({ event, say }) => {

  const text = event.text
    .replace(/<@.*?>/, "")
    .trim();

  console.log("Mention:", text);

  await processMessage(text, say);

});

/* ---------------- ERROR ---------------- */

app.error(async (error) => {

  console.error("GuardianX Error");

  console.error(error);

});

/* ---------------- START ---------------- */

(async () => {

  await app.start();

  console.log("⚡ GuardianX AI running (Socket Mode)");

})();
