function detectIncident(text) {

  const message = text.toLowerCase();

  const rules = [
    {
      words: [
        "database",
        "production",
        "payments",
        "payment",
        "breach",
        "ransomware",
        "outage",
        "offline",
        "down"
      ],
      level: "Critical"
    },
    {
      words: [
        "latency",
        "slow",
        "timeout",
        "failed",
        "failure",
        "crash"
      ],
      level: "High"
    },
    {
      words: [
        "bug",
        "issue",
        "error"
      ],
      level: "Medium"
    }
  ];

  for (const rule of rules) {
    for (const word of rule.words) {
      if (message.includes(word)) {
        return {
          isIncident: true,
          level: rule.level
        };
      }
    }
  }

  return {
    isIncident: false,
    level: "None"
  };

}

module.exports = {
  detectIncident
};
