// api-server.js - a small Node.js JSON API for the portfolio
// Run with: node api-server.js, then open http://localhost:3000/api/projects
const http = require("http");

const projects = [
  { id: "weather-dashboard", title: "Weather dashboard", tech: ["React", "API"], year: 2026, description: "Current weather from Open-Meteo with loading/error states." },
  { id: "shopping-cart", title: "Shopping cart", tech: ["React"], year: 2026, description: "A React cart with quantity controls and localStorage persistence." },
  { id: "profile-editor", title: "Student profile editor", tech: ["React", "Forms"], year: 2026, description: "Controlled form with validation, photo preview and skill tags." },
  { id: "shelf-finder", title: "Shelf Finder", tech: ["JavaScript", "API"], year: 2026, description: "Book search using the Open Library API." },
];

const profile = {
  name: "Abdulazizbek",
  role: "Computer Engineering student & web developer",
  bio: "I build accessible, responsive websites with HTML, CSS, JavaScript and React.",
  location: "Seongnam, South Korea",
};

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/api/projects" && req.method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify(projects));
  } else if (req.url === "/api/profile" && req.method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify(profile));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Not found" }));
  }
});

server.listen(3000, () => console.log("Portfolio API running at http://localhost:3000"));
