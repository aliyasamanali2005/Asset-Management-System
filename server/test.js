const { MongoClient } = require("mongodb");

const uri =
  "mongodb+srv://aliyasamanali222:maleehahereyouare@cluster1.enmv31e.mongodb.net/?retryWrites=true&w=majority&appName=Cluster1";

async function run() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log("✅ Connected successfully!");
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

run();