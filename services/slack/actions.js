const { updateStatus } = require("../incidents/store");

function registerSlackActions(app) {

  app.action("ack_incident", async ({ ack, body, respond }) => {

    await ack();

    const id = body.actions[0].value;

    updateStatus(id, "Investigating");

    await respond({
      replace_original: false,
      text: `🟡 Incident *${id}* is now *Investigating*.`
    });

  });

  app.action("escalate_incident", async ({ ack, body, respond }) => {

    await ack();

    const id = body.actions[0].value;

    updateStatus(id, "Escalated");

    await respond({
      replace_original: false,
      text: `🔴 Incident *${id}* has been *Escalated*.`
    });

  });

  app.action("resolve_incident", async ({ ack, body, respond }) => {

    await ack();

    const id = body.actions[0].value;

    updateStatus(id, "Resolved");

    await respond({
      replace_original: false,
      text: `✅ Incident *${id}* has been *Resolved*.`
    });

  });

}

module.exports = {
  registerSlackActions
};
