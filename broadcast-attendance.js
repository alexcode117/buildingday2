require("dotenv").config();
const dhive = require("@hiveio/dhive");

// 🔑 Load credentials
const username = process.env.HIVE_USERNAME;
const postingKey = dhive.PrivateKey.fromString(process.env.HIVE_POSTING_KEY);

// Hive client
const client = new dhive.Client(["https://api.hive.blog"]);

async function broadcastAttendance() {
  // Example: check-in for Building Day 2
  const jsonData = JSON.stringify({
    user: username,
    event: "BuildingDay2",
    status: "present",
    timestamp: new Date().toISOString()
  });

  const operation = [
    "custom_json",
    {
      required_auths: [],
      required_posting_auths: [username], // posting authority
      id: "attendance", // 👈 custom identifier for our app
      json: jsonData,
    },
  ];

  try {
    const result = await client.broadcast.sendOperations([operation], postingKey);
    console.log("✅ Attendance check-in broadcasted!");
    console.log("Transaction:", result);
  } catch (error) {
    console.error("❌ Error broadcasting custom_json:", error.message);
  }
}

broadcastAttendance();
