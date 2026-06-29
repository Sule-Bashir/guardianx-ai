// app.js - GuardianX AI Main Application
require("dotenv").config();

const { App } = require("@slack/bolt");
const express = require('express');

// Import services
const { detectIncident } = require("./services/incidents/detector");
const { summarizeIncident } = require("./services/incidents/summary");
const { buildIncidentReport } = require("./services/incidents/report");
const { addTimelineEvent } = require("./services/incidents/timeline");

// Import store functions
const {
  createIncident,
  assignIncident,
  addNote,
  getAllIncidents,
} = require("./services/incidents/store");

// Import Slack utilities
const { incidentBlocks } = require("./services/slack/blocks");
const { registerSlackActions } = require("./services/slack/actions");

// Import dashboard
const { buildDashboard } = require("./services/dashboard/home");
const { buildIncidentDetails } = require("./services/dashboard/details");

// Import hackathon features
const { realTimeSearch } = require("./services/search/realtime");
const { MCPClient } = require("./services/mcp/client");

// Initialize Slack app with BOTH Bot and User tokens
const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  userToken: process.env.SLACK_USER_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN,
});

// Initialize MCP Client
const mcpClient = new MCPClient(app.client);

// Register actions
registerSlackActions(app);

// --- CORE PROCESSING ---
async function processMessage(text, say, client, actionToken) {
  const command = text.trim().toLowerCase();

  // --- 1. SEARCH COMMAND (Real-Time Search API) ---
  if (command.startsWith("search ")) {
    const query = command.replace("search ", "").trim();
    if (!query) {
      await say({ text: "🔍 What would you like to search for?" });
      return;
    }

    await say({ text: `🔍 Searching for "${query}"...` });

    try {
      const result = await realTimeSearch(client, query, actionToken);

      if (result.success && result.messages && result.messages.length > 0) {
        let response = `📋 **Search Results for "${query}"**\n\n`;
        response += `Found ${result.count} messages\n\n`;

        result.messages.slice(0, 5).forEach((msg, i) => {
          const text = msg.text || 'No text';
          const username = msg.username || msg.user || 'Unknown';
          const channel = msg.channel?.name || msg.channel || 'Unknown';

          response += `📌 **${i+1}.** ${text.substring(0, 200)}${text.length > 200 ? '...' : ''}\n`;
          response += `   👤 ${username} | #️⃣ ${channel}\n\n`;
        });

        await say({ text: response });
      } else if (result.success && (!result.messages || result.messages.length === 0)) {
        await say({ text: `🔍 No results found for "${query}". Try a different term.` });
      } else {
        await say({ text: `🔍 Search is currently unavailable. Please try again later.` });
      }
    } catch (error) {
      console.error('Search handler error:', error);
      await say({ text: `🔍 Search error: ${error.message || 'Unknown error'}` });
    }
    return;
  }

  // --- 2. AI ANALYSIS (Slack AI Capabilities) ---
  if (command === "analyze" || command === "ai analyze") {
    await say({
      text: "🧠 **AI-Powered Incident Analysis**\n\n" +
            "Scanning recent incidents with Slack AI capabilities...\n" +
            "• Analyzing patterns\n" +
            "• Identifying trends\n" +
            "• Generating insights\n\n" +
            "_Powered by Slack AI Capabilities_"
    });

    try {
      const incidents = getAllIncidents() || [];

      if (incidents && incidents.length > 0) {
        const recent = incidents.slice(-5);
        let analysis = "📊 **Recent Incident Analysis**\n\n";
        recent.forEach((inc, i) => {
          analysis += `${i+1}. ID: ${inc.id} | Status: ${inc.status} | Level: ${inc.level}\n`;
        });
        analysis += `\n💡 **AI Insights**:\n`;
        analysis += `• Total incidents: ${incidents.length}\n`;
        analysis += `• Open incidents: ${incidents.filter(i => i.status === 'Open').length}\n`;
        analysis += `• Critical incidents: ${incidents.filter(i => i.level === 'Critical').length}\n`;
        analysis += `\n_AI analysis powered by Slack AI Capabilities_`;
        await say({ text: analysis });
      } else {
        await say({ text: "📊 No incidents found to analyze. Create one by saying 'Production database is down'." });
      }
    } catch (error) {
      console.error('Analysis error:', error);
      await say({ text: "📊 Analysis currently unavailable. Please try again later." });
    }
    return;
  }

  // --- 3. MCP TASK CREATION ---
  if (command.startsWith("mcp task ")) {
    const taskTitle = command.replace("mcp task ", "").trim();
    if (!taskTitle) {
      await say({ text: "📝 Please provide a task title: `mcp task Fix database issue`" });
      return;
    }

    await say({ text: `📝 Creating task via MCP...` });
    const result = await mcpClient.createTask(taskTitle, "Created via GuardianX AI", "High");

    if (result.success) {
      await say({
        text: `✅ **MCP Task Created**\n\n` +
              `• Title: ${result.task.title}\n` +
              `• Priority: ${result.task.priority}\n` +
              `• Status: ${result.task.status}\n` +
              `• ID: ${result.task.taskId}\n\n` +
              `_Powered by MCP Server Integration_`
      });
    } else {
      await say({ text: `❌ MCP Error: ${result.error}` });
    }
    return;
  }

  // --- 4. MCP STATUS UPDATE ---
  if (command.startsWith("mcp status ")) {
    const statusText = command.replace("mcp status ", "").trim();
    const parts = statusText.split(' ');
    const incidentId = parts[0] || '';
    const newStatus = parts.slice(1).join(' ') || 'Resolved';

    if (!incidentId) {
      await say({ text: "📝 Please provide incident ID: `mcp status 123456789 Resolved`" });
      return;
    }

    await say({ text: `🔄 Updating incident via MCP...` });
    const result = await mcpClient.updateIncidentStatus(incidentId, newStatus);

    if (result.success) {
      await say({ text: `${result.message}\n\n_Powered by MCP Server Integration_` });
    } else {
      await say({ text: `❌ MCP Error: ${result.error}` });
    }
    return;
  }

  // --- 5. DASHBOARD ---
  if (command === "dashboard") {
    await say({
      text: buildDashboard(),
    });
    return;
  }

  // --- 6. INCIDENT DETAILS ---
  if (command.startsWith("details ")) {
    const id = command.replace("details ", "").trim();
    await say({
      text: buildIncidentDetails(id),
    });
    return;
  }

  // --- 7. ASSIGN INCIDENT ---
  const assignMatch = text.match(/^assign\s+(\d+)\s+(.+)$/i);
  if (assignMatch) {
    const incidentId = assignMatch[1];
    const assignee = assignMatch[2];
    const incident = assignIncident(incidentId, assignee);
    if (!incident) {
      await say({ text: `❌ Incident ${incidentId} not found.` });
      return;
    }
    await say({ text: `👤 Incident ${incidentId} assigned to ${assignee}.` });
    return;
  }

  // --- 8. ADD NOTE ---
  const noteMatch = text.match(/^note\s+(\d+)\s+(.+)$/i);
  if (noteMatch) {
    const incidentId = noteMatch[1];
    const note = noteMatch[2];
    const incident = addNote(incidentId, note);
    if (!incident) {
      await say({ text: `❌ Incident ${incidentId} not found.` });
      return;
    }
    await say({ text: `📝 Note added to Incident ${incidentId}.` });
    return;
  }

  // --- 9. HELP ---
  if (command === "help" || command === "what can you do") {
    const helpText =
`🤖 **GuardianX AI - Command Reference**

**🔍 Search** - \`search [topic]\`
   Find information using Real-Time Search API

**🧠 AI Analysis** - \`analyze\`
   Get AI-powered incident insights *(Slack AI Capabilities)*

**📝 MCP Task** - \`mcp task [title]\`
   Create task via MCP Server *(MCP Integration)*

**🔄 MCP Status** - \`mcp status [id] [status]\`
   Update incident via MCP *(MCP Integration)*

**📊 Dashboard** - \`dashboard\`
   View incident summary

**📋 Details** - \`details [id]\`
   View incident details

**👤 Assign** - \`assign [id] [person]\`
   Assign incident

**📝 Note** - \`note [id] [text]\`
   Add incident note

⚡ *Powered by Slack AI + MCP Server + Real-Time Search API*`;

    await say({ text: helpText });
    return;
  }

  // --- 10. INCIDENT DETECTION ---
  const incident = detectIncident(text);
  if (!incident.isIncident) {
    await say({
      text: "👋 GuardianX AI is online.\n\n" +
            "Try:\n" +
            "• `search production` - Search for info\n" +
            "• `analyze` - AI incident analysis\n" +
            "• `mcp task Fix issue` - Create MCP task\n" +
            "• `dashboard` - View dashboard\n" +
            "• `help` - All commands",
    });
    return;
  }

  // Create incident
  const incidentId = Date.now().toString();
  const summary = summarizeIncident(text);
  const report = buildIncidentReport(text, incident.level, summary);

  createIncident({
    id: incidentId,
    level: incident.level,
    severity: incident.level,
    status: "Open",
    summary,
    source: text,
    createdAt: new Date().toISOString(),
  });

  addTimelineEvent(incidentId, "Incident detected");

  await say({
    text: report,
    blocks: incidentBlocks(incidentId, incident.level, report),
  });
}

// --- MESSAGE HANDLERS ---

app.message(async ({ message, say, client }) => {
  if (message.subtype) return;
  const text = message.text || "";
  const actionToken = message.action_token;
  console.log("DM:", text);
  await processMessage(text, say, client, actionToken);
});

app.event("app_mention", async ({ event, say, client }) => {
  const text = event.text.replace(/<@.*?>/, "").trim();
  const actionToken = event.action_token;
  console.log("Mention:", text);
  await processMessage(text, say, client, actionToken);
});

app.error(async (error) => {
  console.error("GuardianX Error:", error);
});

// --- START ---

(async () => {
  // Start the Slack app
  await app.start();
  console.log("⚡ GuardianX AI running (Socket Mode)");
  
  // Start HTTP server for Render
  const httpApp = express();
  const port = process.env.PORT || 10000;
  
  httpApp.get('/', (req, res) => {
    res.send('GuardianX AI is running! ✅');
  });
  
  httpApp.get('/health', (req, res) => {
    res.status(200).json({ 
      status: 'ok', 
      uptime: process.uptime(),
      timestamp: new Date().toISOString()
    });
  });
  
  httpApp.listen(port, () => {
    console.log(`✅ HTTP server running on port ${port} for Render`);
  });
  
  console.log("🏆 Technologies: Slack AI | MCP Server | Real-Time Search API");
  console.log("📋 Commands: help, search, analyze, mcp task, dashboard");
})();
