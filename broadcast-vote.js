require("dotenv").config();
const dhive = require("@hiveio/dhive");

// 🔑 Load credentials
const username = process.env.HIVE_USERNAME;
const postingKey = dhive.PrivateKey.fromString(process.env.HIVE_POSTING_KEY);

// Hive client
const client = new dhive.Client(["https://api.hive.blog"]);

async function broadcastVote() {
  // 👇 Replace with the post you want to vote on
  const author = "alexcode117"; // post author
  const permlink = "hello-hive-1756482405720"; // post permlink (slug)
  const weight = 10000; // 100% upvote (range: -10000 to 10000)

  const operations = [
    [
      "vote",
      {
        voter: username,
        author: author,
        permlink: permlink,
        weight: weight,
      },
    ],
  ];

  try {
    const result = await client.broadcast.sendOperations(operations, postingKey);
    console.log("✅ Vote broadcasted successfully!");
    console.log("Transaction:", result);
  } catch (error) {
    console.error("❌ Error broadcasting vote:", error.message);
  }
}

broadcastVote();
