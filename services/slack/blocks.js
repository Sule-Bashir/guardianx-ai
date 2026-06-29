function incidentBlocks(incidentId, severity, report) {
  return [
    {
      type: "header",
      text: {
        type: "plain_text",
        text: "🚨 GuardianX AI Incident"
      }
    },

    {
      type: "section",
      text: {
        type: "mrkdwn",
        text: "```" + report + "```"
      }
    },

    {
      type: "actions",
      elements: [
        {
          type: "button",
          text: {
            type: "plain_text",
            text: "Acknowledge"
          },
          style: "primary",
          action_id: "ack_incident",
          value: incidentId
        },
        {
          type: "button",
          text: {
            type: "plain_text",
            text: "Escalate"
          },
          style: "danger",
          action_id: "escalate_incident",
          value: incidentId
        },
        {
          type: "button",
          text: {
            type: "plain_text",
            text: "Resolve"
          },
          action_id: "resolve_incident",
          value: incidentId
        }
      ]
    }
  ];
}

module.exports = {
  incidentBlocks,
};
