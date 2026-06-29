const { dashboardStats } = require("./stats");
const { dashboardDetails } = require("./details");

function renderDashboard() {
  return [
    dashboardStats(),
    "",
    dashboardDetails(),
  ].join("\n\n");
}

module.exports = {
  renderDashboard,
};
