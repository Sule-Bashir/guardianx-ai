function getRecommendations(severity) {

  switch ((severity || "").toLowerCase()) {

    case "critical":
      return [
        "Declare a P1 incident",
        "Page the Incident Commander",
        "Open an incident bridge",
        "Notify all stakeholders",
        "Review dashboards and logs",
        "Prepare customer communication"
      ];

    case "high":
      return [
        "Assign an incident owner",
        "Investigate application logs",
        "Check infrastructure health",
        "Notify the engineering team"
      ];

    case "medium":
      return [
        "Investigate the affected service",
        "Monitor system metrics",
        "Document findings"
      ];

    default:
      return [
        "Continue monitoring",
        "Collect additional information"
      ];
  }

}

module.exports = {
  getRecommendations,
};
