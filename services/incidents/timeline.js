const timeline = [];

function addTimelineEvent(incident, action) {
  timeline.push({
    time: new Date().toISOString(),
    incident,
    action,
  });

  // Keep only the latest 100 events
  if (timeline.length > 100) {
    timeline.shift();
  }
}

function getTimeline() {
  return timeline;
}

module.exports = {
  addTimelineEvent,
  getTimeline,
};
