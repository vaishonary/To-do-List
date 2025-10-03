const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// ✅ Serve everything inside "public" (index.html, css, js, etc.)
app.use(express.static(path.join(__dirname, "public")));

// ✅ Explicitly serve index.html when you visit "/"
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start the server
app.listen(PORT, () => {
  console.log(`💖 Cute Todo App running at http://localhost:${PORT}`);
  console.log(`👉 Open http://localhost:${PORT}/ in your browser`);
});
