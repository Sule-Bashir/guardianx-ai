function assignCommander(text = "") {
  const message = text.toLowerCase();

  // Default assignment
  let commander = "Site Reliability Engineer (SRE)";
  let team = "Platform Operations";
  let escalation = "Engineering Manager";

  if (
    message.includes("database") ||
    message.includes("sql") ||
    message.includes("postgres") ||
    message.includes("mysql") ||
    message.includes("mongodb")
  ) {
    commander = "Database Reliability Engineer";
    team = "Database Operations";
    escalation = "Head of Infrastructure";
  }

  else if (
    message.includes("payment") ||
    message.includes("payments") ||
    message.includes("billing") ||
    message.includes("transaction")
  ) {
    commander = "Payments Engineering Lead";
    team = "Payments Team";
    escalation = "Head of Engineering";
  }

  else if (
    message.includes("security") ||
    message.includes("breach") ||
    message.includes("attack") ||
    message.includes("ransomware") ||
    message.includes("malware")
  ) {
    commander = "Security Incident Commander";
    team = "Security Operations (SecOps)";
    escalation = "Chief Information Security Officer";
  }

  else if (
    message.includes("api") ||
    message.includes("service") ||
    message.includes("backend") ||
    message.includes("microservice")
  ) {
    commander = "Backend Engineering Lead";
    team = "Backend Platform";
    escalation = "Engineering Director";
  }

  else if (
    message.includes("network") ||
    message.includes("dns") ||
    message.includes("latency")
  ) {
    commander = "Network Operations Lead";
    team = "Network Operations";
    escalation = "Infrastructure Manager";
  }

  return {
    commander,
    team,
    escalation
  };
}

module.exports = {
  assignCommander
};
