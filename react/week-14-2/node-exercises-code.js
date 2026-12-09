// exercises.js - Node.js / JSON practice exercises
// Run with: node exercises.js

const fs = require("fs");
const path = require("path");

// 1) Working with JSON: parse a string and stringify an object
const jsonText = '{"course":"Web Programming","week":14,"topics":["Node.js","JSON"]}';
const parsed = JSON.parse(jsonText);            // JSON string -> JS object
console.log("Parsed course:", parsed.course);

const obj = { name: "Abdulazizbek", id: 202537225, skills: ["React", "Node.js"] };
const asString = JSON.stringify(obj, null, 2);  // JS object -> JSON string
console.log("Stringified:\n" + asString);

// 2) Read JSON from a file (sync)
const dataPath = path.join(__dirname, "data.json");
const fileText = fs.readFileSync(dataPath, "utf-8");
const data = JSON.parse(fileText);
console.log("Loaded students:", data.students.length);

// 3) Write JSON to a file
const report = { generatedAt: new Date().toISOString(), total: data.students.length };
fs.writeFileSync(path.join(__dirname, "report.json"), JSON.stringify(report, null, 2));
console.log("report.json written");

// 4) A small module-style function
function average(numbers) {
  return numbers.reduce((a, b) => a + b, 0) / numbers.length;
}
module.exports = { average };
