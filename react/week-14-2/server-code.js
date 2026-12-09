// server.js - a simple Node.js HTTP server (run with: node server.js)
const http = require("http");

const students = [
  { id: 1, name: "Amina", major: "Computer Engineering" },
  { id: 2, name: "Bekzod", major: "Software Engineering" },
  { id: 3, name: "Sardor", major: "Information Systems" },
];

const server = http.createServer((req, res) => {
  // set JSON response header
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/" && req.method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify({ message: "Welcome to the Week 14 Node.js API", routes: ["/", "/api/students", "/api/time"] }));
  } else if (req.url === "/api/students" && req.method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify(students));
  } else if (req.url === "/api/time" && req.method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify({ time: new Date().toISOString() }));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Route not found" }));
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
