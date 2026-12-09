// grade-calculator.js - Node.js student grade calculator (run with: node grade-calculator.js)

function calculateGrade(average) {
  if (average >= 90) return "A";
  if (average >= 80) return "B";
  if (average >= 70) return "C";
  if (average >= 60) return "D";
  return "F";
}

function gradeStudent(student) {
  const total = student.scores.reduce((sum, s) => sum + s, 0);
  const average = Number((total / student.scores.length).toFixed(1));
  const grade = calculateGrade(average);
  return { name: student.name, scores: student.scores, average, grade };
}

// example data (could also be read from a JSON file with fs.readFileSync)
const students = [
  { name: "Amina", scores: [95, 88, 92] },
  { name: "Bekzod", scores: [78, 74, 80] },
  { name: "Sardor", scores: [60, 65, 58] },
  { name: "Dilnoza", scores: [100, 96, 98] },
];

const results = students.map(gradeStudent);

// output as JSON
console.log(JSON.stringify(results, null, 2));
