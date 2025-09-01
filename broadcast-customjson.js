require("dotenv").config();
const dhive = require("@hiveio/dhive");

// 🔑 Load credentials
const username = process.env.HIVE_USERNAME;
const postingKey = dhive.PrivateKey.fromString(process.env.HIVE_POSTING_KEY);

// Hive client
const client = new dhive.Client(["https://api.hive.blog"]);

async function broadcastCustomJSON() {
  // Example: follow another user
  const targetUser = "testdevshive"; // user to follow

  // JSON data payload
  const jsonData = JSON.stringify([
    "follow", 
    {
      follower: username,
      following: targetUser,
      what: ["blog"]  // could be ["ignore"] to mute
    }
  ]);

  const operation = [
    "custom_json",
    {
      required_auths: [],
      required_posting_auths: [username], // posting authority
      id: "follow", // important: identifies the type of custom_json
      json: jsonData,
    },
  ];

  try {
    const result = await client.broadcast.sendOperations([operation], postingKey);
    console.log("✅ Custom JSON broadcasted successfully!");
    console.log("Transaction:", result);
  } catch (error) {
    console.error("❌ Error broadcasting custom_json:", error.message);
  }
}

broadcastCustomJSON();