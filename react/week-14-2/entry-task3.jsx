import { mountTask } from "../src/page.jsx";
import NodeExercises from "./NodeExercises.jsx";
import demo from "./NodeExercises.jsx?raw";
import code from "./node-exercises-code.js?raw";

mountTask(NodeExercises, [
  { name: "exercises.js", code },
  { name: "NodeExercises.jsx", code: demo },
]);
