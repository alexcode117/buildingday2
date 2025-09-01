require("dotenv").config();
const dhive = require("@hiveio/dhive");

// 🔑 Load from .env
const username = process.env.HIVE_USERNAME;
const postingKey = dhive.PrivateKey.fromString(process.env.HIVE_POSTING_KEY);

// Hive node client
const client = new dhive.Client(["https://api.hive.blog"]);

async function broadcastPost() {
  const title = "Hello Hive! This is a test post for building day 🚀";
  const body = "Primera prueba de post!";
  const parentAuthor = ""; // Empty means top-level post
  const parentPermlink = "hive-101000"; // Example: dev community
  const permlink = "hello-hive-" + Date.now();
  const jsonMetadata = JSON.stringify({
    tags: ["hive", "buildingday", "dotenv"],
    app: "buildingday"
  });

  const operations = [
    [
      "comment",
      {
        parent_author: parentAuthor,
        parent_permlink: parentPermlink,
        author: username,
        permlink: permlink,
        title: title,
        body: body,
        json_metadata: jsonMetadata,
      },
    ],
  ];

  try {
    const result = await client.broadcast.sendOperations(operations, postingKey);
    console.log("✅ Post broadcasted successfully!");
    console.log("Transaction:", result);
    console.log(`👉 View at: https://peakd.com/@${username}/${permlink}`);
  } catch (error) {
    console.error("❌ Error broadcasting post:", error.message);
  }
}

broadcastPost();
