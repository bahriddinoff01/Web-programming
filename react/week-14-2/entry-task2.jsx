import { mountTask } from "../src/page.jsx";
import GradeCalculator from "./GradeCalculator.jsx";
import demo from "./GradeCalculator.jsx?raw";
import code from "./grade-code.js?raw";

mountTask(GradeCalculator, [
  { name: "grade-calculator.js", code },
  { name: "GradeCalculator.jsx", code: demo },
]);
