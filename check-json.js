const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "server", "data", "restaurants.json");

try {
  const data = fs.readFileSync(filePath, "utf8");
  JSON.parse(data);
  console.log("✅ JSON is valid!");
} catch (error) {
  console.error("❌ Invalid JSON:", error.message);
}
